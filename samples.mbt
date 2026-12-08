///|
/// Builds a deterministic CMOS NAND2 standard-cell IC physical layout library
/// (`1 nm` DBU, `0.001 um/DBU`) containing N-Well, Active, Poly, N+/P+ Implants,
/// Contact, Metal1, Via1, Metal2, VDD/GND power rails, and pin `TEXT` labels.
pub fn sample_cmos_nand2() -> GdsLibrary {
  let elems : Array[GdsElement] = [
    // Layer 1: N-Well (upper PMOS region)
    Boundary(Boundary::rect(1, 0, -200, 2200, 3800, 4400)),
    // Layer 2: Active / Diffusion (PMOS & NMOS islands)
    Boundary(Boundary::rect(2, 0, 200, 2600, 3400, 3800)),
    Boundary(Boundary::rect(2, 0, 200, 600, 3400, 1600)),
    // Layer 4: N-Implant (around NMOS) & Layer 5: P-Implant (around PMOS)
    Boundary(Boundary::rect(4, 0, 50, 450, 3550, 1750)),
    Boundary(Boundary::rect(5, 0, 50, 2450, 3550, 3950)),
    // Layer 3: Polysilicon gates (Input A & Input B)
    Boundary(Boundary::rect(3, 0, 900, 350, 1250, 4050)),
    Boundary(Boundary::rect(3, 0, 2200, 350, 2550, 4050)),
    // Layer 6: Contacts (Source/Drain/Gate contacts)
    Boundary(Boundary::rect(6, 0, 420, 3100, 620, 3300)),
    Boundary(Boundary::rect(6, 0, 1620, 3100, 1820, 3300)),
    Boundary(Boundary::rect(6, 0, 2820, 3100, 3020, 3300)),
    Boundary(Boundary::rect(6, 0, 420, 1000, 620, 1200)),
    Boundary(Boundary::rect(6, 0, 2820, 1000, 3020, 1200)),
    // Layer 7: Metal1 VDD/GND rails (PATH) and output net Y
    Path(
      Path::new(
        7,
        0,
        [Point::new(0, 4200), Point::new(3600, 4200)],
        width=400,
        path_type=2,
      ),
    ),
    Path(
      Path::new(
        7,
        0,
        [Point::new(0, 200), Point::new(3600, 200)],
        width=400,
        path_type=2,
      ),
    ),
    // Metal1 PMOS VDD ties & output routing
    Boundary(Boundary::rect(7, 0, 360, 3040, 680, 4200)),
    Boundary(Boundary::rect(7, 0, 2760, 3040, 3080, 4200)),
    Boundary(Boundary::rect(7, 0, 1560, 940, 1880, 3360)),
    Boundary(Boundary::rect(7, 0, 360, 200, 680, 1260)),
    // Layer 8: Via1 & Layer 9: Metal2 output strap
    Boundary(Boundary::rect(8, 0, 1640, 1980, 1800, 2140)),
    Path(
      Path::new(
        9,
        0,
        [Point::new(1720, 2060), Point::new(3400, 2060), Point::new(3400, 2500)],
        width=220,
        path_type=1,
      ),
    ),
    // Port labels
    Text(Text::new(7, 1, Point::new(1800, 4200), "VDD")),
    Text(Text::new(7, 1, Point::new(1800, 200), "GND")),
    Text(Text::new(3, 1, Point::new(1075, 2100), "A")),
    Text(Text::new(3, 1, Point::new(2375, 2100), "B")),
    Text(Text::new(9, 1, Point::new(3400, 2500), "Y")),
  ]
  GdsLibrary::new("CMOS_NAND2_LIB", cells=[
    GdsCell::new("NAND2_X1", elements=elems),
  ])
}

