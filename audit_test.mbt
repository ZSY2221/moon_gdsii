///|
fn has_code(rep : @gdsii.AuditReport, code : String) -> Bool {
  for iss in rep.issues {
    if iss.code == code {
      return true
    }
  }
  false
}

///|
test "audit_library passes sample_cmos_nand2 and sample_sram_4x4 with 0 issues" {
  let nand = @gdsii.sample_cmos_nand2()
  let r1 = @gdsii.audit_library(nand)
  assert_eq(r1.error_count, 0)
  assert_eq(r1.warning_count, 0)
  let r1b = @gdsii.audit_bytes(@gdsii.encode_library(nand))
  assert_eq(r1b.error_count, 0)
  assert_eq(r1b.warning_count, 0)
  let sram = @gdsii.sample_sram_4x4()
  let r2 = @gdsii.audit_library(sram)
  assert_eq(r2.error_count, 0)
  assert_eq(r2.warning_count, 0)
  let r2b = @gdsii.audit_bytes(@gdsii.encode_library(sram))
  assert_eq(r2b.error_count, 0)
  assert_eq(r2b.warning_count, 0)
}

///|
test "audit_bytes detects all engineered defects in sample_audit_defects" {
  let bad = @gdsii.sample_audit_defects()
  let rep = @gdsii.audit_bytes(bad)
  assert_true(has_code(rep, "GDS-E101")) // unclosed boundary
  assert_true(has_code(rep, "GDS-E102")) // < 4 vertices
  assert_true(has_code(rep, "GDS-E103")) // zero area
  assert_true(has_code(rep, "GDS-E105")) // cyclic ref
  assert_true(has_code(rep, "GDS-E106")) // dangling ref
  assert_true(has_code(rep, "GDS-W101")) // duplicate vertices
  assert_true(has_code(rep, "GDS-W102")) // off-grid 103
  assert_true(has_code(rep, "GDS-W103")) // non-Manhattan path
  assert_true(has_code(rep, "GDS-W104")) // negative path width
}

///|
test "audit_bytes binary rules GDS-E001..E006 and GDS-W001 without panics" {
  // Empty stream -> GDS-E001
  let r_empty = @gdsii.audit_bytes(b"")
  assert_true(has_code(r_empty, "GDS-E001"))
  // Truncated header -> GDS-E001
  assert_true(has_code(@gdsii.audit_bytes(b"\x00\x06\x00"), "GDS-E001"))
  // Odd record length -> GDS-E001
  assert_true(has_code(@gdsii.audit_bytes(b"\x00\x05\x00\x02\x00"), "GDS-E001"))
  // Truncated payload -> GDS-E002
  assert_true(
    has_code(@gdsii.audit_bytes(b"\x00\x08\x02\x06\x41\x42"), "GDS-E002"),
  )
  // Invalid datatype 9 -> GDS-E003
  assert_true(has_code(@gdsii.audit_bytes(b"\x00\x04\x00\x09"), "GDS-E003"))
  // Trailing non-zero byte after valid ENDLIB -> GDS-W001
  let valid = @gdsii.encode_library(@gdsii.sample_cmos_nand2())
  let trailing_arr : Array[Byte] = valid.to_array()
  trailing_arr.push(b'\xAA')
  let r_trail = @gdsii.audit_bytes(Bytes::from_array(trailing_arr))
  assert_true(has_code(r_trail, "GDS-W001"))
  // Truncated valid stream at every 5-byte stride: zero panics, error_count > 0
  let mut k = 1
  while k < valid.length() {
    let slice_arr : Array[Byte] = Array(capacity=k)
    for i = 0; i < k; i = i + 1 {
      slice_arr.push(valid[i])
    }
    let rep = @gdsii.audit_bytes(Bytes::from_array(slice_arr))
    assert_true(rep.error_count > 0)
    k = k + 5
  }
}

