///|
test "all three normal IC macros (RingOsc, SRAM 4x4, NAND2) are audit-clean and 0-DRC" {
  let osc = @gdsii.sample_ring_oscillator()
  assert_eq(@gdsii.audit_library(osc).error_count, 0)
  assert_eq(@gdsii.audit_library(osc).warning_count, 0)
  assert_eq(@gdsii.top_cells(osc), ["RING_OSC_5_TOP"])
  let drc_osc = @gdsii.check_drc(osc, "RING_OSC_5_TOP")
  assert_eq(drc_osc.rules_checked, 13)
  assert_eq(drc_osc.violation_count, 0)
  assert_eq(@gdsii.decode_bytes(@gdsii.encode_library(osc)), osc)

  let sram = @gdsii.sample_sram_4x4()
  assert_eq(@gdsii.audit_library(sram).error_count, 0)
  assert_eq(@gdsii.audit_library(sram).warning_count, 0)
  let drc_sram = @gdsii.check_drc(sram, "SRAM_4X4_TOP")
  assert_eq(drc_sram.violation_count, 0)

  let nand = @gdsii.sample_cmos_nand2()
  assert_eq(@gdsii.audit_library(nand).error_count, 0)
  assert_eq(@gdsii.audit_library(nand).warning_count, 0)
  let drc_nand = @gdsii.check_drc(nand, "NAND2_X1")
  assert_eq(drc_nand.violation_count, 0)
}

///|
test "sample_audit_defects combines stream/audit defects with 6 Manhattan DRC violations" {
  let raw = @gdsii.sample_audit_defects()
  let lib = @gdsii.decode_bytes(raw)
  let drc = @gdsii.check_drc(lib, "DEFECTIVE_TOP")
  assert_eq(drc.violation_count, 6)
  let rules = drc.violations.map(fn(v) { v.rule_name })
  assert_true(rules.contains("POLY.W.1"))
  assert_true(rules.contains("POLY.S.1"))
  assert_true(rules.contains("M1.W.1"))
  assert_true(rules.contains("M1.S.1"))
  assert_true(rules.contains("CO.E.M1"))
  assert_true(rules.contains("VIA1.E.M2"))
}

///|
test "union-first DRC eliminates false enclosures across abutting metal shapes and checks ring width" {
  // Two abutting M1 rectangles (x=0..100 and x=100..200) enclosing a centered Via1 [50..150, 50..150]
  // Without union-first, neither rectangle alone encloses Via1; WITH union-first, merged M1 [0..200, 0..200] encloses with 50 >= 30!
  let lib = @gdsii.GdsLibrary::new("ABUT", cells=[
    @gdsii.GdsCell::new("TOP", elements=[
      @gdsii.Boundary(@gdsii.Boundary::rect(7, 0, 0, 0, 100, 200)),
      @gdsii.Boundary(@gdsii.Boundary::rect(7, 0, 100, 0, 200, 200)),
      @gdsii.Boundary(@gdsii.Boundary::rect(8, 0, 50, 50, 150, 150)),
      // Closed Metal2 ring (width=180) with centered inner block: verify keyhole slit does not cause MinWidth false positive
      @gdsii.Path(
        @gdsii.Path::new(
          9,
          0,
          [
            @gdsii.Point::new(500, 1000),
            @gdsii.Point::new(1500, 1000),
            @gdsii.Point::new(1500, 2000),
            @gdsii.Point::new(500, 2000),
            @gdsii.Point::new(500, 1000),
          ],
          width=180,
          path_type=0,
        ),
      ),
      // Via1 enclosed in L-shaped merged M1 with 20 DBU inner margin (< 30 -> caught via binary-search enclosure!)
      @gdsii.Boundary(@gdsii.Boundary::rect(7, 0, 2000, 0, 2400, 200)),
      @gdsii.Boundary(@gdsii.Boundary::rect(7, 0, 2000, 200, 2200, 400)),
      @gdsii.Boundary(@gdsii.Boundary::rect(8, 0, 2020, 20, 2120, 120)),
    ]),
  ])
  let rep = @gdsii.check_drc(lib, "TOP", rules=[
    @gdsii.DrcRule::new("M2.W", MinWidth, 9, 0, 80),
    @gdsii.DrcRule::new(
      "V1.E.M1",
      Enclosure,
      8,
      0,
      30,
      enclosing_layer=7,
      enclosing_datatype=0,
    ),
  ])
  assert_eq(rep.violation_count, 1)
  assert_eq(rep.violations[0].rule_name, "V1.E.M1")
  assert_true((rep.violations[0].measured_dbu - 20.0).abs() < 1.0e-6)
}

