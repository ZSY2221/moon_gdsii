///|
fn conn_approx(a : Double, b : Double, tol~ : Double = 1.0e-6) -> Bool {
  (a - b).abs() <= tol
}

///|
test "extract_nets and extract_mos_gates on 5-stage CMOS Ring Oscillator" {
  let osc = @gdsii.sample_ring_oscillator()
  let nl = @gdsii.extract_nets(osc, "RING_OSC_5_TOP")
  // 7 nets: VDD, GND, OSC_OUT, and 4 inter-stage IN/OUT nets
  assert_eq(nl.net_count, 7)
  let by_name : Map[String, @gdsii.ExtractedNet] = Map([])
  for net in nl.nets {
    by_name[net.name] = net
  }
  assert_true(by_name.contains("VDD"))
  assert_true(by_name.contains("GND"))
  assert_true(by_name.contains("OSC_OUT"))
  let vdd = by_name.get("VDD").unwrap()
  let gnd = by_name.get("GND").unwrap()
  let osc_out = by_name.get("OSC_OUT").unwrap()
  assert_not_eq(vdd.id, gnd.id)
  assert_not_eq(vdd.id, osc_out.id)
  assert_not_eq(gnd.id, osc_out.id)
  assert_eq(vdd.via_count, 5)
  assert_eq(gnd.via_count, 5)
  // OSC_OUT spans Active(2) + Poly(3) + Contact(6) + Metal1(7) + Via1(8) + Metal2(9)
  assert_eq(osc_out.layers.length(), 6)
  assert_eq(osc_out.via_count, 5)
  assert_true(osc_out.poly_indices.length() > 5)

  let mos = @gdsii.extract_mos_gates(osc, "RING_OSC_5_TOP")
  assert_eq(mos.gate_count, 10)
  assert_eq(mos.pmos_count, 5)
  assert_eq(mos.nmos_count, 5)
  for g in mos.gates {
    assert_true(conn_approx(g.length_dbu, 200.0))
    if g.kind == "PMOS" {
      assert_true(conn_approx(g.width_dbu, 1200.0))
      assert_true(conn_approx(g.w_over_l, 6.0))
    } else {
      assert_eq(g.kind, "NMOS")
      assert_true(conn_approx(g.width_dbu, 1000.0))
      assert_true(conn_approx(g.w_over_l, 5.0))
    }
  }
}

///|
test "extract_nets and extract_mos_gates on CMOS NAND2 and hierarchical 4x4 SRAM" {
  let nand = @gdsii.sample_cmos_nand2()
  let nl_nand = @gdsii.extract_nets(nand, "NAND2_X1")
  assert_eq(nl_nand.net_count, 5)
  let nand_names = nl_nand.nets.map(fn(n) { n.name })
  assert_true(nand_names.contains("VDD"))
  assert_true(nand_names.contains("GND"))
  assert_true(nand_names.contains("A"))
  assert_true(nand_names.contains("B"))
  assert_true(nand_names.contains("Y"))
  let mos_nand = @gdsii.extract_mos_gates(nand, "NAND2_X1")
  assert_eq(mos_nand.gate_count, 4)
  assert_eq(mos_nand.pmos_count, 2)
  assert_eq(mos_nand.nmos_count, 2)

  let sram = @gdsii.sample_sram_4x4()
  let nl_sram = @gdsii.extract_nets(sram, "SRAM_4X4_TOP")
  let sram_names = nl_sram.nets.map(fn(n) { n.name })
  // 4 decoder-to-bitcell wordline nets named WL_DRV_1..4
  assert_true(sram_names.contains("WL_DRV_1"))
  assert_true(sram_names.contains("WL_DRV_2"))
  assert_true(sram_names.contains("WL_DRV_3"))
  assert_true(sram_names.contains("WL_DRV_4"))
  assert_true(sram_names.contains("SRAM_4X4_MACRO"))
  let mos_sram = @gdsii.extract_mos_gates(sram, "SRAM_4X4_TOP")
  assert_eq(mos_sram.gate_count, 68)
}

