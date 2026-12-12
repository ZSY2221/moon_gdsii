///|
priv struct DrcBody {
  polygons : Array[FlatPolygon]
  bounds : BBox?
  cost : FlattenWork
  indices : Array[Int32]?
  mut components : Array[DrcBody]?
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
    indices: None,
    components: None,
    clean_instances: 0,
    scan: None,
  })
}

///|
fn shift_drc_box(bbox : BBox, dx : Double, dy : Double) -> BBox {
  BBox::new(bbox.min_x + dx, bbox.min_y + dy, bbox.max_x + dx, bbox.max_y + dy)
}

///|
// Connected components of the local polygon halo can be carried into the
// residual independently. Include transitive neighbors so we never cut a
// same-layer union, a spacing pair, or an enclosure candidate in two.
fn DrcBody::halo_components(
  self : DrcBody,
  layers : Map[(Int32, Int32), Bool],
  pad : Double,
) -> Array[DrcBody] {
  if self.components is Some(components) {
    return components
  }
  let bounds : Array[(Int32, BBox)] = []
  for i, poly in self.polygons {
    if layers.contains((poly.layer, poly.datatype)) &&
      polygon_bbox(poly.points) is Some(box) {
      bounds.push((i, box))
    }
  }
  let index = SpatialIndex::new(bounds)
  let parent = Array::makei(self.polygons.length(), fn(i) { i })
  let sizes = Array::make(self.polygons.length(), 1)
  let mut candidates = 0
  for (i, box) in bounds {
    let neighbors = index.query(box, pad~)
    candidates += neighbors.length()
    if candidates > 100_000 {
      return [self]
    }
    for j in neighbors {
      if j > i {
        dsu_union(parent, sizes, i, j)
      }
    }
  }
  let members : Map[Int32, (Array[Int32], BBox)] = Map([])
  for (i, box) in bounds {
    let root = dsu_find(parent, i)
    match members.get(root) {
      Some((indices, area)) => {
        indices.push(i)
        members[root] = (indices, area.union(box))
      }
      None => members[root] = ([i], box)
    }
  }
  let components = if members.length() <= 1 {
    [self]
  } else {
    let components = []
    for (indices, box) in members.values() {
      components.push({
        polygons: indices.map(fn(i) { self.polygons[i] }),
        bounds: Some(box),
        cost: self.cost,
        indices: Some(indices),
        components: None,
        clean_instances: 0,
        scan: None,
      })
    }
    components
  }
  // A body used as its sole component need not point back to itself.
  if members.length() > 1 {
    self.components = Some(components)
  }
  components
}

