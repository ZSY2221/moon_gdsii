///|
/// 2D affine transformation matrix `[a b tx; c d ty; 0 0 1]` in DBU space.
#derive(Debug, Eq)
pub struct Transform2D {
  a : Double
  b : Double
  tx : Double
  c : Double
  d : Double
  ty : Double
}

///|
/// Returns the identity affine transform.
pub fn Transform2D::identity() -> Transform2D {
  { a: 1.0, b: 0.0, tx: 0.0, c: 0.0, d: 1.0, ty: 0.0, }
}

///|
/// Constructs a GDSII affine transform in canonical order:
/// 1) X-axis reflection if `strans.reflection_x`
/// 2) uniform scaling by `mag` (default `1.0`)
/// 3) counter-clockwise rotation by `angle_deg` degrees (default `0.0`)
/// 4) translation to `origin`.
pub fn Transform2D::from_gds(
  strans : Strans?,
  mag : Double?,
  angle_deg : Double?,
  origin : PointF,
) -> Transform2D {
  let reflect = match strans {
    Some(s) => s.reflection_x
    None => false
  }
  let m = mag.unwrap_or(1.0)
  let deg = angle_deg.unwrap_or(0.0)
  let rad = deg * @math.PI / 180.0
  let cos_a = @math.cos(rad)
  let sin_a = @math.sin(rad)
  let sx = m
  let sy = if reflect { -m } else { m }
  {
    a: sx * cos_a,
    b: -sy * sin_a,
    tx: origin.x,
    c: sx * sin_a,
    d: sy * cos_a,
    ty: origin.y,
  }
}

///|
/// Composes `self` (outer/parent) with `child` (inner), returning `self * child`.
pub fn Transform2D::compose(
  self : Transform2D,
  child : Transform2D,
) -> Transform2D {
  {
    a: self.a * child.a + self.b * child.c,
    b: self.a * child.b + self.b * child.d,
    tx: self.a * child.tx + self.b * child.ty + self.tx,
    c: self.c * child.a + self.d * child.c,
    d: self.c * child.b + self.d * child.d,
    ty: self.c * child.tx + self.d * child.ty + self.ty,
  }
}

///|
/// Applies the affine transformation to a `PointF`.
pub fn Transform2D::apply(self : Transform2D, p : PointF) -> PointF {
  {
    x: self.a * p.x + self.b * p.y + self.tx,
    y: self.c * p.x + self.d * p.y + self.ty,
  }
}

///|
/// Directed cell hierarchy dependency graph extracted from `SREF` and `AREF` elements.
#derive(Debug, Eq)
pub struct CellDag {
  cells : Array[String]
  top_cells : Array[String]
  edges : Array[(String, String)]
  dangling_refs : Array[(String, String)]
  cycles : Array[Array[String]]
}

///|
/// Builds the cell dependency graph, detecting top cells, dangling references,
/// and cyclic reference chains via 3-color DFS.
pub fn build_cell_dag(lib : GdsLibrary) -> CellDag {
  let cell_names : Array[String] = Array(capacity=lib.cells.length())
  let defined : Map[String, Int32] = Map([])
  for i, c in lib.cells {
    cell_names.push(c.name)
    if !defined.contains(c.name) {
      defined[c.name] = i
    }
  }
  let adj : Map[String, Array[String]] = Map([])
  let referenced : Map[String, Bool] = Map([])
  let edges : Array[(String, String)] = []
  let dangling_refs : Array[(String, String)] = []
  let edge_seen : Map[(String, String), Bool] = Map([])
  let dangle_seen : Map[(String, String), Bool] = Map([])
  for cell in lib.cells {
    let list : Array[String] = match adj.get(cell.name) {
      Some(arr) => arr
      None => {
        let a : Array[String] = []
        adj[cell.name] = a
        a
      }
    }
    for elem in cell.elements {
      let target = match elem {
        Sref(s) => Some(s.sname)
        Aref(a) => Some(a.sname)
        _ => None
      }
      if target is Some(callee) {
        referenced[callee] = true
        let pair = (cell.name, callee)
        if defined.contains(callee) {
          if !edge_seen.contains(pair) {
            edge_seen[pair] = true
            edges.push(pair)
            list.push(callee)
          }
        } else if !dangle_seen.contains(pair) {
          dangle_seen[pair] = true
          dangling_refs.push(pair)
        }
      }
    }
  }
  let top_cells : Array[String] = []
  let top_seen : Map[String, Bool] = Map([])
  for cname in cell_names {
    if !referenced.contains(cname) && !top_seen.contains(cname) {
      top_seen[cname] = true
      top_cells.push(cname)
    }
  }
  // 3-color DFS: 0 = unvisited, 1 = visiting (on stack), 2 = done
  let color : Map[String, Int32] = Map([])
  let stack : Array[String] = []
  let cycles : Array[Array[String]] = []
  fn dfs(u : String) -> Unit {
    color[u] = 1
    stack.push(u)
    let neighbors = adj.get(u).unwrap_or([])
    for v in neighbors {
      let c = color.get(v).unwrap_or(0)
      if c == 1 {
        let cyc : Array[String] = []
        let mut start = false
        for s in stack {
          if s == v {
            start = true
          }
          if start {
            cyc.push(s)
          }
        }
        cyc.push(v)
        cycles.push(cyc)
      } else if c == 0 {
        dfs(v)
      }
    }
    let _ = stack.pop()
    color[u] = 2
  }
  for cname in cell_names {
    if color.get(cname).unwrap_or(0) == 0 {
      dfs(cname)
    }
  }
  { cells: cell_names, top_cells, edges, dangling_refs, cycles, }
}

