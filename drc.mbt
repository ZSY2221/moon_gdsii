///|
/// Kind of geometric design-rule check evaluated by the Manhattan DRC engine.
#derive(Debug, Eq)
pub(all) enum DrcRuleKind {
  MinWidth
  MinSpacing
  Enclosure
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
    threshold_dbu,
    message,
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
/// Measures exact minimum orthogonal span width for a Manhattan polygon via
/// vertical and horizontal slab scanlines with touching-interval merging so
/// GDSII keyhole slits never split valid width spans.
fn measure_polygon_min_width(pts : Array[PointF], bb : BBox) -> Double {
  if !is_manhattan_polygon(pts) {
    let w = bb.width()
    let h = bb.height()
    return if w < h { w } else { h }
  }
  let mut min_w = if bb.width() < bb.height() {
    bb.width()
  } else {
    bb.height()
  }
  let xs_raw : Array[Double] = Array(capacity=pts.length())
  let ys_raw : Array[Double] = Array(capacity=pts.length())
  for p in pts {
    xs_raw.push(p.x)
    ys_raw.push(p.y)
  }
  let xs = sort_unique_coords(xs_raw)
  let ys = sort_unique_coords(ys_raw)
  // Vertical spans across each X slab
  for i = 0; i + 1 < xs.length(); i = i + 1 {
    let xm = 0.5 * (xs[i] + xs[i + 1])
    let crossings : Array[Double] = []
    for k = 0; k + 1 < pts.length(); k = k + 1 {
      let a = pts[k]
      let b = pts[k + 1]
      if (a.y - b.y).abs() <= 1.0e-6 {
        let lo = if a.x < b.x { a.x } else { b.x }
        let hi = if a.x > b.x { a.x } else { b.x }
        if xm > lo && xm < hi {
          crossings.push(a.y)
        }
      }
    }
    crossings.sort_by(fn(u, v) { u.compare(v) })
    for iv in merge_crossing_intervals(crossings) {
      let span = iv.1 - iv.0
      if span > 1.0e-6 && span < min_w {
        min_w = span
      }
    }
  }
  // Horizontal spans across each Y slab
  for i = 0; i + 1 < ys.length(); i = i + 1 {
    let ym = 0.5 * (ys[i] + ys[i + 1])
    let crossings : Array[Double] = []
    for k = 0; k + 1 < pts.length(); k = k + 1 {
      let a = pts[k]
      let b = pts[k + 1]
      if (a.x - b.x).abs() <= 1.0e-6 {
        let lo = if a.y < b.y { a.y } else { b.y }
        let hi = if a.y > b.y { a.y } else { b.y }
        if ym > lo && ym < hi {
          crossings.push(a.x)
        }
      }
    }
    crossings.sort_by(fn(u, v) { u.compare(v) })
    for iv in merge_crossing_intervals(crossings) {
      let span = iv.1 - iv.0
      if span > 1.0e-6 && span < min_w {
        min_w = span
      }
    }
  }
  min_w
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
fn grid_bounds(
  bb : BBox,
  pad : Double,
  cell_sz : Double,
) -> (Int32, Int32, Int32, Int32) raise GdsError {
  let x0 = ((bb.min_x - pad) / cell_sz).floor()
  let x1 = ((bb.max_x + pad) / cell_sz).floor()
  let y0 = ((bb.min_y - pad) / cell_sz).floor()
  let y1 = ((bb.max_y + pad) / cell_sz).floor()
  if !fits_int32(x0) ||
    !fits_int32(x1) ||
    !fits_int32(y0) ||
    !fits_int32(y1) ||
    x1 >= 2147483647.0 ||
    y1 >= 2147483647.0 ||
    (x1 - x0 + 1.0) * (y1 - y0 + 1.0) > 4096.0 {
    raise GdsError::InvalidGeometry(
      "Spatial grid bounds exceed the analysis limit",
    )
  }
  (x0.to_int(), x1.to_int(), y0.to_int(), y1.to_int())
}

///|
fn insert_grid(
  grid : Map[(Int32, Int32), Array[Int32]],
  idx : Int32,
  bb : BBox,
  pad : Double,
  cell_sz : Double,
) -> Unit raise GdsError {
  let (ix0, ix1, iy0, iy1) = grid_bounds(bb, pad, cell_sz)
  for ix = ix0; ix <= ix1; ix = ix + 1 {
    for iy = iy0; iy <= iy1; iy = iy + 1 {
      let key = (ix, iy)
      match grid.get(key) {
        Some(arr) => arr.push(idx)
        None => {
          if grid.length() >= 250_000 {
            raise GdsError::InvalidGeometry(
              "Spatial grid exceeds 250000 occupied buckets",
            )
          }
          grid[key] = [idx]
        }
      }
    }
  }
}

///|
fn query_grid(
  grid : Map[(Int32, Int32), Array[Int32]],
  bb : BBox,
  pad : Double,
  cell_sz : Double,
) -> Array[Int32] raise GdsError {
  let out : Array[Int32] = []
  let seen : Map[Int32, Bool] = Map([])
  let (ix0, ix1, iy0, iy1) = grid_bounds(bb, pad, cell_sz)
  for ix = ix0; ix <= ix1; ix = ix + 1 {
    for iy = iy0; iy <= iy1; iy = iy + 1 {
      if grid.get((ix, iy)) is Some(arr) {
        for cand in arr {
          if !seen.contains(cand) {
            seen[cand] = true
            out.push(cand)
          }
        }
      }
    }
  }
  out
}

///|
priv struct MergedDrcItem {
  points : Array[PointF]
  bbox : BBox
  orig_indices : Array[Int32]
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
) -> (Double, BBox) {
  let na = pts_a.length()
  let nb = pts_b.length()
  let mut best_d = 1.0e30
  let mut best_pa = pts_a[0]
  let mut best_pb = pts_b[0]
  for i = 0; i < na; i = i + 1 {
    let a0 = pts_a[i]
    let a1 = pts_a[(i + 1) % na]
    if (a1.x - a0.x).abs() <= 1.0e-9 && (a1.y - a0.y).abs() <= 1.0e-9 {
      continue
    }
    for j = 0; j < nb; j = j + 1 {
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
) -> Bool {
  let window = BBox::new(
    via.min_x - margin,
    via.min_y - margin,
    via.max_x + margin,
    via.max_y + margin,
  )
  let expected = window.area()
  let covered = polygon_area(clip_polygon_to_bbox(outer, window))
  expected > 0.0 && expected - covered <= 1.0e-7 + expected * 1.0e-12
}

///|
fn drc_grid_size(
  items : Array[MergedDrcItem],
  minimum : Double,
  pad : Double,
) -> Double {
  let mut size = minimum
  for item in items {
    let b = item.bbox
    for span in [b.width(), b.height()] {
      let candidate = (span + pad * 2.0) / 32.0
      if candidate > size {
        size = candidate
      }
    }
  }
  size
}

///|
/// Runs configurable Manhattan DRC rules (`MinWidth`, `MinSpacing`, `Enclosure`)
/// against union-merged flattened geometry of `cell_name`, using a spatial grid
/// index for pairwise spacing and enclosure lookups.
///
/// ```mbt check
/// test {
///   let rep = @gdsii.check_drc(@gdsii.sample_ring_oscillator(), "RING_OSC_5_TOP")
///   inspect(rep.violation_count, content="0")
/// }
/// ```
pub fn check_drc(
  lib : GdsLibrary,
  cell_name : String,
  rules~ : Array[DrcRule] = default_cmos_drc_rules(),
) -> DrcReport raise GdsError {
  let flat = flatten_cell(
    lib,
    cell_name,
    options=FlattenOptions::new(allow_dangling=true, break_cycles=true),
  )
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
  let raw_by_layer : Map[(Int32, Int32), Array[(Int32, Array[PointF], BBox)]] = Map([],
  )
  for idx, poly in flat.polygons {
    let key = (poly.layer, poly.datatype)
    if rule_layers.contains(key) && BBox::from_points(poly.points) is Some(bb) {
      match raw_by_layer.get(key) {
        Some(arr) => arr.push((idx, poly.points, bb))
        None => raw_by_layer[key] = [(idx, poly.points, bb)]
      }
    }
  }
  let merged_by_layer : Map[(Int32, Int32), Array[MergedDrcItem]] = Map([])
  for key, raws in raw_by_layer {
    let raw_pts : Array[Array[PointF]] = raws.map(fn(r) { r.1 })
    check_polygon_work(raw_pts)
    let merged_pts = union_layer_f(raw_pts)
    if merged_pts.length().to_int64() * raws.length().to_int64() > 20_000_000L {
      raise GdsError::InvalidGeometry(
        "DRC source attribution exceeds the polygon pair limit",
      )
    }
    let items : Array[MergedDrcItem] = Array(capacity=merged_pts.length())
    for mp in merged_pts {
      if BBox::from_points(mp) is Some(mbb) {
        let origs : Array[Int32] = []
        for r in raws {
          if bboxes_touch_or_overlap(mbb, r.2) {
            origs.push(r.0)
          }
        }
        items.push({ points: mp, bbox: mbb, orig_indices: origs, })
      }
    }
    merged_by_layer[key] = items
  }
  let violations : Array[DrcViolation] = []
  let approximate_rules : Array[String] = []
  let mut rules_applied = 0
  for rule in rules {
    let key = (rule.layer, rule.datatype)
    let items = merged_by_layer.get(key).unwrap_or([])
    if items.is_empty() {
      continue
    }
    rules_applied = rules_applied + 1
    let thresh = rule.threshold_dbu.to_double()
    let mut approximate = items.any(fn(item) {
      try_snap_orth_points(item.points) is None
    })
    match rule.kind {
      MinWidth =>
        for item in items {
          let w = measure_polygon_min_width(item.points, item.bbox)
          if w < thresh - 1.0e-6 {
            violations.push({
              rule_name: rule.rule_name,
              kind: MinWidth,
              layer: rule.layer,
              datatype: rule.datatype,
              measured_dbu: w,
              threshold_dbu: rule.threshold_dbu,
              bbox: item.bbox,
              poly_indices: item.orig_indices,
              message: rule.rule_name +
              ": width " +
              w.round().to_int().to_string() +
              " DBU < " +
              rule.threshold_dbu.to_string() +
              " DBU",
            })
          }
        }
      MinSpacing => {
        let minimum = if thresh > 50.0 { thresh * 2.0 } else { 100.0 }
        let cell_sz = drc_grid_size(items, minimum, thresh)
        let grid : Map[(Int32, Int32), Array[Int32]] = Map([])
        for local_i, item in items {
          insert_grid(grid, local_i, item.bbox, thresh, cell_sz)
        }
        for i, item_a in items {
          let is_rect_a = is_axis_rect_pts(item_a.points, item_a.bbox)
          let cands = query_grid(grid, item_a.bbox, thresh, cell_sz)
          for j in cands {
            if j <= i {
              continue
            }
            let item_b = items[j]
            let (bgap, bbox_gbox) = bbox_gap(item_a.bbox, item_b.bbox)
            if bgap >= thresh - 1.0e-6 {
              continue
            }
            let (gap, gap_box) = if is_rect_a &&
              is_axis_rect_pts(item_b.points, item_b.bbox) {
              (bgap, bbox_gbox)
            } else {
              poly_edge_distance(item_a.points, item_b.points)
            }
            if gap > 1.0e-6 && gap < thresh - 1.0e-6 {
              let combined_idx : Array[Int32] = item_a.orig_indices.copy()
              for oi in item_b.orig_indices {
                if !combined_idx.contains(oi) {
                  combined_idx.push(oi)
                }
              }
              violations.push({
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
      }
      Enclosure => {
        let enc_key = (rule.enclosing_layer, rule.enclosing_datatype)
        let outers = merged_by_layer.get(enc_key).unwrap_or([])
        let minimum = if thresh > 50.0 { thresh * 4.0 } else { 200.0 }
        let cell_sz = drc_grid_size(
          outers,
          drc_grid_size(items, minimum, thresh),
          thresh,
        )
        approximate = approximate ||
          items.any(fn(item) { !is_axis_rect_pts(item.points, item.bbox) }) ||
          outers.any(fn(item) { try_snap_orth_points(item.points) is None })
        let grid : Map[(Int32, Int32), Array[Int32]] = Map([])
        for oi, o_item in outers {
          insert_grid(grid, oi, o_item.bbox, thresh, cell_sz)
        }
        for item in items {
          let vb = item.bbox
          let cands = query_grid(grid, vb, 1.0, cell_sz)
          let mut best_margin = 0.0
          let mut passed = false
          for oi in cands {
            let o_item = outers[oi]
            let ob = o_item.bbox
            let opts = o_item.points
            if !bboxes_touch_or_overlap(vb, ob) {
              continue
            }
            if is_axis_rect_pts(opts, ob) {
              let m_l = vb.min_x - ob.min_x
              let m_r = ob.max_x - vb.max_x
              let m_b = vb.min_y - ob.min_y
              let m_t = ob.max_y - vb.max_y
              let mut m = m_l
              if m_r < m {
                m = m_r
              }
              if m_b < m {
                m = m_b
              }
              if m_t < m {
                m = m_t
              }
              if m >= thresh - 1.0e-6 {
                best_margin = m
                passed = true
                break
              } else if m > best_margin {
                best_margin = m
              }
            } else if rect_enclosed_by_polygon(vb, opts, 0.0) {
              if rect_enclosed_by_polygon(vb, opts, thresh) {
                best_margin = thresh
                passed = true
                break
              }
              let mut lo = 0
              let mut hi = rule.threshold_dbu
              while hi - lo > 1 {
                let mid = lo + (hi - lo) / 2
                if rect_enclosed_by_polygon(vb, opts, mid.to_double()) {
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
            violations.push({
              rule_name: rule.rule_name,
              kind: Enclosure,
              layer: rule.layer,
              datatype: rule.datatype,
              measured_dbu: measured,
              threshold_dbu: rule.threshold_dbu,
              bbox: vb,
              poly_indices: item.orig_indices,
              message: rule.rule_name +
              ": enclosure by (" +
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
    if approximate {
      approximate_rules.push(rule.rule_name)
    }
  }
  {
    cell_name,
    rules_checked: rules.length(),
    rules_applied,
    violation_count: violations.length(),
    violations,
    approximate_rules,
  }
}
