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
  let reference = @gdsii.parse_spice_subckt(
    (
      #|.SUBCKT RING VDD GND OSC_OUT
      #|.SUBCKT INV A Y VP VN
      #|MN Y A VN VN NMOS W=1u L=200n
      #|MP Y A VP VP PMOS W=1.2u L=200n
      #|.ENDS INV
      #|X1 OSC_OUT P1 VDD GND INV
      #|X2 P1 P2 VDD GND INV
      #|X3 P2 P3 VDD GND INV
      #|X4 P3 P4 VDD GND INV
      #|X5 P4 OSC_OUT VDD GND INV
      #|.ENDS RING
    ),
  )
  assert_eq(reference.devices[9].name, "X5/MP")
  assert_eq(@gdsii.lvs_compare(actual, reference).status, @gdsii.Clean)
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
  let text = StringBuilder()
  text.write_string(".SUBCKT ARRAY " + ports.join(" ") + "\n")
  text.write_string(
    (
      #|.SUBCKT CELL VDD GND WL BL BLB
      #|MPA Q QB VDD VDD PMOS W=900n L=200n
      #|MPB QB Q VDD VDD PMOS W=900n L=200n
      #|MNA Q QB GND GND NMOS W=1.2u L=200n
      #|MNB QB Q GND GND NMOS W=1.2u L=200n
      #|MAX BL WL Q GND NMOS W=650n L=200n
      #|MAY BLB WL QB GND NMOS W=650n L=200n
      #|.ENDS CELL
    ),
  )
  for row = 0; row < 4; row = row + 1 {
    for col = 0; col < 4; col = col + 1 {
      text.write_string(
        "\nX\{row}_\{col} VDD GND WL\{row} BL\{col} BLB\{col} CELL",
      )
    }
  }
  text.write_string("\n.ENDS ARRAY")
  let reference = @gdsii.parse_spice_subckt(text.to_string())
  assert_eq(reference.devices[95].name, "X3_3/MAY")
  assert_eq(@gdsii.lvs_compare(actual, reference).status, @gdsii.Clean)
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

///|
test "LVS folds parallel fingers with reversed D/S and diagnoses folded width" {
  let layout = @gdsii.parse_spice_subckt(
    (
      #|.SUBCKT INV IN OUT VDD GND
      #|MN1 OUT IN GND GND NMOS W=400n L=200n
      #|MN2 GND IN OUT GND nmos W=600n L=200n
      #|MP OUT IN VDD VDD PMOS W=1.2u L=200n
      #|.ENDS INV
    ),
  )
  let deck =
    #|.SUBCKT INV IN OUT VDD GND
    #|X1 IN OUT VDD GND REF
    #|.ENDS INV
    #|.SUBCKT REF A Y VP VN
    #|MN Y A VN VN NMOS W=1u L=200n
    #|MP Y A VP VP PMOS W=1.2u L=200n
    #|.ENDS REF
  let reference = @gdsii.parse_spice_subckt(deck, cell=Some("INV"))
  let report = @gdsii.lvs_compare(layout, reference)
  assert_eq(report.status, @gdsii.Clean)
  assert_eq(report.layout_devices, 2)
  let separate = @gdsii.lvs_compare(
    layout,
    reference,
    options=@gdsii.LvsOptions::new(merge_parallel_mos=false),
  )
  assert_eq(separate.issues[0].kind, @gdsii.DeviceCount)
  let wide = @gdsii.parse_spice_subckt(
    deck.replace_all(old="W=1u", new="W=1.4u"),
    cell=Some("INV"),
  )
  let wrong = @gdsii.lvs_compare(layout, wide)
  assert_eq(wrong.status, @gdsii.Mismatch)
  assert_eq(wrong.issues[0].kind, @gdsii.Dimension)
  assert_eq(wrong.issues[0].schematic_device, Some("X1/MN"))
  assert_eq(wrong.issues[0].parameter, Some("W"))
}

///|
test "LVS keeps fingers with distinct gate, bulk, model, length or terminal pairs" {
  let golden = @gdsii.parse_spice_subckt(
    (
      #|.SUBCKT REF A Y B GND
      #|M Y A GND GND NMOS W=1u L=200n
      #|.ENDS REF
    ),
  )
  for
    different in [
      "Y B GND GND NMOS W=500n L=200n", "Y A GND B NMOS W=500n L=200n", "Y A GND GND PMOS W=500n L=200n",
      "Y A GND GND NMOS W=500n L=201n", "B A GND GND NMOS W=500n L=200n",
    ] {
    let split = @gdsii.parse_spice_subckt(
      ".SUBCKT REF A Y B GND\nM1 Y A GND GND NMOS W=500n L=200n\nM2 " +
      different +
      "\n.ENDS REF",
    )
    let report = @gdsii.lvs_compare(split, golden)
    assert_eq(report.status, @gdsii.Mismatch)
    assert_eq(report.layout_devices, 2)
    assert_true(report.issues.any(fn(issue) { issue.kind is DeviceCount }))
  }
}

///|
fn compare_finger_lengths(second : String) -> @gdsii.LvsReport raise {
  let split = @gdsii.parse_spice_subckt(
    ".SUBCKT F D G S B\nM1 D G S B NMOS W=400n L=200n\nM2 S G D B NMOS W=600n L=" +
    second +
    "\n.ENDS F",
  )
  let single = @gdsii.parse_spice_subckt(
    ".SUBCKT F D G S B\nM1 D G S B NMOS W=1u L=200n\n.ENDS F",
  )
  @gdsii.lvs_compare(single, split)
}

///|
test "parallel lengths normalize decimal unit conversions" {
  assert_eq(compare_finger_lengths("0.2u").status, @gdsii.Clean)
}

///|
test "parallel lengths normalize scientific notation" {
  assert_eq(compare_finger_lengths("2e-7").status, @gdsii.Clean)
}

///|
test "parallel lengths preserve physical differences within comparison tolerance" {
  let result = compare_finger_lengths("201n")
  assert_eq(result.schematic_devices, 2)
  assert_eq(result.issues[0].kind, @gdsii.DeviceCount)
}

///|
test "folded LVS reports all paths across instances on both sides" {
  let deck =
    #|.SUBCKT TOP D G S B
    #|.SUBCKT F A C E P
    #|MN A C E P NMOS W=600n L=200n
    #|.ENDS F
    #|X1 D G S B F
    #|X2 S G D B F
    #|.ENDS TOP
  let pair = @gdsii.parse_spice_subckt(deck)
  let single = @gdsii.parse_spice_subckt(
    ".SUBCKT TOP D G S B\nM D G S B NMOS W=1u L=200n\n.ENDS TOP",
  )
  let issue = @gdsii.lvs_compare(single, pair).issues[0]
  assert_eq(issue.schematic_device, Some("X1/MN"))
  assert_eq(issue.schematic_members, ["X1/MN", "X2/MN"])
  assert_eq(issue.layout_members, ["M"])
  assert_eq(
    @gdsii.lvs_compare(pair, single).issues[0].layout_members,
    issue.schematic_members,
  )
}