///|
/// Returns the names of cells that are never referenced by any `SREF` or `AREF`.
///
/// ```mbt check
/// test {
///   let tops = @gdsii.top_cells(@gdsii.sample_sram_4x4())
///   inspect(tops.length(), content="1")
///   inspect(tops[0], content="SRAM_4X4_TOP")
/// }
/// ```
pub fn top_cells(lib : GdsLibrary) -> Array[String] {
  build_cell_dag(lib).top_cells
}

///|
/// Returns all cyclic cell reference chains found in `lib`.
pub fn find_cycles(lib : GdsLibrary) -> Array[Array[String]] {
  build_cell_dag(lib).cycles
}

///|
/// Converts a GDSII `PATH` centerline into a closed polygon contour (`PointF` array
/// with `first == last`), supporting `PATHTYPE` `0` (flush), `1` (round caps),
/// `2` (half-width extension), and `4` (custom `bgn_extn`/`end_extn`).
///
/// ```mbt check
/// test {
///   let p = @gdsii.Path::new(
///     7,
///     0,
///     [@gdsii.Point::new(0, 0), @gdsii.Point::new(100, 0)],
///     width=20,
///   )
///   let poly = @gdsii.path_to_polygon(p)
///   inspect(@gdsii.polygon_area(poly), content="2000")
/// }
/// ```
pub fn path_to_polygon(
  path : Path,
  round_segments~ : Int32 = 16,
) -> Array[PointF] {
  let half_w = path.width.abs().to_double() * 0.5
  if half_w <= 0.0 || path.points.length() < 2 {
    return []
  }
  // Deduplicate consecutive coincident points
  let pts : Array[PointF] = []
  for p in path.points {
    let pf = PointF::new(p.x.to_double(), p.y.to_double())
    if pts.is_empty() {
      pts.push(pf)
    } else {
      let last = pts[pts.length() - 1]
      if (pf.x - last.x).abs() > 1.0e-12 || (pf.y - last.y).abs() > 1.0e-12 {
        pts.push(pf)
      }
    }
  }
  if pts.length() < 2 {
    return []
  }
  let n = pts.length()
  let seg_dirs : Array[PointF] = Array(capacity=n - 1)
  let seg_norms : Array[PointF] = Array(capacity=n - 1)
  for i = 0; i < n - 1; i = i + 1 {
    let dx = pts[i + 1].x - pts[i].x
    let dy = pts[i + 1].y - pts[i].y
    let len = (dx * dx + dy * dy).sqrt()
    let ux = dx / len
    let uy = dy / len
    seg_dirs.push({ x: ux, y: uy, })
    seg_norms.push({ x: -uy, y: ux, })
  }
  let (bgn_ext, end_ext, round_caps) = match path.path_type {
    1 => (0.0, 0.0, true)
    2 => (half_w, half_w, false)
    4 =>
      (
        path.bgn_extn.unwrap_or(0).to_double(),
        path.end_extn.unwrap_or(0).to_double(),
        false,
      )
    _ => (0.0, 0.0, false)
  }
  let left_pts : Array[PointF] = []
  let right_pts : Array[PointF] = []
  let u0 = seg_dirs[0]
  let n0 = seg_norms[0]
  let p0 : PointF = {
    x: pts[0].x - bgn_ext * u0.x,
    y: pts[0].y - bgn_ext * u0.y,
  }
  left_pts.push({ x: p0.x + half_w * n0.x, y: p0.y + half_w * n0.y, })
  right_pts.push({ x: p0.x - half_w * n0.x, y: p0.y - half_w * n0.y, })
  // Interior joins
  for i = 1; i < n - 1; i = i + 1 {
    let ua = seg_dirs[i - 1]
    let na = seg_norms[i - 1]
    let ub = seg_dirs[i]
    let nb = seg_norms[i]
    let p = pts[i]
    let dot = ua.x * ub.x + ua.y * ub.y
    let denom = 1.0 + dot
    if denom >= 0.5 {
      // Miter corner within 2x half-width miter limit
      let mx = (na.x + nb.x) / denom * half_w
      let my = (na.y + nb.y) / denom * half_w
      left_pts.push({ x: p.x + mx, y: p.y + my, })
      right_pts.push({ x: p.x - mx, y: p.y - my, })
    } else {
      // Sharp reversal: bevel fallback
      left_pts.push({ x: p.x + half_w * na.x, y: p.y + half_w * na.y, })
      left_pts.push({ x: p.x + half_w * nb.x, y: p.y + half_w * nb.y, })
      right_pts.push({ x: p.x - half_w * na.x, y: p.y - half_w * na.y, })
      right_pts.push({ x: p.x - half_w * nb.x, y: p.y - half_w * nb.y, })
    }
  }
  let ul = seg_dirs[n - 2]
  let nl = seg_norms[n - 2]
  let pn : PointF = {
    x: pts[n - 1].x + end_ext * ul.x,
    y: pts[n - 1].y + end_ext * ul.y,
  }
  left_pts.push({ x: pn.x + half_w * nl.x, y: pn.y + half_w * nl.y, })
  right_pts.push({ x: pn.x - half_w * nl.x, y: pn.y - half_w * nl.y, })
  let poly : Array[PointF] = []
  for lp in left_pts {
    poly.push(lp)
  }
  if round_caps && round_segments >= 2 {
    let end_center = pts[n - 1]
    let start_ang = @math.atan2(nl.y, nl.x)
    for k = 1; k < round_segments; k = k + 1 {
      let theta = start_ang -
        @math.PI * k.to_double() / round_segments.to_double()
      poly.push({
        x: end_center.x + half_w * @math.cos(theta),
        y: end_center.y + half_w * @math.sin(theta),
      })
    }
  }
  for i = right_pts.length() - 1; i >= 0; i = i - 1 {
    poly.push(right_pts[i])
  }
  if round_caps && round_segments >= 2 {
    let start_center = pts[0]
    let start_ang = @math.atan2(-n0.y, -n0.x)
    for k = 1; k < round_segments; k = k + 1 {
      let theta = start_ang -
        @math.PI * k.to_double() / round_segments.to_double()
      poly.push({
        x: start_center.x + half_w * @math.cos(theta),
        y: start_center.y + half_w * @math.sin(theta),
      })
    }
  }
  if !poly.is_empty() {
    poly.push(poly[0])
  }
  poly
}

