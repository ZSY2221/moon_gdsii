///|
fn array_fixture(side : Int32, defects : Bool) -> @gdsii.GdsLibrary {
  let ring = @gdsii.sample_ring_oscillator()
  let elements : Array[@gdsii.GdsElement] = [
    @gdsii.Aref(
      @gdsii.Aref::new(
        "RING_OSC_5_TOP",
        side,
        side,
        @gdsii.Point::new(0, 0),
        @gdsii.Point::new(20_000 * side, 0),
        @gdsii.Point::new(0, 10_000 * side),
      ),
    ),
  ]
  if defects {
    elements.push(Boundary(@gdsii.Boundary::rect(7, 0, -460, 0, -420, 400)))
    elements.push(Boundary(@gdsii.Boundary::rect(7, 0, -740, 0, -500, 400)))
    elements.push(
      Boundary(@gdsii.Boundary::rect(6, 0, -7000, -7000, -6900, -6900)),
    )
  }
  let cells = ring.cells.copy()
  cells.push(@gdsii.GdsCell::new("ARRAY", elements~))
  @gdsii.GdsLibrary::new("BENCH_ARRAY", cells~)
}

///|
fn stream_fixture() -> @gdsii.GdsLibrary {
  let elements = Array::makei(65_536, fn(i) {
    let x = i % 256 * 500
    let y = i / 256 * 500
    @gdsii.GdsElement::Boundary(
      @gdsii.Boundary::rect(i % 9 + 1, 0, x, y, x + 240, y + 240),
    )
  })
  @gdsii.GdsLibrary::new("BENCH_STREAM", cells=[
    @gdsii.GdsCell::new("STREAM", elements~),
  ])
}

///|
fn hex(bytes : Bytes) -> String {
  let chars = [
    '0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'a', 'b', 'c', 'd', 'e', 'f',
  ]
  let sb = StringBuilder()
  for byte in bytes {
    let n = byte.to_int()
    sb.write_char(chars[n >> 4])
    sb.write_char(chars[n & 15])
  }
  sb.to_string()
}

///|
fn run_stream(emit_fixture : Bool) -> Unit raise @gdsii.GdsError {
  let bytes = @gdsii.encode_library(stream_fixture())
  if emit_fixture {
    println(hex(bytes))
    return
  }
  let chunks : Array[Bytes] = []
  let mut start = 0
  while start < bytes.length() {
    let end = if start + 65_536 < bytes.length() {
      start + 65_536
    } else {
      bytes.length()
    }
    chunks.push(bytes[start:end].to_owned())
    start = end
  }
  let stats = @gdsii.scan_stream_stats(chunks)
  let parsed = @gdsii.decode_chunks(chunks)
  guard parsed.cells[0].elements.length() == stats.boundary_count else {
    abort("stream decode and scan counts disagree")
  }
  let b = @bench.Bench()
  b.bench(name="decode_chunks", count=7, () => {
    b.keep(try! @gdsii.decode_chunks(chunks))
  })
  b.bench(name="scan_chunks", count=7, () => {
    b.keep(try! @gdsii.scan_stream_stats(chunks))
  })
  println(
    "{\"boundaries\":\{stats.boundary_count},\"bytes\":\{bytes.length()},\"records\":\{stats.record_count},\"timings\":\{b.dump_summaries()}}",
  )
}

///|
fn run() -> Unit raise @gdsii.GdsError {
  let args = @env.args()
  let emit_fixture = args.contains("--fixture")
  if args.contains("--stream") {
    run_stream(emit_fixture)
    return
  }
  let side = if args.contains("--stress") {
    22
  } else if args.contains("--large") {
    12
  } else {
    8
  }
  let drc_only = args.contains("--drc-only")
  let defects = args.contains("--defects")
  let verify_only = args.contains("--verify-only")
  let lib = array_fixture(side, defects)
  let bytes = @gdsii.encode_library(lib)
  if emit_fixture {
    println(hex(bytes))
    return
  }
  let decoded = @gdsii.decode_bytes(bytes)
  let flat = @gdsii.flatten_cell(decoded, "ARRAY")
  let drc = @gdsii.check_drc(decoded, "ARRAY")
  if defects && drc.violations.is_empty() {
    abort("defect fixture produced no violations")
  }
  if args.contains("--paired") {
    let flat_drc = @gdsii.check_drc_flat(decoded, "ARRAY")
    guard flat_drc == drc else {
      abort("flat and hierarchical DRC reports differ")
    }
    let bench = @bench.Bench()
    if !verify_only {
      bench.bench(name="flat_drc", count=9, () => {
        bench.keep(try! @gdsii.check_drc_flat(decoded, "ARRAY"))
      })
      bench.bench(name="hierarchical_drc", count=9, () => {
        bench.keep(try! @gdsii.check_drc_hierarchical(decoded, "ARRAY"))
      })
    }
    println(
      "{\"polygons\":\{flat.polygons.length()},\"violations\":\{drc.violation_count},\"timings\":\{bench.dump_summaries()}}",
    )
    return
  }
  if drc_only {
    let drc_report = Json::string(@debug.to_string(drc)).stringify()
    let b = @bench.Bench()
    if !verify_only {
      b.bench(name="drc", count=7, () => {
        b.keep(try! @gdsii.check_drc(decoded, "ARRAY"))
      })
    }
    println(
      "{\"polygons\":\{flat.polygons.length()},\"bytes\":\{bytes.length()},\"violations\":\{drc.violation_count},\"drc_report\":\{drc_report},\"timings\":\{b.dump_summaries()}}",
    )
    return
  }
  let nets = @gdsii.extract_nets(decoded, "ARRAY")
  let mos = @gdsii.extract_mos_gates(decoded, "ARRAY")
  let b = @bench.Bench()
  b.bench(name="parse", count=7, () => b.keep(try! @gdsii.decode_bytes(bytes)))
  b.bench(name="flatten", count=7, () => {
    b.keep(try! @gdsii.flatten_cell(decoded, "ARRAY"))
  })
  b.bench(name="drc", count=7, () => {
    b.keep(try! @gdsii.check_drc(decoded, "ARRAY"))
  })
  b.bench(name="nets", count=7, () => {
    b.keep(try! @gdsii.extract_nets(decoded, "ARRAY"))
  })
  b.bench(name="mos", count=7, () => {
    b.keep(try! @gdsii.extract_mos_gates(decoded, "ARRAY"))
  })
  println(
    "{\"polygons\":\{flat.polygons.length()},\"bytes\":\{bytes.length()},\"violations\":\{drc.violation_count},\"nets\":\{nets.net_count},\"gates\":\{mos.gate_count},\"timings\":\{b.dump_summaries()}}",
  )
}

///|
fn main {
  try! run()
}
