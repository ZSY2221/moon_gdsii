///|
fn rect_pts(
  x0 : Int32,
  y0 : Int32,
  x1 : Int32,
  y1 : Int32,
) -> Array[@gdsii.Point] {
  [
    @gdsii.Point::new(x0, y0),
    @gdsii.Point::new(x1, y0),
    @gdsii.Point::new(x1, y1),
    @gdsii.Point::new(x0, y1),
    @gdsii.Point::new(x0, y0),
  ]
}

///|
fn total_area(polys : Array[Array[@gdsii.Point]]) -> Double {
  let mut sum = 0.0
  for poly in polys {
    let pts_f = poly.map(fn(p) {
      @gdsii.PointF::new(p.x.to_double(), p.y.to_double())
    })
    sum = sum + @gdsii.polygon_area(pts_f)
  }
  sum
}

///|
fn bool_approx(a : Double, b : Double, tol~ : Double = 1.0e-6) -> Bool {
  (a - b).abs() <= tol
}

///|
test "boolean OR, AND, SUB, XOR on overlapping rectangles" {
  let a = [rect_pts(0, 0, 100, 100)]
  let b = [rect_pts(40, 20, 140, 120)]
  // Overlap is [40..100, 20..100] = 60 * 80 = 4800
  let u = @gdsii.boolean_or(a, b)
  let inter = @gdsii.boolean_and(a, b)
  let sub = @gdsii.boolean_sub(a, b)
  let xor = @gdsii.boolean_xor(a, b)
  assert_eq(u.length(), 1)
  assert_eq(inter.length(), 1)
  assert_eq(sub.length(), 1)
  assert_eq(xor.length(), 2)
  assert_true(bool_approx(total_area(u), 15200.0))
  assert_true(bool_approx(total_area(inter), 4800.0))
  assert_true(bool_approx(total_area(sub), 5200.0))
  assert_true(bool_approx(total_area(xor), 10400.0))
  // Inclusion-Exclusion invariant: Area(A ∪ B) == Area(A) + Area(B) - Area(A ∩ B)
  assert_true(
    bool_approx(
      total_area(u),
      total_area(a) + total_area(b) - total_area(inter),
    ),
  )
  // Roundtrip XOR == Union \ Intersection
  let xor_check = @gdsii.boolean_sub(u, inter)
  assert_true(bool_approx(total_area(xor_check), total_area(xor)))
}

///|
test "union_layer merges abutting edges, T-junctions, and strips collinear vertices" {
  let p1 = rect_pts(0, 0, 100, 100)
  let p2 = rect_pts(100, 0, 200, 100) // abutting right
  let p3 = rect_pts(50, 100, 150, 200) // T-junction top
  // Polygon with redundant collinear midpoint & duplicate vertex
  let p4 = [
    @gdsii.Point::new(200, 0),
    @gdsii.Point::new(250, 0),
    @gdsii.Point::new(250, 0),
    @gdsii.Point::new(300, 0),
    @gdsii.Point::new(300, 100),
    @gdsii.Point::new(200, 100),
    @gdsii.Point::new(200, 0),
  ]
  let merged = @gdsii.union_layer([p1, p2, p3, p4])
  assert_eq(merged.length(), 1)
  // Expected area: [0..300, 0..100] = 30000 + [50..150, 100..200] = 10000 => 40000
  assert_true(bool_approx(total_area(merged), 40000.0))
  // Every output polygon is closed
  assert_eq(merged[0][0], merged[0][merged[0].length() - 1])
}

///|
test "boolean_sub produces keyhole hole, two side-by-side holes, and bullseye island" {
  // Single hole (donut): [0..100, 0..100] \ [20..80, 20..80] = 10000 - 3600 = 6400
  let outer = [rect_pts(0, 0, 100, 100)]
  let hole1 = [rect_pts(20, 20, 80, 80)]
  let donut = @gdsii.boolean_sub(outer, hole1)
  assert_eq(donut.length(), 1)
  assert_true(bool_approx(total_area(donut), 6400.0))
  // Re-feeding keyhole polygon back into boolean_or and boolean_and works seamlessly
  let re_union = @gdsii.boolean_or(donut, hole1)
  assert_eq(re_union.length(), 1)
  assert_true(bool_approx(total_area(re_union), 10000.0))
  let hole_inter = @gdsii.boolean_and(donut, hole1)
  assert_eq(hole_inter, [])

  // Two side-by-side holes: 10000 - 400 - 400 = 9200
  let two_holes = @gdsii.boolean_sub(outer, [
    rect_pts(10, 20, 30, 40),
    rect_pts(50, 30, 70, 50),
  ])
  assert_eq(two_holes.length(), 1)
  assert_true(bool_approx(total_area(two_holes), 9200.0))

  // Bullseye: donut + inner island [35..65, 35..65] (area 900) => 2 polygons, total 7300
  let island = [rect_pts(35, 35, 65, 65)]
  let bullseye = @gdsii.boolean_or(donut, island)
  assert_eq(bullseye.length(), 2)
  assert_true(bool_approx(total_area(bullseye), 7300.0))
}