///|
/// Flattened polygon produced by `flatten_cell`.
#derive(Debug, Eq)
pub struct FlatPolygon {
  layer : Int32
  datatype : Int32
  points : Array[PointF]
  source_cell : String
}

///|
/// Flattened text annotation produced by `flatten_cell`.
#derive(Debug, Eq)
pub struct FlatText {
  layer : Int32
  texttype : Int32
  position : PointF
  text : String
  angle : Double
  mag : Double
}

///|
/// Configuration options for hierarchical cell flattening (`flatten_cell`).
#derive(Debug, Eq)
pub struct FlattenOptions {
  max_depth : Int32
  layer_filter : Array[(Int32, Int32)]?
  include_paths_as_polygons : Bool
  round_segments : Int32
  allow_dangling : Bool
  break_cycles : Bool
}

///|
/// Default `FlattenOptions` expanding full depth (`max_depth = -1`),
/// converting `PATH` elements to polygons, and strictly rejecting dangling refs
/// and cyclic references.
pub fn FlattenOptions::default() -> FlattenOptions {
  {
    max_depth: -1,
    layer_filter: None,
    include_paths_as_polygons: true,
    round_segments: 16,
    allow_dangling: false,
    break_cycles: false,
  }
}

///|
/// Creates `FlattenOptions` with explicit keyword overrides.
pub fn FlattenOptions::new(
  max_depth~ : Int32 = -1,
  layer_filter~ : Array[(Int32, Int32)]? = None,
  include_paths_as_polygons~ : Bool = true,
  round_segments~ : Int32 = 16,
  allow_dangling~ : Bool = false,
  break_cycles~ : Bool = false,
) -> FlattenOptions {
  {
    max_depth,
    layer_filter,
    include_paths_as_polygons,
    round_segments,
    allow_dangling,
    break_cycles,
  }
}

