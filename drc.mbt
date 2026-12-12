///|
/// Kind of geometric design-rule check evaluated by the Manhattan DRC engine.
#derive(Debug, Eq)
pub(all) enum DrcRuleKind {
  MinWidth
  MinSpacing
  Enclosure
}

///|
/// Axes on which an enclosure rule requires margin. An extension still
/// requires coverage of the enclosed geometry on the perpendicular axis.
#derive(Debug, Eq)
pub(all) enum EnclosureAxis {
  BothAxes
  AlongX
  AlongY
}

///|
/// One design-rule specification in integer database units (DBU).
#derive(Debug, Eq)
pub struct DrcRule {
  rule_name : String
  kind : DrcRuleKind
  layer : Int32
  datatype : Int32
  enclosing_layer : Int32
  enclosing_datatype : Int32
  enclosure_axis : EnclosureAxis
  threshold_dbu : Int32
  message : String
}

///|
/// Creates a `DrcRule` for `MinWidth`, `MinSpacing`, or `Enclosure`.
pub fn DrcRule::new(
  rule_name : String,
  kind : DrcRuleKind,
  layer : Int32,
  datatype : Int32,
  threshold_dbu : Int32,
  enclosing_layer~ : Int32 = -1,
  enclosing_datatype~ : Int32 = 0,
  message~ : String = "",
) -> DrcRule {
  {
    rule_name,
    kind,
    layer,
    datatype,
    enclosing_layer,
    enclosing_datatype,
    enclosure_axis: BothAxes,
    threshold_dbu,
    message,
  }
}

///|
/// Restricts an enclosure rule to the selected axis for line-end extension.
/// Width and spacing rules are returned unchanged.
pub fn DrcRule::with_enclosure_axis(
  self : DrcRule,
  axis : EnclosureAxis,
) -> DrcRule {
  if self.kind is Enclosure {
    { ..self, enclosure_axis: axis, }
  } else {
    self
  }
}

///|
/// One structured DRC violation with rule metadata, measured vs threshold value,
/// highlight `BBox` in DBU coordinates, and involved flattened polygon indices.
#derive(Debug, Eq)
pub struct DrcViolation {
  rule_name : String
  kind : DrcRuleKind
  layer : Int32
  datatype : Int32
  measured_dbu : Double
  threshold_dbu : Int32
  bbox : BBox
  poly_indices : Array[Int32]
  message : String
}

///|
/// Aggregate DRC verification summary returned by `check_drc`.
#derive(Debug, Eq)
pub struct DrcReport {
  cell_name : String
  rules_checked : Int32
  rules_applied : Int32
  violation_count : Int32
  violations : Array[DrcViolation]
  approximate_rules : Array[String]
}

///|
/// Default CMOS process DRC rules (`1 nm = 1 DBU`) covering Poly, Contact,
/// Metal1, Via1, and Metal2 minimum widths, spacings, and via/contact enclosures.
///
/// ```mbt check
/// test {
///   let rules = @gdsii.default_cmos_drc_rules()
///   inspect(rules.length(), content="13")
/// }
/// ```
pub fn default_cmos_drc_rules() -> Array[DrcRule] {
  [
    DrcRule::new(
      "POLY.W.1",
      MinWidth,
      3,
      0,
      120,
      message="Polysilicon minimum width >= 120 nm",
    ),
    DrcRule::new(
      "POLY.S.1",
      MinSpacing,
      3,
      0,
      160,
      message="Polysilicon minimum spacing >= 160 nm",
    ),
    DrcRule::new(
      "CO.W.1",
      MinWidth,
      6,
      0,
      100,
      message="Contact minimum width >= 100 nm",
    ),
    DrcRule::new(
      "CO.S.1",
      MinSpacing,
      6,
      0,
      120,
      message="Contact minimum spacing >= 120 nm",
    ),
    DrcRule::new(
      "M1.W.1",
      MinWidth,
      7,
      0,
      80,
      message="Metal1 minimum width >= 80 nm",
    ),
    DrcRule::new(
      "M1.S.1",
      MinSpacing,
      7,
      0,
      120,
      message="Metal1 minimum spacing >= 120 nm",
    ),
    DrcRule::new(
      "VIA1.W.1",
      MinWidth,
      8,
      0,
      100,
      message="Via1 minimum width >= 100 nm",
    ),
    DrcRule::new(
      "VIA1.S.1",
      MinSpacing,
      8,
      0,
      120,
      message="Via1 minimum spacing >= 120 nm",
    ),
    DrcRule::new(
      "M2.W.1",
      MinWidth,
      9,
      0,
      80,
      message="Metal2 minimum width >= 80 nm",
    ),
    DrcRule::new(
      "M2.S.1",
      MinSpacing,
      9,
      0,
      120,
      message="Metal2 minimum spacing >= 120 nm",
    ),
    DrcRule::new(
      "CO.E.M1",
      Enclosure,
      6,
      0,
      30,
      enclosing_layer=7,
      enclosing_datatype=0,
      message="Contact enclosure by Metal1 >= 30 nm",
    ),
    DrcRule::new(
      "VIA1.E.M1",
      Enclosure,
      8,
      0,
      30,
      enclosing_layer=7,
      enclosing_datatype=0,
      message="Via1 enclosure by Metal1 >= 30 nm",
    ),
    DrcRule::new(
      "VIA1.E.M2",
      Enclosure,
      8,
      0,
      30,
      enclosing_layer=9,
      enclosing_datatype=0,
      message="Via1 enclosure by Metal2 >= 30 nm",
    ),
  ]
}

