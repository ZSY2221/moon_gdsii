///|
priv struct DrcBody {
  polygons : Array[FlatPolygon]
  bounds : BBox?
  cost : FlattenWork
  mut clean_instances : Int32
  mut scan : DrcScan?
}

///|
priv struct DrcPlacement {
  body : DrcBody
  dx : Double
  dy : Double
  offset : Int32
}

///|
fn drc_body(
  cells : Map[String, GdsCell],
  cell : GdsCell,
  placement : PlacedTransform,
  rules : Map[(Int32, Int32), Bool],
) -> DrcBody? raise GdsError {
  let (flat, cost) = flatten_cell_placed(
    cells,
    cell,
    FlattenOptions::new(allow_dangling=true, break_cycles=true),
    placement,
    true,
  )
  guard cost.translation_safe else { return None }
  let mut bounds : BBox? = None
  for polygon in flat.polygons {
    if rules.contains((polygon.layer, polygon.datatype)) {
      guard try_snap_orth_points(polygon.points) is Some(_) &&
        polygon.points.all(fn(point) {
          point.x == point.x.round() && point.y == point.y.round()
        }) else {
        return None
      }
      bounds = update_bbox_points(bounds, polygon.points)
    }
  }
  Some({
    polygons: flat.polygons,
    bounds,
    cost,
    clean_instances: 0,
    scan: None,
  })
}

///|
fn shift_drc_box(bbox : BBox, dx : Double, dy : Double) -> BBox {
  BBox::new(bbox.min_x + dx, bbox.min_y + dy, bbox.max_x + dx, bbox.max_y + dy)
}

///|
fn compare_drc_box(a : BBox, b : BBox) -> Int32 {
  if a.min_x != b.min_x {
    return a.min_x.compare(b.min_x)
  }
  if a.min_y != b.min_y {
    return a.min_y.compare(b.min_y)
  }
  if a.max_x != b.max_x {
    return a.max_x.compare(b.max_x)
  }
  a.max_y.compare(b.max_y)
}

