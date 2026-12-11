///|
test "SPICE numeric dimensions use metres with suffixes and decimal exponents" {
  let deck = "* inverter\r\n.subckt inv A Y vp vn\r\nm1 Y A vn 0 nmos W = 1.2u\r\n+ L=240n ; layout DBU\r\nm2 Y A vp vp pmos l=.00024m w=1.2e-6 $ same dimensions\r\n.ends INV\r\n.end\r\n"
  let circuit = @gdsii.parse_spice_subckt(deck)
  assert_eq(circuit.name, "inv")
  assert_eq(circuit.ports, ["A", "Y", "vp", "vn"])
  assert_eq(circuit.port_nodes, circuit.ports)
  assert_eq(circuit.devices.length(), 2)
  assert_eq(circuit.devices[0].bulk, "0")
  assert_eq(circuit.devices[0].model, "nmos")
  for device in circuit.devices {
    assert_true((device.width_m - 1.2e-6).abs() < 1.0e-16)
    assert_true((device.length_m - 2.4e-7).abs() < 1.0e-16)
  }
}

///|
test "SPICE selects a named subcircuit without evaluating other circuits" {
  let deck = ".title LVS wrapper\n.subckt AUX IN OUT\nR1 IN OUT 100\n.ends\n.subckt CELL A Y\nM1 Y A 0 0 NMOS L=180nm W=1um\n.ends cell\n"
  let circuit = @gdsii.parse_spice_subckt(deck, cell=Some("cell"))
  assert_eq(circuit.name, "CELL")
  assert_eq(circuit.devices.length(), 1)
  assert_eq(circuit.devices[0].source, "0")
  let ambiguous : Result[@gdsii.SpiceSubcircuit, @gdsii.GdsError] = Ok(
    @gdsii.parse_spice_subckt(deck),
  ) catch {
    error => Err(error)
  }
  assert_true(ambiguous is Err(InvalidGeometry(_)))
}

///|
test "SPICE rejects malformed devices and unsupported connectivity syntax" {
  for
    statement in [
      "M1 Y A VSS VSS NMOS W=1u", "M1 Y A VSS VSS NMOS W=1u W=1u L=2u", "M1 Y A VSS VSS NMOS W=1u L=2u M=2",
      "M1 Y A VSS VSS NMOS W=1u L=-2u", "M1 Y A VSS VSS NMOS W=1u L=1e999", "M1 Y A VSS VSS NMOS W={WPAR} L=2u",
      "M1 Y A VSS VSS NMOS W=1u L=10foo", "M1 Y A VSS NMOS W=1u L=2u", "X1 Y A VSS VSS NMOS",
      "m1 Y A VSS VSS NMOS W=1u L=2u\nM1 Y A VSS VSS NMOS W=1u L=2u",
    ] {
    let deck = ".SUBCKT INV A Y VSS\n" + statement + "\n.ENDS INV"
    let parsed : Result[@gdsii.SpiceSubcircuit, @gdsii.GdsError] = Ok(
      @gdsii.parse_spice_subckt(deck),
    ) catch {
      error => Err(error)
    }
    assert_true(parsed is Err(InvalidGeometry(_)))
  }
}

///|
test "SPICE rejects duplicate ports and invalid subcircuit boundaries" {
  for
    deck in [
      ".SUBCKT INV A a\n.ENDS INV", ".SUBCKT INV A 0\n.ENDS INV", ".SUBCKT INV A\n.ENDS OR",
      ".SUBCKT INV A\n.SUBCKT X\n.ENDS INV", ".ENDS INV", ".SUBCKT INV A\n", ".SUBCKT INV\n.ENDS\n.SUBCKT inv\n.ENDS",
      "+ L=1u\n.SUBCKT INV\n.ENDS",
    ] {
    let parsed : Result[@gdsii.SpiceSubcircuit, @gdsii.GdsError] = Ok(
      @gdsii.parse_spice_subckt(deck),
    ) catch {
      error => Err(error)
    }
    assert_true(parsed is Err(InvalidGeometry(_)))
  }
}