///|
test "boolean splits touching checkerboard corners and handles hole touching outer notch" {
  // Checkerboard corners touching at (100, 100) split into 2 disjoint polygons
  let cb = @gdsii.union_layer([
    rect_pts(0, 0, 100, 100),
    rect_pts(100, 100, 200, 200),
  ])
  assert_eq(cb.length(), 2)
  assert_true(bool_approx(total_area(cb), 20000.0))

  // Corner cutout + diagonally touching inner hole at (100, 100)
  // [0..400, 0..400] \ ([0..100, 0..100] U [100..300, 100..300]) = 160000 - 10000 - 40000 = 110000
  let notch_and_hole = @gdsii.boolean_sub([rect_pts(0, 0, 400, 400)], [
    rect_pts(0, 0, 100, 100),
    rect_pts(100, 100, 300, 300),
  ])
  assert_true(bool_approx(total_area(notch_and_hole), 110000.0))

  // Two diagonally touching holes inside outer: 160000 - 10000 - 10000 = 140000
  let pinched_holes = @gdsii.boolean_sub([rect_pts(0, 0, 400, 400)], [
    rect_pts(100, 100, 200, 200),
    rect_pts(200, 200, 300, 300),
  ])
  assert_eq(pinched_holes.length(), 1)
  assert_true(bool_approx(total_area(pinched_holes), 140000.0))
}

///|
test "boolean handles empty sets, degenerate inputs, CW winding, and non-Manhattan errors" {
  let empty : Array[Array[@gdsii.Point]] = []
  let rect = [rect_pts(0, 0, 50, 50)]
  assert_eq(@gdsii.boolean_or(empty, empty), [])
  assert_eq(@gdsii.boolean_and(rect, empty), [])
  assert_eq(@gdsii.boolean_sub(empty, rect), [])
  assert_eq(@gdsii.boolean_xor(empty, rect), rect)
  // Degenerate <3 vertex polygon skipped safely
  let degen = [[@gdsii.Point::new(0, 0), @gdsii.Point::new(10, 0)]]
  assert_eq(@gdsii.union_layer(degen), [])
  // Clockwise winding normalizes identically to CCW
  let cw = [
    [
      @gdsii.Point::new(0, 0),
      @gdsii.Point::new(0, 50),
      @gdsii.Point::new(50, 50),
      @gdsii.Point::new(50, 0),
    ],
  ]
  assert_eq(@gdsii.union_layer(cw), rect)
  // <4 distinct orthogonal polygon returns false; collinear zero-area 4-pt & 5-pt cancel to empty
  assert_false(
    @gdsii.is_orthogonal_polygon([
      @gdsii.Point::new(0, 0),
      @gdsii.Point::new(10, 0),
      @gdsii.Point::new(10, 0),
      @gdsii.Point::new(0, 0),
    ]),
  )
  let col_zero = [
    [
      @gdsii.Point::new(0, 0),
      @gdsii.Point::new(10, 0),
      @gdsii.Point::new(20, 0),
      @gdsii.Point::new(30, 0),
      @gdsii.Point::new(0, 0),
    ],
    [
      @gdsii.Point::new(0, 10),
      @gdsii.Point::new(10, 10),
      @gdsii.Point::new(20, 10),
      @gdsii.Point::new(30, 10),
      @gdsii.Point::new(40, 10),
    ],
  ]
  assert_eq(@gdsii.union_layer(col_zero), [])
  // Two vertical holes sharing min_x=20 with different min_y, plus rectangles sorted by y/max_x/max_y
  let stacked_holes = @gdsii.boolean_sub([rect_pts(0, 0, 100, 100)], [
    rect_pts(20, 60, 80, 80),
    rect_pts(20, 20, 80, 40),
  ])
  assert_true(bool_approx(total_area(stacked_holes), 7600.0))
  let multi_sort = @gdsii.union_layer([
    rect_pts(0, 50, 30, 80),
    rect_pts(0, 0, 20, 20),
    rect_pts(0, 0, 10, 10),
  ])
  assert_eq(multi_sort.length(), 2)
  // Non-orthogonal triangle raises InvalidGeometry
  let tri = [
    [
      @gdsii.Point::new(0, 0),
      @gdsii.Point::new(50, 0),
      @gdsii.Point::new(25, 50),
      @gdsii.Point::new(0, 0),
    ],
  ]
  assert_false(@gdsii.is_orthogonal_polygon(tri[0]))
  assert_true(@gdsii.is_orthogonal_polygon(rect[0]))
  let bad_res : Result[Array[Array[@gdsii.Point]], @gdsii.GdsError] = Ok(
    @gdsii.boolean_or(tri, empty),
  ) catch {
    e => Err(e)
  }
  assert_true(bad_res is Err(@gdsii.InvalidGeometry(_)))
}