///|
test "drc handles non-Manhattan outer enclosures, multi-side rect margins, diamond spacing, and fractional coords" {
  let lib = @gdsii.GdsLibrary::new("DRC_EXTRA", cells=[
    @gdsii.GdsCell::new("TOP", elements=[
      // Non-Manhattan round-cap M2 enclosing Via1 (pass) and tight Via1 (fail) and outside Via1
      @gdsii.Path(
        @gdsii.Path::new(
          9,
          0,
          [@gdsii.Point::new(0, 500), @gdsii.Point::new(800, 500)],
          width=260,
          path_type=1,
        ),
      ),
      @gdsii.Boundary(@gdsii.Boundary::rect(8, 0, 150, 450, 250, 550)),
      @gdsii.Boundary(@gdsii.Boundary::rect(8, 0, 450, 390, 550, 490)),
      @gdsii.Boundary(@gdsii.Boundary::rect(8, 0, 450, 625, 550, 725)),
      // Diamond 4-vertex polygon vs rectangle with gap on left/right (covers is_axis_rect_pts false & bbox_gap left branch)
      @gdsii.Boundary(
        @gdsii.Boundary::new(7, 0, [
          @gdsii.Point::new(2000, 50),
          @gdsii.Point::new(2050, 0),
          @gdsii.Point::new(2100, 50),
          @gdsii.Point::new(2050, 100),
          @gdsii.Point::new(2000, 50),
        ]),
      ),
      @gdsii.Boundary(@gdsii.Boundary::rect(7, 0, 1850, 0, 1950, 100)),
      // Non-Manhattan triangles out of x-order + 4-pt trapezoid (covers is_axis_rect_pts false & bbox_gap left branch)
      @gdsii.Boundary(
        @gdsii.Boundary::new(7, 0, [
          @gdsii.Point::new(7200, 0),
          @gdsii.Point::new(7400, 0),
          @gdsii.Point::new(7350, 200),
          @gdsii.Point::new(7250, 200),
          @gdsii.Point::new(7200, 0),
        ]),
      ),
      @gdsii.Boundary(
        @gdsii.Boundary::new(7, 0, [
          @gdsii.Point::new(7040, 20),
          @gdsii.Point::new(7140, 20),
          @gdsii.Point::new(7100, 180),
          @gdsii.Point::new(7040, 20),
        ]),
      ),
      // Non-Manhattan round-cap top-margin shortfall (covers non-Manhattan m_t < m)
      @gdsii.Boundary(@gdsii.Boundary::rect(8, 0, 450, 520, 550, 620)),
      // Rectangular enclosures failing on right, bottom, and top margins + fractional path width 15
      @gdsii.Boundary(@gdsii.Boundary::rect(7, 0, 3000, 0, 3200, 200)),
      @gdsii.Boundary(@gdsii.Boundary::rect(8, 0, 3090, 50, 3190, 150)),
      @gdsii.Boundary(@gdsii.Boundary::rect(7, 0, 4000, 0, 4200, 200)),
      @gdsii.Boundary(@gdsii.Boundary::rect(8, 0, 4050, 10, 4150, 110)),
      @gdsii.Boundary(@gdsii.Boundary::rect(7, 0, 5000, 0, 5200, 200)),
      @gdsii.Boundary(@gdsii.Boundary::rect(8, 0, 5050, 50, 5150, 190)),
      // Fractional odd-width L-path enclosing a fractional-origin path-converted polygon (covers try_pts_to_int/try_bbox_to_int None)
      @gdsii.Path(
        @gdsii.Path::new(
          7,
          0,
          [
            @gdsii.Point::new(6000, 50),
            @gdsii.Point::new(6300, 50),
            @gdsii.Point::new(6300, 400),
          ],
          width=201,
          path_type=2,
        ),
      ),
      @gdsii.Path(
        @gdsii.Path::new(
          8,
          0,
          [@gdsii.Point::new(6200, 50), @gdsii.Point::new(6290, 50)],
          width=99,
          path_type=0,
        ),
      ),
    ]),
  ])
  let rep = @gdsii.check_drc(lib, "TOP", rules=[
    @gdsii.DrcRule::new(
      "V1.E.M2",
      Enclosure,
      8,
      0,
      30,
      enclosing_layer=9,
      enclosing_datatype=0,
    ),
    @gdsii.DrcRule::new(
      "V1.E.M1",
      Enclosure,
      8,
      0,
      30,
      enclosing_layer=7,
      enclosing_datatype=0,
    ),
    @gdsii.DrcRule::new("M1.S.1", MinSpacing, 7, 0, 120),
  ])
  assert_true(rep.violation_count >= 5)
}

