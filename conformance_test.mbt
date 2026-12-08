///|
fn c_approx(a : Double, b : Double, tol~ : Double = 1.0e-6) -> Bool {
  (a - b).abs() <= tol
}

///|
fn c_has_code(rep : @gdsii.AuditReport, code : String) -> Bool {
  for iss in rep.issues {
    if iss.code == code {
      return true
    }
  }
  false
}

///|
test "real8 exact hex 0x4180000000000000 equals 8.0" {
  assert_eq(@gdsii.decode_real8_u64(0x4180_0000_0000_0000UL), 8.0)
  assert_eq(@gdsii.encode_real8_u64(8.0), 0x4180_0000_0000_0000UL)
}

///|
test "real8 exact hex 0x4210000000000000 equals 16.0" {
  assert_eq(@gdsii.decode_real8_u64(0x4210_0000_0000_0000UL), 16.0)
  assert_eq(@gdsii.encode_real8_u64(16.0), 0x4210_0000_0000_0000UL)
}

///|
test "real8 exact hex 0x3F10000000000000 equals 1/256" {
  assert_eq(@gdsii.decode_real8_u64(0x3F10_0000_0000_0000UL), 1.0 / 256.0)
  assert_eq(@gdsii.encode_real8_u64(1.0 / 256.0), 0x3F10_0000_0000_0000UL)
}

///|
test "real8 exact negative power -16.0" {
  assert_eq(@gdsii.decode_real8_u64(0xC210_0000_0000_0000UL), -16.0)
  assert_eq(@gdsii.encode_real8_u64(-16.0), 0xC210_0000_0000_0000UL)
}

///|
test "real8 exact GDSII 1um/1nm unit 1e-3 encodes normalized top nibble" {
  let u = @gdsii.encode_real8_u64(0.001)
  let top_nibble = (u >> 52) & 0xFUL
  assert_true(top_nibble != 0UL)
  assert_true(c_approx(@gdsii.decode_real8_u64(u), 0.001, tol=1.0e-18))
}

///|
test "real8 exact GDSII 1nm meters-per-dbu 1e-9 encodes normalized top nibble" {
  let u = @gdsii.encode_real8_u64(1.0e-9)
  let top_nibble = (u >> 52) & 0xFUL
  assert_true(top_nibble != 0UL)
  assert_true(c_approx(@gdsii.decode_real8_u64(u), 1.0e-9, tol=1.0e-24))
}

///|
test "real8 rejects negative infinity" {
  let r : Result[UInt64, @gdsii.GdsError] = Ok(
    @gdsii.encode_real8_u64(-1.0 / 0.0),
  ) catch {
    e => Err(e)
  }
  assert_true(r is Err(@gdsii.InvalidFloat(_)))
}

///|
test "real8 rejects negative overflow beyond -7.23e75" {
  let r : Result[UInt64, @gdsii.GdsError] = Ok(@gdsii.encode_real8_u64(-1.0e78)) catch {
    e => Err(e)
  }
  assert_true(r is Err(@gdsii.Real8Overflow(_)))
}

///|
test "real8 decodes maximum representable IBM magnitude cleanly" {
  let v = @gdsii.decode_real8_u64(0x7FFF_FFFF_FFFF_FFFFUL)
  assert_true(v.is_finite() && v > 7.2e75)
}

///|
test "real8 decodes minimum positive IBM unnormalized mantissa" {
  let v = @gdsii.decode_real8_u64(0x0000_0000_0000_0001UL)
  assert_true(v > 0.0 && v < 1.0e-90)
}

///|
test "real8 big-endian byte serialization matches manual nibbles for 1.5" {
  let bs = @gdsii.encode_real8(1.5)
  assert_eq(bs, b"\x41\x18\x00\x00\x00\x00\x00\x00")
  assert_eq(@gdsii.decode_real8(bs[:]), 1.5)
}

///|
test "real4 decodes negative zero cleanly" {
  let nz = @gdsii.decode_real4(b"\x80\x00\x00\x00"[:])
  assert_eq(nz, 0.0)
}

///|
test "real4 decodes 0.25 and -4.0" {
  assert_eq(@gdsii.decode_real4(b"\x40\x40\x00\x00"[:]), 0.25)
  assert_eq(@gdsii.decode_real4(b"\xC1\x40\x00\x00"[:]), -4.0)
}

///|
test "strans roundtrips all 8 flag combinations" {
  for rx in [false, true] {
    for am in [false, true] {
      for aa in [false, true] {
        let st = @gdsii.Strans::new(reflection_x=rx, abs_mag=am, abs_angle=aa)
        assert_eq(@gdsii.Strans::from_bits(st.to_bits()), st)
      }
    }
  }
}

///|
test "text presentation roundtrips all font, vertical, and horizontal combinations" {
  for f = 0; f < 4; f = f + 1 {
    for v = 0; v < 3; v = v + 1 {
      for h = 0; h < 3; h = h + 1 {
        let bits = (f << 4) | (v << 2) | h
        let tp = @gdsii.TextPresentation::from_bits(bits)
        assert_eq(tp.font, f)
        assert_eq(tp.vertical, v)
        assert_eq(tp.horizontal, h)
        assert_eq(tp.to_bits(), bits)
      }
    }
  }
}

///|
test "timestamp preserves exact year, month, day, hour, minute, second" {
  let ts = @gdsii.Timestamp::new(125, 6, 15, 23, 59, 58)
  let lib = @gdsii.GdsLibrary::new("TS_LIB", mod_time=ts, access_time=ts)
  let rt = @gdsii.decode_bytes(@gdsii.encode_library(lib))
  assert_eq(rt.mod_time, ts)
  assert_eq(rt.access_time, ts)
}

///|
test "boundary rect normalizes reversed corners" {
  let r1 = @gdsii.Boundary::rect(1, 0, 500, 400, 100, 200)
  let r2 = @gdsii.Boundary::rect(1, 0, 100, 200, 500, 400)
  assert_eq(r1, r2)
}

///|
test "record odd-length empty string encodes to 4 bytes" {
  let b = @buffer.Buffer()
  @gdsii.encode_record(b, LibName, Ascii(""))
  let raw = b.to_bytes()
  assert_eq(raw.length(), 4)
  let recs : Array[@gdsii.Record] = []
  let _ = @gdsii.scan_chunks([raw], fn(_i, r) { recs.push(r) })
  assert_eq(recs[0].payload, @gdsii.Ascii(""))
}

