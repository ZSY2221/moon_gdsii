///|
test "SPICE inverter traces all four MOS terminals and physical dimensions" {
  let deck = @gdsii.to_spice_subckt(@gdsii.sample_cmos_inv(), "INV")
  assert_eq(
    deck, ".SUBCKT INV IN OUT VDD GND\nM1 OUT IN GND GND NMOS W=1u L=0.2u\nM2 OUT IN VDD VDD PMOS W=1.2u L=0.2u\n.ENDS INV\n",
  )
}

///|
test "SPICE preserves a diffusion-only node between two NAND transistors" {
  let deck = @gdsii.to_spice_subckt(@gdsii.sample_cmos_nand2(), "NAND2_X1")
  assert_true(deck.contains("M1 N__1 A GND GND NMOS"))
  assert_true(deck.contains("M3 Y B N__1 GND NMOS"))
  assert_true(deck.contains("M4 Y B VDD VDD PMOS"))
}

///|
test "SPICE explicit port order and model names produce a deterministic deck" {
  let deck = @gdsii.to_spice_subckt(
    @gdsii.sample_cmos_inv(),
    "INV",
    ports=Some(["OUT", "IN", "GND", "VDD"]),
    nmos_model="NMOS_L1",
  )
  assert_true(deck.has_prefix(".SUBCKT INV OUT IN GND VDD\n"))
  assert_true(deck.contains("OUT IN GND GND NMOS_L1 "))
}

///|
test "SPICE rejects unknown body bias, unsafe names, and non-circuit geometry" {
  let inv = @gdsii.sample_cmos_inv()
  let body : Result[String, @gdsii.GdsError] = Ok(
    @gdsii.to_spice_subckt(inv, "INV", pmos_bulk="MISSING"),
  ) catch {
    e => Err(e)
  }
  assert_true(body is Err(InvalidGeometry(_)))
  let invalid_model : Result[String, @gdsii.GdsError] = Ok(
    @gdsii.to_spice_subckt(inv, "INV", pmos_model="P\n.END"),
  ) catch {
    e => Err(e)
  }
  assert_true(invalid_model is Err(InvalidGeometry(_)))
  let disconnected : Result[String, @gdsii.GdsError] = Ok(
    @gdsii.to_spice_subckt(@gdsii.sample_sram_4x4(), "SRAM_4X4_TOP"),
  ) catch {
    e => Err(e)
  }
  assert_true(disconnected is Err(InvalidGeometry(_)))
}
