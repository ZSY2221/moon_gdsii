///|
/// Stack via connectivity rule linking `lower_layer` and `upper_layer`
/// through `via_layer` when polygons touch or overlap.
#derive(Debug, Eq)
pub struct StackConnectRule {
  via_layer : Int32
  via_datatype : Int32
  lower_layer : Int32
  lower_datatype : Int32
  upper_layer : Int32
  upper_datatype : Int32
}

///|
/// Creates a `StackConnectRule`.
pub fn StackConnectRule::new(
  via_layer : Int32,
  via_datatype : Int32,
  lower_layer : Int32,
  lower_datatype : Int32,
  upper_layer : Int32,
  upper_datatype : Int32,
) -> StackConnectRule {
  {
    via_layer,
    via_datatype,
    lower_layer,
    lower_datatype,
    upper_layer,
    upper_datatype,
  }
}

///|
/// Default CMOS physical connectivity stack:
/// `Active(2,0) <-> Contact(6,0) <-> Metal1(7,0)`,
/// `Poly(3,0) <-> Contact(6,0) <-> Metal1(7,0)`, and
/// `Metal1(7,0) <-> Via1(8,0) <-> Metal2(9,0)`.
pub fn default_cmos_connect_rules() -> Array[StackConnectRule] {
  [
    StackConnectRule::new(6, 0, 2, 0, 7, 0),
    StackConnectRule::new(6, 0, 3, 0, 7, 0),
    StackConnectRule::new(8, 0, 7, 0, 9, 0),
  ]
}

///|
/// One extracted physical electrical net spanning conductive shapes and vias.
#derive(Debug, Eq)
pub struct ExtractedNet {
  id : Int32
  name : String
  labels : Array[String]
  poly_indices : Array[Int32]
  layers : Array[(Int32, Int32)]
  via_count : Int32
  bbox : BBox
}

///|
/// Physical netlist extraction result containing nets and per-polygon net mapping.
#derive(Debug, Eq)
pub struct NetlistReport {
  cell_name : String
  net_count : Int32
  nets : Array[ExtractedNet]
  poly_to_net : Array[Int32]
  incomplete_diffusion : Bool
}

///|
/// Finds connectivity components on one layer with no bound labels or vias.
/// These components are candidates for isolation review. They can include
/// intentionally unlabelled shapes or terminals left for a parent cell.
pub fn NetlistReport::isolated_nets(
  self : NetlistReport,
) -> Array[ExtractedNet] {
  self.nets.filter(fn(net) {
    net.layers.length() == 1 && net.labels.is_empty() && net.via_count == 0
  })
}

///|
/// Derived MOS transistor channel (`Active ∩ Poly`) with W/L geometry metrics.
#derive(Debug, Eq)
pub struct MosGate {
  id : Int32
  kind : String
  width_dbu : Double
  length_dbu : Double
  w_over_l : Double
  area_dbu2 : Double
  bbox : BBox
  points : Array[PointF]
}

///|
/// Aggregate MOS transistor channel recognition report for a flattened cell.
#derive(Debug, Eq)
pub struct MosReport {
  cell_name : String
  gate_count : Int32
  pmos_count : Int32
  nmos_count : Int32
  gates : Array[MosGate]
  rotated_channel_estimates : Bool
  unchecked_pairs : Int32
}

///|
priv struct ConnNode {
  layer : Int32
  datatype : Int32
  points : Array[PointF]
  bbox : BBox
  orig_poly_idx : Int32
  is_via : Bool
}

///|
fn dsu_find(parent : Array[Int32], x : Int32) -> Int32 {
  let mut r = x
  while parent[r] != r {
    r = parent[r]
  }
  let mut cur = x
  while parent[cur] != r {
    let nxt = parent[cur]
    parent[cur] = r
    cur = nxt
  }
  r
}

///|
fn dsu_union(
  parent : Array[Int32],
  sizes : Array[Int32],
  a : Int32,
  b : Int32,
) -> Unit {
  let ra = dsu_find(parent, a)
  let rb = dsu_find(parent, b)
  if ra != rb {
    let (larger, smaller) = if sizes[ra] > sizes[rb] ||
      (sizes[ra] == sizes[rb] && ra < rb) {
      (ra, rb)
    } else {
      (rb, ra)
    }
    parent[smaller] = larger
    sizes[larger] = sizes[larger] + sizes[smaller]
  }
}