///|
test "record even-length string does not append extra padding byte" {
  let b = @buffer.Buffer()
  @gdsii.encode_record(b, LibName, Ascii("ABCD"))
  let raw = b.to_bytes()
  assert_eq(raw.length(), 8)
  assert_eq(raw[7], b'D')
}

///|
test "stream scanner compacts buffer smoothly over 500 small records" {
  let b = @buffer.Buffer()
  for i = 0; i < 500; i = i + 1 {
    @gdsii.encode_record(b, Layer, Int2s([i % 256]))
  }
  let full = b.to_bytes()
  let scanner = @gdsii.StreamScanner::new()
  let mut count = 0
  let mut off = 0
  while off < full.length() {
    let end = if off + 13 < full.length() { off + 13 } else { full.length() }
    scanner.feed(full[off:end])
    while true {
      match scanner.next_record() {
        Some(_) => count = count + 1
        None => break
      }
    }
    off = end
  }
  scanner.finish()
  assert_eq(count, 500)
}

///|
test "encode and decode empty library with zero cells" {
  let lib = @gdsii.GdsLibrary::new("EMPTY_LIB")
  let rt = @gdsii.decode_bytes(@gdsii.encode_library(lib))
  assert_eq(rt, lib)
}

///|
test "encode and decode library version 5 and version 7" {
  for ver in [3, 4, 5, 600, 7] {
    let lib = @gdsii.GdsLibrary::new("VER", version=ver)
    let rt = @gdsii.decode_bytes(@gdsii.encode_library(lib))
    assert_eq(rt.version, ver)
  }
}

///|
test "encode and decode extreme signed 32-bit coordinates" {
  let cell = @gdsii.GdsCell::new("EXTREME", elements=[
    @gdsii.Boundary(
      @gdsii.Boundary::new(1, 0, [
        @gdsii.Point::new(-1000000000, -1000000000),
        @gdsii.Point::new(1000000000, -1000000000),
        @gdsii.Point::new(1000000000, 1000000000),
        @gdsii.Point::new(-1000000000, 1000000000),
        @gdsii.Point::new(-1000000000, -1000000000),
      ]),
    ),
  ])
  let lib = @gdsii.GdsLibrary::new("EXT", cells=[cell])
  assert_eq(@gdsii.decode_bytes(@gdsii.encode_library(lib)), lib)
}

///|
test "encode and decode multiple properties on SREF and AREF" {
  let sub = @gdsii.GdsCell::new("S")
  let top = @gdsii.GdsCell::new("T", elements=[
    @gdsii.Sref(
      @gdsii.Sref::new("S", @gdsii.Point::new(0, 0), properties=[
        @gdsii.Property::new(1, "A"),
        @gdsii.Property::new(2, "BC"),
        @gdsii.Property::new(127, "MAX_ATTR"),
      ]),
    ),
    @gdsii.Aref(
      @gdsii.Aref::new(
        "S",
        2,
        3,
        @gdsii.Point::new(0, 0),
        @gdsii.Point::new(20, 0),
        @gdsii.Point::new(0, 30),
        properties=[@gdsii.Property::new(5, "ARR")],
      ),
    ),
  ])
  let lib = @gdsii.GdsLibrary::new("PROPS", cells=[sub, top])
  assert_eq(@gdsii.decode_bytes(@gdsii.encode_library(lib)), lib)
}

///|
test "encode and decode minimal TEXT without optional fields" {
  let cell = @gdsii.GdsCell::new("T", elements=[
    @gdsii.Text(@gdsii.Text::new(5, 0, @gdsii.Point::new(10, 20), "GND")),
  ])
  let lib = @gdsii.GdsLibrary::new("TX", cells=[cell])
  assert_eq(@gdsii.decode_bytes(@gdsii.encode_library(lib)), lib)
}

///|
test "encode and decode PATH pathtype 1 round endcaps" {
  let cell = @gdsii.GdsCell::new("P", elements=[
    @gdsii.Path(
      @gdsii.Path::new(
        7,
        0,
        [@gdsii.Point::new(0, 0), @gdsii.Point::new(500, 0)],
        width=100,
        path_type=1,
      ),
    ),
  ])
  let lib = @gdsii.GdsLibrary::new("P1", cells=[cell])
  assert_eq(@gdsii.decode_bytes(@gdsii.encode_library(lib)), lib)
}

///|
test "encode and decode PATH pathtype 2 half-width extension" {
  let cell = @gdsii.GdsCell::new("P", elements=[
    @gdsii.Path(
      @gdsii.Path::new(
        7,
        0,
        [@gdsii.Point::new(0, 0), @gdsii.Point::new(500, 0)],
        width=100,
        path_type=2,
      ),
    ),
  ])
  let lib = @gdsii.GdsLibrary::new("P2", cells=[cell])
  assert_eq(@gdsii.decode_bytes(@gdsii.encode_library(lib)), lib)
}

///|
test "encode and decode PATH pathtype 4 asymmetric extensions" {
  let cell = @gdsii.GdsCell::new("P", elements=[
    @gdsii.Path(
      @gdsii.Path::new(
        7,
        0,
        [@gdsii.Point::new(0, 0), @gdsii.Point::new(500, 0)],
        width=100,
        path_type=4,
        bgn_extn=Some(0),
        end_extn=Some(75),
      ),
    ),
  ])
  let lib = @gdsii.GdsLibrary::new("P4", cells=[cell])
  assert_eq(@gdsii.decode_bytes(@gdsii.encode_library(lib)), lib)
}

///|
test "encode and decode BOX and NODE with ELFLAGS and PLEX" {
  let cell = @gdsii.GdsCell::new("BN", elements=[
    @gdsii.Box(
      @gdsii.Box::new(
        4,
        1,
        [
          @gdsii.Point::new(0, 0),
          @gdsii.Point::new(10, 0),
          @gdsii.Point::new(10, 10),
          @gdsii.Point::new(0, 10),
          @gdsii.Point::new(0, 0),
        ],
        elflags=Some(2),
        plex=Some(7),
      ),
    ),
    @gdsii.Node(
      @gdsii.Node::new(
        5,
        2,
        [@gdsii.Point::new(1, 2), @gdsii.Point::new(3, 4)],
        elflags=Some(1),
        plex=Some(9),
      ),
    ),
  ])
  let lib = @gdsii.GdsLibrary::new("BNL", cells=[cell])
  assert_eq(@gdsii.decode_bytes(@gdsii.encode_library(lib)), lib)
}