///|
test "audit_bytes malformed element inside valid library triggers GDS-E006" {
  let b = @buffer.Buffer()
  @gdsii.encode_record(b, Header, Int2s([600]))
  @gdsii.encode_record(b, BgnLib, Int2s([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]))
  @gdsii.encode_record(b, LibName, Ascii("X"))
  @gdsii.encode_record(b, Units, Real8s([0.001, 1.0e-9]))
  @gdsii.encode_record(b, BgnStr, Int2s([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]))
  @gdsii.encode_record(b, StrName, Ascii("C"))
  @gdsii.encode_record(b, Sref, Empty)
  @gdsii.encode_record(b, Xy, Int4s([0, 0]))
  @gdsii.encode_record(b, EndEl, Empty)
  @gdsii.encode_record(b, EndStr, Empty)
  @gdsii.encode_record(b, EndLib, Empty)
  let rep = @gdsii.audit_bytes(b.to_bytes())
  assert_true(has_code(rep, "GDS-E006"))
}

///|
test "audit_library geometry and hierarchy rules E104, E107, W105, W106" {
  let c1 = @gdsii.GdsCell::new("EMPTY_CELL")
  let c2 = @gdsii.GdsCell::new("EMPTY_CELL")
  let bad_aref = @gdsii.GdsCell::new("BAD", elements=[
    @gdsii.Aref(
      @gdsii.Aref::new(
        "EMPTY_CELL",
        0,
        2,
        @gdsii.Point::new(0, 0),
        @gdsii.Point::new(100, 0),
        @gdsii.Point::new(0, 100),
      ),
    ),
    @gdsii.Path(@gdsii.Path::new(300, 0, [@gdsii.Point::new(0, 0)], width=0)),
  ])
  let lib = @gdsii.GdsLibrary::new("BAD_LIB", user_unit_per_dbu=-1.0, cells=[
    c1, c2, bad_aref,
  ])
  let rep = @gdsii.audit_library(lib)
  assert_true(has_code(rep, "GDS-E104"))
  assert_true(has_code(rep, "GDS-E107"))
  assert_true(has_code(rep, "GDS-W104"))
  assert_true(has_code(rep, "GDS-W105"))
  assert_true(has_code(rep, "GDS-W106"))
}

///|
test "audit_library catches invalid MAG on SREF, AREF, TEXT and off-grid AREF" {
  let bad = @gdsii.GdsCell::new("C", elements=[
    @gdsii.Sref(@gdsii.Sref::new("C", @gdsii.Point::new(3, 5), mag=Some(0.0))),
    @gdsii.Aref(
      @gdsii.Aref::new(
        "C",
        2,
        2,
        @gdsii.Point::new(1, 0),
        @gdsii.Point::new(100, 0),
        @gdsii.Point::new(0, 100),
        mag=Some(-2.0),
      ),
    ),
    @gdsii.Text(
      @gdsii.Text::new(1, 0, @gdsii.Point::new(0, 0), "T", mag=Some(-0.5)),
    ),
    @gdsii.Box(
      @gdsii.Box::new(1, 0, [
        @gdsii.Point::new(0, 0),
        @gdsii.Point::new(10, 0),
        @gdsii.Point::new(10, 10),
      ]),
    ),
    @gdsii.Node(@gdsii.Node::new(300, 0, [@gdsii.Point::new(0, 0)])),
  ])
  let rep = @gdsii.audit_library(@gdsii.GdsLibrary::new("M", cells=[bad]))
  assert_true(has_code(rep, "GDS-E107"))
  assert_true(has_code(rep, "GDS-E102"))
  assert_true(has_code(rep, "GDS-E101"))
  assert_true(has_code(rep, "GDS-W102"))
  assert_true(has_code(rep, "GDS-W106"))
}

