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
  violation_count : Int32
  violations : Array[DrcViolation]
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
/// Measures exact minimum orthogonal span width for a Manhattan polygon via
/// vertical and horizontal slab scanlines (catching narrow legs inside L/U/path shapes).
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
    let mut j = 0
    while j + 1 < crossings.length() {
      let span = crossings[j + 1] - crossings[j]
      if span > 1.0e-6 && span < min_w {
        min_w = span
      }
      j = j + 2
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
    let mut j = 0
    while j + 1 < crossings.length() {
      let span = crossings[j + 1] - crossings[j]
      if span > 1.0e-6 && span < min_w {
        min_w = span
      }
      j = j + 2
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
fn insert_grid(
  grid : Map[(Int32, Int32), Array[Int32]],
  idx : Int32,
  bb : BBox,
  pad : Double,
  cell_sz : Double,
) -> Unit {
  let ix0 = ((bb.min_x - pad) / cell_sz).floor().to_int()
  let ix1 = ((bb.max_x + pad) / cell_sz).floor().to_int()
  let iy0 = ((bb.min_y - pad) / cell_sz).floor().to_int()
  let iy1 = ((bb.max_y + pad) / cell_sz).floor().to_int()
  for ix = ix0; ix <= ix1; ix = ix + 1 {
    for iy = iy0; iy <= iy1; iy = iy + 1 {
      let key = (ix, iy)
      match grid.get(key) {
        Some(arr) => arr.push(idx)
        None => grid[key] = [idx]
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
) -> Array[Int32] {
  let out : Array[Int32] = []
  let seen : Map[Int32, Bool] = Map([])
  let ix0 = ((bb.min_x - pad) / cell_sz).floor().to_int()
  let ix1 = ((bb.max_x + pad) / cell_sz).floor().to_int()
  let iy0 = ((bb.min_y - pad) / cell_sz).floor().to_int()
  let iy1 = ((bb.max_y + pad) / cell_sz).floor().to_int()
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
/// Runs configurable Manhattan DRC rules (`MinWidth`, `MinSpacing`, `Enclosure`)
/// against the flattened geometry of `cell_name`, using a spatial grid index for
/// pairwise spacing and enclosure lookups.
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
    options=FlattenOptions::new(allow_dangling=true),
  )
  let by_layer : Map[(Int32, Int32), Array[(Int32, BBox)]] = Map([])
  for idx, poly in flat.polygons {
    if BBox::from_points(poly.points) is Some(bb) {
      let key = (poly.layer, poly.datatype)
      match by_layer.get(key) {
        Some(arr) => arr.push((idx, bb))
        None => by_layer[key] = [(idx, bb)]
      }
    }
  }
  let violations : Array[DrcViolation] = []
  for rule in rules {
    let key = (rule.layer, rule.datatype)
    let items = by_layer.get(key).unwrap_or([])
    if items.is_empty() {
      continue
    }
    let thresh = rule.threshold_dbu.to_double()
    match rule.kind {
      MinWidth =>
        for item in items {
          let (pidx, bb) = item
          let w = measure_polygon_min_width(flat.polygons[pidx].points, bb)
          if w < thresh - 1.0e-6 {
            violations.push({
              rule_name: rule.rule_name,
              kind: MinWidth,
              layer: rule.layer,
              datatype: rule.datatype,
              measured_dbu: w,
              threshold_dbu: rule.threshold_dbu,
              bbox: bb,
              poly_indices: [pidx],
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
        let cell_sz = if thresh > 50.0 { thresh * 2.0 } else { 100.0 }
        let grid : Map[(Int32, Int32), Array[Int32]] = Map([])
        for local_i, item in items {
          insert_grid(grid, local_i, item.1, thresh, cell_sz)
        }
        for i, item_a in items {
          let (pidx_a, bb_a) = item_a
          let cands = query_grid(grid, bb_a, thresh, cell_sz)
          for j in cands {
            if j <= i {
              continue
            }
            let (pidx_b, bb_b) = items[j]
            let (gap, gap_box) = bbox_gap(bb_a, bb_b)
            if gap > 1.0e-6 && gap < thresh - 1.0e-6 {
              violations.push({
                rule_name: rule.rule_name,
                kind: MinSpacing,
                layer: rule.layer,
                datatype: rule.datatype,
                measured_dbu: gap,
                threshold_dbu: rule.threshold_dbu,
                bbox: gap_box,
                poly_indices: [pidx_a, pidx_b],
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
        let outers = by_layer.get(enc_key).unwrap_or([])
        let cell_sz = if thresh > 50.0 { thresh * 4.0 } else { 200.0 }
        let grid : Map[(Int32, Int32), Array[Int32]] = Map([])
        for oi, o_item in outers {
          insert_grid(grid, oi, o_item.1, thresh, cell_sz)
        }
        for item in items {
          let (pidx, vb) = item
          let cands = query_grid(grid, vb, 1.0, cell_sz)
          let via_center = PointF::new(
            0.5 * (vb.min_x + vb.max_x),
            0.5 * (vb.min_y + vb.max_y),
          )
          let mut best_margin = 0.0
          let mut passed = false
          for oi in cands {
            let (opidx, ob) = outers[oi]
            let opts = flat.polygons[opidx].points
            if !point_in_or_on_polygon(via_center, opts) {
              continue
            }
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
            // For non-rectangular enclosing polygons (e.g. L-shaped PATH), check expanded 4 corners lie inside outer polygon
            if m >= thresh - 1.0e-6 {
              let c0 = PointF::new(
                vb.min_x - thresh + 1.0e-4,
                vb.min_y - thresh + 1.0e-4,
              )
              let c1 = PointF::new(
                vb.max_x + thresh - 1.0e-4,
                vb.min_y - thresh + 1.0e-4,
              )
              let c2 = PointF::new(
                vb.max_x + thresh - 1.0e-4,
                vb.max_y + thresh - 1.0e-4,
              )
              let c3 = PointF::new(
                vb.min_x - thresh + 1.0e-4,
                vb.max_y + thresh - 1.0e-4,
              )
              if point_in_or_on_polygon(c0, opts) &&
                point_in_or_on_polygon(c1, opts) &&
                point_in_or_on_polygon(c2, opts) &&
                point_in_or_on_polygon(c3, opts) {
                best_margin = m
                passed = true
                break
              }
            } else if m > best_margin {
              best_margin = m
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
              poly_indices: [pidx],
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
  }
  {
    cell_name,
    rules_checked: rules.length(),
    violation_count: violations.length(),
    violations,
  }
}