///|
test "typed layout extraction reports shared and unbound named ports" {
  let cell = @gdsii.GdsCell::new("WIRE", elements=[
    Boundary(@gdsii.Boundary::rect(7, 0, 0, 0, 100, 100)),
    Text(@gdsii.Text::new(7, 0, @gdsii.Point::new(10, 10), "A")),
    Text(@gdsii.Text::new(7, 0, @gdsii.Point::new(20, 20), "Y")),
    Text(@gdsii.Text::new(7, 0, @gdsii.Point::new(200, 200), "F")),
  ])
  let lib = @gdsii.GdsLibrary::new("NO_MOS", cells=[cell])
  let circuit = @gdsii.extract_spice_subckt(lib, "WIRE")
  assert_eq(circuit.ports, ["A", "Y", "F"])
  assert_eq(circuit.port_nodes, ["A", "A", "F"])
  assert_true(circuit.devices.is_empty())
}

///|
test "typed physical MOS extraction and the SPICE text retain the same terminals" {
  let lib = @gdsii.sample_cmos_inv()
  let extracted = @gdsii.extract_spice_subckt(lib, "INV")
  let parsed = @gdsii.parse_spice_subckt(@gdsii.to_spice_subckt(lib, "INV"))
  assert_eq(extracted.ports, parsed.ports)
  assert_eq(extracted.port_nodes, parsed.port_nodes)
  assert_eq(extracted.devices.length(), parsed.devices.length())
  for i, device in extracted.devices {
    let other = parsed.devices[i]
    assert_eq(
      (
        device.name,
        device.drain,
        device.gate,
        device.source,
        device.bulk,
        device.model,
      ),
      (
        other.name,
        other.drain,
        other.gate,
        other.source,
        other.bulk,
        other.model,
      ),
    )
    assert_true((device.width_m - other.width_m).abs() < 1.0e-18)
    assert_true((device.length_m - other.length_m).abs() < 1.0e-18)
  }
}

///|
test "SPICE flattens nested lexical definitions in instance order" {
  let circuit = @gdsii.parse_spice_subckt(
    (
      #|.SUBCKT TOP A Y
      #|.SUBCKT STAGE IN OUT
      #|.SUBCKT DEVICE G D
      #|M1 D G n 0 NMOS W=1u L=200n
      #|M2 n G 0 0 NMOS W=1u L=200n
      #|.ENDS DEVICE
      #|Xinner IN OUT DEVICE
      #|.ENDS STAGE
      #|X1 A MID STAGE
      #|X2 mid Y STAGE
      #|.ENDS TOP
    ),
  )
  assert_eq(circuit.devices.map(fn(d) { d.name }), [
    "X1/Xinner/M1", "X1/Xinner/M2", "X2/Xinner/M1", "X2/Xinner/M2",
  ])
  assert_eq(circuit.devices[0].source, "X1/Xinner/n")
  assert_eq(circuit.devices[2].source, "X2/Xinner/n")
  assert_eq(
    circuit.devices[0].drain.to_upper(),
    circuit.devices[2].gate.to_upper(),
  )
  assert_eq(circuit.devices[3].source, "0")
}

///|
test "SPICE reports cyclic calls, unknown targets and wrong pin counts" {
  for
    (tail, expected) in [
      ("X1 A TOP\n.ENDS TOP", "Cyclic .SUBCKT"),
      ("X1 A SUB\n.ENDS TOP\n.SUBCKT SUB N\nX2 N TOP\n.ENDS SUB", "X1/X2"),
      ("X1 A MISSING\n.ENDS TOP", "Unknown .SUBCKT"),
      ("X1 A A SUB\n.ENDS TOP\n.SUBCKT SUB N\n.ENDS SUB", "Wrong port count"),
    ] {
    let result = Ok(
      @gdsii.parse_spice_subckt(".SUBCKT TOP A\n" + tail, cell=Some("TOP")),
    ) catch {
      e => Err(e)
    }
    guard result is Err(error) else {
      fail("invalid hierarchical deck was accepted")
    }
    assert_true(error.to_string().contains(expected))
  }
}