///|
fn sort_unique_coords(vals : Array[Double]) -> Array[Double] {
  vals.sort_by(fn(a, b) { a.compare(b) })
  let out : Array[Double] = []
  for v in vals {
    if out.is_empty() || (v - out[out.length() - 1]).abs() > 1.0e-6 {
      out.push(v)
    }
  }
  out
}

///|
fn is_manhattan_polygon(pts : Array[PointF]) -> Bool {
  for i = 0; i + 1 < pts.length(); i = i + 1 {
    let dx = (pts[i + 1].x - pts[i].x).abs()
    let dy = (pts[i + 1].y - pts[i].y).abs()
    if dx > 1.0e-6 && dy > 1.0e-6 {
      return false
    }
  }
  true
}

///|
fn merge_crossing_intervals(
  crossings : Array[Double],
) -> Array[(Double, Double)] {
  let out : Array[(Double, Double)] = []
  let mut j = 0
  while j + 1 < crossings.length() {
    let lo = crossings[j]
    let hi = crossings[j + 1]
    if hi - lo > 1.0e-6 {
      if out.is_empty() {
        out.push((lo, hi))
      } else {
        let last = out.length() - 1
        if lo <= out[last].1 + 1.0e-6 {
          let new_hi = if hi > out[last].1 { hi } else { out[last].1 }
          out[last] = (out[last].0, new_hi)
        } else {
          out.push((lo, hi))
        }
      }
    }
    j = j + 2
  }
  out
}

///|
fn min_axis_span(
  pts : Array[PointF],
  bound : Double,
  vertical : Bool,
  spend : (Int32) -> Unit raise GdsError,
) -> Double raise GdsError {
  let positions : Array[Double] = []
  let levels : Array[Double] = []
  let indexed : Array[(Int32, BBox)] = []
  for i, a in pts {
    let b = pts[(i + 1) % pts.length()]
    let (c0, l0, c1, l1) = if vertical {
      (a.x, a.y, b.x, b.y)
    } else {
      (a.y, a.x, b.y, b.x)
    }
    positions.push(c0)
    if (l0 - l1).abs() <= 1.0e-6 && (c0 - c1).abs() > 1.0e-6 {
      let (lo, hi) = if c0 < c1 { (c0, c1) } else { (c1, c0) }
      indexed.push((levels.length(), BBox::new(lo, 0.0, hi, 0.0)))
      levels.push(l0)
    }
  }
  let coords = sort_unique_coords(positions)
  let index = SpatialIndex::new(indexed)
  let mut limit = bound
  for i = 1; i < coords.length(); i = i + 1 {
    let mid = coords[i - 1] * 0.5 + coords[i] * 0.5
    let hits = index.query(BBox::new(mid, 0.0, mid, 0.0))
    spend(hits.length())
    let crossings = hits.map(fn(j) { levels[j] })
    crossings.sort_by(fn(a, b) { a.compare(b) })
    for interval in merge_crossing_intervals(crossings) {
      let span = interval.1 - interval.0
      if span > 1.0e-6 && span < limit {
        limit = span
      }
    }
  }
  limit
}