///|
test "decode rejects wrong payload type for BGNLIB and UNITS" {
  let b1 = @buffer.Buffer()
  @gdsii.encode_record(b1, Header, Int2s([600]))
  @gdsii.encode_record(b1, BgnLib, Ascii("BAD"))
  let r1 : Result[@gdsii.GdsLibrary, @gdsii.GdsError] = Ok(
    @gdsii.decode_bytes(b1.to_bytes()),
  ) catch {
    e => Err(e)
  }
  assert_true(r1 is Err(@gdsii.UnexpectedRecord(_)))
  let b2 = @buffer.Buffer()
  @gdsii.encode_record(b2, Header, Int2s([600]))
  @gdsii.encode_record(b2, BgnLib, Int2s([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]))
  @gdsii.encode_record(b2, LibName, Ascii("L"))
  @gdsii.encode_record(b2, Units, Int4s([1, 2]))
  let r2 : Result[@gdsii.GdsLibrary, @gdsii.GdsError] = Ok(
    @gdsii.decode_bytes(b2.to_bytes()),
  ) catch {
    e => Err(e)
  }
  assert_true(r2 is Err(@gdsii.UnexpectedRecord(_)))
}

///|
test "decode rejects unexpected record in library header and body" {
  let b1 = @buffer.Buffer()
  @gdsii.encode_record(b1, Header, Int2s([600]))
  @gdsii.encode_record(b1, BgnLib, Int2s([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]))
  @gdsii.encode_record(b1, Layer, Int2s([1]))
  let r1 : Result[@gdsii.GdsLibrary, @gdsii.GdsError] = Ok(
    @gdsii.decode_bytes(b1.to_bytes()),
  ) catch {
    e => Err(e)
  }
  assert_true(r1 is Err(@gdsii.UnexpectedRecord(_)))
  let b2 = @buffer.Buffer()
  @gdsii.encode_record(b2, Header, Int2s([600]))
  @gdsii.encode_record(b2, BgnLib, Int2s([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]))
  @gdsii.encode_record(b2, LibName, Ascii("L"))
  @gdsii.encode_record(b2, Units, Real8s([0.001, 1.0e-9]))
  @gdsii.encode_record(b2, Layer, Int2s([1]))
  let r2 : Result[@gdsii.GdsLibrary, @gdsii.GdsError] = Ok(
    @gdsii.decode_bytes(b2.to_bytes()),
  ) catch {
    e => Err(e)
  }
  assert_true(r2 is Err(@gdsii.UnexpectedRecord(_)))
}

///|
test "decode rejects unexpected record in cell and element" {
  let b3 = @buffer.Buffer()
  @gdsii.encode_record(b3, Header, Int2s([600]))
  @gdsii.encode_record(b3, BgnLib, Int2s([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]))
  @gdsii.encode_record(b3, LibName, Ascii("L"))
  @gdsii.encode_record(b3, Units, Real8s([0.001, 1.0e-9]))
  @gdsii.encode_record(b3, BgnStr, Int2s([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]))
  @gdsii.encode_record(b3, Units, Real8s([0.001, 1.0e-9]))
  let r3 : Result[@gdsii.GdsLibrary, @gdsii.GdsError] = Ok(
    @gdsii.decode_bytes(b3.to_bytes()),
  ) catch {
    e => Err(e)
  }
  assert_true(r3 is Err(@gdsii.UnexpectedRecord(_)))
  let b4 = @buffer.Buffer()
  @gdsii.encode_record(b4, Header, Int2s([600]))
  @gdsii.encode_record(b4, BgnLib, Int2s([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]))
  @gdsii.encode_record(b4, LibName, Ascii("L"))
  @gdsii.encode_record(b4, Units, Real8s([0.001, 1.0e-9]))
  @gdsii.encode_record(b4, BgnStr, Int2s([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]))
  @gdsii.encode_record(b4, StrName, Ascii("C"))
  @gdsii.encode_record(b4, Boundary, Empty)
  @gdsii.encode_record(b4, EndStr, Empty)
  let r4 : Result[@gdsii.GdsLibrary, @gdsii.GdsError] = Ok(
    @gdsii.decode_bytes(b4.to_bytes()),
  ) catch {
    e => Err(e)
  }
  assert_true(r4 is Err(@gdsii.UnexpectedRecord(_)))
}

///|
test "decode rejects bad COLROW length and bad XY datatype inside element" {
  let b1 = @buffer.Buffer()
  @gdsii.encode_record(b1, Header, Int2s([600]))
  @gdsii.encode_record(b1, BgnLib, Int2s([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]))
  @gdsii.encode_record(b1, LibName, Ascii("L"))
  @gdsii.encode_record(b1, Units, Real8s([0.001, 1.0e-9]))
  @gdsii.encode_record(b1, BgnStr, Int2s([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]))
  @gdsii.encode_record(b1, StrName, Ascii("C"))
  @gdsii.encode_record(b1, Aref, Empty)
  @gdsii.encode_record(b1, ColRow, Int2s([2]))
  let r1 : Result[@gdsii.GdsLibrary, @gdsii.GdsError] = Ok(
    @gdsii.decode_bytes(b1.to_bytes()),
  ) catch {
    e => Err(e)
  }
  assert_true(r1 is Err(@gdsii.InvalidPayloadLength(_)))
  let b2 = @buffer.Buffer()
  @gdsii.encode_record(b2, Header, Int2s([600]))
  @gdsii.encode_record(b2, BgnLib, Int2s([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]))
  @gdsii.encode_record(b2, LibName, Ascii("L"))
  @gdsii.encode_record(b2, Units, Real8s([0.001, 1.0e-9]))
  @gdsii.encode_record(b2, BgnStr, Int2s([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]))
  @gdsii.encode_record(b2, StrName, Ascii("C"))
  @gdsii.encode_record(b2, Aref, Empty)
  @gdsii.encode_record(b2, ColRow, Ascii("NO"))
  let r2 : Result[@gdsii.GdsLibrary, @gdsii.GdsError] = Ok(
    @gdsii.decode_bytes(b2.to_bytes()),
  ) catch {
    e => Err(e)
  }
  assert_true(r2 is Err(@gdsii.UnexpectedRecord(_)))
  let b3 = @buffer.Buffer()
  @gdsii.encode_record(b3, Header, Int2s([600]))
  @gdsii.encode_record(b3, BgnLib, Int2s([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]))
  @gdsii.encode_record(b3, LibName, Ascii("L"))
  @gdsii.encode_record(b3, Units, Real8s([0.001, 1.0e-9]))
  @gdsii.encode_record(b3, BgnStr, Int2s([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]))
  @gdsii.encode_record(b3, StrName, Ascii("C"))
  @gdsii.encode_record(b3, Boundary, Empty)
  @gdsii.encode_record(b3, Xy, Ascii("NO"))
  let r3 : Result[@gdsii.GdsLibrary, @gdsii.GdsError] = Ok(
    @gdsii.decode_bytes(b3.to_bytes()),
  ) catch {
    e => Err(e)
  }
  assert_true(r3 is Err(@gdsii.UnexpectedRecord(_)))
}

