///|
fn split_bytes_into_chunks(data : Bytes, chunk_size : Int32) -> Array[Bytes] {
  let out : Array[Bytes] = []
  let mut i = 0
  while i < data.length() {
    let end = if i + chunk_size < data.length() {
      i + chunk_size
    } else {
      data.length()
    }
    let arr : Array[Byte] = Array(capacity=end - i)
    for j = i; j < end; j = j + 1 {
      arr.push(data[j])
    }
    out.push(Bytes::from_array(arr))
    i = end
  }
  out
}

///|
fn build_full_sample_record_stream() -> Bytes raise @gdsii.GdsError {
  let b = @buffer.Buffer()
  @gdsii.encode_record(b, Header, Int2s([600]))
  @gdsii.encode_record(
    b,
    BgnLib,
    Int2s([126, 12, 8, 10, 20, 30, 126, 12, 8, 11, 21, 31]),
  )
  @gdsii.encode_record(b, LibName, Ascii("FULL_LIB"))
  @gdsii.encode_record(b, RefLibs, Ascii("STD.DB"))
  @gdsii.encode_record(b, Fonts, Ascii("FONT0"))
  @gdsii.encode_record(b, AttrTable, Ascii("ATTR.TAB"))
  @gdsii.encode_record(b, Generations, Int2s([3]))
  @gdsii.encode_record(b, Units, Real8s([0.001, 1.0e-9]))
  // Leaf cell
  @gdsii.encode_record(
    b,
    BgnStr,
    Int2s([126, 12, 8, 1, 2, 3, 126, 12, 8, 4, 5, 6]),
  )
  @gdsii.encode_record(b, StrName, Ascii("LEAF"))
  // Boundary with ELFLAGS, PLEX, and PROPATTR/PROPVALUE
  @gdsii.encode_record(b, Boundary, Empty)
  @gdsii.encode_record(b, ElFlags, BitArray(1))
  @gdsii.encode_record(b, Plex, Int4s([42]))
  @gdsii.encode_record(b, Layer, Int2s([7]))
  @gdsii.encode_record(b, Datatype, Int2s([2]))
  @gdsii.encode_record(b, Xy, Int4s([0, 0, 100, 0, 100, 50, 0, 50, 0, 0]))
  @gdsii.encode_record(b, PropAttr, Int2s([1]))
  @gdsii.encode_record(b, PropValue, Ascii("M1"))
  @gdsii.encode_record(b, EndEl, Empty)
  // Path with pathtype 4, bgnextn, endextn
  @gdsii.encode_record(b, Path, Empty)
  @gdsii.encode_record(b, Layer, Int2s([9]))
  @gdsii.encode_record(b, Datatype, Int2s([0]))
  @gdsii.encode_record(b, PathType, Int2s([4]))
  @gdsii.encode_record(b, Width, Int4s([40]))
  @gdsii.encode_record(b, BgnExtn, Int4s([10]))
  @gdsii.encode_record(b, EndExtn, Int4s([15]))
  @gdsii.encode_record(b, Xy, Int4s([0, 0, 200, 0, 200, 100]))
  @gdsii.encode_record(b, EndEl, Empty)
  // Box
  @gdsii.encode_record(b, Box, Empty)
  @gdsii.encode_record(b, Layer, Int2s([10]))
  @gdsii.encode_record(b, BoxType, Int2s([3]))
  @gdsii.encode_record(b, Xy, Int4s([0, 0, 10, 0, 10, 10, 0, 10, 0, 0]))
  @gdsii.encode_record(b, EndEl, Empty)
  // Node
  @gdsii.encode_record(b, Node, Empty)
  @gdsii.encode_record(b, Layer, Int2s([11]))
  @gdsii.encode_record(b, NodeType, Int2s([1]))
  @gdsii.encode_record(b, Xy, Int4s([5, 5, 15, 5]))
  @gdsii.encode_record(b, EndEl, Empty)
  // Text
  @gdsii.encode_record(b, Text, Empty)
  @gdsii.encode_record(b, Layer, Int2s([12]))
  @gdsii.encode_record(b, TextType, Int2s([4]))
  @gdsii.encode_record(b, Presentation, BitArray(0x0015))
  @gdsii.encode_record(b, PathType, Int2s([0]))
  @gdsii.encode_record(b, Width, Int4s([20]))
  @gdsii.encode_record(b, Strans, BitArray(0x8000))
  @gdsii.encode_record(b, Mag, Real8s([2.5]))
  @gdsii.encode_record(b, Angle, Real8s([90.0]))
  @gdsii.encode_record(b, Xy, Int4s([50, 25]))
  @gdsii.encode_record(b, AsciiStringRec, Ascii("VDD"))
  @gdsii.encode_record(b, EndEl, Empty)
  @gdsii.encode_record(b, EndStr, Empty)
  // Top cell with SREF & AREF
  @gdsii.encode_record(
    b,
    BgnStr,
    Int2s([126, 12, 8, 1, 2, 3, 126, 12, 8, 4, 5, 6]),
  )
  @gdsii.encode_record(b, StrName, Ascii("TOP"))
  @gdsii.encode_record(b, Sref, Empty)
  @gdsii.encode_record(b, Sname, Ascii("LEAF"))
  @gdsii.encode_record(b, Strans, BitArray(0x8006))
  @gdsii.encode_record(b, Mag, Real8s([1.5]))
  @gdsii.encode_record(b, Angle, Real8s([45.0]))
  @gdsii.encode_record(b, Xy, Int4s([300, -400]))
  @gdsii.encode_record(b, EndEl, Empty)
  @gdsii.encode_record(b, Aref, Empty)
  @gdsii.encode_record(b, Sname, Ascii("LEAF"))
  @gdsii.encode_record(b, Strans, BitArray(0))
  @gdsii.encode_record(b, ColRow, Int2s([4, 3]))
  @gdsii.encode_record(b, Xy, Int4s([0, 0, 800, 0, 0, 600]))
  @gdsii.encode_record(b, EndEl, Empty)
  @gdsii.encode_record(b, EndStr, Empty)
  @gdsii.encode_record(b, EndLib, Empty)
  b.to_bytes()
}

