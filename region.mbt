///|
/// A filled polygon with an exterior and zero or more holes, in DBU.
/// Inputs may use either winding and may repeat the first vertex.
#derive(Debug, Eq)
pub struct Region {
  outer : Array[PointF]
  holes : Array[Array[PointF]]
}

///|
pub fn Region::new(
  outer : Array[PointF],
  holes~ : Array[Array[PointF]] = [],
) -> Region {
  { outer, holes, }
}

///|
pub fn Region::area(self : Region) -> Double {
  let mut area = polygon_area(self.outer)
  for hole in self.holes {
    area = area - polygon_area(hole)
  }
  area
}

///|
priv struct RegionGrid {
  precision : Double
  phase : PointF
}

///|
fn align_axis(value : Double, precision : Double) -> Double raise GdsError {
  let scaled = value / precision
  // Rebasing still works when the global lattice index exceeds Double's
  // integer precision. Only align axes whose index fits exactly.
  if scaled.abs() < 4.5e15 {
    let snapped = scaled.round() * precision
    if !snapped.is_finite() {
      raise GdsError::InvalidGeometry(
        "Boolean lattice is outside finite world coordinates",
      )
    }
    snapped
  } else {
    value
  }
}

///|
fn RegionGrid::key(self : RegionGrid, p : PointF) -> (Int64, Int64) {
  let x = ((p.x - self.phase.x) / self.precision + 0.5).floor()
  let y = ((p.y - self.phase.y) / self.precision + 0.5).floor()
  (x.to_int64(), y.to_int64())
}

///|
fn RegionGrid::point(self : RegionGrid, key : (Int64, Int64)) -> PointF {
  PointF::new(
    self.phase.x + key.0.to_double() * self.precision,
    self.phase.y + key.1.to_double() * self.precision,
  )
}

///|
fn segment_bounds(a : PointF, b : PointF) -> BBox {
  BBox::new(
    if a.x < b.x {
      a.x
    } else {
      b.x
    },
    if a.y < b.y {
      a.y
    } else {
      b.y
    },
    if a.x > b.x {
      a.x
    } else {
      b.x
    },
    if a.y > b.y {
      a.y
    } else {
      b.y
    },
  )
}

///|
fn point_delta(a : PointF, b : PointF) -> PointF {
  PointF::new(a.x - b.x, a.y - b.y)
}

///|
fn point_step(p : PointF, direction : PointF, t : Double) -> PointF {
  PointF::new(p.x + direction.x * t, p.y + direction.y * t)
}

///|
fn translated_ring(ring : Array[PointF], offset : PointF) -> Array[PointF] {
  ring.map(fn(p) { PointF::new(p.x + offset.x, p.y + offset.y) })
}

///|
fn translated_regions(
  regions : Array[Region],
  offset : PointF,
) -> Array[Region] {
  if offset.x == 0.0 && offset.y == 0.0 {
    regions
  } else {
    regions.map(fn(region) {
      Region::new(
        translated_ring(region.outer, offset),
        holes=region.holes.map(fn(ring) { translated_ring(ring, offset) }),
      )
    })
  }
}

///|
fn restore_region_origin(
  regions : Array[Region],
  origin : PointF,
) -> Array[Region] raise GdsError {
  let world = translated_regions(regions, origin)
  for region in world {
    for ring in [region.outer, ..region.holes] {
      for i, point in ring {
        if !point.x.is_finite() ||
          !point.y.is_finite() ||
          (i > 0 && point == ring[i - 1]) {
          raise GdsError::InvalidGeometry(
            "Boolean contour exceeds world-coordinate precision",
          )
        }
      }
    }
  }
  world
}

///|
fn cross_f(a : PointF, b : PointF) -> Double {
  a.x * b.y - a.y * b.x
}

///|
fn unit_f(v : PointF) -> PointF {
  let scale = if v.x.abs() > v.y.abs() { v.x.abs() } else { v.y.abs() }
  let x = v.x / scale
  let y = v.y / scale
  let length = (x * x + y * y).sqrt()
  PointF::new(x / length, y / length)
}

///|
priv struct EdgeCut {
  t : Double
  key : (Int64, Int64)
}

///|
priv struct RegionSegment {
  from : PointF
  to : PointF
  direction : PointF
  cuts : Array[EdgeCut]
}