///|
test "audit_bytes catches structural errors: bad first record, missing BGNLIB, BGNSTR before UNITS" {
  // Non-HEADER first record + wrong BGNLIB + BGNSTR before UNITS
  let b1 = @buffer.Buffer()
  @gdsii.encode_record(b1, LibName, Ascii("BAD1"))
  @gdsii.encode_record(b1, BgnStr, Int2s([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]))
  @gdsii.encode_record(b1, StrName, Ascii("C"))
  @gdsii.encode_record(b1, EndStr, Empty)
  @gdsii.encode_record(b1, EndLib, Empty)
  let r1 = @gdsii.audit_bytes(b1.to_bytes())
  assert_true(has_code(r1, "GDS-E004"))
  assert_true(has_code(r1, "GDS-E005"))
  // Bad HEADER count and type + bad BGNLIB + bad LIBNAME + bad UNITS
  let b2 = @buffer.Buffer()
  @gdsii.encode_record(b2, Header, Int2s([600, 601]))
  @gdsii.encode_record(b2, BgnLib, Int2s([1, 2]))
  @gdsii.encode_record(b2, LibName, Int2s([5]))
  @gdsii.encode_record(b2, Units, Real8s([0.001]))
  @gdsii.encode_record(b2, EndLib, Empty)
  let r2 = @gdsii.audit_bytes(b2.to_bytes())
  assert_true(has_code(r2, "GDS-E003"))
  // Wrong types on HEADER, BGNLIB, UNITS, STRNAME
  let b3 = @buffer.Buffer()
  @gdsii.encode_record(b3, Header, Ascii("600"))
  @gdsii.encode_record(b3, BgnLib, Ascii("NOPE"))
  @gdsii.encode_record(b3, LibName, Ascii("OK"))
  @gdsii.encode_record(b3, Units, Int2s([1, 2]))
  @gdsii.encode_record(b3, BgnStr, Ascii("BAD"))
  @gdsii.encode_record(b3, StrName, Int2s([1]))
  @gdsii.encode_record(b3, EndStr, Empty)
  @gdsii.encode_record(b3, EndLib, Empty)
  let r3 = @gdsii.audit_bytes(b3.to_bytes())
  assert_true(has_code(r3, "GDS-E003"))
}

///|
test "audit_bytes catches unclosed cell, nested cell, element outside cell, and ENDLIB before ENDSTR" {
  let b = @buffer.Buffer()
  @gdsii.encode_record(b, Header, Int2s([600]))
  @gdsii.encode_record(b, BgnLib, Int2s([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]))
  @gdsii.encode_record(b, LibName, Ascii("X"))
  @gdsii.encode_record(b, Units, Real8s([0.001, 1.0e-9]))
  @gdsii.encode_record(b, StrName, Ascii("OUTSIDE"))
  @gdsii.encode_record(b, EndStr, Empty)
  @gdsii.encode_record(b, Boundary, Empty)
  @gdsii.encode_record(b, EndEl, Empty)
  @gdsii.encode_record(b, BgnStr, Int2s([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]))
  @gdsii.encode_record(b, BgnStr, Int2s([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]))
  @gdsii.encode_record(b, Boundary, Empty)
  @gdsii.encode_record(b, Path, Empty)
  @gdsii.encode_record(b, EndStr, Empty)
  @gdsii.encode_record(b, BgnStr, Int2s([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]))
  @gdsii.encode_record(b, StrName, Ascii("OPEN"))
  @gdsii.encode_record(b, Box, Empty)
  @gdsii.encode_record(b, EndLib, Empty)
  @gdsii.encode_record(b, Layer, Int2s([1]))
  let rep = @gdsii.audit_bytes(b.to_bytes())
  assert_true(has_code(rep, "GDS-E004"))
  assert_true(has_code(rep, "GDS-E005"))
}