///|
test "PointF wrappers handle orthogonal + non-Manhattan passthrough without panics" {
  let r1 = [
    @gdsii.PointF::new(0.0, 0.0),
    @gdsii.PointF::new(100.0, 0.0),
    @gdsii.PointF::new(100.0, 100.0),
    @gdsii.PointF::new(0.0, 100.0),
    @gdsii.PointF::new(0.0, 0.0),
  ]
  let r2 = [
    @gdsii.PointF::new(50.0, 0.0),
    @gdsii.PointF::new(150.0, 0.0),
    @gdsii.PointF::new(150.0, 100.0),
    @gdsii.PointF::new(50.0, 100.0),
    @gdsii.PointF::new(50.0, 0.0),
  ]
  let tri = [
    @gdsii.PointF::new(200.0, 0.0),
    @gdsii.PointF::new(250.0, 0.0),
    @gdsii.PointF::new(225.0, 50.0),
    @gdsii.PointF::new(200.0, 0.0),
  ]
  let frac = [
    @gdsii.PointF::new(300.25, 0.0),
    @gdsii.PointF::new(310.25, 0.0),
    @gdsii.PointF::new(310.25, 10.0),
    @gdsii.PointF::new(300.25, 10.0),
    @gdsii.PointF::new(300.25, 0.0),
  ]
  assert_true(@gdsii.is_orthogonal_polygon_f(r1))
  assert_false(@gdsii.is_orthogonal_polygon_f(tri))
  let uf = @gdsii.union_layer_f([r1, r2, tri, frac])
  // r1 U r2 -> 1 merged poly + tri passthrough + frac passthrough = 3
  assert_eq(uf.length(), 3)
  let poly_gate = [
    @gdsii.PointF::new(60.0, -20.0),
    @gdsii.PointF::new(90.0, -20.0),
    @gdsii.PointF::new(90.0, 120.0),
    @gdsii.PointF::new(60.0, 120.0),
    @gdsii.PointF::new(60.0, -20.0),
  ]
  let gates = @gdsii.boolean_and_f([r1], [poly_gate])
  assert_eq(gates.length(), 1)
  assert_true(bool_approx(@gdsii.polygon_area(gates[0]), 3000.0))
  let diff = @gdsii.boolean_sub_f([r1, tri], [poly_gate])
  // [0..60, 0..100] + [90..100, 0..100] + tri passthrough = 3
  assert_eq(diff.length(), 3)
  assert_eq(@gdsii.boolean_and_f([tri], [poly_gate]), [])
  assert_eq(@gdsii.boolean_and_f([r1], [tri]), [])
}

///|
test "Boolean winding stays exact beyond signed Int64 area" {
  let edge = 1100000000
  let ring = [
    @gdsii.Point::new(-edge, -edge),
    @gdsii.Point::new(edge, -edge),
    @gdsii.Point::new(edge, edge),
    @gdsii.Point::new(-edge, edge),
    @gdsii.Point::new(-edge, -edge),
  ]
  let output = @gdsii.boolean_or([ring], [])
  assert_eq(output, [ring])
}
