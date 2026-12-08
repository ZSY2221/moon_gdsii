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

///|
test "roundtrip encode->decode preserves all elements, properties, and negative coordinates" {
  let leaf = @gdsii.GdsCell::new("ODD_CELL!", elements=[
    @gdsii.Boundary(
      @gdsii.Boundary::new(
        3,
        1,
        [
          @gdsii.Point::new(-5000, -2500),
          @gdsii.Point::new(5000, -2500),
          @gdsii.Point::new(5000, 2500),
          @gdsii.Point::new(-5000, 2500),
          @gdsii.Point::new(-5000, -2500),
        ],
        elflags=Some(3),
        plex=Some(-12),
        properties=[
          @gdsii.Property::new(1, "NET=CLK"),
          @gdsii.Property::new(2, "ODD"),
        ],
      ),
    ),
    @gdsii.Path(
      @gdsii.Path::new(
        7,
        0,
        [
          @gdsii.Point::new(-1000, 0),
          @gdsii.Point::new(0, 0),
          @gdsii.Point::new(0, 2000),
        ],
        width=-400,
        path_type=4,
        bgn_extn=Some(120),
        end_extn=Some(240),
      ),
    ),
    @gdsii.Path(
      @gdsii.Path::new(
        8,
        0,
        [@gdsii.Point::new(0, 0), @gdsii.Point::new(500, 0)],
        width=100,
        path_type=0,
      ),
    ),
    @gdsii.Box(
      @gdsii.Box::new(12, 5, [
        @gdsii.Point::new(0, 0),
        @gdsii.Point::new(20, 0),
        @gdsii.Point::new(20, 20),
        @gdsii.Point::new(0, 20),
        @gdsii.Point::new(0, 0),
      ]),
    ),
    @gdsii.Node(
      @gdsii.Node::new(15, 2, [
        @gdsii.Point::new(10, 10),
        @gdsii.Point::new(30, 10),
      ]),
    ),
    @gdsii.Text(
      @gdsii.Text::new(
        63,
        1,
        @gdsii.Point::new(-100, 300),
        "PORT_A",
        presentation=Some(@gdsii.TextPresentation::from_bits(0x0029)),
        path_type=Some(1),
        width=Some(50),
        strans=Some(@gdsii.Strans::new(reflection_x=true, abs_angle=true)),
        mag=Some(2.0),
        angle=Some(90.0),
      ),
    ),
  ])
  let top = @gdsii.GdsCell::new("TOP_CHIP", elements=[
    @gdsii.Sref(
      @gdsii.Sref::new(
        "ODD_CELL!",
        @gdsii.Point::new(1000, -2000),
        strans=Some(@gdsii.Strans::new(reflection_x=true, abs_mag=true)),
        mag=Some(1.25),
        angle=Some(45.0),
        properties=[@gdsii.Property::new(10, "INST0")],
      ),
    ),
    @gdsii.Aref(
      @gdsii.Aref::new(
        "ODD_CELL!",
        4,
        3,
        @gdsii.Point::new(0, 0),
        @gdsii.Point::new(4000, 0),
        @gdsii.Point::new(0, 3000),
        strans=Some(@gdsii.Strans::default()),
        mag=Some(1.0),
        angle=Some(0.0),
      ),
    ),
  ])
  let lib = @gdsii.GdsLibrary::new(
    "LIB_RT",
    version=600,
    user_unit_per_dbu=0.001,
    meters_per_dbu=1.0e-9,
    reflibs=["REF_A"],
    fonts=["F0"],
    attrtable=Some("ATTR"),
    generations=Some(5),
    cells=[leaf, top],
  )
  let bytes1 = @gdsii.encode_library(lib)
  let dec1 = @gdsii.decode_bytes(bytes1)
  assert_eq(dec1.name, lib.name)
  assert_eq(dec1.version, lib.version)
  assert_eq(dec1.reflibs, lib.reflibs)
  assert_eq(dec1.fonts, lib.fonts)
  assert_eq(dec1.attrtable, lib.attrtable)
  assert_eq(dec1.generations, lib.generations)
  assert_eq(dec1.cells, lib.cells)
  let bytes2 = @gdsii.encode_library(dec1)
  assert_eq(bytes1, bytes2)
}

///|
test "roundtrip splits large >8191 vertex polygon across multiple XY records" {
  let pts : Array[@gdsii.Point] = Array(capacity=9001)
  for i = 0; i < 9000; i = i + 1 {
    pts.push(@gdsii.Point::new(i, i % 100))
  }
  pts.push(@gdsii.Point::new(0, 0))
  let cell = @gdsii.GdsCell::new("BIG", elements=[
    @gdsii.Boundary(@gdsii.Boundary::new(1, 0, pts)),
  ])
  let lib = @gdsii.GdsLibrary::new("BIGLIB", cells=[cell])
  let raw = @gdsii.encode_library(lib)
  let decoded = @gdsii.decode_bytes(raw)
  assert_true(
    decoded.cells[0].elements[0] is @gdsii.Boundary(b) &&
    b.points.length() == 9001 &&
    b.points[8500] == @gdsii.Point::new(8500, 0),
  )
}

///|
test "encode rejects invalid units, non-positive magnification, non-finite angle, and empty geometry" {
  let bad_u1 = @gdsii.GdsLibrary::new("L", user_unit_per_dbu=0.0)
  let r1 : Result[Bytes, @gdsii.GdsError] = Ok(@gdsii.encode_library(bad_u1)) catch {
    e => Err(e)
  }
  assert_true(r1 is Err(@gdsii.InvalidFloat(_)))
  let bad_u2 = @gdsii.GdsLibrary::new("L", meters_per_dbu=1.0 / 0.0)
  let r2 : Result[Bytes, @gdsii.GdsError] = Ok(@gdsii.encode_library(bad_u2)) catch {
    e => Err(e)
  }
  assert_true(r2 is Err(@gdsii.InvalidFloat(_)))
  let bad_mag = @gdsii.GdsLibrary::new("L", cells=[
    @gdsii.GdsCell::new("C", elements=[
      @gdsii.Sref(
        @gdsii.Sref::new("X", @gdsii.Point::new(0, 0), mag=Some(-1.0)),
      ),
    ]),
  ])
  let r3 : Result[Bytes, @gdsii.GdsError] = Ok(@gdsii.encode_library(bad_mag)) catch {
    e => Err(e)
  }
  assert_true(r3 is Err(@gdsii.InvalidFloat(_)))
  let bad_ang = @gdsii.GdsLibrary::new("L", cells=[
    @gdsii.GdsCell::new("C", elements=[
      @gdsii.Sref(
        @gdsii.Sref::new("X", @gdsii.Point::new(0, 0), angle=Some(0.0 / 0.0)),
      ),
    ]),
  ])
  let r4 : Result[Bytes, @gdsii.GdsError] = Ok(@gdsii.encode_library(bad_ang)) catch {
    e => Err(e)
  }
  assert_true(r4 is Err(@gdsii.InvalidFloat(_)))
  let bad_empty = @gdsii.GdsLibrary::new("L", cells=[
    @gdsii.GdsCell::new("C", elements=[
      @gdsii.Boundary(@gdsii.Boundary::new(1, 0, [])),
    ]),
  ])
  let r5 : Result[Bytes, @gdsii.GdsError] = Ok(@gdsii.encode_library(bad_empty)) catch {
    e => Err(e)
  }
  assert_true(r5 is Err(@gdsii.InvalidGeometry(_)))
}
