///|
fn test_mos(
  name : String,
  d : String,
  g : String,
  s : String,
  bulk : String,
  pmos : Bool,
  w_um : Double,
  l_um : Double,
) -> @gdsii.SpiceMos {
  @gdsii.SpiceMos::new(
    name,
    d,
    g,
    s,
    bulk,
    if pmos {
      "PMOS"
    } else {
      "NMOS"
    },
    w_um * 1.0e-6,
    l_um * 1.0e-6,
  )
}

///|
fn expected_inv() -> @gdsii.SpiceSubcircuit {
  @gdsii.SpiceSubcircuit::new("INV_GOLDEN", ["OUT", "IN", "VDD", "GND"], [
    test_mos("MUP", "OUT", "IN", "VDD", "VDD", true, 1.2, 0.2),
    test_mos("MDOWN", "OUT", "IN", "GND", "GND", false, 1.0, 0.2),
  ])
}

///|
test "INV LVS matches independent port order and transistor names" {
  let actual = @gdsii.extract_spice_subckt(@gdsii.sample_cmos_inv(), "INV")
  let report = @gdsii.lvs_compare(actual, expected_inv())
  assert_eq(report.status, @gdsii.Clean)
  assert_eq(report.layout_devices, 2)
}

///|
test "NAND2 LVS matches an independently named series node" {
  let expected = @gdsii.SpiceSubcircuit::new(
    "NAND",
    ["A", "B", "Y", "VDD", "GND"],
    [
      test_mos("MNA", "stack", "A", "GND", "GND", false, 1.0, 0.35),
      test_mos("MNB", "Y", "B", "stack", "GND", false, 1.0, 0.35),
      test_mos("MPA", "Y", "A", "VDD", "VDD", true, 1.2, 0.35),
      test_mos("MPB", "Y", "B", "VDD", "VDD", true, 1.2, 0.35),
    ],
  )
  let actual = @gdsii.extract_spice_subckt(
    @gdsii.sample_cmos_nand2(),
    "NAND2_X1",
  )
  assert_eq(@gdsii.lvs_compare(actual, expected).status, @gdsii.Clean)
}

///|
test "ring LVS checks five inverter stages and the anchored feedback node" {
  let chain = ["OSC_OUT", "stage1", "stage2", "stage3", "stage4"]
  let devices : Array[@gdsii.SpiceMos] = []
  for i, input in chain {
    let output = chain[(i + 1) % chain.length()]
    let suffix = i.to_string()
    devices.push(
      test_mos("MP" + suffix, output, input, "VDD", "VDD", true, 1.2, 0.2),
    )
    devices.push(
      test_mos("MN" + suffix, output, input, "GND", "GND", false, 1.0, 0.2),
    )
  }
  let expected = @gdsii.SpiceSubcircuit::new(
    "RING",
    ["VDD", "GND", "OSC_OUT"],
    devices,
  )
  let actual = @gdsii.extract_spice_subckt(
    @gdsii.sample_ring_oscillator(),
    "RING_OSC_5_TOP",
  )
  assert_eq(@gdsii.lvs_compare(actual, expected).status, @gdsii.Clean)
}

///|
test "SRAM LVS matches 16 six-transistor cells with independent storage net names" {
  let ports = ["VDD", "GND"]
  let devices : Array[@gdsii.SpiceMos] = []
  for i = 0; i < 4; i = i + 1 {
    ports.push("WL" + i.to_string())
    ports.push("BL" + i.to_string())
    ports.push("BLB" + i.to_string())
  }
  for row = 0; row < 4; row = row + 1 {
    for col = 0; col < 4; col = col + 1 {
      let suffix = row.to_string() + "_" + col.to_string()
      let q = "Q_" + suffix
      let qb = "QB_" + suffix
      let wl = "WL" + row.to_string()
      devices.push(
        test_mos("MPA" + suffix, q, qb, "VDD", "VDD", true, 0.9, 0.2),
      )
      devices.push(
        test_mos("MPB" + suffix, qb, q, "VDD", "VDD", true, 0.9, 0.2),
      )
      devices.push(
        test_mos("MNA" + suffix, q, qb, "GND", "GND", false, 1.2, 0.2),
      )
      devices.push(
        test_mos("MNB" + suffix, qb, q, "GND", "GND", false, 1.2, 0.2),
      )
      devices.push(
        test_mos(
          "MAX" + suffix,
          "BL" + col.to_string(),
          wl,
          q,
          "GND",
          false,
          0.65,
          0.2,
        ),
      )
      devices.push(
        test_mos(
          "MAY" + suffix,
          "BLB" + col.to_string(),
          wl,
          qb,
          "GND",
          false,
          0.65,
          0.2,
        ),
      )
    }
  }
  let expected = @gdsii.SpiceSubcircuit::new("SRAM", ports, devices)
  let actual = @gdsii.extract_spice_subckt(
    @gdsii.sample_spice_sram_4x4(),
    "SRAM_4X4_6T",
  )
  let report = @gdsii.lvs_compare(actual, expected)
  assert_eq(report.status, @gdsii.Clean)
  assert_eq(report.layout_devices, 96)
}