///|
test "audit_bytes inspects ELFLAGS, BGNEXTN, ENDEXTN, PRESENTATION, MAG, COLROW, XY, PROP errors" {
  let b = @buffer.Buffer()
  @gdsii.encode_record(b, Header, Int2s([600]))
  @gdsii.encode_record(b, BgnLib, Int2s([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]))
  @gdsii.encode_record(b, LibName, Ascii("Y"))
  @gdsii.encode_record(b, Units, Real8s([0.001, 1.0e-9]))
  @gdsii.encode_record(b, BgnStr, Int2s([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]))
  @gdsii.encode_record(b, StrName, Ascii("C"))
  // Valid PATH with ELFLAGS, BGNEXTN, ENDEXTN, PROP
  @gdsii.encode_record(b, Path, Empty)
  @gdsii.encode_record(b, ElFlags, BitArray(1))
  @gdsii.encode_record(b, Layer, Int2s([1]))
  @gdsii.encode_record(b, Datatype, Int2s([0]))
  @gdsii.encode_record(b, PathType, Int2s([4]))
  @gdsii.encode_record(b, Width, Int4s([20]))
  @gdsii.encode_record(b, BgnExtn, Int4s([5]))
  @gdsii.encode_record(b, EndExtn, Int4s([5]))
  @gdsii.encode_record(b, Xy, Int4s([0, 0, 100, 0]))
  @gdsii.encode_record(b, PropAttr, Int2s([1]))
  @gdsii.encode_record(b, PropValue, Ascii("OK"))
  @gdsii.encode_record(b, EndEl, Empty)
  // TEXT with PRESENTATION + MAG
  @gdsii.encode_record(b, Text, Empty)
  @gdsii.encode_record(b, Layer, Int2s([1]))
  @gdsii.encode_record(b, TextType, Int2s([0]))
  @gdsii.encode_record(b, Presentation, BitArray(0))
  @gdsii.encode_record(b, Mag, Real8s([1.0]))
  @gdsii.encode_record(b, Xy, Int4s([0, 0]))
  @gdsii.encode_record(b, AsciiStringRec, Ascii("P"))
  @gdsii.encode_record(b, EndEl, Empty)
  // Broken AREF with bad COLROW, bad XY, orphan PROPVALUE, unexpected StrName
  @gdsii.encode_record(b, Aref, Empty)
  @gdsii.encode_record(b, ColRow, Int2s([2]))
  @gdsii.encode_record(b, ColRow, Ascii("BAD"))
  @gdsii.encode_record(b, Xy, Int4s([0, 0, 1]))
  @gdsii.encode_record(b, Xy, Ascii("BAD"))
  @gdsii.encode_record(b, PropValue, Ascii("ORPHAN"))
  @gdsii.encode_record(b, StrName, Ascii("NOPE"))
  @gdsii.encode_record(b, EndEl, Empty)
  @gdsii.encode_record(b, EndStr, Empty)
  @gdsii.encode_record(b, EndLib, Empty)
  // Trailing zero padding after ENDLIB (should be tolerated!)
  for i = 0; i < 4; i = i + 1 {
    b.write_byte(b'\x00')
  }
  let rep = @gdsii.audit_bytes(b.to_bytes())
  assert_true(has_code(rep, "GDS-E003"))
  assert_true(has_code(rep, "GDS-E005"))
  assert_true(has_code(rep, "GDS-E006"))
  assert_false(has_code(rep, "GDS-W001"))
}

///|
test "audit_bytes handles missing ENDLIB on open element without panic" {
  let b = @buffer.Buffer()
  @gdsii.encode_record(b, Header, Int2s([600]))
  @gdsii.encode_record(b, BgnLib, Int2s([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]))
  @gdsii.encode_record(b, LibName, Ascii("OPEN"))
  @gdsii.encode_record(b, BgnStr, Int2s([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]))
  @gdsii.encode_record(b, StrName, Ascii("C"))
  @gdsii.encode_record(b, Boundary, Empty)
  let rep = @gdsii.audit_bytes(b.to_bytes())
  assert_true(has_code(rep, "GDS-E004"))
  assert_true(has_code(rep, "GDS-E005"))
}

///|
test "audit_bytes handles valid library followed by trailing 2-byte non-zero padding" {
  let valid = @gdsii.encode_library(@gdsii.sample_cmos_nand2())
  let arr = valid.to_array()
  arr.push(b'\xFF')
  let rep = @gdsii.audit_bytes(Bytes::from_array(arr))
  assert_true(has_code(rep, "GDS-W001"))
}

///|
test "audit_bytes zero-panic on 60 deterministic pseudo-random corrupted byte inputs" {
  let base = @gdsii.encode_library(@gdsii.sample_sram_4x4())
  for seed = 1; seed <= 60; seed = seed + 1 {
    let arr = base.to_array()
    let idx1 = seed * 73 % arr.length()
    let idx2 = (seed * 137 + 19) % arr.length()
    arr[idx1] = ((arr[idx1].to_int() ^ (seed * 37)) & 0xFF).to_byte()
    arr[idx2] = ((arr[idx2].to_int() + seed * 53) & 0xFF).to_byte()
    let rep = @gdsii.audit_bytes(Bytes::from_array(arr))
    assert_true(rep.record_count >= 0)
  }
}
