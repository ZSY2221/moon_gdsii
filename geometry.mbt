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
  let (cos_a, sin_a) = match deg % 360.0 {
    0.0 => (1.0, 0.0)
    90.0 | -270.0 => (0.0, 1.0)
    180.0 | -180.0 => (-1.0, 0.0)
    270.0 | -90.0 => (0.0, -1.0)
    _ => {
      let rad = deg * @math.PI / 180.0
      (@math.cos(rad), @math.sin(rad))
    }
  }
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
  let cycles : Array[Array[String]] = []
  for cname in cell_names {
    if color.contains(cname) {
      continue
    }
    // Each frame holds the next outgoing edge of an active cell.
    let pending : Array[(String, Int32)] = [(cname, 0)]
    let active_index : Map[String, Int32] = Map([])
    color[cname] = 1
    active_index[cname] = 0
    while !pending.is_empty() {
      let i = pending.length() - 1
      let (u, edge) = pending[i]
      let neighbors = adj.get(u).unwrap_or([])
      if edge >= neighbors.length() {
        let _ = pending.pop()
        active_index.remove(u)
        color[u] = 2
        continue
      }
      pending[i] = (u, edge + 1)
      let v = neighbors[edge]
      if active_index.get(v) is Some(start) {
        let cycle : Array[String] = []
        for j = start; j < pending.length(); j = j + 1 {
          cycle.push(pending[j].0)
        }
        cycle.push(v)
        cycles.push(cycle)
      } else if !color.contains(v) {
        color[v] = 1
        active_index[v] = pending.length()
        pending.push((v, 0))
      }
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
  stroke_path(path, path.width.to_double().abs(), round_segments)
}

///|
fn stroke_path(
  path : Path,
  width : Double,
  round_segments : Int32,
) -> Array[PointF] {
  let round_segments = if round_segments > 1024 { 1024 } else { round_segments }
  let half_w = width * 0.5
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
priv struct PlacedTransform {
  affine : Transform2D
  mag : Double
  angle : Double
  mirrored : Bool
}

///|
fn place_reference(
  parent : PlacedTransform,
  flags : Strans?,
  mag : Double?,
  angle : Double?,
  local_origin : PointF,
) -> PlacedTransform raise GdsError {
  let flags = flags.unwrap_or(Strans::default())
  let local_scale = mag.unwrap_or(1.0)
  let local_angle = angle.unwrap_or(0.0)
  let world_mag = if flags.abs_mag {
    local_scale
  } else {
    parent.mag * local_scale
  }
  let world_angle = if flags.abs_angle {
    local_angle
  } else if parent.mirrored {
    parent.angle - local_angle
  } else {
    parent.angle + local_angle
  }
  let origin = parent.affine.apply(local_origin)
  if !world_mag.is_finite() ||
    world_mag <= 0.0 ||
    !world_angle.is_finite() ||
    !origin.x.is_finite() ||
    !origin.y.is_finite() {
    raise GdsError::InvalidGeometry(
      "Invalid or overflowing hierarchy transform",
    )
  }
  let mirrored = parent.mirrored != flags.reflection_x
  let world_angle = world_angle % 360.0
  let affine = Transform2D::from_gds(
    Some(Strans::new(reflection_x=mirrored)),
    Some(world_mag),
    Some(world_angle),
    origin,
  )
  { affine, mag: world_mag, angle: world_angle, mirrored, }
}

///|
priv struct FlattenFrame {
  cell : GdsCell
  transform : PlacedTransform
  mut element : Int32
  mut array_instance : Int64
}

///|
priv struct FlattenWork {
  instances : Int32
  elements : Int32
  vertices : Int32
  depth : Int32
  translation_safe : Bool
}

///|
fn identity_placement() -> PlacedTransform {
  { affine: Transform2D::identity(), mag: 1.0, angle: 0.0, mirrored: false, }
}

///|
fn indexed_cells(lib : GdsLibrary) -> Map[String, GdsCell] {
  let cells : Map[String, GdsCell] = Map([])
  for cell in lib.cells {
    if !cells.contains(cell.name) {
      cells[cell.name] = cell
    }
  }
  cells
}

///|
fn array_origin(a : Aref, index : Int64) -> PointF {
  let col = index / a.rows.to_int64()
  let row = index % a.rows.to_int64()
  fn offset(start : Int32, end : Int32, count : Int32, step : Int64) -> Double {
    let delta = end.to_int64() - start.to_int64()
    if delta % count.to_int64() == 0L {
      (delta / count.to_int64() * step).to_double()
    } else {
      step.to_double() / count.to_double() * delta.to_double()
    }
  }
  PointF::new(
    a.origin.x.to_double() +
    offset(a.origin.x, a.col_end.x, a.cols, col) +
    offset(a.origin.x, a.row_end.x, a.rows, row),
    a.origin.y.to_double() +
    offset(a.origin.y, a.col_end.y, a.cols, col) +
    offset(a.origin.y, a.row_end.y, a.rows, row),
  )
}

///|
fn PlacedTransform::translation_safe(self : PlacedTransform) -> Bool {
  self.mag == 1.0 &&
  self.angle % 90.0 == 0.0 &&
  fits_int32(self.affine.tx) &&
  fits_int32(self.affine.ty) &&
  self.affine.tx == self.affine.tx.round() &&
  self.affine.ty == self.affine.ty.round()
}

///|
/// Flattens `cell_name` into world-space DBU polygons and text labels,
/// resolving `SREF` and `AREF` transforms, catching cyclic references, and
/// optionally converting PATH centerlines to polygon outlines.
/// Raises InvalidGeometry when the safety limits on depth, expanded instances,
/// elements, or vertices are exceeded.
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
  let cell_map = indexed_cells(lib)
  guard cell_map.get(cell_name) is Some(root) else {
    raise GdsError::DanglingReference("<root>", cell_name)
  }
  flatten_cell_placed(cell_map, root, options, identity_placement(), false).0
}

///|
fn flatten_cell_placed(
  cell_map : Map[String, GdsCell],
  root : GdsCell,
  options : FlattenOptions,
  placement : PlacedTransform,
  track_work : Bool,
) -> (FlattenedCell, FlattenWork) raise GdsError {
  let cell_name = root.name
  let stack : Array[FlattenFrame] = [
    { cell: root, transform: placement, element: 0, array_instance: 0L, },
  ]
  let active : Map[String, Int32] = Map([])
  active[cell_name] = 0
  let polygons : Array[FlatPolygon] = []
  let texts : Array[FlatText] = []
  let mut bbox : BBox? = None
  let instance_limit = 100_000
  let mut instances = 1
  let mut elements = 0
  let mut vertices = 0
  let mut depth = 1
  let mut translation_safe = !track_work || placement.translation_safe()
  fn emit(
    layer : Int32,
    datatype : Int32,
    pts : Array[PointF],
    source_cell : String,
  ) -> Unit raise GdsError {
    if pts.length() > 2_000_000 - vertices {
      raise GdsError::InvalidGeometry(
        "Flattened geometry exceeds 2000000 vertices",
      )
    }
    for p in pts {
      if !p.x.is_finite() || !p.y.is_finite() {
        raise GdsError::InvalidGeometry(
          "Non-finite flattened coordinates in " + source_cell,
        )
      }
    }
    vertices = vertices + pts.length()
    bbox = update_bbox_points(bbox, pts)
    polygons.push({ layer, datatype, points: pts, source_cell, })
  }
  fn follow(
    name : String,
    caller : String,
    transform : PlacedTransform,
  ) -> Unit raise GdsError {
    if active.get(name) is Some(start) {
      translation_safe = false
      if options.break_cycles {
        return
      }
      let cycle : Array[String] = []
      for i = start; i < stack.length(); i = i + 1 {
        cycle.push(stack[i].cell.name)
      }
      cycle.push(name)
      raise GdsError::CyclicReference(cycle)
    }
    guard cell_map.get(name) is Some(cell) else {
      translation_safe = false
      if options.allow_dangling {
        return
      }
      raise GdsError::DanglingReference(caller, name)
    }
    if stack.length() > 8192 {
      raise GdsError::InvalidGeometry(
        "Hierarchy exceeds depth limit of 8192 at " + name,
      )
    }
    if instances >= instance_limit {
      raise GdsError::InvalidGeometry(
        "Hierarchy exceeds 100000 expanded instances",
      )
    }
    instances = instances + 1
    if track_work {
      depth = depth.max(stack.length() + 1)
      translation_safe = translation_safe && transform.translation_safe()
    }
    active[name] = stack.length()
    stack.push({ cell, transform, element: 0, array_instance: 0L, })
  }
  while !stack.is_empty() {
    let frame = stack[stack.length() - 1]
    let cell = frame.cell
    let cname = cell.name
    if frame.element >= cell.elements.length() {
      let _ = stack.pop()
      active.remove(cname)
      continue
    }
    elements = elements + 1
    if elements > 1_000_000 {
      raise GdsError::InvalidGeometry(
        "Hierarchy exceeds 1000000 element visits",
      )
    }
    let can_descend = options.max_depth < 0 ||
      stack.length() - 1 < options.max_depth
    let placement = frame.transform
    let cur_t = placement.affine
    let elem = cell.elements[frame.element]
    if elem is Aref(a) && can_descend && a.cols > 0 && a.rows > 0 {
      let count = a.cols.to_int64() * a.rows.to_int64()
      let index = frame.array_instance
      if index == 0L && count > (instance_limit - instances).to_int64() {
        raise GdsError::InvalidGeometry(
          "AREF " + a.sname + " exceeds the remaining instance budget",
        )
      }
      frame.array_instance = index + 1L
      if frame.array_instance == count {
        frame.array_instance = 0L
        frame.element = frame.element + 1
      }
      follow(
        a.sname,
        cname,
        place_reference(
          placement,
          a.strans,
          a.mag,
          a.angle,
          array_origin(a, index),
        ),
      )
      continue
    }
    frame.element = frame.element + 1
    match elem {
      Boundary(b) =>
        if layer_allowed(options.layer_filter, b.layer, b.datatype) {
          emit(b.layer, b.datatype, transform_points(cur_t, b.points), cname)
        }
      Box(b) =>
        if layer_allowed(options.layer_filter, b.layer, b.boxtype) {
          emit(b.layer, b.boxtype, transform_points(cur_t, b.points), cname)
        }
      Path(p) =>
        if options.include_paths_as_polygons &&
          layer_allowed(options.layer_filter, p.layer, p.datatype) {
          let width = p.width.to_double().abs()
          let local_width = if p.width < 0 {
            width / placement.mag
          } else {
            width
          }
          let contour = stroke_path(p, local_width, options.round_segments)
          if !contour.is_empty() {
            emit(p.layer, p.datatype, transform_points_f(cur_t, contour), cname)
          }
        }
      Text(t) =>
        if layer_allowed(options.layer_filter, t.layer, t.texttype) {
          let world = place_reference(
            placement,
            t.strans,
            t.mag,
            t.angle,
            PointF::new(t.origin.x.to_double(), t.origin.y.to_double()),
          )
          texts.push({
            layer: t.layer,
            texttype: t.texttype,
            text: t.text,
            position: PointF::new(world.affine.tx, world.affine.ty),
            angle: world.angle,
            mag: world.mag,
          })
        }
      Sref(r) =>
        if can_descend {
          let origin = PointF::new(
            r.origin.x.to_double(),
            r.origin.y.to_double(),
          )
          follow(
            r.sname,
            cname,
            place_reference(placement, r.strans, r.mag, r.angle, origin),
          )
        }
      Aref(_) | Node(_) => ()
    }
  }
  (
    { name: cell_name, polygons, texts, bbox, },
    { instances, elements, vertices, depth, translation_safe, },
  )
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
  signed_polygon_area(points).abs()
}

///|
fn signed_polygon_area(points : Array[PointF]) -> Double {
  let n = points.length()
  if n < 3 {
    return 0.0
  }
  let anchor = points[0]
  let mut sum = 0.0
  let mut correction = 0.0
  for i = 1; i < n - 1; i = i + 1 {
    let a = points[i]
    let b = points[i + 1]
    let cross = (a.x - anchor.x) * (b.y - anchor.y) -
      (b.x - anchor.x) * (a.y - anchor.y)
    let next = sum + (cross - correction)
    correction = next - sum - (cross - correction)
    sum = next
  }
  sum * 0.5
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
fn check_polygon_work(polygons : Array[Array[PointF]]) -> Unit raise GdsError {
  let xs : Map[Double, Bool] = Map([])
  let mut vertices = 0L
  for polygon in polygons {
    vertices = vertices + polygon.length().to_int64()
    for point in polygon {
      xs[point.x] = true
    }
  }
  if vertices * xs.length().to_int64() > 80_000_000L {
    raise GdsError::InvalidGeometry(
      "Polygon slab analysis exceeds the work limit",
    )
  }
}

///|
priv struct CoverageEdge {
  ring : Int32
  left : PointF
  right : PointF
}

///|
fn CoverageEdge::y_at(self : CoverageEdge, x : Double) -> Double {
  let t = (x - self.left.x) / (self.right.x - self.left.x)
  self.left.y + t * (self.right.y - self.left.y)
}

///|
/// Integrates the union of even-odd vertical spans. Between vertex and edge
/// crossing X coordinates the span endpoints are linear, so midpoint integration
/// gives the area of each slab. Orthogonal layers use the integer fast path.
fn sweep_union_area(polygons : Array[Array[PointF]]) -> Double raise GdsError {
  if polygons.length() <= 1 {
    return if polygons.is_empty() { 0.0 } else { polygon_area(polygons[0]) }
  }
  let edges : Array[CoverageEdge] = []
  let xs : Array[Double] = []
  for ring, points in polygons {
    if points.length() < 3 {
      continue
    }
    for i, a in points {
      let b = points[(i + 1) % points.length()]
      if a.x != b.x {
        let (left, right) = if a.x < b.x { (a, b) } else { (b, a) }
        edges.push({ ring, left, right, })
        xs.push(left.x)
        xs.push(right.x)
      }
    }
  }
  if edges.length() > 4096 {
    raise GdsError::InvalidGeometry(
      "Non-orthogonal union exceeds 4096 sweep edges",
    )
  }
  edges.sort_by(fn(a, b) { a.left.x.compare(b.left.x) })
  for i, a in edges {
    for j = i + 1; j < edges.length(); j = j + 1 {
      let b = edges[j]
      let lo = b.left.x
      let hi = if a.right.x < b.right.x { a.right.x } else { b.right.x }
      if lo >= a.right.x {
        break
      }
      let d0 = a.y_at(lo) - b.y_at(lo)
      let d1 = a.y_at(hi) - b.y_at(hi)
      if (d0 < 0.0 && d1 > 0.0) || (d0 > 0.0 && d1 < 0.0) {
        xs.push(lo + (hi - lo) * (d0 / (d0 - d1)))
        if xs.length().to_int64() * edges.length().to_int64() > 20_000_000L {
          raise GdsError::InvalidGeometry(
            "Non-orthogonal union exceeds the intersection work limit",
          )
        }
      }
    }
  }
  xs.sort_by(fn(a, b) { a.compare(b) })
  let mut area = 0.0
  for i = 1; i < xs.length(); i = i + 1 {
    let lo = xs[i - 1]
    let width = xs[i] - lo
    if width <= 0.0 {
      continue
    }
    let mid = lo + width * 0.5
    let crossings : Map[Int32, Array[Double]] = Map([])
    for edge in edges {
      if mid >= edge.left.x && mid < edge.right.x {
        let y = edge.y_at(mid)
        match crossings.get(edge.ring) {
          Some(values) => values.push(y)
          None => crossings[edge.ring] = [y]
        }
      }
    }
    let spans : Array[(Double, Double)] = []
    for _, values in crossings {
      values.sort_by(fn(a, b) { a.compare(b) })
      for j = 0; j + 1 < values.length(); j = j + 2 {
        spans.push((values[j], values[j + 1]))
      }
    }
    spans.sort_by(fn(a, b) { a.0.compare(b.0) })
    if spans.is_empty() {
      continue
    }
    let mut end = spans[0].0
    let mut height = 0.0
    for span in spans {
      if span.1 > end {
        let start = if span.0 > end { span.0 } else { end }
        height = height + (span.1 - start)
        end = span.1
      }
    }
    area = area + width * height
  }
  area
}

///|
fn coverage_area(
  polygons : Array[Array[PointF]],
  needs_sweep : Bool,
) -> Double raise GdsError {
  if needs_sweep {
    return sweep_union_area(polygons)
  }
  let mut area = 0.0
  for polygon in polygons {
    area = area + polygon_area(polygon)
  }
  area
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
/// Computes union areas per layer using integer Boolean operations and a\n/// floating-point sweep for polygons that cannot be snapped to integer DBU,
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
  if tile_cols > 0 &&
    tile_rows > 0 &&
    tile_cols.to_int64() * tile_rows.to_int64() > 4096L {
    raise GdsError::InvalidGeometry("CMP grid exceeds 4096 tiles")
  }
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
  let merged_by_layer : Map[
    (Int32, Int32),
    (Array[(Array[PointF], BBox)], Bool),
  ] = Map([])
  let layers : Array[LayerDensityStat] = Array(capacity=keys.length())
  for k in keys {
    let raw_polys = layer_polys.get(k).unwrap_or([])
    check_polygon_work(raw_polys)
    let needs_sweep = raw_polys.any(fn(points) {
      try_snap_orth_points(points) is None
    })
    let merged = union_layer_f(raw_polys)
    let merged_with_bb : Array[(Array[PointF], BBox)] = Array(
      capacity=merged.length(),
    )
    let a_dbu2 = coverage_area(merged, needs_sweep)
    for mp in merged {
      if BBox::from_points(mp) is Some(pb) {
        merged_with_bb.push((mp, pb))
      }
    }
    merged_by_layer[k] = (merged_with_bb, needs_sweep)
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
  let (cmp_items, needs_sweep) = match selected_cmp {
    Some(k) => merged_by_layer.get(k).unwrap_or(([], false))
    None => ([], false)
  }
  let mut cmp_vertices = 0L
  for item in cmp_items {
    cmp_vertices = cmp_vertices + item.0.length().to_int64()
  }
  if tile_cols > 0 &&
    tile_rows > 0 &&
    cmp_vertices * tile_cols.to_int64() * tile_rows.to_int64() > 30_000_000L {
    raise GdsError::InvalidGeometry("CMP clipping exceeds the tile work limit")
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
        let clipped_polygons : Array[Array[PointF]] = []
        for item in cmp_items {
          let (pts, pb) = item
          if pb.max_x < tbox.min_x ||
            pb.min_x > tbox.max_x ||
            pb.max_y < tbox.min_y ||
            pb.min_y > tbox.max_y {
            continue
          }
          let clipped = clip_polygon_to_bbox(pts, tbox)
          if clipped.length() >= 3 {
            clipped_polygons.push(clipped)
          }
        }
        let covered = coverage_area(clipped_polygons, needs_sweep)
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
fn fits_int32(value : Double) -> Bool {
  value >= -2147483648.0 && value <= 2147483647.0
}

///|
fn export_point(point : PointF) -> Point raise GdsError {
  let x = point.x.round()
  let y = point.y.round()
  if !fits_int32(x) || !fits_int32(y) {
    raise GdsError::InvalidGeometry(
      "Flattened coordinate is outside the GDSII INT4 range",
    )
  }
  Point::new(x.to_int(), y.to_int())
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
) -> GdsLibrary raise GdsError {
  let elems : Array[GdsElement] = []
  for poly in flat.polygons {
    let final_pts = match clip_bbox {
      None => poly.points
      Some(rect) => clip_polygon_to_bbox(poly.points, rect)
    }
    if final_pts.length() >= 3 {
      let int_pts : Array[Point] = Array(capacity=final_pts.length() + 1)
      for p in final_pts {
        let point = export_point(p)
        if int_pts.is_empty() || int_pts[int_pts.length() - 1] != point {
          int_pts.push(point)
        }
      }
      if int_pts.length() < 3 {
        continue
      }
      let first = int_pts[0]
      let last = int_pts[int_pts.length() - 1]
      if first != last {
        int_pts.push(first)
      }
      if int_pts.length() >= 4 && !signed_area_2x(int_pts).is_zero() {
        elems.push(Boundary(Boundary::new(poly.layer, poly.datatype, int_pts)))
      }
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
            export_point(t.position),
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
