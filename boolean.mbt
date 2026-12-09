///|
/// Supported orthogonal polygon Boolean set operations.
#derive(Debug, Eq)
pub(all) enum BooleanOp {
  Union
  Intersection
  Difference
  Xor
}

///|
/// Returns true if `points` forms a non-degenerate axis-aligned (Manhattan)
/// polygon with at least 4 distinct corners after removing duplicate vertices.
pub fn is_orthogonal_polygon(points : Array[Point]) -> Bool {
  let clean : Array[Point] = []
  for p in points {
    if clean.is_empty() || clean[clean.length() - 1] != p {
      clean.push(p)
    }
  }
  if clean.length() > 1 && clean[0] == clean[clean.length() - 1] {
    let _ = clean.pop()
  }
  if clean.length() < 4 {
    return false
  }
  let n = clean.length()
  for i = 0; i < n; i = i + 1 {
    let u = clean[i]
    let v = clean[(i + 1) % n]
    if u.x != v.x && u.y != v.y {
      return false
    }
  }
  true
}

///|
/// Returns true if floating-point `points` forms an axis-aligned polygon
/// within `1.0e-6` DBU tolerance.
pub fn is_orthogonal_polygon_f(points : Array[PointF]) -> Bool {
  let clean : Array[PointF] = []
  for p in points {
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
  if clean.length() < 4 {
    return false
  }
  let n = clean.length()
  for i = 0; i < n; i = i + 1 {
    let u = clean[i]
    let v = clean[(i + 1) % n]
    if (u.x - v.x).abs() > 1.0e-6 && (u.y - v.y).abs() > 1.0e-6 {
      return false
    }
  }
  true
}

///|
fn simplify_orth_ring(raw : Array[Point]) -> Array[Point] {
  let mut cur = raw
  let mut changed = true
  while changed {
    changed = false
    let dedup : Array[Point] = []
    for p in cur {
      if dedup.is_empty() || dedup[dedup.length() - 1] != p {
        dedup.push(p)
      }
    }
    if dedup.length() > 1 && dedup[0] == dedup[dedup.length() - 1] {
      let _ = dedup.pop()
    }
    if dedup.length() != cur.length() {
      changed = true
    }
    cur = dedup
    if cur.length() < 4 {
      return []
    }
    let next_arr : Array[Point] = []
    let n = cur.length()
    for i = 0; i < n; i = i + 1 {
      let prev = cur[(i + n - 1) % n]
      let p = cur[i]
      let nxt = cur[(i + 1) % n]
      if (prev.x == p.x && p.x == nxt.x) || (prev.y == p.y && p.y == nxt.y) {
        changed = true
      } else {
        next_arr.push(p)
      }
    }
    cur = next_arr
    if cur.length() < 4 {
      return []
    }
  }
  cur
}

///|
fn normalize_orth_poly(pts : Array[Point]) -> Array[Point] raise GdsError {
  let raw : Array[Point] = []
  for p in pts {
    if raw.is_empty() || raw[raw.length() - 1] != p {
      raw.push(p)
    }
  }
  if raw.length() > 1 && raw[0] == raw[raw.length() - 1] {
    let _ = raw.pop()
  }
  if raw.length() < 3 {
    return []
  }
  let n0 = raw.length()
  for i = 0; i < n0; i = i + 1 {
    let u = raw[i]
    let v = raw[(i + 1) % n0]
    if u.x != v.x && u.y != v.y {
      raise GdsError::InvalidGeometry(
        "Non-orthogonal polygon edge in boolean operation",
      )
    }
  }
  simplify_orth_ring(raw)
}

///|
fn sort_unique_ints(vals : Array[Int32]) -> Array[Int32] {
  vals.sort_by(fn(a, b) { a.compare(b) })
  let out : Array[Int32] = []
  for v in vals {
    if out.is_empty() || v != out[out.length() - 1] {
      out.push(v)
    }
  }
  out
}

///|
fn normalize_intervals(raw : Array[(Int32, Int32)]) -> Array[(Int32, Int32)] {
  if raw.is_empty() {
    return []
  }
  raw.sort_by(fn(a, b) {
    if a.0 != b.0 {
      a.0.compare(b.0)
    } else {
      a.1.compare(b.1)
    }
  })
  let out : Array[(Int32, Int32)] = []
  for iv in raw {
    if out.is_empty() {
      out.push(iv)
    } else {
      let last_idx = out.length() - 1
      let prev = out[last_idx]
      if iv.0 <= prev.1 {
        let hi = if iv.1 > prev.1 { iv.1 } else { prev.1 }
        out[last_idx] = (prev.0, hi)
      } else {
        out.push(iv)
      }
    }
  }
  out
}

///|
fn slab_intervals_for_polys(
  polys : Array[Array[Point]],
  index : SpatialIndex,
  x0 : Int32,
  x1 : Int32,
) -> Array[(Int32, Int32)] {
  let raw : Array[(Int32, Int32)] = []
  let mid = x0.to_double() * 0.5 + x1.to_double() * 0.5
  for i in index.query(BBox::new(mid, 0.0, mid, 0.0)) {
    let poly = polys[i]
    let ys : Array[Int32] = []
    let n = poly.length()
    for i = 0; i < n; i = i + 1 {
      let u = poly[i]
      let v = poly[(i + 1) % n]
      if u.y == v.y {
        let lo = if u.x < v.x { u.x } else { v.x }
        let hi = if u.x > v.x { u.x } else { v.x }
        if lo <= x0 && hi >= x1 {
          ys.push(u.y)
        }
      }
    }
    ys.sort_by(fn(a, b) { a.compare(b) })
    let mut k = 0
    while k + 1 < ys.length() {
      if ys[k] < ys[k + 1] {
        raw.push((ys[k], ys[k + 1]))
      }
      k = k + 2
    }
  }
  normalize_intervals(raw)
}

///|
fn interval_op(
  ia : Array[(Int32, Int32)],
  ib : Array[(Int32, Int32)],
  op : BooleanOp,
) -> Array[(Int32, Int32)] {
  if ia.is_empty() && ib.is_empty() {
    return []
  }
  let coords : Array[Int32] = Array(capacity=(ia.length() + ib.length()) * 2)
  for iv in ia {
    coords.push(iv.0)
    coords.push(iv.1)
  }
  for iv in ib {
    coords.push(iv.0)
    coords.push(iv.1)
  }
  let ys = sort_unique_ints(coords)
  if ys.length() < 2 {
    return []
  }
  let raw : Array[(Int32, Int32)] = []
  let mut idx_a = 0
  let mut idx_b = 0
  for i = 0; i + 1 < ys.length(); i = i + 1 {
    let y0 = ys[i]
    let y1 = ys[i + 1]
    while idx_a < ia.length() && ia[idx_a].1 <= y0 {
      idx_a = idx_a + 1
    }
    while idx_b < ib.length() && ib[idx_b].1 <= y0 {
      idx_b = idx_b + 1
    }
    let in_a = idx_a < ia.length() && ia[idx_a].0 <= y0 && ia[idx_a].1 >= y1
    let in_b = idx_b < ib.length() && ib[idx_b].0 <= y0 && ib[idx_b].1 >= y1
    let keep = match op {
      Union => in_a || in_b
      Intersection => in_a && in_b
      Difference => in_a && !in_b
      Xor => in_a != in_b
    }
    if keep {
      raw.push((y0, y1))
    }
  }
  normalize_intervals(raw)
}

///|
priv struct DirEdge {
  u : Point
  v : Point
  dir : Int32 // 0=+X, 1=+Y, 2=-X, 3=-Y
  mut used : Bool
}

///|
fn push_edge(
  edges : Array[DirEdge],
  out_adj : Map[(Int32, Int32), Array[Int32]],
  u : Point,
  v : Point,
  dir : Int32,
) -> Unit {
  if u == v {
    return
  }
  let eidx = edges.length()
  edges.push({ u, v, dir, used: false, })
  let key = (u.x, u.y)
  match out_adj.get(key) {
    Some(arr) => arr.push(eidx)
    None => out_adj[key] = [eidx]
  }
}

///|
fn signed_area_2x(pts : Array[Point]) -> @bigint.BigInt {
  let n = pts.length()
  let mut sum = @bigint.BigInt::from_int(0)
  for i = 0; i < n; i = i + 1 {
    let a = pts[i]
    let b = pts[(i + 1) % n]
    sum = sum +
      @bigint.BigInt::from_int64(a.x.to_int64() * b.y.to_int64()) -
      @bigint.BigInt::from_int64(b.x.to_int64() * a.y.to_int64())
  }
  sum
}

///|
fn simplify_open_loop(pts : Array[Point]) -> Array[Point] {
  let n = pts.length()
  if n < 4 {
    return pts
  }
  let out : Array[Point] = []
  for i = 0; i < n; i = i + 1 {
    let prev = pts[(i + n - 1) % n]
    let cur = pts[i]
    let nxt = pts[(i + 1) % n]
    let col_x = prev.x == cur.x && cur.x == nxt.x
    let col_y = prev.y == cur.y && cur.y == nxt.y
    if !(col_x || col_y) {
      out.push(cur)
    }
  }
  out
}

///|
/// Exact half-open ray casting on doubled Int64 coordinates `(qx2, qy2)`
/// so half-integer interior sample points never hit polygon vertices or edges.
fn point2x_in_poly(qx2 : Int64, qy2 : Int64, poly : Array[Point]) -> Bool {
  let n = poly.length()
  let mut inside = false
  for i = 0; i < n; i = i + 1 {
    let u = poly[i]
    let v = poly[(i + 1) % n]
    if u.x == v.x {
      let ux2 = u.x.to_int64() * 2L
      if ux2 > qx2 {
        let uy2 = u.y.to_int64() * 2L
        let vy2 = v.y.to_int64() * 2L
        if (uy2 <= qy2 && qy2 < vy2) || (vy2 <= qy2 && qy2 < uy2) {
          inside = !inside
        }
      }
    }
  }
  inside
}

///|
fn find_min_xy_idx(pts : Array[Point]) -> Int32 {
  let mut best = 0
  for i = 1; i < pts.length(); i = i + 1 {
    if pts[i].x < pts[best].x ||
      (pts[i].x == pts[best].x && pts[i].y < pts[best].y) {
      best = i
    }
  }
  best
}

///|
fn poly_sort_key(pts : Array[Point]) -> (Int32, Int32, Int32, Int32) {
  let mut min_x = pts[0].x
  let mut min_y = pts[0].y
  let mut max_x = pts[0].x
  let mut max_y = pts[0].y
  for p in pts {
    if p.x < min_x {
      min_x = p.x
    }
    if p.y < min_y {
      min_y = p.y
    }
    if p.x > max_x {
      max_x = p.x
    }
    if p.y > max_y {
      max_y = p.y
    }
  }
  (min_x, min_y, max_x, max_y)
}

///|
fn splice_hole_into_outer(
  outer : Array[Point],
  hole : Array[Point],
  hi : Int32,
) -> Array[Point] {
  let anchor = hole[hi]
  let hn = hole.length()
  let on = outer.length()
  // Shoot -X ray from anchor to nearest downward vertical edge of outer
  let mut best_edge = -1
  let mut best_x = -2147483648
  for i = 0; i < on; i = i + 1 {
    let u = outer[i]
    let v = outer[(i + 1) % on]
    if u.x == v.x &&
      u.x < anchor.x &&
      u.y > v.y &&
      v.y <= anchor.y &&
      anchor.y <= u.y {
      if best_edge < 0 || u.x > best_x {
        best_edge = i
        best_x = u.x
      }
    }
  }
  if best_edge < 0 {
    return outer
  }
  let res : Array[Point] = Array(capacity=on + hn + 4)
  let bridge = Point::new(best_x, anchor.y)
  for i = 0; i <= best_edge; i = i + 1 {
    let pt = outer[i]
    if res.is_empty() || res[res.length() - 1] != pt {
      res.push(pt)
    }
  }
  if res.is_empty() || res[res.length() - 1] != bridge {
    res.push(bridge)
  }
  for k = 0; k <= hn; k = k + 1 {
    let pt = hole[(hi + k) % hn]
    if res.is_empty() || res[res.length() - 1] != pt {
      res.push(pt)
    }
  }
  if res.is_empty() || res[res.length() - 1] != bridge {
    res.push(bridge)
  }
  for i = best_edge + 1; i < on; i = i + 1 {
    let pt = outer[i]
    if res.is_empty() || res[res.length() - 1] != pt {
      res.push(pt)
    }
  }
  if res.length() > 1 && res[0] == res[res.length() - 1] {
    let _ = res.pop()
  }
  res
}

///|
/// Performs exact integer-DBU orthogonal polygon Boolean operations (`Union`,
/// `Intersection`, `Difference`, `Xor`) via vertical slab decomposition and
/// keyhole hole-bridging. Raises `GdsError::InvalidGeometry` on non-Manhattan edges.
///
/// ```mbt check
/// test {
///   let a = [
///     [
///       @gdsii.Point::new(0, 0),
///       @gdsii.Point::new(100, 0),
///       @gdsii.Point::new(100, 100),
///       @gdsii.Point::new(0, 100),
///       @gdsii.Point::new(0, 0),
///     ],
///   ]
///   let b = [
///     [
///       @gdsii.Point::new(50, 0),
///       @gdsii.Point::new(150, 0),
///       @gdsii.Point::new(150, 100),
///       @gdsii.Point::new(50, 100),
///       @gdsii.Point::new(50, 0),
///     ],
///   ]
///   let u = @gdsii.boolean_op(a, b, Union)
///   inspect(u.length(), content="1")
///   let pts_f = u[0].map(fn(p) {
///     @gdsii.PointF::new(p.x.to_double(), p.y.to_double())
///   })
///   inspect(@gdsii.polygon_area(pts_f), content="15000")
/// }
/// ```
pub fn boolean_op(
  a : Array[Array[Point]],
  b : Array[Array[Point]],
  op : BooleanOp,
) -> Array[Array[Point]] raise GdsError {
  let norm_a : Array[Array[Point]] = []
  for p in a {
    let np = normalize_orth_poly(p)
    if !np.is_empty() {
      norm_a.push(np)
    }
  }
  let norm_b : Array[Array[Point]] = []
  for p in b {
    let np = normalize_orth_poly(p)
    if !np.is_empty() {
      norm_b.push(np)
    }
  }
  boolean_op_normalized(norm_a, norm_b, op)
}

///|
fn slab_index(polygons : Array[Array[Point]]) -> SpatialIndex {
  SpatialIndex::new(
    polygons.mapi(fn(index, points) {
      let mut left = points[0].x
      let mut right = left
      for p in points {
        if p.x < left {
          left = p.x
        }
        if p.x > right {
          right = p.x
        }
      }
      (index, BBox::new(left.to_double(), 0.0, right.to_double(), 0.0))
    }),
  )
}

///|
fn boolean_op_normalized(
  norm_a : Array[Array[Point]],
  norm_b : Array[Array[Point]],
  op : BooleanOp,
) -> Array[Array[Point]] {
  let xs_raw : Array[Int32] = []
  for poly in norm_a {
    for pt in poly {
      xs_raw.push(pt.x)
    }
  }
  for poly in norm_b {
    for pt in poly {
      xs_raw.push(pt.x)
    }
  }
  let xs = sort_unique_ints(xs_raw)
  if xs.length() < 2 {
    return []
  }
  let index_a = slab_index(norm_a)
  let index_b = slab_index(norm_b)
  let num_slabs = xs.length() - 1
  let slabs : Array[Array[(Int32, Int32)]] = Array(capacity=num_slabs)
  for s = 0; s < num_slabs; s = s + 1 {
    let x0 = xs[s]
    let x1 = xs[s + 1]
    let ia = slab_intervals_for_polys(norm_a, index_a, x0, x1)
    let ib = slab_intervals_for_polys(norm_b, index_b, x0, x1)
    slabs.push(interval_op(ia, ib, op))
  }
  let edges : Array[DirEdge] = []
  let out_adj : Map[(Int32, Int32), Array[Int32]] = Map([])
  for s = 0; s < num_slabs; s = s + 1 {
    let x0 = xs[s]
    let x1 = xs[s + 1]
    for iv in slabs[s] {
      push_edge(edges, out_adj, Point::new(x0, iv.0), Point::new(x1, iv.0), 0)
      push_edge(edges, out_adj, Point::new(x1, iv.1), Point::new(x0, iv.1), 2)
    }
  }
  for s = 0; s < xs.length(); s = s + 1 {
    let x = xs[s]
    let left = if s > 0 { slabs[s - 1] } else { [] }
    let right = if s < num_slabs { slabs[s] } else { [] }
    for iv in interval_op(left, right, Difference) {
      push_edge(edges, out_adj, Point::new(x, iv.0), Point::new(x, iv.1), 1)
    }
    for iv in interval_op(right, left, Difference) {
      push_edge(edges, out_adj, Point::new(x, iv.1), Point::new(x, iv.0), 3)
    }
  }
  if edges.is_empty() {
    return []
  }
  // Trace directed loops preferring sharpest left turn: 90L > Straight > 90R
  let outers : Array[(Array[Point], @bigint.BigInt)] = []
  let holes : Array[(Array[Point], Int32, Point)] = []
  for start_i = 0; start_i < edges.length(); start_i = start_i + 1 {
    if edges[start_i].used {
      continue
    }
    let loop_pts : Array[Point] = []
    let mut cur_e = start_i
    let start_pt = edges[cur_e].u
    while true {
      edges[cur_e].used = true
      loop_pts.push(edges[cur_e].u)
      let next_pt = edges[cur_e].v
      if next_pt == start_pt {
        break
      }
      let cur_dir = edges[cur_e].dir
      let cands = out_adj.get((next_pt.x, next_pt.y)).unwrap_or([])
      let mut picked = -1
      let mut best_prio = 99
      for ci in cands {
        if edges[ci].used {
          continue
        }
        let d = edges[ci].dir
        let prio = if d == (cur_dir + 1) % 4 {
          0 // 90 deg left
        } else if d == cur_dir {
          1 // straight
        } else {
          2 // 90 deg right
        }
        if prio < best_prio {
          best_prio = prio
          picked = ci
        }
      }
      if picked < 0 {
        break
      }
      cur_e = picked
    }
    let simp = simplify_open_loop(loop_pts)
    if simp.length() >= 4 {
      let a2 = signed_area_2x(simp)
      if a2.compare_int(0) > 0 {
        outers.push((simp, a2))
      } else if a2.compare_int(0) < 0 {
        let hi = find_min_xy_idx(simp)
        holes.push((simp, hi, simp[hi]))
      }
    }
  }
  if outers.is_empty() {
    return []
  }
  if !holes.is_empty() {
    // Snapshot original outers for containment checks so spliced bridges never interfere
    let orig_outers : Array[(Array[Point], @bigint.BigInt)] = Array(
      capacity=outers.length(),
    )
    for o in outers {
      orig_outers.push(o)
    }
    holes.sort_by(fn(h1, h2) {
      let p1 = h1.2
      let p2 = h2.2
      if p1.x != p2.x {
        p1.x.compare(p2.x)
      } else {
        p1.y.compare(p2.y)
      }
    })
    for hole_entry in holes {
      let (hole, hi, anchor) = hole_entry
      let qx2 = anchor.x.to_int64() * 2L + 1L
      let qy2 = anchor.y.to_int64() * 2L + 1L
      let mut parent_idx = -1
      let mut parent_area = @bigint.BigInt::from_int(0)
      for oi, o in orig_outers {
        if point2x_in_poly(qx2, qy2, o.0) {
          if parent_idx < 0 || o.1 < parent_area {
            parent_idx = oi
            parent_area = o.1
          }
        }
      }
      if parent_idx >= 0 {
        let updated = splice_hole_into_outer(outers[parent_idx].0, hole, hi)
        outers[parent_idx] = (updated, outers[parent_idx].1)
      }
    }
  }
  let result : Array[Array[Point]] = Array(capacity=outers.length())
  for o in outers {
    let poly = o.0
    if poly.length() >= 4 {
      let closed = poly.copy()
      closed.push(closed[0])
      result.push(closed)
    }
  }
  result.sort_by(fn(p1, p2) {
    let k1 = poly_sort_key(p1)
    let k2 = poly_sort_key(p2)
    if k1.0 != k2.0 {
      k1.0.compare(k2.0)
    } else if k1.1 != k2.1 {
      k1.1.compare(k2.1)
    } else if k1.2 != k2.2 {
      k1.2.compare(k2.2)
    } else {
      k1.3.compare(k2.3)
    }
  })
  result
}

///|
/// Computes the Boolean union (`A ∪ B`) of orthogonal polygon sets.
pub fn boolean_or(
  a : Array[Array[Point]],
  b : Array[Array[Point]],
) -> Array[Array[Point]] raise GdsError {
  boolean_op(a, b, Union)
}

///|
/// Computes the Boolean intersection (`A ∩ B`) of orthogonal polygon sets,
/// suitable for deriving MOS transistor channels (`Active ∩ Poly`).
pub fn boolean_and(
  a : Array[Array[Point]],
  b : Array[Array[Point]],
) -> Array[Array[Point]] raise GdsError {
  boolean_op(a, b, Intersection)
}

///|
/// Computes the Boolean difference (`A \ B`) of orthogonal polygon sets,
/// suitable for splitting active diffusion regions by polysilicon gates.
pub fn boolean_sub(
  a : Array[Array[Point]],
  b : Array[Array[Point]],
) -> Array[Array[Point]] raise GdsError {
  boolean_op(a, b, Difference)
}

///|
/// Computes the Boolean symmetric difference (`A ⊕ B`) of orthogonal polygon sets.
pub fn boolean_xor(
  a : Array[Array[Point]],
  b : Array[Array[Point]],
) -> Array[Array[Point]] raise GdsError {
  boolean_op(a, b, Xor)
}

///|
/// Merges all overlapping or abutting orthogonal polygons within a single layer
/// into canonical disjoint closed polygons (preserving holes via keyholes).
pub fn union_layer(
  polys : Array[Array[Point]],
) -> Array[Array[Point]] raise GdsError {
  boolean_op(polys, [], Union)
}

///|
fn try_snap_orth_points(pts : Array[PointF]) -> Array[Point]? {
  if !is_orthogonal_polygon_f(pts) {
    return None
  }
  let out : Array[Point] = Array(capacity=pts.length())
  for p in pts {
    let rx = p.x.round()
    let ry = p.y.round()
    if !fits_int32(rx) ||
      !fits_int32(ry) ||
      (p.x - rx).abs() > 1.0e-4 ||
      (p.y - ry).abs() > 1.0e-4 {
      return None
    }
    out.push(Point::new(rx.to_int(), ry.to_int()))
  }
  Some(out)
}

///|
fn points_to_f(pts : Array[Point]) -> Array[PointF] {
  pts.map(fn(p) { PointF::new(p.x.to_double(), p.y.to_double()) })
}

///|
/// Safely merges all integer-snappable orthogonal `PointF` polygons in a layer
/// while passing through non-Manhattan or fractional-coordinate polygons unchanged.
pub fn union_layer_f(polys : Array[Array[PointF]]) -> Array[Array[PointF]] {
  let orth : Array[Array[Point]] = []
  let passthrough : Array[Array[PointF]] = []
  for p in polys {
    match try_snap_orth_points(p) {
      Some(ip) => {
        let np = simplify_orth_ring(ip)
        if !np.is_empty() {
          orth.push(np)
        }
      }
      None => passthrough.push(p)
    }
  }
  let out : Array[Array[PointF]] = []
  if !orth.is_empty() {
    for mp in boolean_op_normalized(orth, [], Union) {
      out.push(points_to_f(mp))
    }
  }
  for pt in passthrough {
    out.push(pt)
  }
  out
}

///|
/// Safely computes `A ∩ B` over integer-snappable orthogonal `PointF` polygons
/// without raising on non-Manhattan shapes.
pub fn boolean_and_f(
  a : Array[Array[PointF]],
  b : Array[Array[PointF]],
) -> Array[Array[PointF]] {
  let oa : Array[Array[Point]] = []
  for p in a {
    if try_snap_orth_points(p) is Some(ip) {
      let np = simplify_orth_ring(ip)
      if !np.is_empty() {
        oa.push(np)
      }
    }
  }
  let ob : Array[Array[Point]] = []
  for p in b {
    if try_snap_orth_points(p) is Some(ip) {
      let np = simplify_orth_ring(ip)
      if !np.is_empty() {
        ob.push(np)
      }
    }
  }
  if oa.is_empty() || ob.is_empty() {
    return []
  }
  boolean_op_normalized(oa, ob, Intersection).map(points_to_f)
}

///|
/// Safely computes `A \ B` over integer-snappable orthogonal `PointF` polygons,
/// passing through any non-Manhattan `A` shapes unchanged.
pub fn boolean_sub_f(
  a : Array[Array[PointF]],
  b : Array[Array[PointF]],
) -> Array[Array[PointF]] {
  let oa : Array[Array[Point]] = []
  let passthrough : Array[Array[PointF]] = []
  for p in a {
    match try_snap_orth_points(p) {
      Some(ip) => {
        let np = simplify_orth_ring(ip)
        if !np.is_empty() {
          oa.push(np)
        }
      }
      None => passthrough.push(p)
    }
  }
  let ob : Array[Array[Point]] = []
  for p in b {
    if try_snap_orth_points(p) is Some(ip) {
      let np = simplify_orth_ring(ip)
      if !np.is_empty() {
        ob.push(np)
      }
    }
  }
  let out : Array[Array[PointF]] = []
  if !oa.is_empty() {
    for mp in boolean_op_normalized(oa, ob, Difference) {
      out.push(points_to_f(mp))
    }
  }
  for p in passthrough {
    out.push(p)
  }
  out
}