///|
/// Flattened layout result containing world-space polygons, text labels, and tight bbox.
#derive(Debug, Eq)
pub struct FlattenedCell {
  name : String
  polygons : Array[FlatPolygon]
  texts : Array[FlatText]
  bbox : BBox?
}

///|
fn layer_allowed(
  filter : Array[(Int32, Int32)]?,
  layer : Int32,
  datatype : Int32,
) -> Bool {
  match filter {
    None => true
    Some(list) => {
      for pair in list {
        if pair.0 == layer && pair.1 == datatype {
          return true
        }
      }
      false
    }
  }
}

///|
fn transform_points(t : Transform2D, pts : Array[Point]) -> Array[PointF] {
  let out : Array[PointF] = Array(capacity=pts.length())
  for p in pts {
    out.push(t.apply({ x: p.x.to_double(), y: p.y.to_double(), }))
  }
  out
}

///|
fn transform_points_f(t : Transform2D, pts : Array[PointF]) -> Array[PointF] {
  let out : Array[PointF] = Array(capacity=pts.length())
  for p in pts {
    out.push(t.apply(p))
  }
  out
}

///|
fn update_bbox_points(cur : BBox?, pts : Array[PointF]) -> BBox? {
  match BBox::from_points(pts) {
    None => cur
    Some(b) =>
      match cur {
        None => Some(b)
        Some(prev) => Some(prev.union(b))
      }
  }
}