///|
/// Measures the minimum Manhattan span using indexed scanline crossings.
/// Tangent intervals across a keyhole slit are merged before measuring.
fn measure_polygon_min_width(
  pts : Array[PointF],
  bb : BBox,
  rectangle : Bool,
  spend : (Int32) -> Unit raise GdsError,
) -> Double raise GdsError {
  let w = bb.width()
  let h = bb.height()
  let bound = if w < h { w } else { h }
  if rectangle || !is_manhattan_polygon(pts) {
    bound
  } else {
    min_axis_span(pts, min_axis_span(pts, bound, true, spend), false, spend)
  }
}

///|
fn point_in_or_on_polygon(p : PointF, pts : Array[PointF]) -> Bool {
  // Check exact edge containment first so boundary touches count as inside
  for i = 0; i + 1 < pts.length(); i = i + 1 {
    let a = pts[i]
    let b = pts[i + 1]
    let minx = if a.x < b.x { a.x } else { b.x }
    let maxx = if a.x > b.x { a.x } else { b.x }
    let miny = if a.y < b.y { a.y } else { b.y }
    let maxy = if a.y > b.y { a.y } else { b.y }
    if p.x >= minx - 1.0e-6 &&
      p.x <= maxx + 1.0e-6 &&
      p.y >= miny - 1.0e-6 &&
      p.y <= maxy + 1.0e-6 {
      let cross = (b.x - a.x) * (p.y - a.y) - (b.y - a.y) * (p.x - a.x)
      if cross.abs() <= 1.0e-4 {
        return true
      }
    }
  }
  let mut inside = false
  for i = 0; i + 1 < pts.length(); i = i + 1 {
    let a = pts[i]
    let b = pts[i + 1]
    let cond = (a.y > p.y) != (b.y > p.y)
    if cond {
      let x_int = (b.x - a.x) * (p.y - a.y) / (b.y - a.y) + a.x
      if p.x < x_int {
        inside = !inside
      }
    }
  }
  inside
}

///|
fn bbox_gap(a : BBox, b : BBox) -> (Double, BBox) {
  let dx = if a.max_x < b.min_x {
    b.min_x - a.max_x
  } else if b.max_x < a.min_x {
    a.min_x - b.max_x
  } else {
    0.0
  }
  let dy = if a.max_y < b.min_y {
    b.min_y - a.max_y
  } else if b.max_y < a.min_y {
    a.min_y - b.max_y
  } else {
    0.0
  }
  let dist = (dx * dx + dy * dy).sqrt()
  let gx0 = if a.max_x < b.min_x {
    a.max_x
  } else if b.max_x < a.min_x {
    b.max_x
  } else if a.min_x > b.min_x {
    a.min_x
  } else {
    b.min_x
  }
  let gx1 = if a.max_x < b.min_x {
    b.min_x
  } else if b.max_x < a.min_x {
    a.min_x
  } else if a.max_x < b.max_x {
    a.max_x
  } else {
    b.max_x
  }
  let gy0 = if a.max_y < b.min_y {
    a.max_y
  } else if b.max_y < a.min_y {
    b.max_y
  } else if a.min_y > b.min_y {
    a.min_y
  } else {
    b.min_y
  }
  let gy1 = if a.max_y < b.min_y {
    b.min_y
  } else if b.max_y < a.min_y {
    a.min_y
  } else if a.max_y < b.max_y {
    a.max_y
  } else {
    b.max_y
  }
  (dist, BBox::new(gx0, gy0, gx1, gy1))
}

///|
priv struct MergedDrcItem {
  points : Array[PointF]
  bbox : BBox
  rectangle : Bool
  snappable : Bool
}

///|
fn bboxes_touch_or_overlap(a : BBox, b : BBox) -> Bool {
  a.min_x <= b.max_x + 1.0e-4 &&
  a.max_x >= b.min_x - 1.0e-4 &&
  a.min_y <= b.max_y + 1.0e-4 &&
  a.max_y >= b.min_y - 1.0e-4
}