///|
test "decode rejects wrong scalar payload types for LAYER, WIDTH, MAG, STRANS" {
  let b2 = @buffer.Buffer()
  @gdsii.encode_record(b2, Header, Int2s([600]))
  @gdsii.encode_record(b2, BgnLib, Int2s([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]))
  @gdsii.encode_record(b2, LibName, Ascii("L"))
  @gdsii.encode_record(b2, Units, Real8s([0.001, 1.0e-9]))
  @gdsii.encode_record(b2, BgnStr, Int2s([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]))
  @gdsii.encode_record(b2, StrName, Ascii("C"))
  @gdsii.encode_record(b2, Path, Empty)
  @gdsii.encode_record(b2, Width, Int4s([10, 20]))
  let r2 : Result[@gdsii.GdsLibrary, @gdsii.GdsError] = Ok(
    @gdsii.decode_bytes(b2.to_bytes()),
  ) catch {
    e => Err(e)
  }
  assert_true(r2 is Err(@gdsii.InvalidPayloadLength(_)))
  let b3 = @buffer.Buffer()
  @gdsii.encode_record(b3, Header, Int2s([600]))
  @gdsii.encode_record(b3, BgnLib, Int2s([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]))
  @gdsii.encode_record(b3, LibName, Ascii("L"))
  @gdsii.encode_record(b3, Units, Real8s([0.001, 1.0e-9]))
  @gdsii.encode_record(b3, BgnStr, Int2s([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]))
  @gdsii.encode_record(b3, StrName, Ascii("C"))
  @gdsii.encode_record(b3, Sref, Empty)
  @gdsii.encode_record(b3, Mag, Real8s([1.0, 2.0]))
  let r3 : Result[@gdsii.GdsLibrary, @gdsii.GdsError] = Ok(
    @gdsii.decode_bytes(b3.to_bytes()),
  ) catch {
    e => Err(e)
  }
  assert_true(r3 is Err(@gdsii.InvalidPayloadLength(_)))
  let b4 = @buffer.Buffer()
  @gdsii.encode_record(b4, Header, Int2s([600]))
  @gdsii.encode_record(b4, BgnLib, Int2s([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]))
  @gdsii.encode_record(b4, LibName, Ascii("L"))
  @gdsii.encode_record(b4, Units, Real8s([0.001, 1.0e-9]))
  @gdsii.encode_record(b4, BgnStr, Int2s([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]))
  @gdsii.encode_record(b4, StrName, Ascii("C"))
  @gdsii.encode_record(b4, Sref, Empty)
  @gdsii.encode_record(b4, Strans, Int2s([0]))
  let r4 : Result[@gdsii.GdsLibrary, @gdsii.GdsError] = Ok(
    @gdsii.decode_bytes(b4.to_bytes()),
  ) catch {
    e => Err(e)
  }
  assert_true(r4 is Err(@gdsii.UnexpectedRecord(_)))
}

///|
test "decode rejects wrong scalar payload types for INT2, INT4, REAL8" {
  let b1 = @buffer.Buffer()
  @gdsii.encode_record(b1, Header, Int2s([600, 601]))
  let r1 : Result[@gdsii.GdsLibrary, @gdsii.GdsError] = Ok(
    @gdsii.decode_bytes(b1.to_bytes()),
  ) catch {
    e => Err(e)
  }
  assert_true(r1 is Err(@gdsii.InvalidPayloadLength(_)))
  let b2 = @buffer.Buffer()
  @gdsii.encode_record(b2, Header, Ascii("NO"))
  let r2 : Result[@gdsii.GdsLibrary, @gdsii.GdsError] = Ok(
    @gdsii.decode_bytes(b2.to_bytes()),
  ) catch {
    e => Err(e)
  }
  assert_true(r2 is Err(@gdsii.UnexpectedRecord(_)))
  let b3 = @buffer.Buffer()
  @gdsii.encode_record(b3, Header, Int2s([600]))
  @gdsii.encode_record(b3, BgnLib, Int2s([1, 2]))
  let r3 : Result[@gdsii.GdsLibrary, @gdsii.GdsError] = Ok(
    @gdsii.decode_bytes(b3.to_bytes()),
  ) catch {
    e => Err(e)
  }
  assert_true(r3 is Err(@gdsii.InvalidPayloadLength(_)))
  let b4 = @buffer.Buffer()
  @gdsii.encode_record(b4, Header, Int2s([600]))
  @gdsii.encode_record(b4, BgnLib, Int2s([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]))
  @gdsii.encode_record(b4, LibName, Ascii("L"))
  @gdsii.encode_record(b4, Units, Real8s([0.001, 1.0e-9]))
  @gdsii.encode_record(b4, BgnStr, Int2s([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]))
  @gdsii.encode_record(b4, StrName, Ascii("C"))
  @gdsii.encode_record(b4, Path, Empty)
  @gdsii.encode_record(b4, Width, Ascii("NO"))
  let r4 : Result[@gdsii.GdsLibrary, @gdsii.GdsError] = Ok(
    @gdsii.decode_bytes(b4.to_bytes()),
  ) catch {
    e => Err(e)
  }
  assert_true(r4 is Err(@gdsii.UnexpectedRecord(_)))
  let b5 = @buffer.Buffer()
  @gdsii.encode_record(b5, Header, Int2s([600]))
  @gdsii.encode_record(b5, BgnLib, Int2s([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]))
  @gdsii.encode_record(b5, LibName, Ascii("L"))
  @gdsii.encode_record(b5, Units, Real8s([0.001, 1.0e-9]))
  @gdsii.encode_record(b5, BgnStr, Int2s([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]))
  @gdsii.encode_record(b5, StrName, Ascii("C"))
  @gdsii.encode_record(b5, Sref, Empty)
  @gdsii.encode_record(b5, Mag, Ascii("NO"))
  let r5 : Result[@gdsii.GdsLibrary, @gdsii.GdsError] = Ok(
    @gdsii.decode_bytes(b5.to_bytes()),
  ) catch {
    e => Err(e)
  }
  assert_true(r5 is Err(@gdsii.UnexpectedRecord(_)))
}