///|
fn try_hier_drc(
  lib : GdsLibrary,
  cell_name : String,
  rules : Array[DrcRule],
) -> DrcReport? raise GdsError {
  let cells = indexed_cells(lib)
  guard cells.get(cell_name) is Some(root) &&
    root.elements.any(fn(element) { element is Sref(_) || element is Aref(_) }) else {
    return None
  }
  let layers = drc_rule_layers(rules)
  let pad = rules.fold(init=1.0e-4, fn(limit, rule) {
    limit.max(rule.threshold_dbu.to_double())
  })
  let cache : Map[(String, Int32, Bool), DrcBody] = Map([])
  let placed : Array[DrcPlacement] = []
  let indexed : Array[(Int32, BBox)] = []
  let identity = identity_placement()
  let mut instances = 1
  let mut elements = 0
  let mut vertices = 0
  let mut polygons = 0
  fn add(body : DrcBody, dx : Double, dy : Double, reference : Bool) -> Bool {
    let cost = body.cost
    if reference {
      instances = instances + cost.instances
      elements = elements + 1
    }
    elements = elements + cost.elements
    vertices = vertices + cost.vertices
    guard instances <= 100_000 &&
      elements <= 1_000_000 &&
      vertices <= 2_000_000 &&
      (!reference || cost.depth < 8193) else {
      return false
    }
    if body.bounds is Some(bounds) {
      let world = shift_drc_box(bounds, dx, dy)
      guard fits_int32(world.min_x) &&
        fits_int32(world.min_y) &&
        fits_int32(world.max_x) &&
        fits_int32(world.max_y) else {
        return false
      }
      indexed.push((placed.length(), world))
      placed.push({ body, dx, dy, offset: polygons, })
    }
    polygons = polygons + body.polygons.length()
    true
  }
  fn add_reference(
    name : String,
    pos : PointF,
    flags : Strans?,
    mag : Double?,
    angle : Double?,
  ) -> Bool raise GdsError {
    guard name != cell_name && cells.get(name) is Some(cell) else {
      return false
    }
    let placement = place_reference(identity, flags, mag, angle, pos)
    guard placement.translation_safe() else { return false }
    let quadrant = (placement.angle / 90.0).to_int()
    let key = (name, (quadrant + 4) % 4, placement.mirrored)
    let body = match cache.get(key) {
      Some(body) => body
      None => {
        let origin = {
          ..placement,
          affine: { ..placement.affine, tx: 0.0, ty: 0.0, },
        }
        guard drc_body(cells, cell, origin, layers) is Some(body) else {
          return false
        }
        cache[key] = body
        body
      }
    }
    add(body, pos.x, pos.y, true)
  }
  for element in root.elements {
    match element {
      Sref(r) =>
        if !add_reference(
            r.sname,
            PointF::new(r.origin.x.to_double(), r.origin.y.to_double()),
            r.strans,
            r.mag,
            r.angle,
          ) {
          return None
        }
      Aref(a) if a.cols > 0 && a.rows > 0 => {
        let count = a.cols.to_int64() * a.rows.to_int64()
        guard count <= (100_000 - instances).to_int64() else { return None }
        for i = 0L; i < count; i = i + 1L {
          if !add_reference(
              a.sname,
              array_origin(a, i),
              a.strans,
              a.mag,
              a.angle,
            ) {
            return None
          }
        }
      }
      _ => {
        let direct = GdsCell::new(cell_name, elements=[element])
        guard drc_body(cells, direct, identity, layers) is Some(body) &&
          add(body, 0.0, 0.0, false) else {
          return None
        }
      }
    }
  }
  guard placed.length() > 1 else { return None }
  let index = SpatialIndex::new(indexed)
  let interacts = Array::make(placed.length(), false)
  for entry in indexed {
    // Taking the whole body on a halo hit preserves transitive same-layer
    // unions and enclosure coverage when multiple boundary shapes join.
    let neighbors = index.query(entry.1, pad~)
    guard neighbors.length() <= 16 else { return None }
    if neighbors.length() > 1 {
      interacts[entry.0] = true
    } else {
      let body = placed[entry.0].body
      body.clean_instances += 1
    }
  }
  guard placed.any(fn(p) { p.body.clean_instances > 1 }) else { return None }
  let residual : Array[FlatPolygon] = []
  let residual_indices : Array[Int32] = []
  let applied = Array::make(rules.length(), false)
  let approximate = Array::make(rules.length(), false)
  let hits : Array[DrcHit] = []
  let mut work = 0L
  fn append_scan(
    scan : DrcScan,
    dx : Double,
    dy : Double,
    index_of : (Int32) -> Int32,
  ) -> Unit {
    work = work + scan.work.to_int64()
    for i = 0; i < rules.length(); i = i + 1 {
      applied[i] = applied[i] || scan.applied[i]
      approximate[i] = approximate[i] || scan.approximate[i]
    }
    for hit in scan.hits {
      let v = hit.violation
      hits.push({
        ..hit,
        first: shift_drc_box(hit.first, dx, dy),
        second: shift_drc_box(hit.second, dx, dy),
        violation: {
          ..v,
          bbox: shift_drc_box(v.bbox, dx, dy),
          poly_indices: v.poly_indices.map(index_of),
        },
      })
    }
  }
  for i, p in placed {
    if interacts[i] {
      for j, poly in p.body.polygons {
        if layers.contains((poly.layer, poly.datatype)) {
          residual_indices.push(p.offset + j)
          residual.push({
            ..poly,
            points: poly.points.map(fn(point) {
              PointF::new(point.x + p.dx, point.y + p.dy)
            }),
          })
        }
      }
    } else {
      let scan = match p.body.scan {
        Some(scan) => scan
        None => {
          let scan = scan_drc(p.body.polygons, rules, layers)
          p.body.scan = Some(scan)
          scan
        }
      }
      append_scan(scan, p.dx, p.dy, fn(j) { p.offset + j })
    }
  }
  if !residual.is_empty() {
    append_scan(scan_drc(residual, rules, layers), 0.0, 0.0, fn(j) {
      residual_indices[j]
    })
  }
  guard work <= 8_000_000L else { return None }
  // The flat kernel visits rules, then union polygons in bounding-box
  // order, then spacing partners in the same order.
  hits.sort_by(fn(a, b) {
    if a.rule != b.rule {
      return a.rule.compare(b.rule)
    }
    let first = compare_drc_box(a.first, b.first)
    if first != 0 {
      first
    } else {
      compare_drc_box(a.second, b.second)
    }
  })
  Some(drc_report(cell_name, rules, applied, approximate, hits))
}

///|
/// Checks separated repeated cell bodies once per orientation. Bodies whose
/// rule-distance halos meet are checked together in world coordinates. Falls
/// back to the flat engine for unsupported transforms and dense interactions.
pub fn check_drc_hierarchical(
  lib : GdsLibrary,
  cell_name : String,
  rules~ : Array[DrcRule] = default_cmos_drc_rules(),
) -> DrcReport raise GdsError {
  let fast = try_hier_drc(lib, cell_name, rules) catch { _ => None }
  match fast {
    Some(report) => report
    _ => check_drc_flat(lib, cell_name, rules~)
  }
}

///|
/// Runs Manhattan width, spacing and enclosure checks, using the hierarchy
/// when repeated cell geometry can be checked independently.
pub fn check_drc(
  lib : GdsLibrary,
  cell_name : String,
  rules~ : Array[DrcRule] = default_cmos_drc_rules(),
) -> DrcReport raise GdsError {
  check_drc_hierarchical(lib, cell_name, rules~)
}