///|
fn segments_strictly_cross(
  p1 : PointF,
  p2 : PointF,
  q1 : PointF,
  q2 : PointF,
) -> Bool {
  let px0 = if p1.x < p2.x { p1.x } else { p2.x }
  let px1 = if p1.x > p2.x { p1.x } else { p2.x }
  let qx0 = if q1.x < q2.x { q1.x } else { q2.x }
  let qx1 = if q1.x > q2.x { q1.x } else { q2.x }
  if px1 < qx0 - 1.0e-6 || qx1 < px0 - 1.0e-6 {
    return false
  }
  let py0 = if p1.y < p2.y { p1.y } else { p2.y }
  let py1 = if p1.y > p2.y { p1.y } else { p2.y }
  let qy0 = if q1.y < q2.y { q1.y } else { q2.y }
  let qy1 = if q1.y > q2.y { q1.y } else { q2.y }
  if py1 < qy0 - 1.0e-6 || qy1 < py0 - 1.0e-6 {
    return false
  }
  let d1 = (q2.x - q1.x) * (p1.y - q1.y) - (q2.y - q1.y) * (p1.x - q1.x)
  let d2 = (q2.x - q1.x) * (p2.y - q1.y) - (q2.y - q1.y) * (p2.x - q1.x)
  let d3 = (p2.x - p1.x) * (q1.y - p1.y) - (p2.y - p1.y) * (q1.x - p1.x)
  let d4 = (p2.x - p1.x) * (q2.y - p1.y) - (p2.y - p1.y) * (q2.x - p1.x)
  let straddle_p = (d1 > 1.0e-6 && d2 < -1.0e-6) ||
    (d1 < -1.0e-6 && d2 > 1.0e-6)
  let straddle_q = (d3 > 1.0e-6 && d4 < -1.0e-6) ||
    (d3 < -1.0e-6 && d4 > 1.0e-6)
  straddle_p && straddle_q
}

///|
fn polygons_touch_or_overlap(
  pts_a : Array[PointF],
  bb_a : BBox,
  pts_b : Array[PointF],
  bb_b : BBox,
) -> Bool {
  if bb_a.max_x < bb_b.min_x - 1.0e-4 ||
    bb_a.min_x > bb_b.max_x + 1.0e-4 ||
    bb_a.max_y < bb_b.min_y - 1.0e-4 ||
    bb_a.min_y > bb_b.max_y + 1.0e-4 {
    return false
  }
  for p in pts_a {
    if point_in_or_on_polygon(p, pts_b) {
      return true
    }
  }
  for p in pts_b {
    if point_in_or_on_polygon(p, pts_a) {
      return true
    }
  }
  let na = pts_a.length()
  let nb = pts_b.length()
  for i = 0; i < na; i = i + 1 {
    let a0 = pts_a[i]
    let a1 = pts_a[(i + 1) % na]
    for j = 0; j < nb; j = j + 1 {
      let b0 = pts_b[j]
      let b1 = pts_b[(j + 1) % nb]
      if segments_strictly_cross(a0, a1, b0, b1) {
        return true
      }
    }
  }
  false
}

///|
fn point_near_polygon(
  pt : PointF,
  pts : Array[PointF],
  bb : BBox,
  tol : Double,
) -> Bool {
  if pt.x < bb.min_x - tol ||
    pt.x > bb.max_x + tol ||
    pt.y < bb.min_y - tol ||
    pt.y > bb.max_y + tol {
    return false
  }
  if point_in_or_on_polygon(pt, pts) {
    return true
  }
  let n = pts.length()
  for i = 0; i < n; i = i + 1 {
    let (d, _) = closest_pt_on_seg(pt, pts[i], pts[(i + 1) % n])
    if d <= tol {
      return true
    }
  }
  false
}

///|
fn pad_three_digits(n : Int32) -> String {
  if n < 10 {
    "00" + n.to_string()
  } else if n < 100 {
    "0" + n.to_string()
  } else {
    n.to_string()
  }
}