///|
/// Recursively flattens `cell_name` into world-space DBU polygons and text labels,
/// resolving `SREF` and `AREF` transforms, catching cyclic references, and
/// optionally converting `PATH` centerlines to polygon outlines.
///
/// ```mbt check
/// test {
///   let leaf = @gdsii.GdsCell::new("LEAF", elements=[
///     @gdsii.Boundary(@gdsii.Boundary::rect(7, 0, 0, 0, 100, 50)),
///   ])
///   let top = @gdsii.GdsCell::new("TOP", elements=[
///     @gdsii.Sref(@gdsii.Sref::new("LEAF", @gdsii.Point::new(200, 300))),
///   ])
///   let lib = @gdsii.GdsLibrary::new("L", cells=[leaf, top])
///   let flat = @gdsii.flatten_cell(lib, "TOP")
///   inspect(flat.polygons.length(), content="1")
///   inspect(flat.bbox.unwrap().min_x, content="200")
/// }
/// ```
pub fn flatten_cell(
  lib : GdsLibrary,
  cell_name : String,
  options~ : FlattenOptions = FlattenOptions::default(),
) -> FlattenedCell raise GdsError {
  let cell_map : Map[String, GdsCell] = Map([])
  for c in lib.cells {
    if !cell_map.contains(c.name) {
      cell_map[c.name] = c
    }
  }
  if !cell_map.contains(cell_name) {
    raise GdsError::DanglingReference("<root>", cell_name)
  }
  let polygons : Array[FlatPolygon] = []
  let texts : Array[FlatText] = []
  let mut bbox : BBox? = None
  let active_stack : Array[String] = []
  let active_set : Map[String, Bool] = Map([])
  fn visit(
    cname : String,
    caller : String,
    cur_t : Transform2D,
    depth : Int32,
  ) -> Unit raise GdsError {
    if active_set.contains(cname) {
      if options.break_cycles {
        return
      }
      let cyc : Array[String] = []
      let mut copy = false
      for s in active_stack {
        if s == cname {
          copy = true
        }
        if copy {
          cyc.push(s)
        }
      }
      cyc.push(cname)
      raise GdsError::CyclicReference(cyc)
    }
    let cell = match cell_map.get(cname) {
      Some(c) => c
      None =>
        if options.allow_dangling {
          return
        } else {
          raise GdsError::DanglingReference(caller, cname)
        }
    }
    active_stack.push(cname)
    active_set[cname] = true
    for elem in cell.elements {
      match elem {
        Boundary(b) =>
          if layer_allowed(options.layer_filter, b.layer, b.datatype) {
            let pts = transform_points(cur_t, b.points)
            bbox = update_bbox_points(bbox, pts)
            polygons.push({
              layer: b.layer,
              datatype: b.datatype,
              points: pts,
              source_cell: cname,
            })
          }
        Box(bx) =>
          if layer_allowed(options.layer_filter, bx.layer, bx.boxtype) {
            let pts = transform_points(cur_t, bx.points)
            bbox = update_bbox_points(bbox, pts)
            polygons.push({
              layer: bx.layer,
              datatype: bx.boxtype,
              points: pts,
              source_cell: cname,
            })
          }
        Path(p) =>
          if options.include_paths_as_polygons &&
            layer_allowed(options.layer_filter, p.layer, p.datatype) {
            let local_poly = path_to_polygon(
              p,
              round_segments=options.round_segments,
            )
            if !local_poly.is_empty() {
              let pts = transform_points_f(cur_t, local_poly)
              bbox = update_bbox_points(bbox, pts)
              polygons.push({
                layer: p.layer,
                datatype: p.datatype,
                points: pts,
                source_cell: cname,
              })
            }
          }
        Text(t) =>
          if layer_allowed(options.layer_filter, t.layer, t.texttype) {
            let pos = cur_t.apply({
              x: t.origin.x.to_double(),
              y: t.origin.y.to_double(),
            })
            texts.push({
              layer: t.layer,
              texttype: t.texttype,
              position: pos,
              text: t.text,
              angle: t.angle.unwrap_or(0.0),
              mag: t.mag.unwrap_or(1.0),
            })
          }
        Sref(s) =>
          if options.max_depth < 0 || depth < options.max_depth {
            let child_t = Transform2D::from_gds(s.strans, s.mag, s.angle, {
              x: s.origin.x.to_double(),
              y: s.origin.y.to_double(),
            })
            visit(s.sname, cname, cur_t.compose(child_t), depth + 1)
          }
        Aref(a) =>
          if (options.max_depth < 0 || depth < options.max_depth) &&
            a.cols > 0 &&
            a.rows > 0 {
            let c_f = a.cols.to_double()
            let r_f = a.rows.to_double()
            let ox = a.origin.x.to_double()
            let oy = a.origin.y.to_double()
            let col_dx = (a.col_end.x.to_double() - ox) / c_f
            let col_dy = (a.col_end.y.to_double() - oy) / c_f
            let row_dx = (a.row_end.x.to_double() - ox) / r_f
            let row_dy = (a.row_end.y.to_double() - oy) / r_f
            for ic = 0; ic < a.cols; ic = ic + 1 {
              let ic_f = ic.to_double()
              for ir = 0; ir < a.rows; ir = ir + 1 {
                let ir_f = ir.to_double()
                let inst_origin = PointF::new(
                  ox + ic_f * col_dx + ir_f * row_dx,
                  oy + ic_f * col_dy + ir_f * row_dy,
                )
                let child_t = Transform2D::from_gds(
                  a.strans,
                  a.mag,
                  a.angle,
                  inst_origin,
                )
                visit(a.sname, cname, cur_t.compose(child_t), depth + 1)
              }
            }
          }
        Node(_) => ()
      }
    }
    let _ = active_stack.pop()
    active_set.remove(cname)
  }
  visit(cell_name, "<root>", Transform2D::identity(), 0)
  { name: cell_name, polygons, texts, bbox, }
}

///|
/// Computes the tight bounding box of a polygon vertex array.
pub fn polygon_bbox(points : Array[PointF]) -> BBox? {
  BBox::from_points(points)
}

///|
/// Computes the unsigned polygon area in DBU^2 using the Shoelace formula.
///
/// ```mbt check
/// test {
///   let pts = [
///     @gdsii.PointF::new(0.0, 0.0),
///     @gdsii.PointF::new(10.0, 0.0),
///     @gdsii.PointF::new(10.0, 5.0),
///     @gdsii.PointF::new(0.0, 5.0),
///     @gdsii.PointF::new(0.0, 0.0),
///   ]
///   inspect(@gdsii.polygon_area(pts), content="50")
/// }
/// ```
pub fn polygon_area(points : Array[PointF]) -> Double {
  let n = points.length()
  if n < 3 {
    return 0.0
  }
  let mut sum = 0.0
  for i = 0; i < n; i = i + 1 {
    let j = (i + 1) % n
    sum = sum + points[i].x * points[j].y - points[j].x * points[i].y
  }
  (sum * 0.5).abs()
}

///|
fn clip_poly_halfplane(
  pts : Array[PointF],
  inside : (PointF) -> Bool,
  intersect : (PointF, PointF) -> PointF,
) -> Array[PointF] {
  if pts.is_empty() {
    return []
  }
  let out : Array[PointF] = []
  let mut prev = pts[pts.length() - 1]
  let mut prev_in = inside(prev)
  for cur in pts {
    let cur_in = inside(cur)
    if cur_in {
      if !prev_in {
        out.push(intersect(prev, cur))
      }
      out.push(cur)
    } else if prev_in {
      out.push(intersect(prev, cur))
    }
    prev = cur
    prev_in = cur_in
  }
  out
}