///|
fn is_axis_rect_pts(pts : Array[PointF], bb : BBox) -> Bool {
  let clean : Array[PointF] = []
  for p in pts {
    if clean.is_empty() {
      clean.push(p)
    } else {
      let last = clean[clean.length() - 1]
      if (p.x - last.x).abs() > 1.0e-6 || (p.y - last.y).abs() > 1.0e-6 {
        clean.push(p)
      }
    }
  }
  if clean.length() > 1 {
    let first = clean[0]
    let last = clean[clean.length() - 1]
    if (first.x - last.x).abs() <= 1.0e-6 && (first.y - last.y).abs() <= 1.0e-6 {
      let _ = clean.pop()
    }
  }
  if clean.length() != 4 {
    return false
  }
  for p in clean {
    let on_x = (p.x - bb.min_x).abs() <= 1.0e-4 ||
      (p.x - bb.max_x).abs() <= 1.0e-4
    let on_y = (p.y - bb.min_y).abs() <= 1.0e-4 ||
      (p.y - bb.max_y).abs() <= 1.0e-4
    if !(on_x && on_y) {
      return false
    }
  }
  true
}

///|
fn closest_pt_on_seg(p : PointF, a : PointF, b : PointF) -> (Double, PointF) {
  let dx = b.x - a.x
  let dy = b.y - a.y
  let l2 = dx * dx + dy * dy
  if dx == 0.0 || dy == 0.0 {
    let q = PointF::new(
      p.x.max(a.x.min(b.x)).min(a.x.max(b.x)),
      p.y.max(a.y.min(b.y)).min(a.y.max(b.y)),
    )
    let px = p.x - q.x
    let py = p.y - q.y
    return ((px * px + py * py).sqrt(), q)
  }
  if l2 <= 1.0e-12 {
    let d = ((p.x - a.x) * (p.x - a.x) + (p.y - a.y) * (p.y - a.y)).sqrt()
    return (d, a)
  }
  let mut t = ((p.x - a.x) * dx + (p.y - a.y) * dy) / l2
  if t < 0.0 {
    t = 0.0
  } else if t > 1.0 {
    t = 1.0
  }
  let q = PointF::new(a.x + t * dx, a.y + t * dy)
  let d = ((p.x - q.x) * (p.x - q.x) + (p.y - q.y) * (p.y - q.y)).sqrt()
  (d, q)
}

///|
fn poly_edge_distance(
  pts_a : Array[PointF],
  pts_b : Array[PointF],
  threshold : Double,
  spend : (Int32) -> Unit raise GdsError,
) -> (Double, BBox) raise GdsError {
  let na = pts_a.length()
  let nb = pts_b.length()
  spend(na + nb)
  let edges = SpatialIndex::new(
    pts_b.mapi(fn(i, from) { (i, segment_bounds(from, pts_b[(i + 1) % nb])) }),
  )
  let mut best_d = threshold
  let mut best_pa = pts_a[0]
  let mut best_pb = pts_b[0]
  for i = 0; i < na; i = i + 1 {
    let a0 = pts_a[i]
    let a1 = pts_a[(i + 1) % na]
    if (a1.x - a0.x).abs() <= 1.0e-9 && (a1.y - a0.y).abs() <= 1.0e-9 {
      continue
    }
    let candidates = edges.query(segment_bounds(a0, a1), pad=best_d)
    spend(candidates.length())
    for j in candidates {
      let b0 = pts_b[j]
      let b1 = pts_b[(j + 1) % nb]
      if (b1.x - b0.x).abs() <= 1.0e-9 && (b1.y - b0.y).abs() <= 1.0e-9 {
        continue
      }
      let (d1, q1) = closest_pt_on_seg(a0, b0, b1)
      if d1 < best_d {
        best_d = d1
        best_pa = a0
        best_pb = q1
      }
      let (d2, q2) = closest_pt_on_seg(a1, b0, b1)
      if d2 < best_d {
        best_d = d2
        best_pa = a1
        best_pb = q2
      }
      let (d3, q3) = closest_pt_on_seg(b0, a0, a1)
      if d3 < best_d {
        best_d = d3
        best_pa = q3
        best_pb = b0
      }
      let (d4, q4) = closest_pt_on_seg(b1, a0, a1)
      if d4 < best_d {
        best_d = d4
        best_pa = q4
        best_pb = b1
      }
    }
  }
  let x0 = if best_pa.x < best_pb.x { best_pa.x } else { best_pb.x }
  let x1 = if best_pa.x > best_pb.x { best_pa.x } else { best_pb.x }
  let y0 = if best_pa.y < best_pb.y { best_pa.y } else { best_pb.y }
  let y1 = if best_pa.y > best_pb.y { best_pa.y } else { best_pb.y }
  (best_d, BBox::new(x0, y0, x1, y1))
}

