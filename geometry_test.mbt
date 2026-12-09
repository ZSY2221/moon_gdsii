///|
fn approx(a : Double, b : Double, tol~ : Double = 1.0e-6) -> Bool {
  (a - b).abs() <= tol
}

///|
test "Transform2D canonical order: reflect X -> scale -> rotate -> translate" {
  let t = @gdsii.Transform2D::from_gds(
    Some(@gdsii.Strans::new(reflection_x=true)),
    Some(2.0),
    Some(90.0),
    @gdsii.PointF::new(100.0, 200.0),
  )
  // (10, 5): reflectX -> (10, -5) -> scale 2 -> (20, -10) -> rot90 -> (10, 20) -> + (100,200) -> (110, 220)
  let p = t.apply(@gdsii.PointF::new(10.0, 5.0))
  assert_true(approx(p.x, 110.0))
  assert_true(approx(p.y, 220.0))
  let id = @gdsii.Transform2D::identity()
  let comp = t.compose(id)
  assert_true(approx(comp.apply(@gdsii.PointF::new(10.0, 5.0)).x, 110.0))
}

///|
test "CellDag detects top cells, dangling refs, and cyclic reference chains" {
  let a = @gdsii.GdsCell::new("A", elements=[
    @gdsii.Sref(@gdsii.Sref::new("B", @gdsii.Point::new(0, 0))),
    @gdsii.Sref(@gdsii.Sref::new("GHOST", @gdsii.Point::new(0, 0))),
  ])
  let b = @gdsii.GdsCell::new("B", elements=[
    @gdsii.Sref(@gdsii.Sref::new("C", @gdsii.Point::new(0, 0))),
  ])
  let c = @gdsii.GdsCell::new("C", elements=[
    @gdsii.Sref(@gdsii.Sref::new("A", @gdsii.Point::new(0, 0))),
  ])
  let top = @gdsii.GdsCell::new("TOP", elements=[
    @gdsii.Aref(
      @gdsii.Aref::new(
        "LEAF",
        2,
        2,
        @gdsii.Point::new(0, 0),
        @gdsii.Point::new(200, 0),
        @gdsii.Point::new(0, 200),
      ),
    ),
  ])
  let leaf = @gdsii.GdsCell::new("LEAF", elements=[
    @gdsii.Boundary(@gdsii.Boundary::rect(1, 0, 0, 0, 50, 50)),
  ])
  let lib = @gdsii.GdsLibrary::new("DAG_LIB", cells=[a, b, c, top, leaf])
  let dag = @gdsii.build_cell_dag(lib)
  assert_eq(dag.top_cells, ["TOP"])
  assert_eq(@gdsii.top_cells(lib), ["TOP"])
  assert_eq(dag.dangling_refs, [("A", "GHOST")])
  assert_eq(dag.cycles.length(), 1)
  assert_eq(@gdsii.find_cycles(lib).length(), 1)
  let r_cyc : Result[@gdsii.FlattenedCell, @gdsii.GdsError] = Ok(
    @gdsii.flatten_cell(lib, "A"),
  ) catch {
    e => Err(e)
  }
  assert_true(r_cyc is Err(@gdsii.CyclicReference(_)))
  let r_miss : Result[@gdsii.FlattenedCell, @gdsii.GdsError] = Ok(
    @gdsii.flatten_cell(lib, "NONEXISTENT"),
  ) catch {
    e => Err(e)
  }
  assert_true(r_miss is Err(@gdsii.DanglingReference(_, _)))
}