///|
/// Extracts physical electrical nets from `cell_name` using a packed spatial index
/// and Disjoint Set Union (DSU), automatically splitting Active diffusion by
/// Polysilicon gates (`Active \ Poly`) and binding conductive `TEXT` labels.
///
/// ```mbt check
/// test {
///   let nl = @gdsii.extract_nets(@gdsii.sample_cmos_nand2(), "NAND2_X1")
///   inspect(nl.net_count, content="5")
///   let names = nl.nets.map(fn(n) { n.name })
///   inspect(names.contains("VDD"), content="true")
///   inspect(names.contains("GND"), content="true")
///   inspect(names.contains("Y"), content="true")
/// }
/// ```
pub fn extract_nets(
  lib : GdsLibrary,
  cell_name : String,
  rules~ : Array[StackConnectRule] = default_cmos_connect_rules(),
) -> NetlistReport raise GdsError {
  let flat = flatten_cell(
    lib,
    cell_name,
    options=FlattenOptions::new(allow_dangling=true, break_cycles=true),
  )
  extract_flat_connectivity(flat, cell_name, rules, include_floating=false).report
}

///|
priv struct PhysicalConnectivity {
  report : NetlistReport
  nodes : Array[ConnNode]
  node_to_net : Array[Int32]
  label_indexes : Map[Int32, SpatialIndex]
  indexes : Map[(Int32, Int32), SpatialIndex]
}

///|
fn matching_label_nodes(
  nodes : Array[ConnNode],
  indexes : Map[Int32, SpatialIndex],
  layer : Int32,
  point : PointF,
) -> Array[Int32] {
  guard indexes.get(layer) is Some(index) else { return [] }
  index
  .query(BBox::new(point.x, point.y, point.x, point.y), pad=1.0)
  .filter(fn(i) {
    let node = nodes[i]
    point_near_polygon(point, node.points, node.bbox, 1.0)
  })
}