///|
/// Sutherland-Hodgman clips a polygon to an axis-aligned rectangle `rect`.
fn clip_polygon_to_bbox(pts : Array[PointF], rect : BBox) -> Array[PointF] {
  if pts.length() < 3 {
    return []
  }
  // Remove closing point if identical to first for clean Sutherland-Hodgman edge loop
  let mut ring : Array[PointF] = []
  let last = pts[pts.length() - 1]
  let first = pts[0]
  let has_dup_close = pts.length() >= 4 &&
    (last.x - first.x).abs() < 1.0e-12 &&
    (last.y - first.y).abs() < 1.0e-12
  let limit = if has_dup_close { pts.length() - 1 } else { pts.length() }
  for i = 0; i < limit; i = i + 1 {
    ring.push(pts[i])
  }
  ring = clip_poly_halfplane(ring, fn(p) { p.x >= rect.min_x }, fn(a, b) {
    let t = (rect.min_x - a.x) / (b.x - a.x)
    { x: rect.min_x, y: a.y + t * (b.y - a.y), }
  })
  ring = clip_poly_halfplane(ring, fn(p) { p.x <= rect.max_x }, fn(a, b) {
    let t = (rect.max_x - a.x) / (b.x - a.x)
    { x: rect.max_x, y: a.y + t * (b.y - a.y), }
  })
  ring = clip_poly_halfplane(ring, fn(p) { p.y >= rect.min_y }, fn(a, b) {
    let t = (rect.min_y - a.y) / (b.y - a.y)
    { x: a.x + t * (b.x - a.x), y: rect.min_y, }
  })
  ring = clip_poly_halfplane(ring, fn(p) { p.y <= rect.max_y }, fn(a, b) {
    let t = (rect.max_y - a.y) / (b.y - a.y)
    { x: a.x + t * (b.x - a.x), y: rect.max_y, }
  })
  ring
}

///|
/// Per-`(layer, datatype)` area and pattern density summary for a flattened cell.
#derive(Debug, Eq)
pub struct LayerDensityStat {
  layer : Int32
  datatype : Int32
  polygon_count : Int32
  area_dbu2 : Double
  area_um2 : Double
  density_ratio : Double
  bbox : BBox?
}

///|
/// Local tile window pattern density used for CMP dishing/erosion uniformity checks.
#derive(Debug, Eq)
pub struct TileDensity {
  col : Int32
  row : Int32
  bbox : BBox
  density_ratio : Double
}

///|
/// Full chip/cell pattern density and single-layer CMP uniformity report.
#derive(Debug, Eq)
pub struct DensityReport {
  cell_name : String
  chip_bbox : BBox?
  chip_area_um2 : Double
  layers : Array[LayerDensityStat]
  cmp_layer : (Int32, Int32)?
  cmp_window_pass : Bool
  max_tile_density : Double
  min_tile_density : Double
  tiles : Array[TileDensity]
}

///|
fn clamp01(v : Double) -> Double {
  if v < 0.0 {
    0.0
  } else if v > 1.0 {
    1.0
  } else {
    v
  }
}

///|
fn select_cmp_target_layer(
  cmp_layer : (Int32, Int32)?,
  sorted_keys : Array[(Int32, Int32)],
) -> (Int32, Int32)? {
  match cmp_layer {
    Some(k) => Some(k)
    None => {
      let preferred : Array[(Int32, Int32)] = [
        (7, 0),
        (9, 0),
        (3, 0),
        (2, 0),
        (1, 0),
      ]
      for cand in preferred {
        for k in sorted_keys {
          if k == cand {
            return Some(cand)
          }
        }
      }
      if sorted_keys.is_empty() {
        None
      } else {
        Some(sorted_keys[0])
      }
    }
  }
}

