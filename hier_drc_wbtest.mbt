///|
test "hierarchical DRC preserves ordered hits and source indices across a halo" {
  let leaf = GdsCell::new("LEAF", elements=[
    Boundary(Boundary::rect(7, 0, 0, 0, 6, 20)),
    Boundary(Boundary::rect(7, 0, 12, 0, 22, 20)),
    Boundary(Boundary::rect(8, 0, 1, 2, 5, 4)),
  ])
  let root = GdsCell::new("TOP", elements=[
    Aref(
      Aref::new(
        "LEAF",
        2,
        2,
        Point::new(0, 0),
        Point::new(200, 0),
        Point::new(0, 200),
      ),
    ),
    Boundary(Boundary::rect(7, 0, 27, 0, 37, 20)),
    Sref(Sref::new("LEAF", Point::new(310, 0), angle=Some(90.0))),
    Sref(Sref::new("LEAF", Point::new(310, 100), angle=Some(90.0))),
  ])
  let rules = [
    DrcRule::new("W", MinWidth, 7, 0, 9),
    DrcRule::new("S", MinSpacing, 7, 0, 10),
    DrcRule::new("E", Enclosure, 8, 0, 3, enclosing_layer=7).with_enclosure_axis(
      AlongX,
    ),
  ]
  let lib = GdsLibrary::new("LIB", cells=[leaf, root])
  let report = try_hier_drc(lib, "TOP", rules).unwrap()
  assert_eq(report, check_drc_flat(lib, "TOP", rules~))
  assert_eq(report.violation_count, 19)
  assert_true(
    report.violations.any(fn(v) {
      v.kind is MinSpacing && v.measured_dbu == 5.0 && v.poly_indices == [1, 12]
    }),
  )
}

///|
test "hierarchical DRC matches flat on product samples" {
  for
    (lib, cell) in [
      (sample_ring_oscillator(), "RING_OSC_5_TOP"),
      (sample_sram_4x4(), "SRAM_4X4_TOP"),
      (decode_bytes(sample_audit_defects()), "DEFECTIVE_TOP"),
    ] {
    assert_eq(check_drc_hierarchical(lib, cell), check_drc_flat(lib, cell))
  }
}

///|
test "hierarchical DRC falls back for rotations outside Manhattan and dense arrays" {
  let leaf = GdsCell::new("LEAF", elements=[
    Boundary(Boundary::rect(7, 0, 0, 0, 60, 100)),
  ])
  for
    (name, elements) in [
      (
        "ROT",
        [
          GdsElement::Sref(
            Sref::new("LEAF", Point::new(0, 0), angle=Some(30.0)),
          ),
        ],
      ),
      (
        "DENSE",
        [
          GdsElement::Aref(
            Aref::new(
              "LEAF",
              20,
              2,
              Point::new(0, 0),
              Point::new(20, 0),
              Point::new(0, 2),
            ),
          ),
        ],
      ),
    ] {
    let root = GdsCell::new(name, elements~)
    let lib = GdsLibrary::new("LIB", cells=[leaf, root])
    assert_true(try_hier_drc(lib, name, default_cmos_drc_rules()) is None)
    assert_eq(check_drc_hierarchical(lib, name), check_drc_flat(lib, name))
  }
}

///|
test "a boundary interaction retains the provenance of a separated interior contour" {
  let leaf = GdsCell::new("LEAF", elements=[
    Boundary(Boundary::rect(7, 0, 0, 0, 20, 20)),
    Boundary(Boundary::rect(7, 0, 100, 0, 104, 20)),
  ])
  let root = GdsCell::new("TOP", elements=[
    Aref(
      Aref::new(
        "LEAF",
        4,
        1,
        Point::new(0, 0),
        Point::new(1200, 0),
        Point::new(0, 300),
      ),
    ),
    Boundary(Boundary::rect(7, 0, -20, 0, -5, 20)),
  ])
  let rules = [
    DrcRule::new("Width", MinWidth, 7, 0, 10),
    DrcRule::new("Spacing", MinSpacing, 7, 0, 10),
  ]
  let lib = GdsLibrary::new("LIB", cells=[leaf, root])
  let rule_layers = drc_rule_layers(rules)
  let cells = indexed_cells(lib)
  let body = drc_body(cells, leaf, identity_placement(), rule_layers).unwrap()
  assert_eq(body.halo_components(rule_layers, 10.0).length(), 2)
  let report = try_hier_drc(lib, "TOP", rules).unwrap()
  assert_eq(report, check_drc_flat(lib, "TOP", rules~))
  assert_eq(report.violation_count, 5)
  assert_eq(report.violations[0].poly_indices, [1])
  assert_eq(report.violations[4].poly_indices, [8, 0])
}

///|
test "strict DRC rejects missing and cyclic references below repeated cells" {
  for target in ["MISSING", "TOP"] {
    let child = GdsCell::new("CHILD", elements=[
      Boundary(Boundary::rect(7, 0, 0, 0, 500, 500)),
      Sref(Sref::new(target, Point::new(0, 0))),
    ])
    let root = GdsCell::new("TOP", elements=[
      Sref(Sref::new("CHILD", Point::new(0, 0))),
      Sref(Sref::new("CHILD", Point::new(5000, 0))),
    ])
    let lib = GdsLibrary::new("LIB", cells=[root, child])
    assert_eq(check_drc(lib, "TOP").violation_count, 0)
    let rejected = try {
      ignore(check_drc(lib, "TOP", strict_hierarchy=true))
      false
    } catch {
      DanglingReference(_, _) => target == "MISSING"
      CyclicReference(_) => target == "TOP"
      _ => false
    }
    assert_true(rejected)
  }
}

///|
test "DRC candidate and violation limits include their exact boundaries" {
  check_drc_budget(8_000_000, 250_000)
  for (work, hits) in [(8_000_001, 0), (0, 250_001)] {
    let failed = try {
      check_drc_budget(work, hits)
      false
    } catch {
      InvalidGeometry(_) => true
      _ => false
    }
    assert_true(failed)
  }
}

///|
test "oversized arrays raise a budget error instead of requesting flat fallback" {
  let root = GdsCell::new("TOP", elements=[
    Aref(
      Aref::new(
        "LEAF",
        1000,
        100,
        Point::new(0, 0),
        Point::new(10000, 0),
        Point::new(0, 1000),
      ),
    ),
  ])
  let lib = GdsLibrary::new("LIB", cells=[root, GdsCell::new("LEAF")])
  let result = Ok(try_hier_drc(lib, "TOP", default_cmos_drc_rules())) catch {
    e => Err(e)
  }
  assert_true(result is Err(InvalidGeometry(_)))
}