///|
test "path_to_polygon covers pathtype 0, 1, 2, 4 and bends" {
  let pts = [@gdsii.Point::new(0, 0), @gdsii.Point::new(100, 0)]
  // Type 0: flush -> 100 x 20 = 2000
  let p0 = @gdsii.path_to_polygon(
    @gdsii.Path::new(1, 0, pts, width=20, path_type=0),
  )
  assert_true(approx(@gdsii.polygon_area(p0), 2000.0))
  // Type 2: half-width extended -> 120 x 20 = 2400
  let p2 = @gdsii.path_to_polygon(
    @gdsii.Path::new(1, 0, pts, width=20, path_type=2),
  )
  assert_true(approx(@gdsii.polygon_area(p2), 2400.0))
  // Type 4: custom bgn_extn=5, end_extn=15 -> 120 x 20 = 2400
  let p4 = @gdsii.path_to_polygon(
    @gdsii.Path::new(
      1,
      0,
      pts,
      width=20,
      path_type=4,
      bgn_extn=Some(5),
      end_extn=Some(15),
    ),
  )
  assert_true(approx(@gdsii.polygon_area(p4), 2400.0))
  // Type 1: round caps -> 100*20 + pi*10^2 ≈ 2314.159
  let p1 = @gdsii.path_to_polygon(
    @gdsii.Path::new(1, 0, pts, width=20, path_type=1),
    round_segments=32,
  )
  assert_true(approx(@gdsii.polygon_area(p1), 2000.0 + 314.159, tol=5.0))
  // 90 degree bend (L-shape): 100x20 + 100x20 - overlap 20x20?
  // Segment (0,0)->(100,0)->(100,100) width=20, flush: center length 100 + 100 = 200, width 20 -> exact area = 4000!
  let l_pts = [
    @gdsii.Point::new(0, 0),
    @gdsii.Point::new(100, 0),
    @gdsii.Point::new(100, 100),
  ]
  let pl = @gdsii.path_to_polygon(
    @gdsii.Path::new(1, 0, l_pts, width=20, path_type=0),
  )
  assert_true(approx(@gdsii.polygon_area(pl), 4000.0))
  // Sharp 180-deg hairpin exercises bevel fallback without NaN/Inf
  let hairpin = [
    @gdsii.Point::new(0, 0),
    @gdsii.Point::new(100, 0),
    @gdsii.Point::new(0, 0),
  ]
  let ph = @gdsii.path_to_polygon(@gdsii.Path::new(1, 0, hairpin, width=20))
  assert_true(ph.length() >= 4)
  // Degenerate paths
  assert_eq(@gdsii.path_to_polygon(@gdsii.Path::new(1, 0, pts, width=0)), [])
  assert_eq(
    @gdsii.path_to_polygon(
      @gdsii.Path::new(
        1,
        0,
        [@gdsii.Point::new(5, 5), @gdsii.Point::new(5, 5)],
        width=20,
      ),
    ),
    [],
  )
}

///|
test "flatten_cell expands AREF, BOX, layer filter, max_depth, and allow_dangling" {
  let sub = @gdsii.GdsCell::new("SUB", elements=[
    @gdsii.Boundary(@gdsii.Boundary::rect(1, 0, 0, 0, 10, 10)),
    @gdsii.Box(
      @gdsii.Box::new(2, 0, [
        @gdsii.Point::new(0, 0),
        @gdsii.Point::new(5, 0),
        @gdsii.Point::new(5, 5),
        @gdsii.Point::new(0, 5),
        @gdsii.Point::new(0, 0),
      ]),
    ),
    @gdsii.Text(@gdsii.Text::new(1, 1, @gdsii.Point::new(5, 5), "PIN")),
  ])
  let top = @gdsii.GdsCell::new("TOP", elements=[
    @gdsii.Aref(
      @gdsii.Aref::new(
        "SUB",
        3,
        2,
        @gdsii.Point::new(100, 200),
        @gdsii.Point::new(400, 200),
        @gdsii.Point::new(100, 600),
      ),
    ),
    @gdsii.Sref(@gdsii.Sref::new("MISSING", @gdsii.Point::new(0, 0))),
  ])
  let lib = @gdsii.GdsLibrary::new("AR_LIB", cells=[sub, top])
  // Strict mode rejects missing SREF
  let r_strict : Result[@gdsii.FlattenedCell, @gdsii.GdsError] = Ok(
    @gdsii.flatten_cell(lib, "TOP"),
  ) catch {
    e => Err(e)
  }
  assert_true(r_strict is Err(@gdsii.DanglingReference("TOP", "MISSING")))
  // allow_dangling succeeds and expands 3x2 = 6 instances (12 polys, 6 texts)
  let flat = @gdsii.flatten_cell(
    lib,
    "TOP",
    options=@gdsii.FlattenOptions::new(allow_dangling=true),
  )
  assert_eq(flat.polygons.length(), 12)
  assert_eq(flat.texts.length(), 6)
  let bb = flat.bbox.unwrap()
  assert_true(approx(bb.min_x, 100.0))
  assert_true(approx(bb.min_y, 200.0))
  assert_true(approx(bb.max_x, 310.0))
  assert_true(approx(bb.max_y, 410.0))
  // Layer filter keeps only layer (1, 0)
  let flat_l1 = @gdsii.flatten_cell(
    lib,
    "TOP",
    options=@gdsii.FlattenOptions::new(
      layer_filter=Some([(1, 0)]),
      allow_dangling=true,
    ),
  )
  assert_eq(flat_l1.polygons.length(), 6)
  assert_eq(flat_l1.texts.length(), 0)
  // max_depth = 0 ignores SREF/AREF children
  let flat_d0 = @gdsii.flatten_cell(
    lib,
    "TOP",
    options=@gdsii.FlattenOptions::new(max_depth=0, allow_dangling=true),
  )
  assert_eq(flat_d0.polygons.length(), 0)
}