///|
/// Computes deduplicated per-layer polygon areas (via single-layer `union_layer_f`),
/// chip bounding box, overall pattern density, and a `tile_cols * tile_rows`
/// single-layer CMP local tile density grid strictly in `0.0..=1.0`, checking
/// against the `20%–75%` foundry uniformity window.
///
/// ```mbt check
/// test {
///   let rep = @gdsii.analyze_density(@gdsii.sample_cmos_nand2(), "NAND2_X1")
///   inspect(rep.layers.length(), content="9")
///   inspect(rep.tiles.length(), content="16")
/// }
/// ```
pub fn analyze_density(
  lib : GdsLibrary,
  cell_name : String,
  tile_cols~ : Int32 = 4,
  tile_rows~ : Int32 = 4,
  cmp_layer~ : (Int32, Int32)? = None,
  allow_dangling~ : Bool = false,
  break_cycles~ : Bool = false,
) -> DensityReport raise GdsError {
  let flat = flatten_cell(
    lib,
    cell_name,
    options=FlattenOptions::new(allow_dangling~, break_cycles~),
  )
  let um_per_dbu = lib.meters_per_dbu * 1.0e6
  let dbu2_to_um2 = um_per_dbu * um_per_dbu
  let chip_area_dbu2 = match flat.bbox {
    Some(b) => b.area()
    None => 0.0
  }
  let chip_area_um2 = chip_area_dbu2 * dbu2_to_um2
  let layer_polys : Map[(Int32, Int32), Array[Array[PointF]]] = Map([])
  let layer_bboxes : Map[(Int32, Int32), BBox] = Map([])
  for poly in flat.polygons {
    let key = (poly.layer, poly.datatype)
    match layer_polys.get(key) {
      Some(arr) => arr.push(poly.points)
      None => layer_polys[key] = [poly.points]
    }
    if BBox::from_points(poly.points) is Some(b) {
      let merged_bb = match layer_bboxes.get(key) {
        Some(prev) => prev.union(b)
        None => b
      }
      layer_bboxes[key] = merged_bb
    }
  }
  let keys : Array[(Int32, Int32)] = []
  for k, _ in layer_polys {
    keys.push(k)
  }
  keys.sort_by(fn(a, b) {
    if a.0 != b.0 {
      a.0.compare(b.0)
    } else {
      a.1.compare(b.1)
    }
  })
  let merged_by_layer : Map[(Int32, Int32), Array[(Array[PointF], BBox)]] = Map([],
  )
  let layers : Array[LayerDensityStat] = Array(capacity=keys.length())
  for k in keys {
    let raw_polys = layer_polys.get(k).unwrap_or([])
    let merged = union_layer_f(raw_polys)
    let merged_with_bb : Array[(Array[PointF], BBox)] = Array(
      capacity=merged.length(),
    )
    let mut a_dbu2 = 0.0
    for mp in merged {
      a_dbu2 = a_dbu2 + polygon_area(mp)
      if BBox::from_points(mp) is Some(pb) {
        merged_with_bb.push((mp, pb))
      }
    }
    merged_by_layer[k] = merged_with_bb
    let a_um2 = a_dbu2 * dbu2_to_um2
    let ratio = if chip_area_dbu2 > 0.0 {
      clamp01(a_dbu2 / chip_area_dbu2)
    } else {
      0.0
    }
    layers.push({
      layer: k.0,
      datatype: k.1,
      polygon_count: raw_polys.length(),
      area_dbu2: a_dbu2,
      area_um2: a_um2,
      density_ratio: ratio,
      bbox: layer_bboxes.get(k),
    })
  }
  let selected_cmp = select_cmp_target_layer(cmp_layer, keys)
  let cmp_items : Array[(Array[PointF], BBox)] = match selected_cmp {
    Some(k) => merged_by_layer.get(k).unwrap_or([])
    None => []
  }
  let tiles : Array[TileDensity] = []
  let mut max_tile = 0.0
  let mut min_tile = 0.0
  if flat.bbox is Some(cb) &&
    chip_area_dbu2 > 0.0 &&
    tile_cols > 0 &&
    tile_rows > 0 {
    let tw = cb.width() / tile_cols.to_double()
    let th = cb.height() / tile_rows.to_double()
    let tile_area = tw * th
    let mut first_tile = true
    for r = 0; r < tile_rows; r = r + 1 {
      let y0 = cb.min_y + r.to_double() * th
      let y1 = if r == tile_rows - 1 { cb.max_y } else { y0 + th }
      for c = 0; c < tile_cols; c = c + 1 {
        let x0 = cb.min_x + c.to_double() * tw
        let x1 = if c == tile_cols - 1 { cb.max_x } else { x0 + tw }
        let tbox = BBox::new(x0, y0, x1, y1)
        let mut covered = 0.0
        for item in cmp_items {
          let (pts, pb) = item
          if pb.max_x < tbox.min_x ||
            pb.min_x > tbox.max_x ||
            pb.max_y < tbox.min_y ||
            pb.min_y > tbox.max_y {
            continue
          }
          let clipped = clip_polygon_to_bbox(pts, tbox)
          covered = covered + polygon_area(clipped)
        }
        let ratio = if tile_area > 0.0 {
          clamp01(covered / tile_area)
        } else {
          0.0
        }
        if first_tile {
          max_tile = ratio
          min_tile = ratio
          first_tile = false
        } else {
          if ratio > max_tile {
            max_tile = ratio
          }
          if ratio < min_tile {
            min_tile = ratio
          }
        }
        tiles.push({ col: c, row: r, bbox: tbox, density_ratio: ratio, })
      }
    }
  }
  let cmp_window_pass = !tiles.is_empty() &&
    min_tile >= 0.20 - 1.0e-9 &&
    max_tile <= 0.75 + 1.0e-9
  {
    cell_name,
    chip_bbox: flat.bbox,
    chip_area_um2,
    layers,
    cmp_layer: selected_cmp,
    cmp_window_pass,
    max_tile_density: max_tile,
    min_tile_density: min_tile,
    tiles,
  }
}