///|
fn extract_flat_connectivity(
  flat : FlattenedCell,
  cell_name : String,
  rules : Array[StackConnectRule],
  include_floating~ : Bool,
) -> PhysicalConnectivity raise GdsError {
  let n_flat = flat.polygons.length()
  let poly_to_net : Array[Int32] = Array::make(n_flat, -1)
  let via_set : Map[(Int32, Int32), Bool] = Map([])
  let cond_set : Map[(Int32, Int32), Bool] = Map([])
  for r in rules {
    let vk = (r.via_layer, r.via_datatype)
    let lk = (r.lower_layer, r.lower_datatype)
    let uk = (r.upper_layer, r.upper_datatype)
    via_set[vk] = true
    cond_set[vk] = true
    cond_set[lk] = true
    cond_set[uk] = true
  }
  let active_key = (2, 0)
  let poly_key = (3, 0)
  let split_active = cond_set.contains(active_key) &&
    cond_set.contains(poly_key)
  let active_raw : Array[Array[PointF]] = []
  let poly_raw : Array[Array[PointF]] = []
  let nodes : Array[ConnNode] = []
  for idx, poly in flat.polygons {
    let key = (poly.layer, poly.datatype)
    if key == active_key && split_active {
      active_raw.push(poly.points)
      continue
    }
    if key == poly_key {
      poly_raw.push(poly.points)
    }
    if cond_set.contains(key) {
      if BBox::from_points(poly.points) is Some(bb) {
        nodes.push({
          layer: poly.layer,
          datatype: poly.datatype,
          points: poly.points,
          bbox: bb,
          orig_poly_idx: idx,
          is_via: via_set.contains(key),
        })
      }
    }
  }
  let mut incomplete_diffusion = false
  if split_active && !active_raw.is_empty() {
    let unsnappable_poly = poly_raw.filter(fn(points) {
      try_snap_orth_points(points) is None
    })
    let supported_active : Array[Array[PointF]] = []
    let unaligned_index = SpatialIndex::new(
      unsnappable_poly
      .mapi(fn(i, points) { (i, polygon_bbox(points)) })
      .filter_map(fn(entry) {
        match entry.1 {
          Some(b) => Some((entry.0, b))
          None => None
        }
      }),
    )
    for points in active_raw {
      if try_snap_orth_points(points) is None ||
        (
          polygon_bbox(points) is Some(b) &&
          !unaligned_index.query(b, pad=1.0e-4).is_empty()
        ) {
        incomplete_diffusion = true
      } else {
        supported_active.push(points)
      }
    }
    let diff_islands = boolean_sub_f(supported_active, poly_raw)
    for island in diff_islands {
      if BBox::from_points(island) is Some(bb) {
        nodes.push({
          layer: active_key.0,
          datatype: active_key.1,
          points: island,
          bbox: bb,
          orig_poly_idx: -1,
          is_via: false,
        })
      }
    }
  }
  let by_layer : Map[(Int32, Int32), Array[(Int32, BBox)]] = Map([])
  let by_layer_num : Map[Int32, Array[(Int32, BBox)]] = Map([])
  for ni, nd in nodes {
    let key = (nd.layer, nd.datatype)
    let entry = (ni, nd.bbox)
    match by_layer.get(key) {
      Some(entries) => entries.push(entry)
      None => by_layer[key] = [entry]
    }
    match by_layer_num.get(nd.layer) {
      Some(entries) => entries.push(entry)
      None => by_layer_num[nd.layer] = [entry]
    }
  }
  let indexes : Map[(Int32, Int32), SpatialIndex] = Map([])
  for key, entries in by_layer {
    indexes[key] = SpatialIndex::new(entries)
  }
  let parent : Array[Int32] = Array::makei(nodes.length(), fn(i) { i })
  let sizes : Array[Int32] = Array::make(nodes.length(), 1)
  let mut candidates = 0
  fn join(a : Int32, b : Int32) -> Unit raise GdsError {
    if dsu_find(parent, a) == dsu_find(parent, b) {
      return
    }
    candidates = candidates + 1
    if candidates > 8_000_000 {
      raise GdsError::InvalidGeometry(
        "Connectivity exceeds 8000000 distinct candidate checks",
      )
    }
    let first = nodes[a]
    let second = nodes[b]
    if polygons_touch_or_overlap(
        first.points,
        first.bbox,
        second.points,
        second.bbox,
      ) {
      dsu_union(parent, sizes, a, b)
    }
  }
  for key, entries in by_layer {
    let index = indexes[key]
    for entry in entries {
      for nb in index.query(entry.1, pad=1.0e-4) {
        if nb > entry.0 {
          join(entry.0, nb)
        }
      }
    }
  }
  for rule in rules {
    let vk = (rule.via_layer, rule.via_datatype)
    let vias = by_layer.get(vk).unwrap_or([])
    for
      key in [
        (rule.lower_layer, rule.lower_datatype),
        (rule.upper_layer, rule.upper_datatype),
      ] {
      guard indexes.get(key) is Some(index) else { continue }
      for entry in vias {
        for contact in index.query(entry.1, pad=1.0e-4) {
          join(entry.0, contact)
        }
      }
    }
  }
  // The viewer omits floating diffusion. Circuits retain it as internal nodes.
  let comp_nodes : Map[Int32, Array[Int32]] = Map([])
  let roots_order : Array[Int32] = []
  for ni = 0; ni < nodes.length(); ni = ni + 1 {
    let r = dsu_find(parent, ni)
    match comp_nodes.get(r) {
      Some(arr) => arr.push(ni)
      None => {
        comp_nodes[r] = [ni]
        roots_order.push(r)
      }
    }
  }
  let valid_roots : Array[Int32] = []
  for r in roots_order {
    let members = comp_nodes.get(r).unwrap_or([])
    if include_floating || members.any(fn(i) { nodes[i].orig_poly_idx >= 0 }) {
      valid_roots.push(r)
    }
  }
  // 4. Bind TEXT labels by layer & proximity
  let label_indexes : Map[Int32, SpatialIndex] = Map([])
  for layer, entries in by_layer_num {
    label_indexes[layer] = SpatialIndex::new(entries)
  }
  let comp_labels : Map[Int32, Array[String]] = Map([])
  for tx in flat.texts {
    for ni in matching_label_nodes(nodes, label_indexes, tx.layer, tx.position) {
      let r = dsu_find(parent, ni)
      match comp_labels.get(r) {
        Some(arr) => if !arr.contains(tx.text) { arr.push(tx.text) }
        None => comp_labels[r] = [tx.text]
      }
    }
  }
  // Count across how many distinct valid nets each label string appears
  let label_freq : Map[String, Int32] = Map([])
  for r in valid_roots {
    let lbls = comp_labels.get(r).unwrap_or([])
    for l in lbls {
      label_freq[l] = label_freq.get(l).unwrap_or(0) + 1
    }
  }
  // Pick primary base label (lowest frequency wins, e.g., OSC_OUT beats IN/OUT; tiebreak alphabetical)
  let base_label_by_root : Map[Int32, String] = Map([])
  let roots_by_base : Map[String, Array[Int32]] = Map([])
  let unnamed_roots : Array[Int32] = []
  let comp_bboxes : Map[Int32, BBox] = Map([])
  for r in valid_roots {
    let members = comp_nodes.get(r).unwrap_or([])
    let mut bb = nodes[members[0]].bbox
    for i = 1; i < members.length(); i = i + 1 {
      bb = bb.union(nodes[members[i]].bbox)
    }
    comp_bboxes[r] = bb
    let lbls = comp_labels.get(r).unwrap_or([])
    if lbls.is_empty() {
      unnamed_roots.push(r)
    } else {
      let sorted_lbls = lbls.copy()
      sorted_lbls.sort_by(fn(a, b) {
        let fa = label_freq.get(a).unwrap_or(999999)
        let fb = label_freq.get(b).unwrap_or(999999)
        if fa != fb {
          fa.compare(fb)
        } else {
          a.compare(b)
        }
      })
      let best = sorted_lbls[0]
      base_label_by_root[r] = best
      match roots_by_base.get(best) {
        Some(arr) => arr.push(r)
        None => roots_by_base[best] = [r]
      }
    }
  }
  let final_name_by_root : Map[Int32, String] = Map([])
  for base, group in roots_by_base {
    if group.length() == 1 {
      final_name_by_root[group[0]] = base
    } else {
      let sorted = group.copy()
      sorted.sort_by(fn(r1, r2) {
        let b1 = comp_bboxes.get(r1).unwrap()
        let b2 = comp_bboxes.get(r2).unwrap()
        if (b1.min_y - b2.min_y).abs() > 1.0e-4 {
          b1.min_y.compare(b2.min_y)
        } else {
          b1.min_x.compare(b2.min_x)
        }
      })
      for idx, r in sorted {
        final_name_by_root[r] = base + "_" + (idx + 1).to_string()
      }
    }
  }
  unnamed_roots.sort_by(fn(r1, r2) {
    let b1 = comp_bboxes.get(r1).unwrap()
    let b2 = comp_bboxes.get(r2).unwrap()
    if (b1.min_x - b2.min_x).abs() > 1.0e-4 {
      b1.min_x.compare(b2.min_x)
    } else {
      b1.min_y.compare(b2.min_y)
    }
  })
  for idx, r in unnamed_roots {
    final_name_by_root[r] = "NET_" + pad_three_digits(idx + 1)
  }
  // Build ExtractedNet drafts and sort deterministically
  let draft_nets : Array[(Int32, ExtractedNet)] = Array(
    capacity=valid_roots.length(),
  )
  for r in valid_roots {
    let members = comp_nodes.get(r).unwrap_or([])
    let pidxs : Array[Int32] = []
    let layers_seen : Map[(Int32, Int32), Bool] = Map([])
    let mut via_cnt = 0
    for ni in members {
      let nd = nodes[ni]
      layers_seen[(nd.layer, nd.datatype)] = true
      if nd.is_via {
        via_cnt = via_cnt + 1
      }
      if nd.orig_poly_idx >= 0 {
        pidxs.push(nd.orig_poly_idx)
      }
    }
    pidxs.sort_by(fn(a, b) { a.compare(b) })
    let layers : Array[(Int32, Int32)] = []
    for k, _ in layers_seen {
      layers.push(k)
    }
    layers.sort_by(fn(a, b) {
      if a.0 != b.0 {
        a.0.compare(b.0)
      } else {
        a.1.compare(b.1)
      }
    })
    let lbls = comp_labels.get(r).unwrap_or([]).copy()
    lbls.sort()
    draft_nets.push(
      (
        r,
        {
          id: 0,
          name: final_name_by_root.get(r).unwrap_or("NET"),
          labels: lbls,
          poly_indices: pidxs,
          layers,
          via_count: via_cnt,
          bbox: comp_bboxes.get(r).unwrap(),
        },
      ),
    )
  }
  draft_nets.sort_by(fn(left, right) {
    let a = left.1
    let b = right.1
    let a_named = !a.labels.is_empty()
    let b_named = !b.labels.is_empty()
    if a_named != b_named {
      if a_named {
        -1
      } else {
        1
      }
    } else if a.via_count != b.via_count {
      b.via_count.compare(a.via_count)
    } else if a.poly_indices.length() != b.poly_indices.length() {
      b.poly_indices.length().compare(a.poly_indices.length())
    } else {
      a.name.compare(b.name)
    }
  })
  let final_nets : Array[ExtractedNet] = Array(capacity=draft_nets.length())
  let node_to_net = Array::make(
    if include_floating {
      nodes.length()
    } else {
      0
    },
    -1,
  )
  for id, (root, net) in draft_nets {
    if include_floating {
      for node in comp_nodes[root] {
        node_to_net[node] = id
      }
    }
    for pidx in net.poly_indices {
      if pidx >= 0 && pidx < poly_to_net.length() {
        poly_to_net[pidx] = id
      }
    }
    final_nets.push({
      id,
      name: net.name,
      labels: net.labels,
      poly_indices: net.poly_indices,
      layers: net.layers,
      via_count: net.via_count,
      bbox: net.bbox,
    })
  }
  {
    report: {
      cell_name,
      net_count: final_nets.length(),
      nets: final_nets,
      poly_to_net,
      incomplete_diffusion,
    },
    nodes,
    node_to_net,
    label_indexes,
    indexes,
  }
}