///|
test "decode full element types, metadata, and properties" {
  let bytes = build_full_sample_record_stream()
  let lib = @gdsii.decode_bytes(bytes)
  assert_eq(lib.version, 600)
  assert_eq(lib.name, "FULL_LIB")
  assert_eq(lib.reflibs, ["STD.DB"])
  assert_eq(lib.fonts, ["FONT0"])
  assert_eq(lib.attrtable, Some("ATTR.TAB"))
  assert_eq(lib.generations, Some(3))
  assert_true((lib.user_unit_per_dbu - 0.001).abs() < 1.0e-18)
  assert_true((lib.meters_per_dbu - 1.0e-9).abs() < 1.0e-24)
  assert_eq(lib.cells.length(), 2)
  assert_eq(lib.cells[0].name, "LEAF")
  assert_eq(lib.cells[0].elements.length(), 5)
  assert_eq(lib.cells[1].name, "TOP")
  assert_eq(lib.cells[1].elements.length(), 2)
  assert_true(
    lib.cells[0].elements[0] is @gdsii.Boundary(bnd) &&
    bnd.layer == 7 &&
    bnd.datatype == 2 &&
    bnd.elflags == Some(1) &&
    bnd.plex == Some(42) &&
    bnd.properties == [@gdsii.Property::new(1, "M1")],
  )
  assert_true(
    lib.cells[0].elements[1] is @gdsii.Path(pth) &&
    pth.path_type == 4 &&
    pth.width == 40 &&
    pth.bgn_extn == Some(10) &&
    pth.end_extn == Some(15),
  )
  assert_true(
    lib.cells[0].elements[2] is @gdsii.Box(bx) &&
    bx.layer == 10 &&
    bx.boxtype == 3,
  )
  assert_true(
    lib.cells[0].elements[3] is @gdsii.Node(nd) &&
    nd.layer == 11 &&
    nd.nodetype == 1,
  )
  assert_true(
    lib.cells[0].elements[4] is @gdsii.Text(tx) &&
    tx.layer == 12 &&
    tx.texttype == 4 &&
    tx.text == "VDD",
  )
  assert_true(
    lib.cells[1].elements[0] is @gdsii.Sref(sr) &&
    sr.sname == "LEAF" &&
    sr.origin == @gdsii.Point::new(300, -400),
  )
  assert_true(
    lib.cells[1].elements[1] is @gdsii.Aref(ar) && ar.cols == 4 && ar.rows == 3,
  )
}

///|
test "decode_chunks produces identical AST across arbitrary chunk sizes" {
  let bytes = build_full_sample_record_stream()
  let expected = @gdsii.decode_bytes(bytes)
  for sz in [1, 2, 3, 5, 7, 17, 64, 512] {
    let chunks = split_bytes_into_chunks(bytes, sz)
    let got = @gdsii.decode_chunks(chunks)
    assert_eq(got, expected)
  }
}

///|
test "scan_stream_stats matches AST counts and layers in bounded memory" {
  let bytes = build_full_sample_record_stream()
  let stats = @gdsii.scan_stream_stats(split_bytes_into_chunks(bytes, 7))
  assert_eq(stats.cell_count, 2)
  assert_eq(stats.boundary_count, 1)
  assert_eq(stats.path_count, 1)
  assert_eq(stats.sref_count, 1)
  assert_eq(stats.aref_count, 1)
  assert_eq(stats.text_count, 1)
  assert_eq(stats.box_count, 1)
  assert_eq(stats.node_count, 1)
  assert_eq(stats.layers, [(7, 2), (9, 0), (10, 3), (11, 1), (12, 4)])
}