///|
test "analyze_density computes deduplicated single-layer CMP tiles and window compliance" {
  // Chip bbox 0..1000 x 0..1000 = 1.0 um^2 (with 1nm DBU).
  // Two overlapping M1 (7,0) rectangles [0..500, 0..1000] and [0..300, 0..1000] must union to 0.5 um^2 (not 0.8)!
  let cell = @gdsii.GdsCell::new("CMP_TEST", elements=[
    @gdsii.Boundary(@gdsii.Boundary::rect(1, 0, 0, 0, 1000, 1000)),
    @gdsii.Boundary(@gdsii.Boundary::rect(7, 0, 0, 0, 500, 1000)),
    @gdsii.Boundary(@gdsii.Boundary::rect(7, 0, 0, 0, 300, 1000)),
  ])
  let lib = @gdsii.GdsLibrary::new("CMP", cells=[cell])
  let rep = @gdsii.analyze_density(lib, "CMP_TEST", tile_cols=2, tile_rows=2)
  assert_true(approx(rep.chip_area_um2, 1.0))
  assert_eq(rep.layers.length(), 2)
  assert_eq(rep.layers[0].layer, 1)
  assert_true(approx(rep.layers[0].density_ratio, 1.0))
  assert_eq(rep.layers[1].layer, 7)
  assert_eq(rep.layers[1].polygon_count, 2)
  assert_true(approx(rep.layers[1].area_um2, 0.5))
  assert_true(approx(rep.layers[1].density_ratio, 0.5))
  assert_eq(rep.cmp_layer, Some((7, 0)))
  assert_eq(rep.tiles.length(), 4)
  for t in rep.tiles {
    assert_true(t.density_ratio >= 0.0 && t.density_ratio <= 1.0)
  }
  assert_true(approx(rep.max_tile_density, 1.0))
  assert_true(approx(rep.min_tile_density, 0.0))
  assert_false(rep.cmp_window_pass)

  // Explicit cmp_layer=(1, 0) yields 100% uniform tile density across all 4 quadrants
  let rep1 = @gdsii.analyze_density(
    lib,
    "CMP_TEST",
    tile_cols=2,
    tile_rows=2,
    cmp_layer=Some((1, 0)),
  )
  assert_eq(rep1.cmp_layer, Some((1, 0)))
  assert_true(approx(rep1.min_tile_density, 1.0))
  assert_true(approx(rep1.max_tile_density, 1.0))
  assert_false(rep1.cmp_window_pass)

  // Uniform 50% fill across every tile passes 20%..75% foundry CMP window
  let uniform = @gdsii.GdsLibrary::new("UNI", cells=[
    @gdsii.GdsCell::new("U", elements=[
      @gdsii.Boundary(@gdsii.Boundary::rect(1, 0, 0, 0, 1000, 1000)),
      @gdsii.Boundary(@gdsii.Boundary::rect(7, 0, 0, 250, 1000, 750)),
    ]),
  ])
  let rep_u = @gdsii.analyze_density(uniform, "U", tile_cols=2, tile_rows=2)
  assert_true(approx(rep_u.min_tile_density, 0.5))
  assert_true(approx(rep_u.max_tile_density, 0.5))
  assert_true(rep_u.cmp_window_pass)
}

