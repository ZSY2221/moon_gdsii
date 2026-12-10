///|
fn box_region(
  x : Double,
  y : Double,
  width : Double,
  height : Double,
) -> @gdsii.Region {
  @gdsii.Region::new([
    @gdsii.PointF::new(x, y),
    @gdsii.PointF::new(x + width, y),
    @gdsii.PointF::new(x + width, y + height),
    @gdsii.PointF::new(x, y + height),
  ])
}

///|
fn filled_area(regions : Array[@gdsii.Region]) -> Double {
  regions.fold(init=0.0, fn(total, r) { total + r.area() })
}

///|
test "general Boolean preserves exact diagonal, shared-edge and point-touch areas" {
  let rect = box_region(0.0, 0.0, 10.0, 10.0)
  let diamond = @gdsii.Region::new([
    @gdsii.PointF::new(-5.0, 5.0),
    @gdsii.PointF::new(5.0, -5.0),
    @gdsii.PointF::new(15.0, 5.0),
    @gdsii.PointF::new(5.0, 15.0),
  ])
  assert_eq(
    filled_area(@gdsii.region_boolean([diamond], [rect], Intersection)),
    100.0,
  )
  assert_eq(
    filled_area(@gdsii.region_boolean([diamond], [rect], Difference)),
    100.0,
  )
  assert_eq(filled_area(@gdsii.region_boolean([diamond], [rect], Xor)), 100.0)
  let abutting = box_region(10.0, 0.0, 10.0, 10.0)
  let corner = box_region(20.0, 10.0, 10.0, 10.0)
  let merged = @gdsii.region_boolean([rect, abutting, corner], [], Union)
  assert_eq(merged.length(), 2)
  assert_eq(filled_area(merged), 300.0)
}

///|
test "sizing handles holes, signs and collapsed components" {
  let outer = box_region(0.0, 0.0, 100.0, 100.0)
  let opening = box_region(20.0, 20.0, 60.0, 60.0)
  let ring = @gdsii.Region::new(outer.outer, holes=[opening.outer])
  let grow = @gdsii.region_offset([ring], 5.0)
  let shrink = @gdsii.region_offset([ring], -5.0)
  assert_eq(grow[0].holes.length(), 1)
  assert_eq(shrink[0].holes.length(), 1)
  assert_eq(filled_area(grow), 9600.0)
  assert_eq(filled_area(shrink), 3200.0)
  assert_true(@gdsii.region_offset([ring], -11.0).is_empty())
}

///|
test "general Boolean preserves large-coordinate small overlap and validates precision" {
  let a = box_region(2147483500.0, -2147483500.0, 5.0, 5.0)
  let b = box_region(2147483504.0, -2147483501.0, 3.0, 4.0)
  let result = @gdsii.region_boolean([a], [b], Intersection)
  assert_eq(filled_area(result), 3.0)
  let bad = Ok(@gdsii.region_boolean([a], [b], Union, precision=0.0)) catch {
    e => Err(e)
  }
  assert_true(bad is Err(@gdsii.InvalidGeometry(_)))
}

///|
test "size layer leaves other flattened layers out of the result" {
  let leaf = @gdsii.GdsCell::new("L", elements=[
    Boundary(@gdsii.Boundary::rect(7, 3, 0, 0, 10, 20)),
    Boundary(@gdsii.Boundary::rect(7, 4, 0, 0, 40, 30)),
  ])
  let top = @gdsii.GdsCell::new("T", elements=[
    Sref(@gdsii.Sref::new("L", @gdsii.Point::new(20, 30))),
  ])
  let lib = @gdsii.GdsLibrary::new("X", cells=[leaf, top])
  let grown = @gdsii.size_layer(lib, "T", (7, 3), 1.0)
  assert_eq(filled_area(grown), 264.0)
  assert_eq(@gdsii.polygon_bbox(grown[0].outer).unwrap().min_x, 19.0)
}