///|
fn add_projected_cut(
  segment : RegionSegment,
  p : PointF,
  grid : RegionGrid,
) -> Unit {
  let v = segment.direction
  let t = if v.x.abs() >= v.y.abs() {
    (p.x - segment.from.x) / v.x
  } else {
    (p.y - segment.from.y) / v.y
  }
  if t > 0.0 && t < 1.0 {
    segment.cuts.push({ t, key: grid.key(p), })
  }
}

///|
fn segment_parameter_tolerance(
  direction : PointF,
  precision : Double,
) -> Double {
  // Avoid an edge-length-proportional tolerance on very long DBU edges.
  let tolerance = 0.125 * precision / (direction.x.abs() + direction.y.abs())
  if tolerance > 1.0e-12 {
    1.0e-12
  } else if tolerance < 2.0e-16 {
    2.0e-16
  } else {
    tolerance
  }
}

///|
fn split_at_intersection(
  a : RegionSegment,
  b : RegionSegment,
  grid : RegionGrid,
) -> Unit {
  let v = a.direction
  let w = b.direction
  let between = point_delta(b.from, a.from)
  let cross = cross_f(v, w)
  let roundoff = ((v.x * w.y).abs() + (v.y * w.x).abs()) * 4.0e-15
  if cross.abs() <= roundoff {
    if cross_f(between, v).abs() <=
      grid.precision * 1.0e-5 * (v.x.abs() + v.y.abs()) {
      add_projected_cut(a, b.from, grid)
      add_projected_cut(a, b.to, grid)
      add_projected_cut(b, a.from, grid)
      add_projected_cut(b, a.to, grid)
    }
    return
  }
  let t = cross_f(between, w) / cross
  let u = cross_f(between, v) / cross
  let ta = segment_parameter_tolerance(v, grid.precision)
  let tb = segment_parameter_tolerance(w, grid.precision)
  if t >= -ta && t <= 1.0 + ta && u >= -tb && u <= 1.0 + tb {
    let key = if t <= ta {
      grid.key(a.from)
    } else if t >= 1.0 - ta {
      grid.key(a.to)
    } else if u <= tb {
      grid.key(b.from)
    } else if u >= 1.0 - tb {
      grid.key(b.to)
    } else {
      grid.key(point_step(a.from, v, t))
    }
    if t > ta && t < 1.0 - ta {
      a.cuts.push({ t, key, })
    }
    if u > tb && u < 1.0 - tb {
      b.cuts.push({ t: u, key, })
    }
  }
}

///|
fn positive_limit(value : Double, slope : Double, tolerance : Double) -> Bool {
  if value.abs() <= tolerance {
    slope > 0.0
  } else {
    value > 0.0
  }
}

///|
/// Even-odd ray casting on the infinitesimal side of a boundary midpoint.
fn inside_limit(
  rings : Array[Array[PointF]],
  p : PointF,
  normal : PointF,
  tolerance : Double,
) -> Bool {
  let mut inside = false
  for ring in rings {
    for i, a in ring {
      let b = ring[(i + 1) % ring.length()]
      let a_above = positive_limit(a.y - p.y, -normal.y, tolerance)
      let b_above = positive_limit(b.y - p.y, -normal.y, tolerance)
      if a_above != b_above {
        let edge = point_delta(b, a)
        let area = cross_f(edge, point_delta(p, a))
        let area_tol = (edge.x.abs() + edge.y.abs()) * tolerance
        let slope = cross_f(edge, normal)
        let crosses = if b_above {
          positive_limit(area, slope, area_tol)
        } else {
          positive_limit(-area, -slope, area_tol)
        }
        if crosses {
          inside = !inside
        }
      }
    }
  }
  inside
}

///|
fn apply_boolean(a : Bool, b : Bool, op : BooleanOp) -> Bool {
  match op {
    Union => a || b
    Intersection => a && b
    Difference => a && !b
    Xor => a != b
  }
}

///|
priv struct RegionBoundary {
  from : (Int64, Int64)
  to : (Int64, Int64)
  mut visited : Bool
}

///|
fn vertex_direction(from : (Int64, Int64), to : (Int64, Int64)) -> PointF {
  PointF::new((to.0 - from.0).to_double(), (to.1 - from.1).to_double())
}

