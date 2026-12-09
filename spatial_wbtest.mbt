///|
test "packed spatial index agrees with exhaustive box queries" {
  let entries = Array::makei(311, fn(i) {
    let x = (i * 41 % 307).to_double()
    let y = (i * 73 % 293).to_double()
    (i, BBox::new(x, y, x + (i % 23).to_double(), y + (i % 17).to_double()))
  })
  let packed = SpatialIndex::new(entries)
  for i in 0..<120 {
    let x = (i * 11 % 310 - 3).to_double()
    let y = (i * 53 % 300 - 5).to_double()
    let window = BBox::new(x, y, x + 29.0, y + 17.0)
    let expected = entries
      .filter(fn(entry) { boxes_intersect(entry.1, window.padded(2.0)) })
      .map(fn(entry) { entry.0 })
    assert_eq(packed.query(window, pad=2.0), expected)
  }
  assert_eq(SpatialIndex::new([]).query(entries[0].1), [])
}