///|
test "drc MinWidth detects narrow rectangle and narrow L-shaped leg" {
  // L-shaped polygon whose bbox is 1000x1000 while one arm is only 60 DBU wide
  let l_shape = @gdsii.GdsElement::Boundary(
    @gdsii.Boundary::new(7, 0, [
      @gdsii.Point::new(0, 0),
      @gdsii.Point::new(1000, 0),
      @gdsii.Point::new(1000, 60),
      @gdsii.Point::new(200, 60),
      @gdsii.Point::new(200, 1000),
      @gdsii.Point::new(0, 1000),
      @gdsii.Point::new(0, 0),
    ]),
  )
  let rect_thin = @gdsii.GdsElement::Boundary(
    @gdsii.Boundary::rect(3, 0, 0, 0, 90, 500),
  )
  let lib = @gdsii.GdsLibrary::new("MW", cells=[
    @gdsii.GdsCell::new("TOP", elements=[l_shape, rect_thin]),
  ])
  let rep = @gdsii.check_drc(lib, "TOP", rules=[
    @gdsii.DrcRule::new("M1.W", MinWidth, 7, 0, 80),
    @gdsii.DrcRule::new("POLY.W", MinWidth, 3, 0, 120),
  ])
  assert_eq(rep.violation_count, 2)
  assert_eq(rep.violations[0].rule_name, "M1.W")
  assert_true((rep.violations[0].measured_dbu - 60.0).abs() < 1.0e-6)
  assert_eq(rep.violations[1].rule_name, "POLY.W")
  assert_true((rep.violations[1].measured_dbu - 90.0).abs() < 1.0e-6)
}

///|
test "drc MinWidth handles diagonal non-Manhattan polygon fallback cleanly" {
  let tri = @gdsii.GdsElement::Boundary(
    @gdsii.Boundary::new(7, 0, [
      @gdsii.Point::new(0, 0),
      @gdsii.Point::new(50, 0),
      @gdsii.Point::new(25, 100),
      @gdsii.Point::new(0, 0),
    ]),
  )
  let lib = @gdsii.GdsLibrary::new("NM", cells=[
    @gdsii.GdsCell::new("T", elements=[tri]),
  ])
  let rep = @gdsii.check_drc(lib, "T", rules=[
    @gdsii.DrcRule::new("M1.W", MinWidth, 7, 0, 80),
  ])
  assert_eq(rep.violation_count, 1)
  assert_true((rep.violations[0].measured_dbu - 50.0).abs() < 1.0e-6)
}

///|
test "drc MinSpacing detects close disjoint rectangles while ignoring touching polygons" {
  let lib = @gdsii.GdsLibrary::new("SP", cells=[
    @gdsii.GdsCell::new("TOP", elements=[
      // Pair 1: gap = 80 < 120 (violation)
      @gdsii.Boundary(@gdsii.Boundary::rect(7, 0, 0, 0, 200, 200)),
      @gdsii.Boundary(@gdsii.Boundary::rect(7, 0, 280, 0, 480, 200)),
      // Pair 2: touching (gap = 0, same net -> clean)
      @gdsii.Boundary(@gdsii.Boundary::rect(7, 0, 1000, 0, 1200, 200)),
      @gdsii.Boundary(@gdsii.Boundary::rect(7, 0, 1200, 0, 1400, 200)),
      // Pair 3: far away (gap = 520 >= 120 -> clean)
      @gdsii.Boundary(@gdsii.Boundary::rect(7, 0, 2000, 0, 2200, 200)),
      // Diagonal corner spacing: dx=60, dy=80 -> dist=100 < 120 (violation)
      @gdsii.Boundary(@gdsii.Boundary::rect(9, 0, 0, 0, 100, 100)),
      @gdsii.Boundary(@gdsii.Boundary::rect(9, 0, 160, 180, 260, 280)),
    ]),
  ])
  let rep = @gdsii.check_drc(lib, "TOP", rules=[
    @gdsii.DrcRule::new("M1.S", MinSpacing, 7, 0, 120),
    @gdsii.DrcRule::new("M2.S", MinSpacing, 9, 0, 120),
  ])
  assert_eq(rep.violation_count, 2)
  assert_true((rep.violations[0].measured_dbu - 80.0).abs() < 1.0e-6)
  assert_eq(rep.violations[0].bbox, @gdsii.BBox::new(200.0, 0.0, 280.0, 200.0))
  assert_true((rep.violations[1].measured_dbu - 100.0).abs() < 1.0e-6)
}