///|
priv struct GateBasis {
  origin : PointF
  x : Double
  y : Double
}

///|
fn GateBasis::project(self : GateBasis, p : PointF) -> PointF {
  let dx = p.x - self.origin.x
  let dy = p.y - self.origin.y
  PointF::new(self.x * dx + self.y * dy, self.x * dy - self.y * dx)
}

///|
fn GateBasis::unproject(self : GateBasis, x : Double, y : Double) -> PointF {
  PointF::new(
    self.origin.x + self.x * x - self.y * y,
    self.origin.y + self.y * x + self.x * y,
  )
}

///|
/// Checks rectangles sharing an orientation, including fractional DBU pitches.
/// A missing result means this pair cannot be classified by this method.
fn oriented_channel(
  active : Array[PointF],
  poly : Array[PointF],
) -> (Array[PointF], Double, Double)? {
  guard poly.length() >= 4 else { return None }
  let origin = poly[0]
  let mut axis : PointF? = None
  for p in poly {
    let dx = p.x - origin.x
    let dy = p.y - origin.y
    let len = (dx * dx + dy * dy).sqrt()
    if len > 1.0e-6 {
      axis = Some(PointF::new(dx / len, dy / len))
      break
    }
  }
  guard axis is Some(direction) else { return None }
  let basis : GateBasis = { origin, x: direction.x, y: direction.y, }
  let ap = active.map(fn(p) { basis.project(p) })
  let pp = poly.map(fn(p) { basis.project(p) })
  guard polygon_bbox(ap) is Some(ab) && polygon_bbox(pp) is Some(pb) else {
    return None
  }
  if !is_axis_rect_pts(ap, ab) || !is_axis_rect_pts(pp, pb) {
    return None
  }
  let x0 = if ab.min_x > pb.min_x { ab.min_x } else { pb.min_x }
  let y0 = if ab.min_y > pb.min_y { ab.min_y } else { pb.min_y }
  let x1 = if ab.max_x < pb.max_x { ab.max_x } else { pb.max_x }
  let y1 = if ab.max_y < pb.max_y { ab.max_y } else { pb.max_y }
  let w = x1 - x0
  let h = y1 - y0
  if w <= 1.0e-6 || h <= 1.0e-6 {
    return Some(([], 0.0, 0.0))
  }
  let extends_x = pb.width() > w + 1.0e-6
  let extends_y = pb.height() > h + 1.0e-6
  let (width, length) = if extends_x != extends_y {
    if extends_x {
      (w, h)
    } else {
      (h, w)
    }
  } else if w >= h {
    (w, h)
  } else {
    (h, w)
  }
  Some(
    (
      [
        basis.unproject(x0, y0),
        basis.unproject(x1, y0),
        basis.unproject(x1, y1),
        basis.unproject(x0, y1),
        basis.unproject(x0, y0),
      ],
      width,
      length,
    ),
  )
}