///|
fn assemble_regions(
  edges : Array[RegionBoundary],
  grid : RegionGrid,
) -> Array[Region] raise GdsError {
  let outgoing : Map[(Int64, Int64), Array[Int32]] = Map([])
  for i, edge in edges {
    match outgoing.get(edge.from) {
      Some(row) => row.push(i)
      None => outgoing[edge.from] = [i]
    }
  }
  let components : Array[Region] = []
  let holes : Array[Array[PointF]] = []
  for i, first in edges {
    if first.visited {
      continue
    }
    let ring : Array[PointF] = []
    let mut now = i
    while true {
      let edge = edges[now]
      ring.push(grid.point(edge.from))
      edge.visited = true
      if edge.to == first.from {
        ring.push(ring[0])
        break
      }
      let v = vertex_direction(edge.from, edge.to)
      let mut best = -1
      let mut angle = -4.0
      for j in outgoing.get(edge.to).unwrap_or([]) {
        let next = edges[j]
        if next.visited {
          continue
        }
        let w = vertex_direction(next.from, next.to)
        let turn = @math.atan2(cross_f(v, w), v.x * w.x + v.y * w.y)
        if turn > angle {
          angle = turn
          best = j
        }
      }
      if best < 0 {
        raise GdsError::InvalidGeometry(
          "Boolean contour did not close at the requested precision",
        )
      }
      now = best
    }
    let signed = signed_polygon_area(ring)
    if signed > 0.0 {
      components.push(Region::new(ring))
    } else if signed < 0.0 {
      holes.push(ring)
    }
  }
  let boxes = components.map(fn(region) { polygon_bbox(region.outer).unwrap() })
  let areas = components.map(fn(region) { polygon_area(region.outer) })
  let index = SpatialIndex::new(boxes.mapi(fn(i, box) { (i, box) }))
  for hole in holes {
    let bounds = polygon_bbox(hole).unwrap()
    let mut parent = -1
    for i in index.query(bounds) {
      let bb = boxes[i]
      if (parent < 0 || areas[i] < areas[parent]) &&
        bb.min_x <= bounds.min_x &&
        bb.min_y <= bounds.min_y &&
        bb.max_x >= bounds.max_x &&
        bb.max_y >= bounds.max_y &&
        point_in_or_on_polygon(hole[0], components[i].outer) {
        parent = i
      }
    }
    if parent < 0 {
      raise GdsError::InvalidGeometry("Boolean hole has no containing exterior")
    }
    components[parent].holes.push(hole)
  }
  components
}

///|
fn adjacent_grid_terminal(
  degrees : Map[(Int64, Int64), Int32],
  from : (Int64, Int64),
  degree : Int32,
) -> (Int64, Int64)? {
  let mut found = None
  for dx = -1L; dx <= 1L; dx = dx + 1L {
    for dy = -1L; dy <= 1L; dy = dy + 1L {
      let candidate = (from.0 + dx, from.1 + dy)
      if degrees.get(candidate) == Some(degree) {
        if found is Some(_) {
          return None
        }
        found = Some(candidate)
      }
    }
  }
  found
}

///|
/// Resolve a single-cell gap only when each terminal has exactly one
/// possible opposite terminal within its eight neighbors. Leave ambiguous
/// or larger gaps as geometry errors.
fn close_grid_gaps(edges : Array[RegionBoundary]) -> Bool {
  let degrees : Map[(Int64, Int64), Int32] = Map([])
  for edge in edges {
    degrees[edge.from] = degrees.get(edge.from).unwrap_or(0) + 1
    degrees[edge.to] = degrees.get(edge.to).unwrap_or(0) - 1
  }
  let repairs : Array[RegionBoundary] = []
  for from, degree in degrees {
    if degree < 0 {
      if degree != -1 {
        return false
      }
      guard adjacent_grid_terminal(degrees, from, 1) is Some(to) else {
        return false
      }
      if adjacent_grid_terminal(degrees, to, -1) != Some(from) {
        return false
      }
      repairs.push({ from, to, visited: false, })
    } else if degree > 1 {
      return false
    }
  }
  if repairs.is_empty() {
    return false
  }
  let zero = (0L, 0L)
  let spans = edges.map(fn(edge) {
    (vertex_direction(zero, edge.from), vertex_direction(zero, edge.to))
  })
  let index = SpatialIndex::new(
    spans.mapi(fn(i, span) { (i, segment_bounds(span.0, span.1)) }),
  )
  for repair in repairs {
    let a = vertex_direction(zero, repair.from)
    let b = vertex_direction(zero, repair.to)
    for i in index.query(segment_bounds(a, b)) {
      let (c, d) = spans[i]
      if segments_strictly_cross(a, b, c, d) {
        return false
      }
    }
  }
  for edge in edges {
    edge.visited = false
  }
  for repair in repairs {
    edges.push(repair)
  }
  true
}