///|
test "drc Enclosure checks both uncovered vias and insufficient margin" {
  let lib = @gdsii.GdsLibrary::new("ENC", cells=[
    @gdsii.GdsCell::new("TOP", elements=[
      // Via 1: completely uncovered by M1
      @gdsii.Boundary(@gdsii.Boundary::rect(8, 0, 0, 0, 100, 100)),
      // Via 2: covered by M1 with only 15 DBU margin on left (< 30)
      @gdsii.Boundary(@gdsii.Boundary::rect(8, 0, 500, 0, 600, 100)),
      @gdsii.Boundary(@gdsii.Boundary::rect(7, 0, 485, -50, 650, 150)),
      // Via 3: enclosed by an L-shaped M1 PATH with >= 50 DBU margin -> clean
      @gdsii.Boundary(@gdsii.Boundary::rect(8, 0, 1200, 50, 1300, 150)),
      @gdsii.Path(
        @gdsii.Path::new(
          7,
          0,
          [
            @gdsii.Point::new(1100, 100),
            @gdsii.Point::new(1250, 100),
            @gdsii.Point::new(1250, 500),
          ],
          width=220,
          path_type=2,
        ),
      ),
    ]),
  ])
  let rep = @gdsii.check_drc(lib, "TOP", rules=[
    @gdsii.DrcRule::new(
      "V1.E.M1",
      Enclosure,
      8,
      0,
      30,
      enclosing_layer=7,
      enclosing_datatype=0,
    ),
  ])
  assert_eq(rep.violation_count, 2)
  assert_true((rep.violations[0].measured_dbu - 0.0).abs() < 1.0e-6)
  assert_true((rep.violations[1].measured_dbu - 15.0).abs() < 1.0e-6)
}

///|
test "drc Enclosure catches via sitting in empty notch of L-shaped metal and handles empty/small rules" {
  let lib = @gdsii.GdsLibrary::new("NOTCH", cells=[
    @gdsii.GdsCell::new("TOP", elements=[
      // L-shaped M1 covering left (0..200, 0..1000) and bottom (0..1000, 0..200)
      @gdsii.Path(
        @gdsii.Path::new(
          7,
          0,
          [
            @gdsii.Point::new(100, 900),
            @gdsii.Point::new(100, 100),
            @gdsii.Point::new(900, 100),
          ],
          width=200,
          path_type=2,
        ),
      ),
      // Via sitting in the empty notch (500..600, 500..600): inside M1 bbox, outside M1 polygon
      @gdsii.GdsElement::Boundary(
        @gdsii.Boundary::rect(8, 0, 500, 500, 600, 600),
      ),
      // Small spacing pair for thresh < 50 cell_sz fallback
      @gdsii.GdsElement::Boundary(@gdsii.Boundary::rect(9, 0, 0, 0, 100, 100)),
      @gdsii.GdsElement::Boundary(@gdsii.Boundary::rect(9, 0, 110, 0, 210, 100)),
    ]),
  ])
  let rep = @gdsii.check_drc(lib, "TOP", rules=[
    @gdsii.DrcRule::new(
      "V1.E.M1.NOTCH",
      Enclosure,
      8,
      0,
      30,
      enclosing_layer=7,
      enclosing_datatype=0,
    ),
    @gdsii.DrcRule::new("M2.S.SMALL", MinSpacing, 9, 0, 20),
    @gdsii.DrcRule::new("EMPTY.W", MinWidth, 99, 0, 100),
  ])
  assert_eq(rep.violation_count, 2)
  assert_eq(rep.violations[0].rule_name, "V1.E.M1.NOTCH")
  assert_true((rep.violations[0].measured_dbu - 0.0).abs() < 1.0e-6)
  assert_eq(rep.violations[1].rule_name, "M2.S.SMALL")
  assert_true((rep.violations[1].measured_dbu - 10.0).abs() < 1.0e-6)
}