///|
test "connectivity handles crossing paths, unnamed NET_001, horizontal gates, and empty cells" {
  let lib = @gdsii.GdsLibrary::new("SYNTH", cells=[
    @gdsii.GdsCell::new("EMPTY"),
    @gdsii.GdsCell::new("TOP", elements=[
      // + cross on M1 (vertices outside each other!) -> must merge into 1 unnamed net NET_001
      @gdsii.Boundary(@gdsii.Boundary::rect(7, 0, 0, 40, 200, 60)),
      @gdsii.Boundary(@gdsii.Boundary::rect(7, 0, 90, 0, 110, 200)),
      // Horizontal Poly gate crossing vertical Active with NO N-Well -> kind == "MOS", L = height = 50, W = width = 300
      @gdsii.Boundary(@gdsii.Boundary::rect(2, 0, 500, 100, 800, 500)),
      @gdsii.Boundary(@gdsii.Boundary::rect(3, 0, 400, 250, 900, 300)),
      // Unnamed net 2 on M2
      @gdsii.Boundary(@gdsii.Boundary::rect(9, 0, 1000, 0, 1100, 100)),
    ]),
  ])
  let nl_empty = @gdsii.extract_nets(lib, "EMPTY")
  assert_eq(nl_empty.net_count, 0)
  let mos_empty = @gdsii.extract_mos_gates(lib, "EMPTY")
  assert_eq(mos_empty.gate_count, 0)

  let nl_top = @gdsii.extract_nets(lib, "TOP")
  let names = nl_top.nets.map(fn(n) { n.name })
  assert_true(names.contains("NET_001"))
  // poly 0 and poly 1 (M1 + cross) must share the same net id
  assert_eq(nl_top.poly_to_net[0], nl_top.poly_to_net[1])
  assert_not_eq(nl_top.poly_to_net[0], -1)

  let mos_top = @gdsii.extract_mos_gates(lib, "TOP")
  assert_eq(mos_top.gate_count, 1)
  assert_eq(mos_top.gates[0].kind, "MOS")
  assert_true(conn_approx(mos_top.gates[0].width_dbu, 300.0))
  assert_true(conn_approx(mos_top.gates[0].length_dbu, 50.0))
  assert_true(conn_approx(mos_top.gates[0].w_over_l, 6.0))
}

///|
test "connectivity handles non-conductive cells, floating active, near-boundary texts, collinear touch, and custom datatypes" {
  // 1. N-Well only -> no conductive nodes
  let nwell_only = @gdsii.GdsLibrary::new("NW", cells=[
    @gdsii.GdsCell::new("T", elements=[
      @gdsii.Boundary(@gdsii.Boundary::rect(1, 0, 0, 0, 200, 200)),
    ]),
  ])
  assert_eq(@gdsii.extract_nets(nwell_only, "T").net_count, 0)

  // 2. Floating uncontacted Active only -> valid_roots empty
  let active_only = @gdsii.GdsLibrary::new("ACT", cells=[
    @gdsii.GdsCell::new("T", elements=[
      @gdsii.Boundary(@gdsii.Boundary::rect(2, 0, 0, 0, 200, 200)),
    ]),
  ])
  assert_eq(@gdsii.extract_nets(active_only, "T").net_count, 0)

  // 3. Empty bbox / no-bbox + near-boundary TEXT (0.5 DBU outside edge) + collinear endpoint touch + custom rule datatype=2 + tall/wide isolated gates
  let misc = @gdsii.GdsLibrary::new("MISC", cells=[
    @gdsii.GdsCell::new("T", elements=[
      // Two M1 rectangles meeting collinearly end-to-end at x=100, and text 0.5 DBU outside right edge (200.5 -> rounded 201? Use 201 within tol 1.0!)
      @gdsii.Boundary(@gdsii.Boundary::rect(7, 2, 0, 0, 100, 50)),
      @gdsii.Boundary(@gdsii.Boundary::rect(7, 2, 100, 0, 200, 50)),
      @gdsii.Text(
        @gdsii.Text::new(7, 1, @gdsii.Point::new(201, 25), "EDGE_PIN"),
      ),
      // Active & Poly exact same extent (non-overhanging): one wide (200x40), one tall (40x200)
      @gdsii.Boundary(@gdsii.Boundary::rect(2, 0, 500, 0, 700, 40)),
      @gdsii.Boundary(@gdsii.Boundary::rect(3, 0, 500, 0, 700, 40)),
      @gdsii.Boundary(@gdsii.Boundary::rect(2, 0, 900, 0, 940, 200)),
      @gdsii.Boundary(@gdsii.Boundary::rect(3, 0, 900, 0, 940, 200)),
    ]),
  ])
  let nl_misc = @gdsii.extract_nets(misc, "T", rules=[
    @gdsii.StackConnectRule::new(8, 2, 7, 2, 9, 2),
  ])
  assert_eq(nl_misc.net_count, 1)
  assert_eq(nl_misc.nets[0].name, "EDGE_PIN")
  assert_eq(nl_misc.nets[0].layers, [(7, 2)])
  let mos_misc = @gdsii.extract_mos_gates(misc, "T")
  assert_eq(mos_misc.gate_count, 2)
  assert_true(conn_approx(mos_misc.gates[0].w_over_l, 5.0))
  assert_true(conn_approx(mos_misc.gates[1].w_over_l, 5.0))

  // 4. 100 unnamed nets (covers NET_100) + multi-datatype custom connect rule on layer 7 (0 and 2)
  let many_elems : Array[@gdsii.GdsElement] = []
  for i = 0; i < 102; i = i + 1 {
    let x = i * 50
    many_elems.push(
      @gdsii.Boundary(@gdsii.Boundary::rect(7, 0, x, 0, x + 20, 20)),
    )
  }
  many_elems.push(@gdsii.Boundary(@gdsii.Boundary::rect(8, 0, 0, 0, 20, 20)))
  many_elems.push(@gdsii.Boundary(@gdsii.Boundary::rect(7, 2, 0, 0, 20, 20)))
  let lib_many = @gdsii.GdsLibrary::new("MANY", cells=[
    @gdsii.GdsCell::new("M", elements=many_elems),
  ])
  let nl_many = @gdsii.extract_nets(lib_many, "M", rules=[
    @gdsii.StackConnectRule::new(8, 0, 7, 0, 7, 2),
  ])
  assert_eq(nl_many.net_count, 102)
  let names_many = nl_many.nets.map(fn(n) { n.name })
  assert_true(names_many.contains("NET_100"))
}