///|
/// Derives MOS channels from orthogonal intersections and estimates channels\n/// for co-oriented rotated rectangles. Unchecked candidate pairs are counted.\n/// Classifies channels and
/// classifies each channel as `PMOS` / `NMOS` / `MOS` with physical `W`, `L`,
/// `W/L`, and area metrics.
///
/// ```mbt check
/// test {
///   let mos = @gdsii.extract_mos_gates(
///     @gdsii.sample_ring_oscillator(),
///     "RING_OSC_5_TOP",
///   )
///   inspect(mos.gate_count, content="10")
///   inspect(mos.pmos_count, content="5")
///   inspect(mos.nmos_count, content="5")
/// }
/// ```
pub fn extract_mos_gates(
  lib : GdsLibrary,
  cell_name : String,
  active_layer~ : (Int32, Int32) = (2, 0),
  poly_layer~ : (Int32, Int32) = (3, 0),
  nwell_layer~ : (Int32, Int32) = (1, 0),
) -> MosReport raise GdsError {
  let flat = flatten_cell(
    lib,
    cell_name,
    options=FlattenOptions::new(allow_dangling=true, break_cycles=true),
  )
  recognize_mos_flat(flat, cell_name, active_layer, poly_layer, nwell_layer)
}

///|
fn recognize_mos_flat(
  flat : FlattenedCell,
  cell_name : String,
  active_layer : (Int32, Int32),
  poly_layer : (Int32, Int32),
  nwell_layer : (Int32, Int32),
) -> MosReport raise GdsError {
  let active_polys : Array[Array[PointF]] = []
  let poly_polys : Array[(Array[PointF], BBox)] = []
  let nwell_polys : Array[(Array[PointF], BBox)] = []
  for p in flat.polygons {
    let key = (p.layer, p.datatype)
    if key == active_layer {
      active_polys.push(p.points)
    } else if key == poly_layer {
      if BBox::from_points(p.points) is Some(bb) {
        poly_polys.push((p.points, bb))
      }
    } else if key == nwell_layer {
      if BBox::from_points(p.points) is Some(bb) {
        nwell_polys.push((p.points, bb))
      }
    }
  }
  if active_polys.is_empty() || poly_polys.is_empty() {
    return {
      cell_name,
      gate_count: 0,
      pmos_count: 0,
      nmos_count: 0,
      gates: [],
      rotated_channel_estimates: false,
      unchecked_pairs: 0,
    }
  }
  let poly_raw = poly_polys.map(fn(x) { x.0 })
  let gate_geoms : Array[(Array[PointF], (Double, Double)?)] = boolean_and_f(
    active_polys, poly_raw,
  ).map(fn(points) { (points, None) })
  let mut unchecked_pairs = 0
  let mut rotated_channel_estimates = false
  let candidates = poly_polys.map(fn(item) {
    (item.0, item.1, try_snap_orth_points(item.0) is Some(_))
  })
  let poly_index = SpatialIndex::new(
    poly_polys.mapi(fn(i, item) { (i, item.1) }),
  )
  let nwell_index = SpatialIndex::new(
    nwell_polys.mapi(fn(i, item) { (i, item.1) }),
  )
  let has_unaligned_poly = candidates.any(fn(item) { !item.2 })
  let rotated_by_origin : Map[(Double, Double), Array[Array[PointF]]] = Map([])
  let mut candidate_tests = 0
  for active in active_polys {
    let aligned = try_snap_orth_points(active) is Some(_)
    if aligned && !has_unaligned_poly {
      continue
    }
    guard polygon_bbox(active) is Some(active_box) else { continue }
    for i in poly_index.query(active_box, pad=1.0e-4) {
      let poly = candidates[i]
      candidate_tests = candidate_tests + 1
      if candidate_tests > 1_000_000 {
        raise GdsError::InvalidGeometry(
          "MOS recognition exceeds the rotated candidate limit",
        )
      }
      if (aligned && poly.2) || !bboxes_touch_or_overlap(active_box, poly.1) {
        continue
      }
      match oriented_channel(active, poly.0) {
        Some((points, w, l)) =>
          if !points.is_empty() {
            let bb = polygon_bbox(points).unwrap()
            let key = ((bb.min_x * 1.0e6).round(), (bb.min_y * 1.0e6).round())
            let prior = match rotated_by_origin.get(key) {
              Some(channels) => channels
              None => {
                let channels : Array[Array[PointF]] = []
                rotated_by_origin[key] = channels
                channels
              }
            }
            let repeated = prior.any(fn(existing) {
              points.all(fn(p) {
                existing.any(fn(q) {
                  (p.x - q.x).abs() <= 1.0e-6 && (p.y - q.y).abs() <= 1.0e-6
                })
              })
            })
            if !repeated {
              prior.push(points)
              gate_geoms.push((points, Some((w, l))))
              rotated_channel_estimates = true
            }
          }
        None => unchecked_pairs = unchecked_pairs + 1
      }
    }
  }
  let raw_gates : Array[MosGate] = []
  for entry in gate_geoms {
    let (gp, dimensions) = entry
    guard BBox::from_points(gp) is Some(bb) else { continue }
    let area = polygon_area(gp)
    if area <= 1.0e-6 {
      continue
    }
    let center = PointF::new(
      0.5 * (bb.min_x + bb.max_x),
      0.5 * (bb.min_y + bb.max_y),
    )
    let mut in_nwell = false
    let at_center = BBox::new(center.x, center.y, center.x, center.y)
    for i in nwell_index.query(at_center) {
      let nw = nwell_polys[i]
      if nw.1.contains(center) && point_in_or_on_polygon(center, nw.0) {
        in_nwell = true
        break
      }
    }
    let kind = if nwell_polys.is_empty() {
      "MOS"
    } else if in_nwell {
      "PMOS"
    } else {
      "NMOS"
    }
    // Determine gate orientation (vertical Poly -> L = width, W = height; horizontal Poly -> L = height, W = width)
    let mut poly_vertical = false
    let mut poly_horizontal = false
    for i in poly_index.query(at_center) {
      let pp = poly_polys[i]
      if pp.1.contains(center) && point_in_or_on_polygon(center, pp.0) {
        if pp.1.min_y < bb.min_y - 1.0e-4 || pp.1.max_y > bb.max_y + 1.0e-4 {
          poly_vertical = true
        }
        if pp.1.min_x < bb.min_x - 1.0e-4 || pp.1.max_x > bb.max_x + 1.0e-4 {
          poly_horizontal = true
        }
      }
    }
    let bw = bb.width()
    let bh = bb.height()
    let (w_dbu, l_dbu) = if dimensions is Some(size) {
      size
    } else if poly_vertical && !poly_horizontal {
      (bh, bw)
    } else if poly_horizontal && !poly_vertical {
      (bw, bh)
    } else if bw >= bh {
      (bw, bh)
    } else {
      (bh, bw)
    }
    let w_over_l = if l_dbu > 1.0e-9 { w_dbu / l_dbu } else { 0.0 }
    raw_gates.push({
      id: 0,
      kind,
      width_dbu: w_dbu,
      length_dbu: l_dbu,
      w_over_l,
      area_dbu2: area,
      bbox: bb,
      points: gp,
    })
  }
  raw_gates.sort_by(fn(a, b) {
    if (a.bbox.min_x - b.bbox.min_x).abs() > 1.0e-4 {
      a.bbox.min_x.compare(b.bbox.min_x)
    } else {
      a.bbox.min_y.compare(b.bbox.min_y)
    }
  })
  let gates : Array[MosGate] = Array(capacity=raw_gates.length())
  let mut pmos_cnt = 0
  let mut nmos_cnt = 0
  for id, g in raw_gates {
    if g.kind == "PMOS" {
      pmos_cnt = pmos_cnt + 1
    } else if g.kind == "NMOS" {
      nmos_cnt = nmos_cnt + 1
    }
    gates.push({
      id,
      kind: g.kind,
      width_dbu: g.width_dbu,
      length_dbu: g.length_dbu,
      w_over_l: g.w_over_l,
      area_dbu2: g.area_dbu2,
      bbox: g.bbox,
      points: g.points,
    })
  }
  {
    cell_name,
    gate_count: gates.length(),
    pmos_count: pmos_cnt,
    nmos_count: nmos_cnt,
    gates,
    rotated_channel_estimates,
    unchecked_pairs,
  }
}