///|
fn rect_enclosed_by_polygon(
  via : BBox,
  outer : Array[PointF],
  margin : Double,
  axis : EnclosureAxis,
  spend : (Int32) -> Unit raise GdsError,
) -> Bool raise GdsError {
  spend(outer.length())
  let dx = if axis is AlongY { 0.0 } else { margin }
  let dy = if axis is AlongX { 0.0 } else { margin }
  let window = BBox::new(
    via.min_x - dx,
    via.min_y - dy,
    via.max_x + dx,
    via.max_y + dy,
  )
  let expected = window.area()
  let covered = polygon_area(clip_polygon_to_bbox(outer, window))
  expected > 0.0 && expected - covered <= 1.0e-7 + expected * 1.0e-12
}

///|
/// Runs configurable Manhattan DRC rules (`MinWidth`, `MinSpacing`, `Enclosure`)
/// against union-merged flattened geometry using a packed spatial index.
/// Set strict_hierarchy to reject dangling references and cycles.
///
/// ```mbt check
/// test {
///   let rep = @gdsii.check_drc_flat(
///     @gdsii.sample_ring_oscillator(),
///     "RING_OSC_5_TOP",
///   )
///   inspect(rep.violation_count, content="0")
/// }
/// ```
pub fn check_drc_flat(
  lib : GdsLibrary,
  cell_name : String,
  rules~ : Array[DrcRule] = default_cmos_drc_rules(),
  strict_hierarchy~ : Bool = false,
) -> DrcReport raise GdsError {
  let flat = flatten_cell(
    lib,
    cell_name,
    options=FlattenOptions::new(
      allow_dangling=!strict_hierarchy,
      break_cycles=!strict_hierarchy,
    ),
  )
  let layers = drc_rule_layers(rules)
  let scan = scan_drc(flat.polygons, rules, layers)
  drc_report(cell_name, rules, scan.applied, scan.approximate, scan.hits)
}

///|
fn drc_rule_layers(
  rules : Array[DrcRule],
) -> Map[(Int32, Int32), Bool] raise GdsError {
  let rule_layers : Map[(Int32, Int32), Bool] = Map([])
  for rule in rules {
    if rule.threshold_dbu < 0 {
      raise GdsError::InvalidGeometry(
        "DRC threshold must be non-negative: " + rule.rule_name,
      )
    }
    rule_layers[(rule.layer, rule.datatype)] = true
    if rule.kind is Enclosure {
      rule_layers[(rule.enclosing_layer, rule.enclosing_datatype)] = true
    }
  }
  rule_layers
}

///|
priv struct DrcHit {
  rule : Int32
  first : BBox
  second : BBox
  violation : DrcViolation
}

///|
priv struct DrcScan {
  applied : Array[Bool]
  approximate : Array[Bool]
  hits : Array[DrcHit]
  work : Int32
}

///|
const DRC_MAX_WORK = 8_000_000

///|
const DRC_MAX_HITS = 250_000

///|
fn check_drc_budget(work : Int32, hits : Int32) -> Unit raise GdsError {
  if work > DRC_MAX_WORK {
    raise GdsError::InvalidGeometry(
      "DRC exceeds 8000000 geometry candidate checks",
    )
  }
  if hits > DRC_MAX_HITS {
    raise GdsError::InvalidGeometry("DRC exceeds 250000 violations")
  }
}