///|
test "Transform2D rotation 180 degrees negates x and y" {
  let t = @gdsii.Transform2D::from_gds(
    None,
    None,
    Some(180.0),
    @gdsii.PointF::new(0.0, 0.0),
  )
  let p = t.apply(@gdsii.PointF::new(30.0, -40.0))
  assert_true(c_approx(p.x, -30.0))
  assert_true(c_approx(p.y, 40.0))
}

///|
test "Transform2D rotation 270 degrees maps (x, y) to (y, -x)" {
  let t = @gdsii.Transform2D::from_gds(
    None,
    None,
    Some(270.0),
    @gdsii.PointF::new(0.0, 0.0),
  )
  let p = t.apply(@gdsii.PointF::new(10.0, 25.0))
  assert_true(c_approx(p.x, 25.0))
  assert_true(c_approx(p.y, -10.0))
}

///|
test "Transform2D magnification 0.5 scales uniformly" {
  let t = @gdsii.Transform2D::from_gds(
    None,
    Some(0.5),
    None,
    @gdsii.PointF::new(10.0, 20.0),
  )
  let p = t.apply(@gdsii.PointF::new(100.0, 40.0))
  assert_true(c_approx(p.x, 60.0))
  assert_true(c_approx(p.y, 40.0))
}

///|
test "Transform2D X-reflection alone negates y" {
  let t = @gdsii.Transform2D::from_gds(
    Some(@gdsii.Strans::new(reflection_x=true)),
    None,
    None,
    @gdsii.PointF::new(0.0, 0.0),
  )
  let p = t.apply(@gdsii.PointF::new(12.0, 34.0))
  assert_true(c_approx(p.x, 12.0))
  assert_true(c_approx(p.y, -34.0))
}

///|
test "Transform2D nested compose applies child then parent" {
  let parent = @gdsii.Transform2D::from_gds(
    None,
    Some(2.0),
    Some(90.0),
    @gdsii.PointF::new(100.0, 0.0),
  )
  let child = @gdsii.Transform2D::from_gds(
    None,
    None,
    None,
    @gdsii.PointF::new(10.0, 0.0),
  )
  let comp = parent.compose(child)
  let p = comp.apply(@gdsii.PointF::new(5.0, 0.0))
  assert_true(c_approx(p.x, 100.0))
  assert_true(c_approx(p.y, 30.0))
}

///|
test "CellDag handles empty library with zero cells" {
  let dag = @gdsii.build_cell_dag(@gdsii.GdsLibrary::new("EMPTY"))
  assert_eq(dag.cells, [])
  assert_eq(dag.top_cells, [])
  assert_eq(dag.cycles, [])
}

///|
test "CellDag detects direct self-recursion A -> A" {
  let a = @gdsii.GdsCell::new("SELF", elements=[
    @gdsii.Sref(@gdsii.Sref::new("SELF", @gdsii.Point::new(0, 0))),
  ])
  let lib = @gdsii.GdsLibrary::new("SELF_L", cells=[a])
  assert_eq(@gdsii.find_cycles(lib), [["SELF", "SELF"]])
}

///|
test "CellDag identifies multiple top cells in standard cell library" {
  let inv = @gdsii.GdsCell::new("INV", elements=[
    @gdsii.Boundary(@gdsii.Boundary::rect(1, 0, 0, 0, 10, 10)),
  ])
  let buf = @gdsii.GdsCell::new("BUF", elements=[
    @gdsii.Sref(@gdsii.Sref::new("INV", @gdsii.Point::new(0, 0))),
  ])
  let nor = @gdsii.GdsCell::new("NOR2", elements=[
    @gdsii.Boundary(@gdsii.Boundary::rect(1, 0, 0, 0, 20, 10)),
  ])
  let lib = @gdsii.GdsLibrary::new("STDLIB", cells=[inv, buf, nor])
  assert_eq(@gdsii.top_cells(lib), ["BUF", "NOR2"])
}

///|
test "flatten_cell 3-level hierarchy accumulates transforms across TOP -> MID -> LEAF" {
  let leaf = @gdsii.GdsCell::new("LEAF", elements=[
    @gdsii.Boundary(@gdsii.Boundary::rect(1, 0, 0, 0, 10, 10)),
  ])
  let mid = @gdsii.GdsCell::new("MID", elements=[
    @gdsii.Sref(@gdsii.Sref::new("LEAF", @gdsii.Point::new(20, 0))),
  ])
  let top = @gdsii.GdsCell::new("TOP", elements=[
    @gdsii.Sref(
      @gdsii.Sref::new("MID", @gdsii.Point::new(0, 100), mag=Some(2.0)),
    ),
  ])
  let lib = @gdsii.GdsLibrary::new("H3", cells=[leaf, mid, top])
  let flat = @gdsii.flatten_cell(lib, "TOP")
  let bb = flat.bbox.unwrap()
  assert_true(c_approx(bb.min_x, 40.0))
  assert_true(c_approx(bb.max_x, 60.0))
  assert_true(c_approx(bb.min_y, 100.0))
  assert_true(c_approx(bb.max_y, 120.0))
}

///|
test "flatten_cell exclude paths option omits PATH polygons" {
  let lib = @gdsii.sample_cmos_nand2()
  let with_p = @gdsii.flatten_cell(lib, "NAND2_X1")
  let without_p = @gdsii.flatten_cell(
    lib,
    "NAND2_X1",
    options=@gdsii.FlattenOptions::new(include_paths_as_polygons=false),
  )
  assert_eq(with_p.polygons.length() - without_p.polygons.length(), 3)
}