///|
/// Returns a new `GdsLibrary` keeping only elements matching `(layer, datatype)` in `keep`
/// (preserving `SREF` and `AREF` structural references).
pub fn filter_library_layers(
  lib : GdsLibrary,
  keep : Array[(Int32, Int32)],
) -> GdsLibrary {
  let keep_set : Map[(Int32, Int32), Bool] = Map([])
  for pair in keep {
    keep_set[pair] = true
  }
  let new_cells : Array[GdsCell] = Array(capacity=lib.cells.length())
  for cell in lib.cells {
    let elems : Array[GdsElement] = []
    for e in cell.elements {
      let ok = match e {
        Boundary(b) => keep_set.contains((b.layer, b.datatype))
        Path(p) => keep_set.contains((p.layer, p.datatype))
        Text(t) => keep_set.contains((t.layer, t.texttype))
        Box(bx) => keep_set.contains((bx.layer, bx.boxtype))
        Node(nd) => keep_set.contains((nd.layer, nd.nodetype))
        Sref(_) | Aref(_) => true
      }
      if ok {
        elems.push(e)
      }
    }
    new_cells.push({
      name: cell.name,
      creation_time: cell.creation_time,
      mod_time: cell.mod_time,
      elements: elems,
    })
  }
  {
    version: lib.version,
    name: lib.name,
    mod_time: lib.mod_time,
    access_time: lib.access_time,
    user_unit_per_dbu: lib.user_unit_per_dbu,
    meters_per_dbu: lib.meters_per_dbu,
    reflibs: lib.reflibs,
    fonts: lib.fonts,
    attrtable: lib.attrtable,
    generations: lib.generations,
    cells: new_cells,
  }
}

///|
/// Converts a `FlattenedCell` (optionally clipped to `clip_bbox`) back into a
/// single-cell `GdsLibrary` ready for `encode_library` GDSII export.
pub fn clip_flattened_to_library(
  flat : FlattenedCell,
  user_unit_per_dbu : Double,
  meters_per_dbu : Double,
  lib_name~ : String = "EXPORT_LIB",
  clip_bbox~ : BBox? = None,
) -> GdsLibrary {
  let elems : Array[GdsElement] = []
  for poly in flat.polygons {
    let final_pts = match clip_bbox {
      None => poly.points
      Some(rect) => clip_polygon_to_bbox(poly.points, rect)
    }
    if final_pts.length() >= 3 {
      let int_pts : Array[Point] = Array(capacity=final_pts.length() + 1)
      for p in final_pts {
        int_pts.push({ x: p.x.round().to_int(), y: p.y.round().to_int(), })
      }
      let first = int_pts[0]
      let last = int_pts[int_pts.length() - 1]
      if first != last {
        int_pts.push(first)
      }
      elems.push(Boundary(Boundary::new(poly.layer, poly.datatype, int_pts)))
    }
  }
  for t in flat.texts {
    let keep_text = match clip_bbox {
      None => true
      Some(rect) => rect.contains(t.position)
    }
    if keep_text {
      elems.push(
        Text(
          Text::new(
            t.layer,
            t.texttype,
            {
              x: t.position.x.round().to_int(),
              y: t.position.y.round().to_int(),
            },
            t.text,
            mag=if t.mag != 1.0 { Some(t.mag) } else { None },
            angle=if t.angle != 0.0 { Some(t.angle) } else { None },
          ),
        ),
      )
    }
  }
  GdsLibrary::new(lib_name, user_unit_per_dbu~, meters_per_dbu~, cells=[
    GdsCell::new(flat.name, elements=elems),
  ])
}