///|
test "decode rejects malformed header, missing ENDLIB, and element errors" {
  // Missing HEADER
  let b1 = @buffer.Buffer()
  @gdsii.encode_record(b1, LibName, Ascii("X"))
  let r1 : Result[@gdsii.GdsLibrary, @gdsii.GdsError] = Ok(
    @gdsii.decode_bytes(b1.to_bytes()),
  ) catch {
    e => Err(e)
  }
  assert_true(r1 is Err(@gdsii.UnexpectedRecord(_)))
  // Missing BGNLIB after HEADER
  let b2 = @buffer.Buffer()
  @gdsii.encode_record(b2, Header, Int2s([600]))
  @gdsii.encode_record(b2, LibName, Ascii("X"))
  let r2 : Result[@gdsii.GdsLibrary, @gdsii.GdsError] = Ok(
    @gdsii.decode_bytes(b2.to_bytes()),
  ) catch {
    e => Err(e)
  }
  assert_true(r2 is Err(@gdsii.UnexpectedRecord(_)))
  // Missing ENDLIB
  let b3 = @buffer.Buffer()
  @gdsii.encode_record(b3, Header, Int2s([600]))
  @gdsii.encode_record(b3, BgnLib, Int2s([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]))
  @gdsii.encode_record(b3, LibName, Ascii("X"))
  @gdsii.encode_record(b3, Units, Real8s([0.001, 1.0e-9]))
  let r3 : Result[@gdsii.GdsLibrary, @gdsii.GdsError] = Ok(
    @gdsii.decode_bytes(b3.to_bytes()),
  ) catch {
    e => Err(e)
  }
  assert_true(r3 is Err(@gdsii.MissingRequiredRecord(_)))
  // Unpaired PROPATTR without PROPVALUE
  let b4 = @buffer.Buffer()
  @gdsii.encode_record(b4, Header, Int2s([600]))
  @gdsii.encode_record(b4, BgnLib, Int2s([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]))
  @gdsii.encode_record(b4, LibName, Ascii("X"))
  @gdsii.encode_record(b4, Units, Real8s([0.001, 1.0e-9]))
  @gdsii.encode_record(b4, BgnStr, Int2s([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]))
  @gdsii.encode_record(b4, StrName, Ascii("C"))
  @gdsii.encode_record(b4, Boundary, Empty)
  @gdsii.encode_record(b4, Xy, Int4s([0, 0, 10, 0, 10, 10, 0, 0]))
  @gdsii.encode_record(b4, PropAttr, Int2s([1]))
  @gdsii.encode_record(b4, EndEl, Empty)
  let r4 : Result[@gdsii.GdsLibrary, @gdsii.GdsError] = Ok(
    @gdsii.decode_bytes(b4.to_bytes()),
  ) catch {
    e => Err(e)
  }
  assert_true(r4 is Err(@gdsii.MissingRequiredRecord(_)))
  // Odd XY count
  let b5 = @buffer.Buffer()
  @gdsii.encode_record(b5, Header, Int2s([600]))
  @gdsii.encode_record(b5, BgnLib, Int2s([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]))
  @gdsii.encode_record(b5, LibName, Ascii("X"))
  @gdsii.encode_record(b5, Units, Real8s([0.001, 1.0e-9]))
  @gdsii.encode_record(b5, BgnStr, Int2s([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]))
  @gdsii.encode_record(b5, StrName, Ascii("C"))
  @gdsii.encode_record(b5, Boundary, Empty)
  @gdsii.encode_record(b5, Xy, Int4s([0, 0, 10]))
  let r5 : Result[@gdsii.GdsLibrary, @gdsii.GdsError] = Ok(
    @gdsii.decode_bytes(b5.to_bytes()),
  ) catch {
    e => Err(e)
  }
  assert_true(r5 is Err(@gdsii.InvalidPayloadLength(_)))
  // AREF missing COLROW
  let b6 = @buffer.Buffer()
  @gdsii.encode_record(b6, Header, Int2s([600]))
  @gdsii.encode_record(b6, BgnLib, Int2s([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]))
  @gdsii.encode_record(b6, LibName, Ascii("X"))
  @gdsii.encode_record(b6, Units, Real8s([0.001, 1.0e-9]))
  @gdsii.encode_record(b6, BgnStr, Int2s([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]))
  @gdsii.encode_record(b6, StrName, Ascii("C"))
  @gdsii.encode_record(b6, Aref, Empty)
  @gdsii.encode_record(b6, Sname, Ascii("SUB"))
  @gdsii.encode_record(b6, Xy, Int4s([0, 0, 10, 0, 0, 10]))
  @gdsii.encode_record(b6, EndEl, Empty)
  let r6 : Result[@gdsii.GdsLibrary, @gdsii.GdsError] = Ok(
    @gdsii.decode_bytes(b6.to_bytes()),
  ) catch {
    e => Err(e)
  }
  assert_true(r6 is Err(@gdsii.MissingRequiredRecord(_)))
}