///|
test "flatten_cell break_cycles safely flattens cyclic hierarchy without raising" {
  let defects_lib = @gdsii.decode_bytes(@gdsii.sample_audit_defects())
  let flat = @gdsii.flatten_cell(
    defects_lib,
    "DEFECTIVE_TOP",
    options=@gdsii.FlattenOptions::new(allow_dangling=true, break_cycles=true),
  )
  assert_true(flat.polygons.length() > 0)
  let den = @gdsii.analyze_density(
    defects_lib,
    "DEFECTIVE_TOP",
    allow_dangling=true,
    break_cycles=true,
  )
  for t in den.tiles {
    assert_true(t.density_ratio >= 0.0 && t.density_ratio <= 1.0)
  }
}

///|
test "rotated and reflected AREF flattening matches exact lattice coordinates" {
  let unit = @gdsii.GdsCell::new("U", elements=[
    @gdsii.Boundary(@gdsii.Boundary::rect(1, 0, 0, 0, 10, 20)),
  ])
  let top = @gdsii.GdsCell::new("TOP", elements=[
    @gdsii.Aref(
      @gdsii.Aref::new(
        "U",
        2,
        2,
        @gdsii.Point::new(100, 100),
        @gdsii.Point::new(100, 300),
        @gdsii.Point::new(-100, 100),
        angle=Some(90.0),
      ),
    ),
  ])
  let lib = @gdsii.GdsLibrary::new("ROT_AR", cells=[unit, top])
  let flat = @gdsii.flatten_cell(lib, "TOP")
  assert_eq(flat.polygons.length(), 4)
  let bb = flat.bbox.unwrap()
  // Each 10x20 rotated 90 deg becomes [-20..0, 0..10]; col step=(0,100), row step=(-100,0)
  // Origins: (100,100), (0,100), (100,200), (0,200) -> x in [-20..100], y in [100..210]
  assert_true(approx(bb.min_x, -20.0))
  assert_true(approx(bb.max_x, 100.0))
  assert_true(approx(bb.min_y, 100.0))
  assert_true(approx(bb.max_y, 210.0))
}

///|
test "clip_flattened_to_library re-exports clipped GDSII bytes cleanly" {
  let nand = @gdsii.sample_cmos_nand2()
  let flat = @gdsii.flatten_cell(nand, "NAND2_X1")
  let clip_box = @gdsii.BBox::new(0.0, 0.0, 2000.0, 2500.0)
  let clipped = @gdsii.clip_flattened_to_library(
    flat,
    nand.user_unit_per_dbu,
    nand.meters_per_dbu,
    clip_bbox=Some(clip_box),
  )
  let raw = @gdsii.encode_library(clipped)
  let rt = @gdsii.decode_bytes(raw)
  let rt_flat = @gdsii.flatten_cell(rt, "NAND2_X1")
  let bb = rt_flat.bbox.unwrap()
  assert_true(bb.min_x >= 0.0 && bb.max_x <= 2000.0)
  assert_true(bb.min_y >= 0.0 && bb.max_y <= 2500.0)
}

///|
test "built-in IC samples decode, encode, and flatten cleanly" {
  let nand = @gdsii.sample_cmos_nand2()
  assert_eq(@gdsii.top_cells(nand), ["NAND2_X1"])
  let nand_flat = @gdsii.flatten_cell(nand, "NAND2_X1")
  assert_true(nand_flat.polygons.length() >= 20)
  assert_eq(nand_flat.texts.length(), 5)
  let sram = @gdsii.sample_sram_4x4()
  assert_eq(@gdsii.top_cells(sram), ["SRAM_4X4_TOP"])
  assert_eq(@gdsii.find_cycles(sram), [])
  let sram_flat = @gdsii.flatten_cell(sram, "SRAM_4X4_TOP")
  // 16 bitcells * (7 polys + 2*2 via polys = 11) + 4 decoders*3 + 1 path = 189 polys!
  assert_eq(sram_flat.polygons.length(), 189)
  let sram_bytes = @gdsii.encode_library(sram)
  assert_eq(@gdsii.decode_bytes(sram_bytes), sram)
  let defects_raw = @gdsii.sample_audit_defects()
  let defects_lib = @gdsii.decode_bytes(defects_raw)
  assert_true(@gdsii.find_cycles(defects_lib).length() >= 1)
}

