///|
test "PEX integrates same-layer union, sheet and via resistance, units, and SPEF ports" {
  let cell = @gdsii.GdsCell::new("WIRE", elements=[
    Boundary(@gdsii.Boundary::rect(7, 0, 0, 0, 6000, 1000)),
    Boundary(@gdsii.Boundary::rect(7, 0, 5000, 0, 10000, 1000)),
    Boundary(@gdsii.Boundary::rect(8, 0, 9000, 250, 9500, 750)),
    Boundary(@gdsii.Boundary::rect(9, 0, 9000, 0, 13000, 1000)),
    Text(@gdsii.Text::new(7, 0, @gdsii.Point::new(100, 500), "INPUT")),
    Text(@gdsii.Text::new(9, 0, @gdsii.Point::new(12500, 500), "OUTPUT")),
    Boundary(@gdsii.Boundary::rect(7, 0, 0, 10000, 1000, 11000)),
  ])
  let lib = @gdsii.GdsLibrary::new("P", cells=[cell])
  let process = [
    @gdsii.PexLayerRule::new(
      7,
      0,
      sheet_ohm=2.0,
      area_ff_per_um2=2.0,
      fringe_ff_per_um=0.5,
    ),
    @gdsii.PexLayerRule::new(8, 0, via_ohm=5.0),
    @gdsii.PexLayerRule::new(
      9,
      0,
      sheet_ohm=3.0,
      area_ff_per_um2=1.0,
      fringe_ff_per_um=0.2,
    ),
  ]
  let report = @gdsii.extract_pex(lib, "WIRE", process~)
  assert_eq(report.net_count, 2)
  assert_true(report.unmodeled_layers.is_empty())
  assert_false(report.approximate_geometry)
  let w = report.nets[0]
  assert_eq(w.ports, ["INPUT", "OUTPUT"])
  assert_eq(w.layers[1].via_count, 1)
  assert_eq(w.via_ohm, 5.0)
  assert_true((w.length_um - 14.0).abs() < 1.0e-9)
  assert_true((w.area_um2 - 14.25).abs() < 1.0e-9)
  assert_true((w.perimeter_um - 34.0).abs() < 1.0e-9)
  assert_true((w.series_ohm - 32.0).abs() < 1.0e-9)
  assert_true((w.ground_cap_ff - 37.0).abs() < 1.0e-9)
  assert_true((w.delay_ps - 1.369).abs() < 1.0e-9)
  let spef = report.to_spef()
  assert_true(spef.has_prefix("*SPEF \"IEEE 1481-1998\"\n*DESIGN \"WIRE\"\n"))
  assert_true(spef.contains("*PORTS\n*1 B\n*2 B\n"))
  assert_true(spef.contains("*CONN\n*P *1 B\n*P *2 B\n"))
  assert_true(spef.has_suffix("*END\n"))
}

///|
test "PEX counts hole perimeter and reports unmodeled and ambiguous terms" {
  let cell = @gdsii.GdsCell::new("RING", elements=[
    Boundary(@gdsii.Boundary::rect(7, 0, 0, 0, 10000, 1000)),
    Boundary(@gdsii.Boundary::rect(7, 0, 0, 9000, 10000, 10000)),
    Boundary(@gdsii.Boundary::rect(7, 0, 0, 1000, 1000, 9000)),
    Boundary(@gdsii.Boundary::rect(7, 0, 9000, 1000, 10000, 9000)),
    Boundary(@gdsii.Boundary::rect(7, 0, 3000, 3000, 5000, 5000)),
    Text(@gdsii.Text::new(7, 0, @gdsii.Point::new(500, 500), "PIN")),
    Text(@gdsii.Text::new(7, 0, @gdsii.Point::new(3500, 3500), "PIN")),
  ])
  let lib = @gdsii.GdsLibrary::new("P", cells=[cell])
  let report = @gdsii.extract_pex(lib, "RING", process=[])
  assert_eq(report.net_count, 2)
  assert_eq(report.unmodeled_layers, [(7, 0)])
  assert_eq(report.ambiguous_ports, ["PIN"])
  assert_true(
    report.nets.any(fn(n) {
      (n.area_um2 - 36.0).abs() < 1.0e-9 &&
      (n.perimeter_um - 72.0).abs() < 1.0e-9
    }),
  )
  assert_false(report.to_spef().contains("*PORTS"))
  let invalid = Ok(
    @gdsii.extract_pex(lib, "RING", process=[
      @gdsii.PexLayerRule::new(7, 0, sheet_ohm=-1.0),
    ]),
  ) catch {
    e => Err(e)
  }
  assert_true(invalid is Err(InvalidGeometry(_)))
}

///|
test "SPEF name map preserves bus labels, collisions, aliases and internal nets" {
  let cell = @gdsii.GdsCell::new("BUS", elements=[
    Boundary(@gdsii.Boundary::rect(7, 0, 0, 0, 3000, 1000)),
    Text(@gdsii.Text::new(7, 0, @gdsii.Point::new(100, 500), "DATA[0]")),
    Text(@gdsii.Text::new(7, 0, @gdsii.Point::new(200, 500), "DATA_0_")),
    Boundary(@gdsii.Boundary::rect(7, 0, 0, 3000, 1000, 4000)),
  ])
  let report = @gdsii.extract_pex(
    @gdsii.GdsLibrary::new("P", cells=[cell]),
    "BUS",
  )
  let names = report.spef_names
  assert_eq(names.length(), 3)
  assert_eq(names[0].port, Some("DATA[0]"))
  assert_eq(names[0].identifier, "DATA_0_")
  assert_eq(names[1].port, Some("DATA_0_"))
  assert_eq(names[1].identifier, "DATA_0__2")
  assert_eq(names[0].net_id, names[1].net_id)
  assert_eq(names[2].port, None)
  assert_eq(names[2].net_name, report.nets[1].name)
  let text = report.to_spef()
  for entry in names {
    assert_true(text.contains(entry.spef_id + " " + entry.identifier + "\n"))
  }
  assert_true(text.contains("*D_NET *1 "))
  assert_true(text.contains("2 *1 *2 0\n"))
  assert_true(text.contains("*D_NET *3 "))
  assert_true(text.contains("1 *3:1 *3:2 "))
}