///|
fn edited_inv(
  elements : Array[@gdsii.GdsElement],
) -> @gdsii.LvsReport raise @gdsii.GdsError {
  let stream = @gdsii.encode_library(
    @gdsii.GdsLibrary::new("PATCH", cells=[
      @gdsii.GdsCell::new("INV", elements~),
    ]),
  )
  let actual = @gdsii.extract_spice_subckt(@gdsii.decode_bytes(stream), "INV")
  @gdsii.lvs_compare(actual, expected_inv())
}

///|
fn inv_elements() -> Array[@gdsii.GdsElement] {
  @gdsii.sample_cmos_inv().cells[0].elements.copy()
}

///|
test "LVS detects an open input after removing its Metal2 via" {
  let elements = inv_elements()
  let _ = elements.remove(18)
  let report = edited_inv(elements)
  assert_eq(report.status, @gdsii.Mismatch)
  assert_true(report.issues.any(fn(issue) { issue.kind is Open }))
}

///|
test "LVS detects input-output pin short from a physical Metal2 bridge" {
  let elements = inv_elements()
  elements.push(Boundary(@gdsii.Boundary::rect(9, 0, 880, 2050, 1120, 2150)))
  let report = edited_inv(elements)
  assert_eq(report.status, @gdsii.Mismatch)
  assert_true(report.issues.any(fn(issue) { issue.kind is Short }))
}

///|
test "LVS detects a missing MOS after removing its active polygon" {
  let elements = inv_elements()
  let _ = elements.remove(1)
  let report = edited_inv(elements)
  assert_eq(report.layout_devices, 1)
  assert_true(report.issues.any(fn(issue) { issue.kind is DeviceCount }))
}

///|
test "LVS measures a physically shortened active island as a W error" {
  let elements = inv_elements()
  elements[1] = Boundary(@gdsii.Boundary::rect(2, 0, 200, 2600, 1400, 3700))
  let report = edited_inv(elements)
  assert_eq(report.status, @gdsii.Mismatch)
  assert_true(
    report.issues.any(fn(issue) {
      issue.kind is Dimension && issue.parameter == Some("W")
    }),
  )
}

///|
test "LVS measures changed Poly critical dimension as an L error" {
  let elements = inv_elements()
  elements[5] = Boundary(@gdsii.Boundary::rect(3, 0, 690, 350, 910, 4050))
  let report = edited_inv(elements)
  assert_eq(report.status, @gdsii.Mismatch)
  assert_true(
    report.issues.any(fn(issue) {
      issue.kind is Dimension && issue.parameter == Some("L")
    }),
  )
}

///|
test "LVS detects reversed N-well polarity after moving the well to the other device" {
  let elements = inv_elements()
  elements[0] = Boundary(@gdsii.Boundary::rect(1, 0, -100, 350, 1700, 1950))
  let report = edited_inv(elements)
  assert_eq(report.status, @gdsii.Mismatch)
  assert_true(report.issues.any(fn(issue) { issue.kind is Polarity }))
}

///|
test "LVS detects missing output pin label in the layout stream" {
  let elements = inv_elements()
  let _ = elements.remove(23)
  let report = edited_inv(elements)
  assert_eq(report.status, @gdsii.Mismatch)
  assert_true(report.issues.any(fn(issue) { issue.kind is PortMismatch }))
}

///|
test "LVS detects a split diffusion supply net after removing its contact" {
  let elements = inv_elements()
  let _ = elements.remove(8)
  let report = edited_inv(elements)
  assert_eq(report.status, @gdsii.Mismatch)
  assert_true(report.issues.any(fn(issue) { issue.kind is Open }))
}

///|
test "LVS permits drain-source swap with different internal names and numerics within tolerance" {
  let expected = @gdsii.SpiceSubcircuit::new(
    "INV",
    ["GND", "VDD", "OUT", "IN"],
    [
      test_mos("MB", "gnd", "in", "out", "gnd", false, 1.005, 0.2),
      test_mos("MA", "vdd", "in", "out", "vdd", true, 1.2, 0.2),
    ],
  )
  let actual = @gdsii.extract_spice_subckt(@gdsii.sample_cmos_inv(), "INV")
  assert_eq(@gdsii.lvs_compare(actual, expected).status, @gdsii.Clean)
}

///|
fn test_mos_cycles(two_triangles : Bool) -> @gdsii.SpiceSubcircuit {
  let devices = Array::makei(6, fn(i) {
    let next = if two_triangles {
      if i == 2 || i == 5 {
        i - 2
      } else {
        i + 1
      }
    } else {
      (i + 1) % 6
    }
    test_mos(
      "M" + i.to_string(),
      "N" + i.to_string(),
      "G",
      "N" + next.to_string(),
      "B",
      false,
      1.0,
      0.2,
    )
  })
  @gdsii.SpiceSubcircuit::new("CYCLES", ["G", "B"], devices)
}

///|
test "LVS exact search rejects two disjoint cycles with the same refinement colors" {
  let report = @gdsii.lvs_compare(test_mos_cycles(true), test_mos_cycles(false))
  assert_eq(report.status, @gdsii.Mismatch)
  assert_true(report.issues.any(fn(issue) { issue.kind is Topology }))
}