///|
test "polygon_bbox and polygon_area handle empty and sub-triangle inputs" {
  assert_eq(@gdsii.polygon_bbox([]), None)
  assert_eq(@gdsii.polygon_area([]), 0.0)
  assert_eq(
    @gdsii.polygon_area([
      @gdsii.PointF::new(0.0, 0.0),
      @gdsii.PointF::new(1.0, 0.0),
    ]),
    0.0,
  )
  let box_opt = @gdsii.polygon_bbox([
    @gdsii.PointF::new(-3.0, 4.0),
    @gdsii.PointF::new(7.0, -2.0),
  ])
  assert_eq(box_opt, Some(@gdsii.BBox::new(-3.0, -2.0, 7.0, 4.0)))
}

///|
test "analyze_density handles empty cell and multiple datatypes on same layer" {
  let empty_lib = @gdsii.GdsLibrary::new("E", cells=[
    @gdsii.GdsCell::new("EMPTY"),
  ])
  let rep_empty = @gdsii.analyze_density(empty_lib, "EMPTY")
  assert_eq(rep_empty.chip_bbox, None)
  assert_eq(rep_empty.chip_area_um2, 0.0)
  assert_eq(rep_empty.layers, [])
  let multi_dt = @gdsii.GdsLibrary::new("MDT", cells=[
    @gdsii.GdsCell::new("C", elements=[
      @gdsii.Boundary(@gdsii.Boundary::rect(7, 2, 0, 0, 100, 100)),
      @gdsii.Boundary(@gdsii.Boundary::rect(7, 0, 0, 0, 100, 100)),
    ]),
  ])
  let rep_mdt = @gdsii.analyze_density(multi_dt, "C")
  assert_eq(rep_mdt.layers.length(), 2)
  assert_eq(rep_mdt.layers[0].datatype, 0)
  assert_eq(rep_mdt.layers[1].datatype, 2)
}

///|
test "filter_library_layers filters Path, Text, Box, Node while keeping Sref/Aref" {
  let sub = @gdsii.GdsCell::new("SUB", elements=[
    @gdsii.Path(
      @gdsii.Path::new(
        7,
        0,
        [@gdsii.Point::new(0, 0), @gdsii.Point::new(50, 0)],
        width=10,
      ),
    ),
    @gdsii.Text(@gdsii.Text::new(7, 1, @gdsii.Point::new(0, 0), "A")),
    @gdsii.Box(
      @gdsii.Box::new(8, 0, [
        @gdsii.Point::new(0, 0),
        @gdsii.Point::new(5, 0),
        @gdsii.Point::new(5, 5),
        @gdsii.Point::new(0, 5),
        @gdsii.Point::new(0, 0),
      ]),
    ),
    @gdsii.Node(
      @gdsii.Node::new(9, 0, [@gdsii.Point::new(0, 0), @gdsii.Point::new(10, 0)]),
    ),
  ])
  let top = @gdsii.GdsCell::new("TOP", elements=[
    @gdsii.Sref(@gdsii.Sref::new("SUB", @gdsii.Point::new(0, 0))),
  ])
  let lib = @gdsii.GdsLibrary::new("F", cells=[sub, top])
  let kept = @gdsii.filter_library_layers(lib, [(7, 0), (9, 0)])
  assert_eq(kept.cells[0].elements.length(), 2)
  assert_eq(kept.cells[1].elements.length(), 1)
  // Flatten skips Node cleanly
  let flat = @gdsii.flatten_cell(kept, "TOP")
  assert_eq(flat.polygons.length(), 1)
}

