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