///|
test "flatten_cell handles X-reflected AREF correctly" {
  let leaf = @gdsii.GdsCell::new("L", elements=[
    @gdsii.Boundary(@gdsii.Boundary::rect(1, 0, 0, 0, 10, 20)),
  ])
  let top = @gdsii.GdsCell::new("T", elements=[
    @gdsii.Aref(
      @gdsii.Aref::new(
        "L",
        2,
        1,
        @gdsii.Point::new(0, 0),
        @gdsii.Point::new(40, 0),
        @gdsii.Point::new(0, 50),
        strans=Some(@gdsii.Strans::new(reflection_x=true)),
      ),
    ),
  ])
  let flat = @gdsii.flatten_cell(
    @gdsii.GdsLibrary::new("R", cells=[leaf, top]),
    "T",
  )
  let bb = flat.bbox.unwrap()
  assert_true(c_approx(bb.min_y, -20.0))
  assert_true(c_approx(bb.max_y, 0.0))
  assert_true(c_approx(bb.max_x, 30.0))
}

///|
test "path_to_polygon diagonal 45-degree segment produces exact area" {
  let p = @gdsii.Path::new(
    1,
    0,
    [@gdsii.Point::new(0, 0), @gdsii.Point::new(100, 100)],
    width=20,
    path_type=0,
  )
  let poly = @gdsii.path_to_polygon(p)
  assert_true(
    c_approx(@gdsii.polygon_area(poly), 2000.0 * 2.0.sqrt(), tol=1.0e-3),
  )
}

///|
test "path_to_polygon negative width uses absolute width magnitude" {
  let p = @gdsii.Path::new(
    1,
    0,
    [@gdsii.Point::new(0, 0), @gdsii.Point::new(100, 0)],
    width=-20,
    path_type=0,
  )
  assert_true(c_approx(@gdsii.polygon_area(@gdsii.path_to_polygon(p)), 2000.0))
}

///|
test "path_to_polygon deduplicates repeated interior vertices" {
  let p = @gdsii.Path::new(
    1,
    0,
    [
      @gdsii.Point::new(0, 0),
      @gdsii.Point::new(50, 0),
      @gdsii.Point::new(50, 0),
      @gdsii.Point::new(100, 0),
    ],
    width=10,
    path_type=0,
  )
  assert_true(c_approx(@gdsii.polygon_area(@gdsii.path_to_polygon(p)), 1000.0))
}

///|
test "path_to_polygon single point returns empty array" {
  let p = @gdsii.Path::new(1, 0, [@gdsii.Point::new(0, 0)], width=10)
  assert_eq(@gdsii.path_to_polygon(p), [])
}

///|
test "polygon_area computes exact right triangle area regardless of winding" {
  let ccw = [
    @gdsii.PointF::new(0.0, 0.0),
    @gdsii.PointF::new(10.0, 0.0),
    @gdsii.PointF::new(0.0, 6.0),
    @gdsii.PointF::new(0.0, 0.0),
  ]
  let cw = [
    @gdsii.PointF::new(0.0, 0.0),
    @gdsii.PointF::new(0.0, 6.0),
    @gdsii.PointF::new(10.0, 0.0),
    @gdsii.PointF::new(0.0, 0.0),
  ]
  assert_true(c_approx(@gdsii.polygon_area(ccw), 30.0))
  assert_true(c_approx(@gdsii.polygon_area(cw), 30.0))
}

///|
test "polygon_area works on unclosed ring without trailing duplicate vertex" {
  let open_sq = [
    @gdsii.PointF::new(0.0, 0.0),
    @gdsii.PointF::new(10.0, 0.0),
    @gdsii.PointF::new(10.0, 10.0),
    @gdsii.PointF::new(0.0, 10.0),
  ]
  assert_true(c_approx(@gdsii.polygon_area(open_sq), 100.0))
}

///|
test "analyze_density handles custom units 1e-10 meters_per_dbu" {
  let c = @gdsii.GdsCell::new("U", elements=[
    @gdsii.Boundary(@gdsii.Boundary::rect(1, 0, 0, 0, 10000, 10000)),
  ])
  let lib = @gdsii.GdsLibrary::new(
    "U10",
    user_unit_per_dbu=1.0e-4,
    meters_per_dbu=1.0e-10,
    cells=[c],
  )
  let rep = @gdsii.analyze_density(lib, "U")
  assert_true(c_approx(rep.chip_area_um2, 1.0))
  assert_true(c_approx(rep.layers[0].area_um2, 1.0))
}

///|
test "analyze_density on sample_sram_4x4 reports 6 active mask layers" {
  let sram = @gdsii.sample_sram_4x4()
  let rep = @gdsii.analyze_density(
    sram,
    "SRAM_4X4_TOP",
    tile_cols=4,
    tile_rows=4,
  )
  assert_eq(rep.layers.length(), 6)
  assert_eq(rep.tiles.length(), 16)
  assert_true(rep.chip_area_um2 > 15.0)
}

///|
test "analyze_density tile_cols=0 skips tile grid safely" {
  let lib = @gdsii.sample_cmos_nand2()
  let rep = @gdsii.analyze_density(lib, "NAND2_X1", tile_cols=0, tile_rows=0)
  assert_eq(rep.tiles.length(), 0)
  assert_true(rep.layers.length() > 0)
}

///|
test "clip_flattened_to_library excludes polygons completely outside clip_bbox" {
  let lib = @gdsii.GdsLibrary::new("C", cells=[
    @gdsii.GdsCell::new("T", elements=[
      @gdsii.Boundary(@gdsii.Boundary::rect(1, 0, 0, 0, 100, 100)),
      @gdsii.Boundary(@gdsii.Boundary::rect(1, 0, 500, 500, 600, 600)),
      @gdsii.Text(@gdsii.Text::new(1, 1, @gdsii.Point::new(550, 550), "OUT")),
    ]),
  ])
  let flat = @gdsii.flatten_cell(lib, "T")
  let clipped = @gdsii.clip_flattened_to_library(
    flat,
    0.001,
    1.0e-9,
    clip_bbox=Some(@gdsii.BBox::new(0.0, 0.0, 200.0, 200.0)),
  )
  assert_eq(clipped.cells[0].elements.length(), 1)
}

///|
test "audit GDS-E001 triggers on 1-byte, 2-byte, and 3-byte truncated streams" {
  assert_true(c_has_code(@gdsii.audit_bytes(b"\x00"), "GDS-E001"))
  assert_true(c_has_code(@gdsii.audit_bytes(b"\x00\x04"), "GDS-E001"))
  assert_true(c_has_code(@gdsii.audit_bytes(b"\x00\x04\x00"), "GDS-E001"))
}

