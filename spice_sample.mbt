///|
fn sram_track_y(track : Int32) -> Int32 {
  4000 + track * 400
}

///|
fn add_sram_terminal(
  elements : Array[GdsElement],
  x : Int32,
  y : Int32,
  track : Int32,
) -> Unit {
  let end = sram_track_y(track)
  elements.push(Boundary(Boundary::rect(6, 0, x - 60, y - 60, x + 60, y + 60)))
  elements.push(
    Boundary(Boundary::rect(7, 0, x - 90, y - 90, x + 90, end + 90)),
  )
  elements.push(
    Boundary(Boundary::rect(8, 0, x - 60, end - 60, x + 60, end + 60)),
  )
}

///|
/// Builds an electrically routed 4×4 array of six-transistor SRAM bitcells.
/// The fixture exports VDD/GND, four wordlines, and four complementary bitline
/// pairs. Internal storage nodes are isolated per bitcell.
pub fn sample_spice_sram_4x4() -> GdsLibrary {
  let pitch_x = 16000
  let pitch_y = 7600
  let cell : Array[GdsElement] = []
  let vdd = 0
  let gnd = 1
  let q = 2
  let qb = 3
  let wl = 4
  let bl = 5
  let blb = 6
  // Type, channel width, low-diffusion track, gate track, high-diffusion track.
  let devices = [
    (true, 900, vdd, qb, q),
    (false, 1200, gnd, qb, q),
    (true, 900, vdd, q, qb),
    (false, 1200, gnd, q, qb),
    (false, 650, bl, wl, q),
    (false, 650, blb, wl, qb),
  ]
  for i, (p_type, width, low, gate, high) in devices {
    let x = 1800 + i * 2000
    if p_type {
      cell.push(Boundary(Boundary::rect(1, 0, x - 100, 1520, x + 1500, 2750)))
    }
    cell.push(Boundary(Boundary::rect(2, 0, x, 1600, x + 1400, 1600 + width)))
    cell.push(Boundary(Boundary::rect(3, 0, x + 600, 1100, x + 800, 3100)))
    add_sram_terminal(cell, x + 300, 1600 + width / 2, low)
    add_sram_terminal(cell, x + 700, 1300, gate)
    add_sram_terminal(cell, x + 1100, 1600 + width / 2, high)
  }
  // One Metal2 track per role, with separate storage and bitline stubs.
  for track = 0; track < 7; track = track + 1 {
    let (left, right) = match track {
      0 | 1 | 4 => (0, pitch_x)
      5 => (800, pitch_x - 500)
      6 => (1100, pitch_x - 500)
      _ => (1500, pitch_x - 500)
    }
    let y = sram_track_y(track)
    cell.push(Boundary(Boundary::rect(9, 0, left, y - 100, right, y + 100)))
  }
  // Continuous vertical Metal1 columns join successive rows.
  for (x, track) in [(300, vdd), (600, gnd), (900, bl), (1200, blb)] {
    let y = sram_track_y(track)
    cell.push(Boundary(Boundary::rect(7, 0, x - 90, 0, x + 90, pitch_y)))
    cell.push(Boundary(Boundary::rect(8, 0, x - 60, y - 60, x + 60, y + 60)))
  }
  let top : Array[GdsElement] = [
    Aref(
      Aref::new(
        "BITCELL_6T",
        4,
        4,
        Point::new(0, 0),
        Point::new(4 * pitch_x, 0),
        Point::new(0, 4 * pitch_y),
      ),
    ),
    Text(Text::new(7, 1, Point::new(300, 200), "VDD")),
    Text(Text::new(7, 1, Point::new(600, 200), "GND")),
  ]
  for i = 0; i < 4; i = i + 1 {
    let suffix = i.to_string()
    top.push(
      Text(
        Text::new(
          9,
          1,
          Point::new(100, i * pitch_y + sram_track_y(wl)),
          "WL" + suffix,
        ),
      ),
    )
    top.push(
      Text(Text::new(7, 1, Point::new(900 + i * pitch_x, 200), "BL" + suffix)),
    )
    top.push(
      Text(Text::new(7, 1, Point::new(1200 + i * pitch_x, 200), "BLB" + suffix)),
    )
  }
  GdsLibrary::new("SRAM_4X4_6T_LIB", cells=[
    GdsCell::new("BITCELL_6T", elements=cell),
    GdsCell::new("SRAM_4X4_6T", elements=top),
  ])
}