///|
/// Computes a Boolean on filled regions with arbitrary straight edges. Uses an
/// even-odd fill within each input region, union within each operand, and
/// snaps input and output vertices to the requested DBU lattice. For coordinates
/// whose grid indices exceed Double's integer precision, uses a local lattice.
pub fn region_boolean(
  a : Array[Region],
  b : Array[Region],
  op : BooleanOp,
  precision~ : Double = 1.0e-6,
) -> Array[Region] raise GdsError {
  if !precision.is_finite() || precision <= 0.0 {
    raise GdsError::InvalidGeometry(
      "Boolean precision must be positive and finite",
    )
  }
  let mut bounds : BBox? = None
  for operand in [a, b] {
    for region in operand {
      for ring in [region.outer, ..region.holes] {
        if ring.length() < 3 ||
          ring.any(fn(p) { !p.x.is_finite() || !p.y.is_finite() }) {
          raise GdsError::InvalidGeometry(
            "Boolean rings require at least three finite vertices",
          )
        }
        let box = polygon_bbox(ring).unwrap()
        bounds = Some(
          match bounds {
            Some(previous) => previous.union(box)
            None => box
          },
        )
      }
    }
  }
  guard bounds is Some(box) else { return [] }
  if box.width() / precision > 4.5e15 || box.height() / precision > 4.5e15 {
    raise GdsError::InvalidGeometry(
      "Boolean coordinate span exceeds precision grid",
    )
  }
  // Classification and loop assembly use local coordinates. Subtracting
  // the layout origin prevents world position from setting the ray tolerance.
  let origin = PointF::new(box.min_x, box.min_y)
  let shift = PointF::new(-origin.x, -origin.y)
  let grid : RegionGrid = {
    precision,
    phase: PointF::new(
      align_axis(origin.x, precision) - origin.x,
      align_axis(origin.y, precision) - origin.y,
    ),
  }
  let segments : Array[RegionSegment] = []
  let edge_boxes : Array[(Int32, BBox)] = []
  let kernel : RegionGrid = { precision: 1.0, phase: PointF::new(0.0, 0.0), }
  let regions : Array[Array[Array[PointF]]] = []
  let region_boxes : Array[(Int32, BBox)] = []
  for operand in [a, b] {
    for region in translated_regions(operand, shift) {
      let rings = [region.outer, ..region.holes].map(fn(ring) {
        ring.map(fn(p) { kernel.point(grid.key(p)) })
      })
      regions.push(rings)
      region_boxes.push((regions.length() - 1, polygon_bbox(rings[0]).unwrap()))
      for ring in rings {
        for i, from in ring {
          let to = ring[(i + 1) % ring.length()]
          let k0 = kernel.key(from)
          let k1 = kernel.key(to)
          if k0 != k1 {
            edge_boxes.push((segments.length(), segment_bounds(from, to)))
            segments.push({
              from,
              to,
              direction: point_delta(to, from),
              cuts: [{ t: 0.0, key: k0, }, { t: 1.0, key: k1, }],
            })
          }
        }
      }
    }
  }
  if segments.length() > 200_000 {
    raise GdsError::InvalidGeometry("Boolean arrangement exceeds 200000 edges")
  }
  let edges_index = SpatialIndex::new(edge_boxes)
  let regions_index = SpatialIndex::new(region_boxes)
  let mut pair_count = 0
  for i, edge in segments {
    for j in edges_index.query(edge_boxes[i].1) {
      if j > i {
        pair_count = pair_count + 1
        if pair_count > 4_000_000 {
          raise GdsError::InvalidGeometry(
            "Boolean arrangement exceeds 4000000 edge pairs",
          )
        }
        split_at_intersection(edge, segments[j], kernel)
      }
    }
  }
  let boundaries : Array[RegionBoundary] = []
  let seen : Map[((Int64, Int64), (Int64, Int64)), Bool] = Map([])
  let mut classify_count = 0
  for edge in segments {
    edge.cuts.sort_by(fn(a, b) { a.t.compare(b.t) })
    let n = unit_f(PointF::new(-edge.direction.y, edge.direction.x))
    let reverse = PointF::new(-n.x, -n.y)
    let cut_tolerance = segment_parameter_tolerance(edge.direction, 1.0)
    for i = 1; i < edge.cuts.length(); i = i + 1 {
      let lo = edge.cuts[i - 1]
      let hi = edge.cuts[i]
      if lo.key == hi.key || hi.t - lo.t <= cut_tolerance {
        continue
      }
      let mid = point_step(edge.from, edge.direction, (lo.t + hi.t) * 0.5)
      let rounding = 1.0e-5 + (mid.x.abs() + mid.y.abs()) * 4.0e-16
      // The tolerance must never erase a grid-resolved interval elsewhere
      // in a wide layout.
      let epsilon = if rounding < 0.25 { rounding } else { 0.25 }
      let window = BBox::new(mid.x, mid.y, mid.x, mid.y)
      let mut a_l = false
      let mut a_r = false
      let mut b_l = false
      let mut b_r = false
      for j in regions_index.query(window, pad=epsilon) {
        classify_count = classify_count +
          regions[j].fold(init=0, fn(sum, ring) { sum + ring.length() })
        if classify_count > 40_000_000 {
          raise GdsError::InvalidGeometry(
            "Boolean side classification exceeded its work limit",
          )
        }
        if j < a.length() {
          a_l = a_l || inside_limit(regions[j], mid, n, epsilon)
          a_r = a_r || inside_limit(regions[j], mid, reverse, epsilon)
        } else {
          b_l = b_l || inside_limit(regions[j], mid, n, epsilon)
          b_r = b_r || inside_limit(regions[j], mid, reverse, epsilon)
        }
      }
      let left = apply_boolean(a_l, b_l, op)
      let right = apply_boolean(a_r, b_r, op)
      if left != right {
        let (from, to) = if left { (lo.key, hi.key) } else { (hi.key, lo.key) }
        if !seen.contains((from, to)) {
          seen[(from, to)] = true
          boundaries.push({ from, to, visited: false, })
        }
      }
    }
  }
  let contours = boundaries.filter(fn(edge) {
    !seen.contains((edge.to, edge.from))
  })
  let assembled = assemble_regions(contours, kernel) catch {
    InvalidGeometry(message) if message.has_prefix(
        "Boolean contour did not close",
      ) &&
      close_grid_gaps(contours) => assemble_regions(contours, kernel)
    error => raise error
  }
  let local_result = assembled.map(fn(region) {
    Region::new(
      region.outer.map(fn(p) { grid.point(kernel.key(p)) }),
      holes=region.holes.map(fn(ring) {
        ring.map(fn(p) { grid.point(kernel.key(p)) })
      }),
    )
  })
  restore_region_origin(local_result, origin)
}