///|
test "audit GDS-E001 triggers on zero record length before ENDLIB" {
  assert_true(c_has_code(@gdsii.audit_bytes(b"\x00\x00\x00\x00"), "GDS-E001"))
}

///|
test "audit GDS-E002 triggers when declared length exceeds EOF" {
  assert_true(
    c_has_code(@gdsii.audit_bytes(b"\x00\x20\x00\x02\x02\x58"), "GDS-E002"),
  )
}

///|
test "audit GDS-E003 triggers on misaligned INT4 XY payload" {
  let b = @buffer.Buffer()
  @gdsii.encode_record(b, Header, Int2s([600]))
  @gdsii.encode_record(b, BgnLib, Int2s([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]))
  @gdsii.encode_record(b, LibName, Ascii("L"))
  @gdsii.encode_record(b, Units, Real8s([0.001, 1.0e-9]))
  @gdsii.encode_record(b, BgnStr, Int2s([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]))
  @gdsii.encode_record(b, StrName, Ascii("C"))
  @gdsii.encode_record(b, Boundary, Empty)
  @gdsii.encode_record(b, Xy, Int4s([0, 0, 10]))
  @gdsii.encode_record(b, EndEl, Empty)
  @gdsii.encode_record(b, EndStr, Empty)
  @gdsii.encode_record(b, EndLib, Empty)
  assert_true(c_has_code(@gdsii.audit_bytes(b.to_bytes()), "GDS-E003"))
}

///|
test "audit GDS-E004 triggers on missing UNITS record" {
  let b = @buffer.Buffer()
  @gdsii.encode_record(b, Header, Int2s([600]))
  @gdsii.encode_record(b, BgnLib, Int2s([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]))
  @gdsii.encode_record(b, LibName, Ascii("L"))
  @gdsii.encode_record(b, EndLib, Empty)
  assert_true(c_has_code(@gdsii.audit_bytes(b.to_bytes()), "GDS-E004"))
}

///|
test "audit GDS-E004 triggers on missing LIBNAME record" {
  let b = @buffer.Buffer()
  @gdsii.encode_record(b, Header, Int2s([600]))
  @gdsii.encode_record(b, BgnLib, Int2s([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]))
  @gdsii.encode_record(b, Units, Real8s([0.001, 1.0e-9]))
  @gdsii.encode_record(b, EndLib, Empty)
  assert_true(c_has_code(@gdsii.audit_bytes(b.to_bytes()), "GDS-E004"))
}

///|
test "audit GDS-E101 specifically flags unclosed BOUNDARY" {
  let lib = @gdsii.GdsLibrary::new("L", cells=[
    @gdsii.GdsCell::new("C", elements=[
      @gdsii.Boundary(
        @gdsii.Boundary::new(1, 0, [
          @gdsii.Point::new(0, 0),
          @gdsii.Point::new(100, 0),
          @gdsii.Point::new(100, 100),
          @gdsii.Point::new(0, 100),
        ]),
      ),
    ]),
  ])
  let rep = @gdsii.audit_library(lib)
  assert_true(c_has_code(rep, "GDS-E101"))
  assert_eq(rep.error_count, 1)
}

///|
test "audit GDS-E102 specifically flags 3-vertex BOUNDARY" {
  let lib = @gdsii.GdsLibrary::new("L", cells=[
    @gdsii.GdsCell::new("C", elements=[
      @gdsii.Boundary(
        @gdsii.Boundary::new(1, 0, [
          @gdsii.Point::new(0, 0),
          @gdsii.Point::new(100, 0),
          @gdsii.Point::new(0, 0),
        ]),
      ),
    ]),
  ])
  let rep = @gdsii.audit_library(lib)
  assert_true(c_has_code(rep, "GDS-E102"))
}

///|
test "audit GDS-E103 specifically flags zero-area self-retracing BOUNDARY" {
  let lib = @gdsii.GdsLibrary::new("L", cells=[
    @gdsii.GdsCell::new("C", elements=[
      @gdsii.Boundary(
        @gdsii.Boundary::new(1, 0, [
          @gdsii.Point::new(0, 0),
          @gdsii.Point::new(100, 0),
          @gdsii.Point::new(200, 0),
          @gdsii.Point::new(100, 0),
          @gdsii.Point::new(0, 0),
        ]),
      ),
    ]),
  ])
  assert_true(c_has_code(@gdsii.audit_library(lib), "GDS-E103"))
}

///|
test "audit GDS-E104 specifically flags negative AREF rows" {
  let lib = @gdsii.GdsLibrary::new("L", cells=[
    @gdsii.GdsCell::new("S", elements=[
      @gdsii.Boundary(@gdsii.Boundary::rect(1, 0, 0, 0, 10, 10)),
    ]),
    @gdsii.GdsCell::new("T", elements=[
      @gdsii.Aref(
        @gdsii.Aref::new(
          "S",
          2,
          -1,
          @gdsii.Point::new(0, 0),
          @gdsii.Point::new(20, 0),
          @gdsii.Point::new(0, 20),
        ),
      ),
    ]),
  ])
  assert_true(c_has_code(@gdsii.audit_library(lib), "GDS-E104"))
}

///|
test "audit GDS-E105 specifically flags 3-node reference cycle" {
  let lib = @gdsii.GdsLibrary::new("L", cells=[
    @gdsii.GdsCell::new("C1", elements=[
      @gdsii.Sref(@gdsii.Sref::new("C2", @gdsii.Point::new(0, 0))),
    ]),
    @gdsii.GdsCell::new("C2", elements=[
      @gdsii.Sref(@gdsii.Sref::new("C3", @gdsii.Point::new(0, 0))),
    ]),
    @gdsii.GdsCell::new("C3", elements=[
      @gdsii.Sref(@gdsii.Sref::new("C1", @gdsii.Point::new(0, 0))),
    ]),
  ])
  assert_true(c_has_code(@gdsii.audit_library(lib), "GDS-E105"))
}

///|
test "audit GDS-E106 specifically flags dangling AREF target" {
  let lib = @gdsii.GdsLibrary::new("L", cells=[
    @gdsii.GdsCell::new("T", elements=[
      @gdsii.Aref(
        @gdsii.Aref::new(
          "NO_SUCH_CELL",
          2,
          2,
          @gdsii.Point::new(0, 0),
          @gdsii.Point::new(20, 0),
          @gdsii.Point::new(0, 20),
        ),
      ),
    ]),
  ])
  assert_true(c_has_code(@gdsii.audit_library(lib), "GDS-E106"))
}