///|
test "clip_flattened_to_library works with clip_bbox=None and preserves rotated Text" {
  let cell = @gdsii.GdsCell::new("C", elements=[
    @gdsii.Boundary(@gdsii.Boundary::rect(1, 0, 0, 0, 100, 100)),
    @gdsii.Text(
      @gdsii.Text::new(
        1,
        1,
        @gdsii.Point::new(50, 50),
        "LBL",
        mag=Some(2.0),
        angle=Some(90.0),
      ),
    ),
  ])
  let lib = @gdsii.GdsLibrary::new("CL", cells=[cell])
  let flat = @gdsii.flatten_cell(lib, "C")
  let re = @gdsii.clip_flattened_to_library(flat, 0.001, 1.0e-9)
  assert_eq(re.cells[0].elements.length(), 2)
  let raw = @gdsii.encode_library(re)
  let dec = @gdsii.decode_bytes(raw)
  assert_true(
    dec.cells[0].elements[1] is @gdsii.Text(t) &&
    t.text == "LBL" &&
    t.angle == Some(90.0),
  )
}

///|
test "clip_polygon via analyze_density on diagonal octagonal geometry" {
  let oct = @gdsii.GdsCell::new("OCT", elements=[
    @gdsii.Boundary(
      @gdsii.Boundary::new(1, 0, [
        @gdsii.Point::new(200, 0),
        @gdsii.Point::new(800, 0),
        @gdsii.Point::new(1000, 200),
        @gdsii.Point::new(1000, 800),
        @gdsii.Point::new(800, 1000),
        @gdsii.Point::new(200, 1000),
        @gdsii.Point::new(0, 800),
        @gdsii.Point::new(0, 200),
        @gdsii.Point::new(200, 0),
      ]),
    ),
  ])
  // Area = 1000^2 - 4 * (0.5 * 200 * 200) = 1_000_000 - 80_000 = 920_000 dbu^2 = 0.92 um^2
  let lib = @gdsii.GdsLibrary::new("OCT_L", cells=[oct])
  let rep = @gdsii.analyze_density(lib, "OCT", tile_cols=2, tile_rows=2)
  assert_true(approx(rep.layers[0].area_um2, 0.92))
  assert_true(approx(rep.layers[0].density_ratio, 0.92))
  // Each quadrant clips cleanly to 0.92 density!
  assert_true(approx(rep.max_tile_density, 0.92))
  assert_true(approx(rep.min_tile_density, 0.92))
}

///|
test "analyze_density fallback layer selection and filter_library_layers on Boundary" {
  let lib = @gdsii.GdsLibrary::new("CUSTOM_L", cells=[
    @gdsii.GdsCell::new("TOP", elements=[
      @gdsii.Boundary(@gdsii.Boundary::rect(42, 0, 0, 0, 100, 100)),
      @gdsii.Boundary(@gdsii.Boundary::rect(99, 0, 0, 0, 50, 50)),
    ]),
  ])
  let rep = @gdsii.analyze_density(lib, "TOP", tile_cols=2, tile_rows=2)
  assert_eq(rep.cmp_layer, Some((42, 0)))
  let filtered = @gdsii.filter_library_layers(lib, [(42, 0)])
  assert_eq(filtered.cells[0].elements.length(), 1)
  // Two identical overlapping triangles trigger clamp01 > 1.0 safety guard without panic
  let tri_ov = @gdsii.GdsLibrary::new("TRI_OV", cells=[
    @gdsii.GdsCell::new("T", elements=[
      @gdsii.Boundary(
        @gdsii.Boundary::new(5, 0, [
          @gdsii.Point::new(0, 0),
          @gdsii.Point::new(100, 0),
          @gdsii.Point::new(50, 100),
          @gdsii.Point::new(0, 0),
        ]),
      ),
      @gdsii.Boundary(
        @gdsii.Boundary::new(5, 0, [
          @gdsii.Point::new(0, 0),
          @gdsii.Point::new(100, 0),
          @gdsii.Point::new(50, 100),
          @gdsii.Point::new(0, 0),
        ]),
      ),
      @gdsii.Boundary(
        @gdsii.Boundary::new(5, 0, [
          @gdsii.Point::new(0, 0),
          @gdsii.Point::new(100, 0),
          @gdsii.Point::new(50, 100),
          @gdsii.Point::new(0, 0),
        ]),
      ),
    ]),
  ])
  let rep_tri = @gdsii.analyze_density(tri_ov, "T", tile_cols=2, tile_rows=2)
  assert_true(rep_tri.layers[0].density_ratio <= 1.0)
  assert_true(rep_tri.max_tile_density <= 1.0)
  // Unclosed 4-vertex Boundary & empty Boundary through flatten + clip_flattened_to_library
  let clip_edge = @gdsii.GdsLibrary::new("CLIP_EDGE", cells=[
    @gdsii.GdsCell::new("C", elements=[
      @gdsii.Boundary(@gdsii.Boundary::new(1, 0, [])),
      @gdsii.Boundary(
        @gdsii.Boundary::new(1, 0, [
          @gdsii.Point::new(0, 0),
          @gdsii.Point::new(50, 0),
          @gdsii.Point::new(50, 50),
          @gdsii.Point::new(0, 50),
        ]),
      ),
      @gdsii.Boundary(
        @gdsii.Boundary::new(1, 0, [
          @gdsii.Point::new(0, 0),
          @gdsii.Point::new(10, 0),
        ]),
      ),
    ]),
  ])
  let flat_ce = @gdsii.flatten_cell(clip_edge, "C")
  let re_ce = @gdsii.clip_flattened_to_library(
    flat_ce,
    0.001,
    1.0e-9,
    clip_bbox=Some(@gdsii.BBox::new(0.0, 0.0, 100.0, 100.0)),
  )
  assert_eq(re_ce.cells[0].elements.length(), 1)
}

