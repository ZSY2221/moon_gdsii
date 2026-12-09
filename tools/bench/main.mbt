///|
fn layer_polygons(
  flat : @gdsii.FlattenedCell,
  layer : Int32,
) -> Array[Array[@gdsii.Point]] {
  flat.polygons
  .filter(fn(poly) { poly.layer == layer && poly.datatype == 0 })
  .map(fn(poly) {
    poly.points.map(fn(p) {
      @gdsii.Point::new(p.x.round().to_int(), p.y.round().to_int())
    })
  })
}

///|
fn baseline() -> Unit raise @gdsii.GdsError {
  let name = "RING_OSC_5_TOP"
  let lib = @gdsii.sample_ring_oscillator()
  let bytes = @gdsii.encode_library(lib)
  let decoded = @gdsii.decode_bytes(bytes)
  let flat = @gdsii.flatten_cell(decoded, name)
  let m1 = layer_polygons(flat, 7)
  let m2 = layer_polygons(flat, 9)
  let b = @bench.Bench()
  b.bench(name="parse", count=25, () => b.keep(try! @gdsii.decode_bytes(bytes)))
  b.bench(name="flatten", count=25, () => {
    b.keep(try! @gdsii.flatten_cell(decoded, name))
  })
  b.bench(name="boolean", count=25, () => b.keep(try! @gdsii.boolean_or(m1, m2)))
  b.bench(name="drc", count=25, () => {
    b.keep(try! @gdsii.check_drc(decoded, name))
  })
  b.bench(name="cmp", count=25, () => {
    b.keep(try! @gdsii.analyze_density(decoded, name, cmp_layer=Some((7, 0))))
  })
  println(b.dump_summaries())
}

///|
fn main {
  try! baseline()
}