///|
test "audit GDS-W101 specifically flags consecutive duplicate points on PATH" {
  let lib = @gdsii.GdsLibrary::new("L", cells=[
    @gdsii.GdsCell::new("C", elements=[
      @gdsii.Path(
        @gdsii.Path::new(
          1,
          0,
          [
            @gdsii.Point::new(0, 0),
            @gdsii.Point::new(50, 0),
            @gdsii.Point::new(50, 0),
            @gdsii.Point::new(100, 0),
          ],
          width=20,
        ),
      ),
    ]),
  ])
  assert_true(c_has_code(@gdsii.audit_library(lib), "GDS-W101"))
}

///|
test "audit GDS-W102 respects configurable grid_dbu=1 vs grid_dbu=10" {
  let lib = @gdsii.GdsLibrary::new("L", cells=[
    @gdsii.GdsCell::new("C", elements=[
      @gdsii.Boundary(@gdsii.Boundary::rect(1, 0, 0, 0, 15, 20)),
    ]),
  ])
  assert_false(c_has_code(@gdsii.audit_library(lib, grid_dbu=1), "GDS-W102"))
  assert_false(c_has_code(@gdsii.audit_library(lib, grid_dbu=5), "GDS-W102"))
  assert_true(c_has_code(@gdsii.audit_library(lib, grid_dbu=10), "GDS-W102"))
}

///|
test "audit GDS-W103 flags 45-degree boundary edge" {
  let lib = @gdsii.GdsLibrary::new("L", cells=[
    @gdsii.GdsCell::new("C", elements=[
      @gdsii.Boundary(
        @gdsii.Boundary::new(1, 0, [
          @gdsii.Point::new(0, 0),
          @gdsii.Point::new(100, 0),
          @gdsii.Point::new(100, 100),
          @gdsii.Point::new(0, 0),
        ]),
      ),
    ]),
  ])
  assert_true(c_has_code(@gdsii.audit_library(lib), "GDS-W103"))
}

///|
test "audit GDS-W104 flags negative path width" {
  let lib = @gdsii.GdsLibrary::new("L", cells=[
    @gdsii.GdsCell::new("C", elements=[
      @gdsii.Path(
        @gdsii.Path::new(
          1,
          0,
          [@gdsii.Point::new(0, 0), @gdsii.Point::new(100, 0)],
          width=-25,
        ),
      ),
    ]),
  ])
  assert_true(c_has_code(@gdsii.audit_library(lib), "GDS-W104"))
}

///|
test "audit GDS-W105 flags duplicate cell names and empty cells" {
  let lib = @gdsii.GdsLibrary::new("L", cells=[
    @gdsii.GdsCell::new("DUP", elements=[
      @gdsii.Boundary(@gdsii.Boundary::rect(1, 0, 0, 0, 10, 10)),
    ]),
    @gdsii.GdsCell::new("DUP", elements=[]),
  ])
  let rep = @gdsii.audit_library(lib)
  assert_true(c_has_code(rep, "GDS-W105"))
  assert_true(rep.warning_count >= 2)
}

///|
test "audit GDS-W106 flags negative layer index" {
  let lib = @gdsii.GdsLibrary::new("L", cells=[
    @gdsii.GdsCell::new("C", elements=[
      @gdsii.Boundary(@gdsii.Boundary::rect(-1, 0, 0, 0, 10, 10)),
    ]),
  ])
  assert_true(c_has_code(@gdsii.audit_library(lib), "GDS-W106"))
}

///|
test "audit_bytes preserves exact record_index and byte_offset in reported issues" {
  let b = @buffer.Buffer()
  @gdsii.encode_record(b, Header, Int2s([600]))
  @gdsii.encode_record(b, BgnLib, Int2s([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]))
  @gdsii.encode_record(b, LibName, Ascii("AB"))
  @gdsii.encode_record(b, Units, Real8s([0.001, 1.0e-9]))
  @gdsii.encode_record(b, EndLib, Empty)
  // Offsets: 6 (Header) + 28 (BgnLib) + 6 (LibName) + 20 (Units) + 4 (EndLib) = 64
  @gdsii.encode_record(b, Layer, Int2s([1]))
  let rep = @gdsii.audit_bytes(b.to_bytes())
  assert_eq(rep.issues.length(), 1)
  assert_eq(rep.issues[0].code, "GDS-E005")
  assert_eq(rep.issues[0].record_index, 5)
  assert_eq(rep.issues[0].byte_offset, 64)
}

///|
test "audit_bytes tolerates 2048-byte zero tape block padding after ENDLIB" {
  let base = @gdsii.encode_library(@gdsii.sample_cmos_nand2())
  let arr = base.to_array()
  while arr.length() % 2048 != 0 {
    arr.push(b'\x00')
  }
  let rep = @gdsii.audit_bytes(Bytes::from_array(arr))
  assert_eq(rep.error_count, 0)
  assert_eq(rep.warning_count, 0)
}

///|
test "decode_chunks handles 2048-byte zero tape block padding after ENDLIB" {
  let nand = @gdsii.sample_cmos_nand2()
  let base = @gdsii.encode_library(nand)
  let arr = base.to_array()
  while arr.length() % 2048 != 0 {
    arr.push(b'\x00')
  }
  let padded = Bytes::from_array(arr)
  let decoded = @gdsii.decode_bytes(padded)
  assert_eq(decoded, nand)
}

///|
test "scan_stream_stats matches sample_sram_4x4 exact element counts" {
  let raw = @gdsii.encode_library(@gdsii.sample_sram_4x4())
  let stats = @gdsii.scan_stream_stats([raw])
  assert_eq(stats.cell_count, 4)
  assert_eq(stats.boundary_count, 12)
  assert_eq(stats.path_count, 1)
  assert_eq(stats.sref_count, 6)
  assert_eq(stats.aref_count, 1)
  assert_eq(stats.text_count, 2)
  assert_eq(stats.box_count, 0)
  assert_eq(stats.node_count, 0)
}

///|
test "scan_stream_stats matches sample_cmos_nand2 exact element counts" {
  let raw = @gdsii.encode_library(@gdsii.sample_cmos_nand2())
  let stats = @gdsii.scan_stream_stats([raw])
  assert_eq(stats.cell_count, 1)
  assert_eq(stats.boundary_count, 18)
  assert_eq(stats.path_count, 3)
  assert_eq(stats.text_count, 5)
}