///|
fn DrcPlacement::polygon_index(self : DrcPlacement, index : Int32) -> Int32 {
  self.offset +
  (match self.body.indices {
    Some(indices) => indices[index]
    None => index
  })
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
  fn add(
    body : DrcBody,
    dx : Double,
    dy : Double,
    reference : Bool,
  ) -> Bool raise GdsError {
    let cost = body.cost
    if reference {
      instances = instances + cost.instances
      elements = elements + 1
    }
    elements = elements + cost.elements
    vertices = vertices + cost.vertices
    if instances > 100_000 {
      raise GdsError::InvalidGeometry(
        "Hierarchy exceeds 100000 expanded instances",
      )
    }
    if elements > 1_000_000 {
      raise GdsError::InvalidGeometry(
        "Hierarchy exceeds 1000000 element visits",
      )
    }
    if vertices > 2_000_000 {
      raise GdsError::InvalidGeometry(
        "Flattened geometry exceeds 2000000 vertices",
      )
    }
    if reference && cost.depth >= 8193 {
      raise GdsError::InvalidGeometry("Hierarchy exceeds depth limit of 8192")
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
        guard count <= (100_000 - instances).to_int64() else {
          raise GdsError::InvalidGeometry(
            "AREF " + a.sname + " exceeds the remaining instance budget",
          )
        }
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
  let interacting : Array[DrcPlacement] = []
  let separated : Array[DrcPlacement] = []
  for entry in indexed {
    let p = placed[entry.0]
    let neighbors = index.query(entry.1, pad~)
    guard neighbors.length() <= 16 else { return None }
    if neighbors.length() > 1 {
      interacting.push(p)
    } else {
      separated.push(p)
      p.body.clean_instances += 1
    }
  }
  guard separated.any(fn(p) { p.body.clean_instances > 1 }) else { return None }
  let residual : Array[(Int32, FlatPolygon)] = []
  if !interacting.is_empty() {
    let pieces : Array[DrcPlacement] = []
    let boxes : Array[(Int32, BBox)] = []
    for p in interacting {
      for body in p.body.halo_components(layers, pad) {
        boxes.push(
          (pieces.length(), shift_drc_box(body.bounds.unwrap(), p.dx, p.dy)),
        )
        pieces.push({ ..p, body, })
      }
    }
    let piece_index = SpatialIndex::new(boxes)
    for (i, box) in boxes {
      let p = pieces[i]
      let partners = piece_index.query(box, pad~)
      guard partners.length() <= 128 else { return None }
      if partners.length() == 1 {
        separated.push(p)
        continue
      }
      for j, poly in p.body.polygons {
        if layers.contains((poly.layer, poly.datatype)) {
          residual.push(
            (
              p.polygon_index(j),
              {
                ..poly,
                points: poly.points.map(fn(point) {
                  PointF::new(point.x + p.dx, point.y + p.dy)
                }),
              },
            ),
          )
        }
      }
    }
  }
  let applied = Array::make(rules.length(), false)
  let approximate = Array::make(rules.length(), false)
  let hits : Array[DrcHit] = []
  let mut work = 0
  fn append_scan(
    scan : DrcScan,
    dx : Double,
    dy : Double,
    index_of : (Int32) -> Int32,
  ) -> Unit raise GdsError {
    // Cached scans still consume the full budget on every placement.
    check_drc_budget(work + scan.work, hits.length() + scan.hits.length())
    work += scan.work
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
  for p in separated {
    let scan = match p.body.scan {
      Some(scan) => scan
      None => {
        let scan = scan_drc(p.body.polygons, rules, layers)
        p.body.scan = Some(scan)
        scan
      }
    }
    append_scan(scan, p.dx, p.dy, fn(j) { p.polygon_index(j) })
  }
  if !residual.is_empty() {
    residual.sort_by(fn(a, b) { a.0.compare(b.0) })
    append_scan(
      scan_drc(residual.map(fn(p) { p.1 }), rules, layers),
      0.0,
      0.0,
      fn(j) { residual[j].0 },
    )
  }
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
/// Set strict_hierarchy to reject dangling references and cycles.
pub fn check_drc_hierarchical(
  lib : GdsLibrary,
  cell_name : String,
  rules~ : Array[DrcRule] = default_cmos_drc_rules(),
  strict_hierarchy~ : Bool = false,
) -> DrcReport raise GdsError {
  // Only unsupported placements return None. Incomplete bodies are never
  // cached (translation_safe is false), so strict fallback checks the full tree.
  let fast = try_hier_drc(lib, cell_name, rules)
  match fast {
    Some(report) => report
    _ => check_drc_flat(lib, cell_name, rules~, strict_hierarchy~)
  }
}

///|
/// Runs Manhattan width, spacing and enclosure checks, using the hierarchy
/// when repeated cell geometry can be checked independently.
/// Set strict_hierarchy to reject dangling references and cycles.
pub fn check_drc(
  lib : GdsLibrary,
  cell_name : String,
  rules~ : Array[DrcRule] = default_cmos_drc_rules(),
  strict_hierarchy~ : Bool = false,
) -> DrcReport raise GdsError {
  check_drc_hierarchical(lib, cell_name, rules~, strict_hierarchy~)
}