///|
test "negative PATH width stays fixed through reference magnification" {
  let zero = @gdsii.Point::new(0, 0)
  let line = [zero, @gdsii.Point::new(100, 0)]
  let leaf = @gdsii.GdsCell::new("LEAF", elements=[
    @gdsii.Path(@gdsii.Path::new(7, 0, line, width=-20, path_type=2)),
  ])
  let root = @gdsii.GdsCell::new("TOP", elements=[
    @gdsii.Sref(@gdsii.Sref::new("LEAF", zero, mag=Some(2.0))),
  ])
  let lib = @gdsii.GdsLibrary::new("L", cells=[root, leaf])
  let bbox = @gdsii.flatten_cell(lib, "TOP").bbox.unwrap()
  assert_true(approx(bbox.height(), 20.0))
  assert_true(approx(bbox.min_x, -10.0))
  assert_true(approx(bbox.max_x, 210.0))
  let huge = @gdsii.path_to_polygon(
    @gdsii.Path::new(7, 0, line, width=-2147483648),
  )
  assert_true(approx(@gdsii.polygon_bbox(huge).unwrap().height(), 2147483648.0))
}

///|
test "nested SREF and AREF apply absolute STRANS while transforming the origin" {
  let origin = @gdsii.Point::new(0, 0)
  let leaf = @gdsii.GdsCell::new("LEAF", elements=[
    @gdsii.Boundary(@gdsii.Boundary::rect(7, 0, 0, 0, 100, 30)),
  ])
  let flags = Some(@gdsii.Strans::new(abs_mag=true, abs_angle=true))
  let mid = @gdsii.GdsCell::new("MID", elements=[
    @gdsii.Sref(
      @gdsii.Sref::new("LEAF", @gdsii.Point::new(10, 0), strans=flags),
    ),
    @gdsii.Aref(
      @gdsii.Aref::new(
        "LEAF",
        2,
        1,
        @gdsii.Point::new(20, 0),
        @gdsii.Point::new(60, 0),
        @gdsii.Point::new(20, 10),
        strans=flags,
      ),
    ),
  ])
  let root = @gdsii.GdsCell::new("TOP", elements=[
    @gdsii.Sref(
      @gdsii.Sref::new("MID", origin, mag=Some(2.0), angle=Some(90.0)),
    ),
  ])
  let lib = @gdsii.GdsLibrary::new("L", cells=[root, mid, leaf])
  let flat = @gdsii.flatten_cell(lib, "TOP")
  assert_eq(flat.polygons.length(), 3)
  for i, poly in flat.polygons {
    let bbox = @gdsii.polygon_bbox(poly.points).unwrap()
    assert_true(approx(bbox.width(), 100.0))
    assert_true(approx(bbox.height(), 30.0))
    assert_true(approx(bbox.min_y, [20.0, 40.0, 80.0][i]))
  }
}