///|
fn simplify_sizing_ring(
  ring : Array[PointF],
  precision : Double,
) -> Array[PointF] {
  let count = ring.length() - 1
  if count < 4 {
    return ring
  }
  let result = [ring[0]]
  let mut previous_removed = false
  for i = 1; i < count; i = i + 1 {
    let before = point_delta(ring[i], ring[i - 1])
    let after = point_delta(ring[i + 1], ring[i])
    let chord = point_delta(ring[i + 1], ring[i - 1])
    let along = before.x * after.x + before.y * after.y
    let near = cross_f(before, after).abs() <=
      0.75 * precision * @math.hypot(chord.x, chord.y)
    let remove = !previous_removed && along > 0.0 && near
    if !remove {
      result.push(ring[i])
    }
    previous_removed = remove
  }
  if result.length() < 3 {
    return ring
  }
  result.push(result[0])
  result
}

///|
fn add_offset_band(
  bands : Array[Region],
  ring : Array[PointF],
  distance : Double,
  miter_limit : Double,
) -> Unit {
  let count = ring.length() - 1
  let abs_d = distance.abs()
  let directions = Array::makei(count, fn(i) {
    unit_f(point_delta(ring[i + 1], ring[i]))
  })
  let joins : Array[(PointF, PointF)] = Array::makei(count, fn(i) {
    let current = ring[i]
    let u = directions[(i + count - 1) % count]
    let v = directions[i]
    let prev_normal = PointF::new(u.y, -u.x)
    let next_normal = PointF::new(v.y, -v.x)
    let p = point_step(current, prev_normal, distance)
    let q = point_step(current, next_normal, distance)
    let corner = cross_f(u, v)
    if corner * distance > abs_d * 1.0e-12 {
      let dot = u.x * v.x + u.y * v.y
      let scale = 1.0 + dot
      if scale >= 2.0 / (miter_limit * miter_limit) {
        let tip = PointF::new(
          current.x + (prev_normal.x + next_normal.x) * distance / scale,
          current.y + (prev_normal.y + next_normal.y) * distance / scale,
        )
        return (tip, tip)
      }
      let angle = @math.atan2(corner.abs(), dot)
      let bevel = abs_d * @math.tan(angle * 0.25)
      bands.push(
        Region::new([
          current,
          p,
          point_step(p, u, bevel),
          point_step(q, v, -bevel),
          q,
        ]),
      )
    }
    (p, q)
  })
  for i = 0; i < count; i = i + 1 {
    bands.push(
      Region::new([ring[i], ring[i + 1], joins[(i + 1) % count].0, joins[i].1]),
    )
  }
}