///|
test "co-oriented rectangles recognize MOS channels after 45 degree rotation" {
  let leaf = @gdsii.GdsCell::new("UNIT", elements=[
    @gdsii.Boundary(@gdsii.Boundary::rect(2, 0, 0, 0, 100, 60)),
    @gdsii.Boundary(@gdsii.Boundary::rect(3, 0, 45, -40, 55, 100)),
  ])
  let top = @gdsii.GdsCell::new("TOP", elements=[
    @gdsii.Sref(
      @gdsii.Sref::new("UNIT", @gdsii.Point::new(0, 0), angle=Some(45.0)),
    ),
  ])
  let lib = @gdsii.GdsLibrary::new("GATES", cells=[top, leaf])
  let mos = @gdsii.extract_mos_gates(lib, "TOP")
  assert_eq(mos.gate_count, 1)
  assert_true(mos.rotated_channel_estimates)
  assert_eq(mos.unchecked_pairs, 0)
  assert_true(conn_approx(mos.gates[0].width_dbu, 60.0))
  assert_true(conn_approx(mos.gates[0].length_dbu, 10.0))
  assert_true(conn_approx(mos.gates[0].area_dbu2, 600.0))
  assert_true(@gdsii.extract_nets(lib, "TOP").incomplete_diffusion)
}

///|
test "isolation candidates exclude labelled conductors and components with vias" {
  let elements : Array[@gdsii.GdsElement] = [
    Boundary(@gdsii.Boundary::rect(7, 0, 0, 0, 100, 100)),
    Boundary(@gdsii.Boundary::rect(7, 0, 90, 0, 180, 100)),
    Boundary(@gdsii.Boundary::rect(7, 0, 300, 0, 400, 100)),
    Text(@gdsii.Text::new(7, 0, @gdsii.Point::new(350, 50), "PORT")),
    Boundary(@gdsii.Boundary::rect(7, 0, 600, 0, 700, 100)),
    Boundary(@gdsii.Boundary::rect(8, 0, 630, 30, 670, 70)),
    Boundary(@gdsii.Boundary::rect(9, 0, 600, 0, 700, 100)),
  ]
  let lib = @gdsii.GdsLibrary::new("NETS", cells=[
    @gdsii.GdsCell::new("TOP", elements~),
  ])
  let rep = @gdsii.extract_nets(lib, "TOP")
  assert_eq(rep.net_count, 3)
  let isolated = rep.isolated_nets()
  assert_eq(isolated.length(), 1)
  assert_eq(isolated[0].layers, [(7, 0)])
  assert_eq(isolated[0].poly_indices, [0, 1])
}