///|
test "deep hierarchy traversal stays iterative and rejects oversized arrays" {
  let count = 4200
  let origin = @gdsii.Point::new(0, 0)
  let chain = Array::makei(count, fn(i) {
    let elements : Array[@gdsii.GdsElement] = if i + 1 < count {
      [@gdsii.Sref(@gdsii.Sref::new((i + 1).to_string(), origin))]
    } else {
      [@gdsii.Boundary(@gdsii.Boundary::rect(7, 0, 0, 0, 10, 10))]
    }
    @gdsii.GdsCell::new(i.to_string(), elements~)
  })
  let root = @gdsii.GdsCell::new("ARRAY", elements=[
    @gdsii.Aref(@gdsii.Aref::new("0", 32767, 32767, origin, origin, origin)),
  ])
  chain.push(root)
  let lib = @gdsii.GdsLibrary::new("DEEP", cells=chain)
  assert_true(@gdsii.build_cell_dag(lib).cycles.is_empty())
  assert_eq(@gdsii.flatten_cell(lib, "0").polygons.length(), 1)
  let result = Ok(@gdsii.flatten_cell(lib, "ARRAY")) catch { e => Err(e) }
  assert_true(result is Err(@gdsii.InvalidGeometry(_)))
}

///|
test "area near INT4 limits is translation invariant and oversized export is rejected" {
  let k = 2147483500
  let cell = @gdsii.GdsCell::new("UNIT", elements=[
    @gdsii.Boundary(@gdsii.Boundary::rect(7, 0, k, k, k + 5, k + 5)),
  ])
  let top = @gdsii.GdsCell::new("TOP", elements=[
    @gdsii.Sref(@gdsii.Sref::new("UNIT", @gdsii.Point::new(1000, 1000))),
  ])
  let lib = @gdsii.GdsLibrary::new("BIG", cells=[top, cell])
  let flat = @gdsii.flatten_cell(lib, "TOP")
  assert_eq(@gdsii.polygon_area(flat.polygons[0].points), 25.0)
  assert_eq(
    @gdsii.analyze_density(lib, "TOP", tile_cols=1, tile_rows=1).layers[0].area_dbu2,
    25.0,
  )
  let out = Ok(@gdsii.clip_flattened_to_library(flat, 0.001, 1.0e-9)) catch {
    e => Err(e)
  }
  assert_true(out is Err(@gdsii.InvalidGeometry(_)))
}

///|
test "CMP unions overlapping diagonal polygons before calculating density" {
  let tri = [
    @gdsii.Point::new(0, 0),
    @gdsii.Point::new(100, 0),
    @gdsii.Point::new(0, 100),
    @gdsii.Point::new(0, 0),
  ]
  let overlap = [
    @gdsii.Point::new(100, 100),
    @gdsii.Point::new(100, 0),
    @gdsii.Point::new(0, 0),
    @gdsii.Point::new(100, 100),
  ]
  let lib = @gdsii.GdsLibrary::new("L", cells=[
    @gdsii.GdsCell::new("TOP", elements=[
      @gdsii.Boundary(@gdsii.Boundary::new(7, 0, tri)),
      @gdsii.Boundary(@gdsii.Boundary::new(7, 0, tri)),
      @gdsii.Boundary(@gdsii.Boundary::new(9, 0, tri)),
      @gdsii.Boundary(@gdsii.Boundary::new(9, 0, overlap)),
    ]),
  ])
  let den = @gdsii.analyze_density(lib, "TOP", tile_cols=1, tile_rows=1)
  assert_eq(den.layers[0].area_dbu2, 5000.0)
  assert_eq(den.layers[1].area_dbu2, 7500.0)
  assert_eq(den.tiles[0].density_ratio, 0.5)
  let huge_grid = Ok(
    @gdsii.analyze_density(lib, "TOP", tile_cols=32767, tile_rows=32767),
  ) catch {
    e => Err(e)
  }
  assert_true(huge_grid is Err(@gdsii.InvalidGeometry(_)))
}