///|
fn scan_drc(
  polys : Array[FlatPolygon],
  rules : Array[DrcRule],
  rule_layers : Map[(Int32, Int32), Bool],
) -> DrcScan raise GdsError {
  let raw_by_layer : Map[(Int32, Int32), Array[(Int32, Array[PointF], BBox)]] = Map([],
  )
  for idx, poly in polys {
    let key = (poly.layer, poly.datatype)
    if rule_layers.contains(key) && BBox::from_points(poly.points) is Some(bb) {
      match raw_by_layer.get(key) {
        Some(arr) => arr.push((idx, poly.points, bb))
        None => raw_by_layer[key] = [(idx, poly.points, bb)]
      }
    }
  }
  let merged_by_layer : Map[
    (Int32, Int32),
    (Array[MergedDrcItem], SpatialIndex),
  ] = Map([])
  for key, raws in raw_by_layer {
    let raw_pts : Array[Array[PointF]] = raws.map(fn(r) { r.1 })
    let merged_pts = union_layer_f(raw_pts)
    let items : Array[MergedDrcItem] = Array(capacity=merged_pts.length())
    let indexed : Array[(Int32, BBox)] = []
    for mp in merged_pts {
      if BBox::from_points(mp) is Some(mbb) {
        indexed.push((items.length(), mbb))
        items.push({
          points: mp,
          bbox: mbb,
          rectangle: is_axis_rect_pts(mp, mbb),
          snappable: try_snap_orth_points(mp) is Some(_),
        })
      }
    }
    merged_by_layer[key] = (items, SpatialIndex::new(indexed))
  }
  // Provenance is only needed for reported violations. Build each source
  // index on demand, preserving flattened polygon order within a layer.
  let source_indices : Map[(Int32, Int32), SpatialIndex] = Map([])
  fn original_indices(key : (Int32, Int32), bounds : BBox) -> Array[Int32] {
    guard raw_by_layer.get(key) is Some(raws) else { return [] }
    let sources = match source_indices.get(key) {
      Some(index) => index
      None => {
        let index = SpatialIndex::new(raws.map(fn(r) { (r.0, r.2) }))
        source_indices[key] = index
        index
      }
    }
    sources.query(bounds, pad=1.0e-4)
  }
  let hits : Array[DrcHit] = []
  fn emit(
    rule : Int32,
    first : BBox,
    second : BBox,
    violation : DrcViolation,
  ) -> Unit raise GdsError {
    check_drc_budget(0, hits.length() + 1)
    hits.push({ rule, first, second, violation, })
  }
  let mut work = 0
  fn spend(count : Int32) -> Unit raise GdsError {
    work = work + count
    check_drc_budget(work, 0)
  }
  let applied = Array::make(rules.length(), false)
  let approximate_rules = Array::make(rules.length(), false)
  for rule_index, rule in rules {
    let key = (rule.layer, rule.datatype)
    guard merged_by_layer.get(key) is Some((items, index)) else { continue }
    if items.is_empty() {
      continue
    }
    applied[rule_index] = true
    let thresh = rule.threshold_dbu.to_double()
    let mut approximate = items.any(fn(item) { !item.snappable })
    match rule.kind {
      MinWidth =>
        for item in items {
          let w = measure_polygon_min_width(
            item.points,
            item.bbox,
            item.rectangle,
            spend,
          )
          if w < thresh - 1.0e-6 {
            emit(rule_index, item.bbox, item.bbox, {
              rule_name: rule.rule_name,
              kind: MinWidth,
              layer: rule.layer,
              datatype: rule.datatype,
              measured_dbu: w,
              threshold_dbu: rule.threshold_dbu,
              bbox: item.bbox,
              poly_indices: original_indices(key, item.bbox),
              message: rule.rule_name +
              ": width " +
              w.round().to_int().to_string() +
              " DBU < " +
              rule.threshold_dbu.to_string() +
              " DBU",
            })
          }
        }
      MinSpacing =>
        for i, item_a in items {
          let cands = index.query(item_a.bbox, pad=thresh)
          spend(cands.length())
          for j in cands {
            if j <= i {
              continue
            }
            let item_b = items[j]
            let (bgap, bbox_gbox) = bbox_gap(item_a.bbox, item_b.bbox)
            if bgap >= thresh - 1.0e-6 {
              continue
            }
            let (gap, gap_box) = if item_a.rectangle && item_b.rectangle {
              (bgap, bbox_gbox)
            } else {
              poly_edge_distance(item_a.points, item_b.points, thresh, spend)
            }
            if gap > 1.0e-6 && gap < thresh - 1.0e-6 {
              let combined_idx = original_indices(key, item_a.bbox)
              for oi in original_indices(key, item_b.bbox) {
                if !combined_idx.contains(oi) {
                  combined_idx.push(oi)
                }
              }
              emit(rule_index, item_a.bbox, item_b.bbox, {
                rule_name: rule.rule_name,
                kind: MinSpacing,
                layer: rule.layer,
                datatype: rule.datatype,
                measured_dbu: gap,
                threshold_dbu: rule.threshold_dbu,
                bbox: gap_box,
                poly_indices: combined_idx,
                message: rule.rule_name +
                ": spacing " +
                gap.round().to_int().to_string() +
                " DBU < " +
                rule.threshold_dbu.to_string() +
                " DBU",
              })
            }
          }
        }
      Enclosure => {
        let enc_key = (rule.enclosing_layer, rule.enclosing_datatype)
        let empty = ([], SpatialIndex::new([]))
        let (outers, outer_index) = merged_by_layer
          .get(enc_key)
          .unwrap_or(empty)
        approximate = approximate ||
          items.any(fn(item) { !item.rectangle }) ||
          outers.any(fn(item) { !item.snappable })
        for item in items {
          let vb = item.bbox
          let cands = outer_index.query(vb, pad=1.0e-4)
          spend(cands.length())
          let mut best_margin = 0.0
          let mut passed = false
          for oi in cands {
            let o_item = outers[oi]
            let ob = o_item.bbox
            let opts = o_item.points
            if !bboxes_touch_or_overlap(vb, ob) {
              continue
            }
            if o_item.rectangle {
              let m_l = vb.min_x - ob.min_x
              let m_r = ob.max_x - vb.max_x
              let m_b = vb.min_y - ob.min_y
              let m_t = ob.max_y - vb.max_y
              let x = if m_l < m_r { m_l } else { m_r }
              let y = if m_b < m_t { m_b } else { m_t }
              if x < -1.0e-6 || y < -1.0e-6 {
                continue
              }
              let m = match rule.enclosure_axis {
                AlongX => x
                AlongY => y
                BothAxes => if x < y { x } else { y }
              }
              if m >= thresh - 1.0e-6 {
                best_margin = m
                passed = true
                break
              } else if m > best_margin {
                best_margin = m
              }
            } else if rect_enclosed_by_polygon(
                vb,
                opts,
                0.0,
                rule.enclosure_axis,
                spend,
              ) {
              if rect_enclosed_by_polygon(
                  vb,
                  opts,
                  thresh,
                  rule.enclosure_axis,
                  spend,
                ) {
                best_margin = thresh
                passed = true
                break
              }
              let mut lo = 0
              let mut hi = rule.threshold_dbu
              while hi - lo > 1 {
                let mid = lo + (hi - lo) / 2
                if rect_enclosed_by_polygon(
                    vb,
                    opts,
                    mid.to_double(),
                    rule.enclosure_axis,
                    spend,
                  ) {
                  lo = mid
                } else {
                  hi = mid
                }
              }
              if lo.to_double() > best_margin {
                best_margin = lo.to_double()
              }
            }
          }
          let measured = if best_margin < 0.0 { 0.0 } else { best_margin }
          if !passed {
            let check = match rule.enclosure_axis {
              BothAxes => "enclosure"
              AlongX => "X extension"
              AlongY => "Y extension"
            }
            emit(rule_index, vb, vb, {
              rule_name: rule.rule_name,
              kind: Enclosure,
              layer: rule.layer,
              datatype: rule.datatype,
              measured_dbu: measured,
              threshold_dbu: rule.threshold_dbu,
              bbox: vb,
              poly_indices: original_indices(key, item.bbox),
              message: rule.rule_name +
              ": " +
              check +
              " by (" +
              rule.enclosing_layer.to_string() +
              "," +
              rule.enclosing_datatype.to_string() +
              ") = " +
              measured.round().to_int().to_string() +
              " DBU < " +
              rule.threshold_dbu.to_string() +
              " DBU",
            })
          }
        }
      }
    }
    approximate_rules[rule_index] = approximate
  }
  { applied, approximate: approximate_rules, hits, work, }
}

///|
fn drc_report(
  cell_name : String,
  rules : Array[DrcRule],
  applied : Array[Bool],
  approximate : Array[Bool],
  hits : Array[DrcHit],
) -> DrcReport {
  let approximate_rules : Array[String] = []
  for i, rule in rules {
    if approximate[i] {
      approximate_rules.push(rule.rule_name)
    }
  }
  {
    cell_name,
    rules_checked: rules.length(),
    rules_applied: applied.fold(init=0, fn(total, used) {
      if used {
        total + 1
      } else {
        total
      }
    }),
    violation_count: hits.length(),
    violations: hits.map(fn(hit) { hit.violation }),
    approximate_rules,
  }
}