///|
test "non-Manhattan metal notch cuts into contact enclosure between corners" {
  let metal = [
    (0, 0),
    (300, 0),
    (300, 290),
    (290, 300),
    (165, 300),
    (165, 170),
    (150, 170),
    (150, 300),
    (0, 300),
    (0, 0),
  ].map(fn(p) { @gdsii.Point::new(p.0, p.1) })
  let lib = @gdsii.GdsLibrary::new("L", cells=[
    @gdsii.GdsCell::new("TOP", elements=[
      @gdsii.Boundary(@gdsii.Boundary::new(7, 0, metal)),
      @gdsii.Boundary(@gdsii.Boundary::rect(6, 0, 120, 100, 170, 150)),
    ]),
  ])
  let rep = @gdsii.check_drc(lib, "TOP")
  assert_true(
    rep.violations.any(fn(v) {
      v.rule_name == "CO.E.M1" && v.measured_dbu == 20.0
    }),
  )
  assert_true(rep.approximate_rules.contains("CO.E.M1"))
  let unmatched = @gdsii.check_drc(lib, "TOP", rules=[
    @gdsii.DrcRule::new("OUTSIDE", MinWidth, 200, 0, 10),
  ])
  assert_eq(unmatched.rules_checked, 1)
  assert_eq(unmatched.rules_applied, 0)
}

///|
fn directional_enclosure_test_lib(outer : @gdsii.Boundary) -> @gdsii.GdsLibrary {
  @gdsii.GdsLibrary::new("DIR", cells=[
    @gdsii.GdsCell::new("TOP", elements=[
      Boundary(@gdsii.Boundary::rect(6, 0, 100, 100, 300, 300)),
      Boundary(outer),
    ]),
  ])
}

///|
fn directional_enclosure_test_rule() -> @gdsii.DrcRule {
  @gdsii.DrcRule::new("CO.EXT.M1", Enclosure, 6, 0, 30, enclosing_layer=7)
}

///|
test "enclosure can require directional extension with full perpendicular coverage" {
  let lib = directional_enclosure_test_lib(
    @gdsii.Boundary::rect(7, 0, 60, 97, 340, 303),
  )
  let rule = directional_enclosure_test_rule()
  let both = @gdsii.check_drc(lib, "TOP", rules=[rule])
  let x = @gdsii.check_drc(lib, "TOP", rules=[rule.with_enclosure_axis(AlongX)])
  let y = @gdsii.check_drc(lib, "TOP", rules=[rule.with_enclosure_axis(AlongY)])
  assert_eq(both.violations[0].measured_dbu, 3.0)
  assert_eq(x.violation_count, 0)
  assert_eq(y.violations[0].measured_dbu, 3.0)
  assert_true(y.violations[0].message.contains("Y extension"))
}

///|
test "directional extension catches a concave notch inside the expanded window" {
  let outer = @gdsii.Boundary::new(7, 0, [
    @gdsii.Point::new(0, 0),
    @gdsii.Point::new(500, 0),
    @gdsii.Point::new(500, 150),
    @gdsii.Point::new(325, 150),
    @gdsii.Point::new(325, 250),
    @gdsii.Point::new(500, 250),
    @gdsii.Point::new(500, 410),
    @gdsii.Point::new(0, 410),
    @gdsii.Point::new(0, 0),
  ])
  let lib = directional_enclosure_test_lib(outer)
  let rule = directional_enclosure_test_rule()
  let x = @gdsii.check_drc(lib, "TOP", rules=[rule.with_enclosure_axis(AlongX)])
  let y = @gdsii.check_drc(lib, "TOP", rules=[rule.with_enclosure_axis(AlongY)])
  assert_eq(x.violations[0].measured_dbu, 25.0)
  assert_eq(y.violation_count, 0)
}

///|
test "extension rejects uncovered perpendicular geometry at zero threshold" {
  let lib = directional_enclosure_test_lib(
    @gdsii.Boundary::rect(7, 0, 50, 105, 350, 310),
  )
  let rule = @gdsii.DrcRule::new(
    "CO.EXT.M1",
    Enclosure,
    6,
    0,
    0,
    enclosing_layer=7,
  )
  let x = @gdsii.check_drc(lib, "TOP", rules=[rule.with_enclosure_axis(AlongX)])
  assert_eq(x.violation_count, 1)
  assert_eq(x.violations[0].measured_dbu, 0.0)
}