///|
/// Grows or shrinks a union by a signed DBU distance. Corners use miter joins,
/// limited by a square bevel at more acute corners. Overlaps are merged before
/// sizing so that seams between abutting shapes do not create new edges.
pub fn region_offset(
  input : Array[Region],
  distance : Double,
  precision~ : Double = 1.0e-6,
  miter_limit~ : Double = 2.0,
) -> Array[Region] raise GdsError {
  if !distance.is_finite() || !miter_limit.is_finite() || miter_limit < 2.0 {
    raise GdsError::InvalidGeometry(
      "Sizing requires a finite distance and miter limit >= 2",
    )
  }
  if !precision.is_finite() || precision <= 0.0 {
    raise GdsError::InvalidGeometry(
      "Boolean precision must be positive and finite",
    )
  }
  let anchor = if input.get(0) is Some(region) && region.outer.get(0) is Some(p) {
    PointF::new(align_axis(p.x, precision), align_axis(p.y, precision))
  } else {
    PointF::new(0.0, 0.0)
  }
  // Normalize the input on the same lattice as a standalone Boolean union.
  // Rebase the normalized rings for offset arithmetic, after rounding ties.
  let merged = region_boolean(input, [], Union, precision~)
  if distance.abs() < precision * 0.5 || merged.is_empty() {
    return merged
  }
  let shifted = translated_regions(merged, PointF::new(-anchor.x, -anchor.y))
  let prepared = shifted.map(fn(region) {
    Region::new(
      simplify_sizing_ring(region.outer, precision),
      holes=region.holes.map(fn(ring) { simplify_sizing_ring(ring, precision) }),
    )
  })
  let bands : Array[Region] = []
  for region in prepared {
    add_offset_band(bands, region.outer, distance, miter_limit)
    for hole in region.holes {
      add_offset_band(bands, hole, distance, miter_limit)
    }
  }
  let sized = region_boolean(
    prepared,
    bands,
    if distance > 0.0 {
      Union
    } else {
      Difference
    },
    precision~,
  )
  restore_region_origin(sized, anchor)
}

///|
/// Flattens a single process layer and applies signed sizing in world DBU.
pub fn size_layer(
  lib : GdsLibrary,
  cell : String,
  layer : (Int32, Int32),
  distance : Double,
  precision~ : Double = 1.0e-6,
) -> Array[Region] raise GdsError {
  let flat = flatten_cell(
    lib,
    cell,
    options=FlattenOptions::new(layer_filter=Some([layer])),
  )
  region_offset(
    flat.polygons.map(fn(poly) { Region::new(poly.points) }),
    distance,
    precision~,
  )
}