///|
test "general Boolean retains grid-resolved cuts on a very long edge" {
  let broad = box_region(-2.0e9, 0.0, 4.0e9, 4.0)
  let narrow = box_region(2.0e9 - 0.0005, 2.0, 0.001, 4.0)
  let overlap = @gdsii.region_boolean([broad], [narrow], Intersection)
  assert_eq(overlap.length(), 1)
  assert_true((filled_area(overlap) - 0.001).abs() < 3.0e-6)
}

///|
test "Boolean retains four-grid thin polygons at large world coordinates" {
  let tick = 0.0000002384185791015625
  let origin = 2_000_000_000.0
  let thin = box_region(origin, origin, 4.0, 4.0 * tick)
  let cut = box_region(origin + 1.0, origin + 2.0 * tick, 2.0, 6.0 * tick)
  let unioned = @gdsii.region_boolean([thin], [], Union, precision=tick)
  assert_eq(unioned.length(), 1)
  assert_eq(filled_area(unioned), 16.0 * tick)
  let common = @gdsii.region_boolean(
    [thin],
    [cut],
    Intersection,
    precision=tick,
  )
  assert_eq(common.length(), 1)
  assert_eq(filled_area(common), 4.0 * tick)
}

///|
test "sizing keeps small signed offsets around large world coordinates" {
  let tick = 0.0000002384185791015625
  let origin = 2_000_000_000.0
  let thin = box_region(origin, origin, 4.0, 4.0 * tick)
  let grown = @gdsii.region_offset([thin], 2.0 * tick, precision=tick)
  let shrunk = @gdsii.region_offset([thin], -tick, precision=tick)
  assert_eq(filled_area(grown), (4.0 + 4.0 * tick) * 8.0 * tick)
  assert_eq(filled_area(shrunk), (4.0 - 2.0 * tick) * 2.0 * tick)
}

///|
test "Boolean and sizing snap off-grid layouts to a shared DBU lattice" {
  let inner = box_region(0.03, 0.02, 3.0, 2.0)
  let ordinary = @gdsii.region_boolean([inner], [], Union, precision=0.125)
  let expanded = @gdsii.region_offset([inner], 0.25, precision=0.125)
  assert_eq(
    @gdsii.polygon_bbox(ordinary[0].outer),
    Some(@gdsii.BBox::new(0.0, 0.0, 3.0, 2.0)),
  )
  assert_eq(
    @gdsii.polygon_bbox(expanded[0].outer),
    Some(@gdsii.BBox::new(-0.25, -0.25, 3.25, 2.25)),
  )
}

///|
test "Boolean tolerances preserve a distant four-grid component" {
  let q = 0.000001
  let orbit = [
    box_region(-2.0e9, -2.0e9, 1.0, 1.0),
    box_region(2.0e9, 2.0e9, 4.0 * q, 4.0 * q),
  ]
  let merged = @gdsii.region_boolean(orbit, [], Union, precision=q)
  assert_eq(merged.length(), 2)
  assert_true(merged[1].area() > 1.0e-11)
}

///|
test "region lattice rejects overflow when restoring finite world coordinates" {
  let oversized = box_region(0.0, 0.0, 1.7e308, 1.7e308)
  let res : Result[Array[@gdsii.Region], @gdsii.GdsError] = Ok(
    @gdsii.region_boolean([oversized], [], Union, precision=1.0e308),
  ) catch {
    err => Err(err)
  }
  assert_true(res is Err(InvalidGeometry(_)))
}

///|
test "shrinking a near-collinear diagonal join closes on the requested grid" {
  let ring = @gdsii.Region::new([
    @gdsii.PointF::new(79.893223, -19.027223),
    @gdsii.PointF::new(78.302447, -20.618),
    @gdsii.PointF::new(78.479223, -20.794777),
    @gdsii.PointF::new(80.07, -22.385553),
  ])
  let result = @gdsii.region_offset([ring], -0.125)
  assert_eq(result.length(), 1)
  assert_true((result[0].area() - 1.8891633114470028).abs() < 0.00001)
}