///|
/// Builds a hierarchical 4x4 SRAM macro (`VIA_CELL -> BITCELL -> SRAM_4X4_TOP`)
/// demonstrating `AREF` 2D cell tiling, rotated/reflected `SREF` periphery
/// decoders, and wordline/bitline metal buses.
pub fn sample_sram_4x4() -> GdsLibrary {
  let via_cell = GdsCell::new("VIA_CELL", elements=[
    Boundary(Boundary::rect(6, 0, 0, 0, 120, 120)),
    Boundary(Boundary::rect(7, 0, -40, -40, 160, 160)),
  ])
  let bitcell = GdsCell::new("BITCELL", elements=[
    // N-Well & Active
    Boundary(Boundary::rect(1, 0, 0, 0, 1000, 800)),
    Boundary(Boundary::rect(2, 0, 100, 120, 900, 320)),
    Boundary(Boundary::rect(2, 0, 100, 480, 900, 680)),
    // Poly gates
    Boundary(Boundary::rect(3, 0, 260, 80, 380, 720)),
    Boundary(Boundary::rect(3, 0, 620, 80, 740, 720)),
    // Wordline Metal1 & Bitline Metal2
    Boundary(Boundary::rect(7, 0, 0, 360, 1000, 440)),
    Boundary(Boundary::rect(9, 0, 460, 0, 540, 800)),
    // Mirrored & rotated VIA_CELL instances
    Sref(Sref::new("VIA_CELL", Point::new(140, 160))),
    Sref(
      Sref::new(
        "VIA_CELL",
        Point::new(860, 640),
        strans=Some(Strans::new(reflection_x=true)),
        angle=Some(180.0),
      ),
    ),
  ])
  let decoder = GdsCell::new("ROW_DEC_SLICE", elements=[
    Boundary(Boundary::rect(2, 0, 0, 80, 600, 720)),
    Boundary(Boundary::rect(3, 0, 220, 40, 340, 760)),
    Boundary(Boundary::rect(7, 0, 100, 340, 700, 460)),
    Text(Text::new(7, 1, Point::new(150, 400), "WL_DRV")),
  ])
  let top = GdsCell::new("SRAM_4X4_TOP", elements=[
    // 4x4 bitcell array via AREF
    Aref(
      Aref::new(
        "BITCELL",
        4,
        4,
        Point::new(1000, 0),
        Point::new(5000, 0),
        Point::new(1000, 3200),
      ),
    ),
    // 4 row decoder slices via SREF (alternating X-mirror like real memory periphery)
    Sref(Sref::new("ROW_DEC_SLICE", Point::new(0, 0))),
    Sref(
      Sref::new(
        "ROW_DEC_SLICE",
        Point::new(0, 1600),
        strans=Some(Strans::new(reflection_x=true)),
      ),
    ),
    Sref(Sref::new("ROW_DEC_SLICE", Point::new(0, 1600))),
    Sref(
      Sref::new(
        "ROW_DEC_SLICE",
        Point::new(0, 3200),
        strans=Some(Strans::new(reflection_x=true)),
      ),
    ),
    // Top power ring & I/O bus
    Path(
      Path::new(
        9,
        0,
        [
          Point::new(-200, -300),
          Point::new(5200, -300),
          Point::new(5200, 3500),
          Point::new(-200, 3500),
          Point::new(-200, -300),
        ],
        width=180,
        path_type=0,
      ),
    ),
    Text(Text::new(9, 1, Point::new(2600, 3500), "SRAM_4X4_MACRO")),
  ])
  GdsLibrary::new("SRAM_4X4_LIB", cells=[via_cell, bitcell, decoder, top])
}

///|
/// Builds a binary `.gds` byte stream deliberately populated with tapeout defects
/// (unclosed boundary, <4 vertex polygon, zero-area polygon, duplicate vertices,
/// off-grid point, negative path width, dangling `SREF`, and cyclic `CELL_A <-> CELL_B`)
/// for validating the tapeout conformance auditor and offline viewer diagnostics.
pub fn sample_audit_defects() -> Bytes raise GdsError {
  let bad_cell = GdsCell::new("DEFECTIVE_TOP", elements=[
    // Unclosed BOUNDARY + duplicate adjacent point + off-grid coordinate (103)
    Boundary(
      Boundary::new(7, 0, [
        Point::new(0, 0),
        Point::new(0, 0),
        Point::new(103, 0),
        Point::new(103, 200),
        Point::new(0, 200),
      ]),
    ),
    // < 4 vertices polygon
    Boundary(
      Boundary::new(3, 0, [
        Point::new(300, 0),
        Point::new(400, 0),
        Point::new(300, 0),
      ]),
    ),
    // Zero-area collinear polygon
    Boundary(
      Boundary::new(2, 0, [
        Point::new(500, 0),
        Point::new(700, 0),
        Point::new(600, 0),
        Point::new(500, 0),
      ]),
    ),
    // Negative path width
    Path(Path::new(9, 0, [Point::new(0, 400), Point::new(500, 500)], width=-80)),
    // Dangling SREF
    Sref(Sref::new("MISSING_PAD_CELL", Point::new(800, 200))),
    // Cyclic reference entry
    Sref(Sref::new("CYCLE_A", Point::new(0, 600))),
  ])
  let cyc_a = GdsCell::new("CYCLE_A", elements=[
    Boundary(Boundary::rect(1, 0, 0, 0, 200, 200)),
    Sref(Sref::new("CYCLE_B", Point::new(300, 0))),
  ])
  let cyc_b = GdsCell::new("CYCLE_B", elements=[
    Boundary(Boundary::rect(1, 0, 0, 0, 100, 100)),
    Sref(Sref::new("CYCLE_A", Point::new(0, 300))),
  ])
  let lib = GdsLibrary::new("DEFECT_TAPE_LIB", cells=[bad_cell, cyc_a, cyc_b])
  encode_library(lib)
}
