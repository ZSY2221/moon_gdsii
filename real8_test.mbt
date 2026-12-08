///|
test "real8 decode zero and negative zero" {
  assert_eq(@gdsii.decode_real8_u64(0UL), 0.0)
  let neg_zero = @gdsii.decode_real8_u64(0x8000_0000_0000_0000UL)
  assert_eq(neg_zero, 0.0)
  assert_eq(neg_zero.reinterpret_as_uint64(), 0x8000_0000_0000_0000UL)
  assert_eq(@gdsii.decode_real8_u64(0x4100_0000_0000_0000UL), 0.0)
}

///|
test "real8 decode exact powers and constants" {
  assert_eq(@gdsii.decode_real8_u64(0x4110_0000_0000_0000UL), 1.0)
  assert_eq(@gdsii.decode_real8_u64(0xC110_0000_0000_0000UL), -1.0)
  assert_eq(@gdsii.decode_real8_u64(0x4120_0000_0000_0000UL), 2.0)
  assert_eq(@gdsii.decode_real8_u64(0xC120_0000_0000_0000UL), -2.0)
  assert_eq(@gdsii.decode_real8_u64(0x4080_0000_0000_0000UL), 0.5)
  assert_eq(@gdsii.decode_real8_u64(0x4040_0000_0000_0000UL), 0.25)
  assert_eq(@gdsii.decode_real8_u64(0x4020_0000_0000_0000UL), 0.125)
  assert_eq(@gdsii.decode_real8_u64(0x422D_0000_0000_0000UL), 45.0)
  assert_eq(@gdsii.decode_real8_u64(0x425A_0000_0000_0000UL), 90.0)
  assert_eq(@gdsii.decode_real8_u64(0x42B4_0000_0000_0000UL), 180.0)
  assert_eq(@gdsii.decode_real8_u64(0x4310_E000_0000_0000UL), 270.0)
}

///|
test "real8 encode exact bit patterns for canonical values" {
  assert_eq(@gdsii.encode_real8_u64(0.0), 0UL)
  assert_eq(@gdsii.encode_real8_u64(-0.0), 0UL)
  assert_eq(@gdsii.encode_real8_u64(1.0), 0x4110_0000_0000_0000UL)
  assert_eq(@gdsii.encode_real8_u64(-1.0), 0xC110_0000_0000_0000UL)
  assert_eq(@gdsii.encode_real8_u64(2.0), 0x4120_0000_0000_0000UL)
  assert_eq(@gdsii.encode_real8_u64(0.5), 0x4080_0000_0000_0000UL)
  assert_eq(@gdsii.encode_real8_u64(0.25), 0x4040_0000_0000_0000UL)
  assert_eq(@gdsii.encode_real8_u64(45.0), 0x422D_0000_0000_0000UL)
  assert_eq(@gdsii.encode_real8_u64(90.0), 0x425A_0000_0000_0000UL)
}

///|
test "real8 chip units 1e-3 and 1e-9 roundtrip precision" {
  let u1 = 0.001
  let e1 = @gdsii.encode_real8_u64(u1)
  let d1 = @gdsii.decode_real8_u64(e1)
  assert_true((d1 - u1).abs() < 1.0e-18)
  let u2 = 1.0e-9
  let e2 = @gdsii.encode_real8_u64(u2)
  let d2 = @gdsii.decode_real8_u64(e2)
  assert_true((d2 - u2).abs() < 1.0e-24)
  let u3 = 1.0e-6
  let d3 = @gdsii.decode_real8_u64(@gdsii.encode_real8_u64(u3))
  assert_true((d3 - u3).abs() < 1.0e-21)
  let u4 = 5.0e-10
  let d4 = @gdsii.decode_real8_u64(@gdsii.encode_real8_u64(u4))
  assert_true((d4 - u4).abs() < 1.0e-25)
}

///|
test "real8 general double roundtrip across magnitudes" {
  let samples = [
    0.0, 1.0, -1.0, 0.5, 0.25, 0.125, 0.375, 1.5, -3.25, 12.345678901234, -987654.3210987,
    1.0e-3, 1.0e-6, 1.0e-9, 1.0e-12, 1.0e-20, 1.0e-40, 1.0e-70, 1.0e20, 1.0e50, 1.0e70,
    3.141592653589793, 2.718281828459045, 37.5, 180.0, 2.5, 0.1,
  ]
  for v in samples {
    let encoded = @gdsii.encode_real8(v)
    assert_eq(encoded.length(), 8)
    let decoded = @gdsii.decode_real8(encoded[:])
    let rel_err = if v == 0.0 {
      decoded.abs()
    } else {
      (decoded - v).abs() / v.abs()
    }
    assert_true(rel_err < 1.0e-15)
  }
}

///|
test "real8 unnormalized ibm mantissa decoding" {
  // 0x4110_... is 1.0; unnormalized 0x4201_... is (1/256) * 16^2 = 1.0
  assert_eq(@gdsii.decode_real8_u64(0x4201_0000_0000_0000UL), 1.0)
  // 0x4300_1000_0000_0000 = (2^-12) * 16^3 = 1.0
  assert_eq(@gdsii.decode_real8_u64(0x4300_1000_0000_0000UL), 1.0)
  // Negative unnormalized: -0.5 = 0xC108_0000_0000_0000
  assert_eq(@gdsii.decode_real8_u64(0xC108_0000_0000_0000UL), -0.5)
}

///|
test "real8 rounding carry-out and extreme ibm subnormals" {
  // Max mantissa with exp_ibm=64: (2^56 - 1)/2^56 * 16^0 -> rounds to 1.0 in IEEE 754
  let near_one = @gdsii.decode_real8_u64(0x40FF_FFFF_FFFF_FFFFUL)
  assert_eq(near_one, 1.0)
  // Tiny IBM value around 2^-260 (exp_ibm=0, mant=0x10_0000_0000_0000 = 2^-4 * 16^-64 = 2^-260)
  let tiny = @gdsii.decode_real8_u64(0x0010_0000_0000_0000UL)
  let tiny_rt = @gdsii.decode_real8_u64(@gdsii.encode_real8_u64(tiny))
  assert_true((tiny_rt - tiny).abs() / tiny < 1.0e-12)
  // Value smaller than 2^-256 requiring subnormal IBM shift (e_ibm = -1 -> shift 4)
  let sub_ibm = tiny / 16.0
  let sub_enc = @gdsii.encode_real8_u64(sub_ibm)
  let sub_dec = @gdsii.decode_real8_u64(sub_enc)
  assert_true((sub_dec - sub_ibm).abs() / sub_ibm < 1.0e-11)
  // Extreme underflow < 2^-312 becomes 0.0
  assert_eq(@gdsii.encode_real8_u64(1.0e-100), 0UL)
  // Extreme IEEE subnormal becomes 0.0 in REAL8
  let ieee_sub = 1UL.reinterpret_as_double()
  assert_eq(@gdsii.encode_real8_u64(ieee_sub), 0UL)
}

///|
test "real8 error handling for nan, inf, overflow, and short slice" {
  let r_nan : Result[UInt64, @gdsii.GdsError] = Ok(
    @gdsii.encode_real8_u64(0.0 / 0.0),
  ) catch {
    e => Err(e)
  }
  assert_true(r_nan is Err(@gdsii.InvalidFloat(_)))
  let r_inf : Result[UInt64, @gdsii.GdsError] = Ok(
    @gdsii.encode_real8_u64(1.0 / 0.0),
  ) catch {
    e => Err(e)
  }
  assert_true(r_inf is Err(@gdsii.InvalidFloat(_)))
  let r_ovf : Result[UInt64, @gdsii.GdsError] = Ok(
    @gdsii.encode_real8_u64(1.0e80),
  ) catch {
    e => Err(e)
  }
  assert_true(r_ovf is Err(@gdsii.Real8Overflow(_)))
  let short_bytes = b"\x41\x10\x00"
  let r_short : Result[Double, @gdsii.GdsError] = Ok(
    @gdsii.decode_real8(short_bytes[:]),
  ) catch {
    e => Err(e)
  }
  assert_true(r_short is Err(@gdsii.InvalidPayloadLength(_)))
}

///|
test "real4 decoding and error path" {
  assert_eq(@gdsii.decode_real4(b"\x41\x10\x00\x00"[:]), 1.0)
  assert_eq(@gdsii.decode_real4(b"\xC0\x80\x00\x00"[:]), -0.5)
  assert_eq(@gdsii.decode_real4(b"\x00\x00\x00\x00"[:]), 0.0)
  let bad : Result[Double, @gdsii.GdsError] = Ok(
    @gdsii.decode_real4(b"\x41\x10"[:]),
  ) catch {
    e => Err(e)
  }
  assert_true(bad is Err(@gdsii.InvalidPayloadLength(_)))
}

///|
test "record framing and odd ascii null padding" {
  let buf = @buffer.Buffer()
  @gdsii.encode_record(buf, Header, Int2s([600]))
  @gdsii.encode_record(buf, LibName, Ascii("ABC"))
  @gdsii.encode_record(buf, EndLib, Empty)
  let bytes = buf.to_bytes()
  // Header: 6 bytes, LibName("ABC"): 4 + 4 = 8 bytes, EndLib: 4 bytes => 18 bytes
  assert_eq(bytes.length(), 18)
  assert_eq(bytes[10], b'A')
  assert_eq(bytes[11], b'B')
  assert_eq(bytes[12], b'C')
  assert_eq(bytes[13], b'\x00')
  let recs : Array[@gdsii.Record] = []
  let count = @gdsii.scan_chunks([bytes], fn(_i, r) { recs.push(r) })
  assert_eq(count, 3)
  assert_eq(recs[0].record_type, @gdsii.Header)
  assert_eq(recs[0].payload, @gdsii.Int2s([600]))
  assert_eq(recs[1].record_type, @gdsii.LibName)
  assert_eq(recs[1].payload, @gdsii.Ascii("ABC"))
  assert_eq(recs[2].record_type, @gdsii.EndLib)
  assert_eq(recs[2].payload, @gdsii.Empty)
}

///|
test "types constructors and bbox helpers" {
  let b = @gdsii.Boundary::rect(7, 0, 100, 200, 0, 50)
  assert_eq(b.points.length(), 5)
  assert_eq(b.points[0], @gdsii.Point::new(0, 50))
  assert_eq(b.points[2], @gdsii.Point::new(100, 200))
  let st = @gdsii.Strans::new(reflection_x=true, abs_angle=true)
  assert_eq(@gdsii.Strans::from_bits(st.to_bits()), st)
  let tp = @gdsii.TextPresentation::from_bits(0x001A)
  assert_eq(tp.to_bits(), 0x001A)
  let box1 = @gdsii.BBox::from_points([
    @gdsii.PointF::new(0.0, 0.0),
    @gdsii.PointF::new(10.0, 20.0),
  ]).unwrap()
  assert_eq(box1.area(), 200.0)
  assert_true(box1.contains(@gdsii.PointF::new(5.0, 10.0)))
  assert_false(box1.contains(@gdsii.PointF::new(15.0, 10.0)))
  let box2 = @gdsii.BBox::new(5.0, 5.0, 20.0, 30.0)
  let u = box1.union(box2)
  assert_eq(u.width(), 20.0)
  assert_eq(u.height(), 30.0)
  let p = @gdsii.Path::new(1, 0, [
    @gdsii.Point::new(0, 0),
    @gdsii.Point::new(100, 0),
  ])
  let s = @gdsii.Sref::new("SUB", @gdsii.Point::new(0, 0))
  let a = @gdsii.Aref::new(
    "SUB",
    2,
    2,
    @gdsii.Point::new(0, 0),
    @gdsii.Point::new(200, 0),
    @gdsii.Point::new(0, 200),
  )
  let t = @gdsii.Text::new(1, 0, @gdsii.Point::new(0, 0), "VDD")
  let bx = @gdsii.Box::new(1, 0, b.points)
  let nd = @gdsii.Node::new(1, 0, [
    @gdsii.Point::new(0, 0),
    @gdsii.Point::new(10, 0),
  ])
  let prop = @gdsii.Property::new(1, "NET=VDD")
  let cell = @gdsii.GdsCell::new("TOP", elements=[
    @gdsii.Boundary(b),
    @gdsii.Path(p),
    @gdsii.Sref(s),
    @gdsii.Aref(a),
    @gdsii.Text(t),
    @gdsii.Box(bx),
    @gdsii.Node(nd),
  ])
  let ts = @gdsii.Timestamp::new(126, 12, 8, 1, 2, 3)
  let lib = @gdsii.GdsLibrary::new("L", mod_time=ts, access_time=ts, cells=[
    cell,
  ])
  assert_eq(lib.cells[0].elements.length(), 7)
  assert_eq(prop.attr, 1)
  let errs : Array[@gdsii.GdsError] = [
    @gdsii.UnexpectedRecord("x"),
    @gdsii.MissingRequiredRecord("y"),
    @gdsii.CyclicReference(["A", "A"]),
    @gdsii.DanglingReference("A", "B"),
    @gdsii.InvalidGeometry("z"),
  ]
  assert_eq(errs.length(), 5)
  assert_true(errs[0].to_string().contains("UnexpectedRecord"))
}

///|
test "record type and data type roundtrip codes" {
  let rts : Array[@gdsii.RecordType] = [
    Header,
    BgnLib,
    LibName,
    Units,
    EndLib,
    BgnStr,
    StrName,
    EndStr,
    Boundary,
    Path,
    Sref,
    Aref,
    Text,
    Layer,
    Datatype,
    Width,
    Xy,
    EndEl,
    Sname,
    ColRow,
    TextNode,
    Node,
    TextType,
    Presentation,
    Spacing,
    AsciiStringRec,
    Strans,
    Mag,
    Angle,
    UInteger,
    UString,
    RefLibs,
    Fonts,
    PathType,
    Generations,
    AttrTable,
    StypTable,
    StrType,
    ElFlags,
    ElKey,
    LinkType,
    LinkKeys,
    NodeType,
    PropAttr,
    PropValue,
    Box,
    BoxType,
    Plex,
    BgnExtn,
    EndExtn,
    TapeNum,
    TapeCode,
    StrClass,
    Reserved,
    Format,
    Mask,
    EndMasks,
    LibDirSize,
    SrfName,
    LibSecur,
    Unknown(99),
  ]
  for rt in rts {
    let code = rt.to_code()
    assert_eq(@gdsii.RecordType::from_code(code), rt)
  }
  let dts : Array[@gdsii.DataType] = [
    NoData,
    BitArray,
    Int2,
    Int4,
    Real4,
    Real8,
    AsciiString,
    Unknown(42),
  ]
  for dt in dts {
    assert_eq(@gdsii.DataType::from_code(dt.to_code()), dt)
  }
}

///|
test "stream scanner 1-byte chunks and endlib zero padding" {
  let buf = @buffer.Buffer()
  @gdsii.encode_record(buf, Header, Int2s([600]))
  @gdsii.encode_record(buf, Units, Real8s([0.001, 1.0e-9]))
  @gdsii.encode_record(buf, Xy, Int4s([0, 0, -500, 1200]))
  @gdsii.encode_record(buf, Strans, BitArray(0x8004))
  @gdsii.encode_record(buf, EndLib, Empty)
  // Add 8 trailing zero tape-padding bytes after ENDLIB
  for i = 0; i < 8; i = i + 1 {
    buf.write_byte(b'\x00')
  }
  let full = buf.to_bytes()
  let chunks : Array[Bytes] = []
  for i = 0; i < full.length(); i = i + 1 {
    chunks.push(Bytes::from_array([full[i]]))
  }
  let recs : Array[@gdsii.Record] = []
  let cnt = @gdsii.scan_chunks(chunks, fn(_i, r) { recs.push(r) })
  assert_eq(cnt, 5)
  assert_eq(recs[1].data_type, @gdsii.Real8)
  assert_eq(recs[2].payload, @gdsii.Int4s([0, 0, -500, 1200]))
  assert_eq(recs[3].payload, @gdsii.BitArray(0x8004))
  assert_eq(recs[4].record_type, @gdsii.EndLib)
}

///|
test "stream scanner rejects malformed headers, truncated streams, and bad ascii" {
  let r_len : Result[Int32, @gdsii.GdsError] = Ok(
    @gdsii.scan_chunks([b"\x00\x02\x00\x02"], fn(_i, _r) {  }),
  ) catch {
    e => Err(e)
  }
  assert_true(r_len is Err(@gdsii.InvalidRecordLength(_)))
  let r_odd : Result[Int32, @gdsii.GdsError] = Ok(
    @gdsii.scan_chunks([b"\x00\x05\x00\x02\x00"], fn(_i, _r) {  }),
  ) catch {
    e => Err(e)
  }
  assert_true(r_odd is Err(@gdsii.InvalidRecordLength(_)))
  let r_trunc_hdr : Result[Int32, @gdsii.GdsError] = Ok(
    @gdsii.scan_chunks([b"\x00\x06\x00"], fn(_i, _r) {  }),
  ) catch {
    e => Err(e)
  }
  assert_true(r_trunc_hdr is Err(@gdsii.TruncatedHeader(_)))
  let r_trunc_body : Result[Int32, @gdsii.GdsError] = Ok(
    @gdsii.scan_chunks([b"\x00\x06\x00\x02\x02"], fn(_i, _r) {  }),
  ) catch {
    e => Err(e)
  }
  assert_true(r_trunc_body is Err(@gdsii.TruncatedPayload(_, _)))
  let r_dt : Result[Int32, @gdsii.GdsError] = Ok(
    @gdsii.scan_chunks([b"\x00\x04\x00\x09"], fn(_i, _r) {  }),
  ) catch {
    e => Err(e)
  }
  assert_true(r_dt is Err(@gdsii.InvalidDataType(9)))
  let buf = @buffer.Buffer()
  let r_ascii : Result[Unit, @gdsii.GdsError] = Ok(
    @gdsii.encode_record(buf, LibName, Ascii("测试")),
  ) catch {
    e => Err(e)
  }
  assert_true(r_ascii is Err(@gdsii.InvalidAscii(_)))
}

///|
test "record decode handles negative INT2 and embedded NUL in ASCII" {
  let b = @buffer.Buffer()
  @gdsii.encode_record(b, Layer, Int2s([-42]))
  let raw_ascii = b"\x00\x0A\x02\x06AB\x00CD\x00"
  let recs : Array[@gdsii.Record] = []
  let _ = @gdsii.scan_chunks([b.to_bytes(), raw_ascii], fn(_i, r) {
    recs.push(r)
  })
  assert_eq(recs[0].payload, @gdsii.Int2s([-42]))
  assert_eq(recs[1].payload, @gdsii.Ascii("AB"))
}

///|
test "record decode rejects invalid payload alignment for NoData and BitArray" {
  let bad_nodata = b"\x00\x06\x04\x00\x00\x00"
  let r1 : Result[Int32, @gdsii.GdsError] = Ok(
    @gdsii.scan_chunks([bad_nodata], fn(_i, _r) {  }),
  ) catch {
    e => Err(e)
  }
  assert_true(r1 is Err(@gdsii.InvalidPayloadLength(_)))
  let bad_bitarr = b"\x00\x04\x1A\x01"
  let r2 : Result[Int32, @gdsii.GdsError] = Ok(
    @gdsii.scan_chunks([bad_bitarr], fn(_i, _r) {  }),
  ) catch {
    e => Err(e)
  }
  assert_true(r2 is Err(@gdsii.InvalidPayloadLength(_)))
}

///|
test "record decode rejects invalid payload alignment for Int4, Real4, Real8 and odd INT2 length" {
  let r_odd_int2 : Result[Int32, @gdsii.GdsError] = Ok(
    @gdsii.scan_chunks([b"\x00\x05\x00\x02\x00"], fn(_i, _r) {  }),
  ) catch {
    e => Err(e)
  }
  assert_true(r_odd_int2 is Err(@gdsii.InvalidRecordLength(5)))
  let bads = [
    b"\x00\x06\x10\x03\x00\x01", b"\x00\x06\x03\x04\x41\x10", b"\x00\x08\x03\x05\x41\x10\x00\x00",
  ]
  for bad in bads {
    let r : Result[Int32, @gdsii.GdsError] = Ok(
      @gdsii.scan_chunks([bad], fn(_i, _r) {  }),
    ) catch {
      e => Err(e)
    }
    assert_true(r is Err(@gdsii.InvalidPayloadLength(_)))
  }
}

///|
test "record decode supports legacy REAL4 records in stream" {
  let r4_units = b"\x00\x0C\x03\x04\x41\x10\x00\x00\xC0\x80\x00\x00"
  let recs : Array[@gdsii.Record] = []
  let cnt = @gdsii.scan_chunks([r4_units], fn(_i, r) { recs.push(r) })
  assert_eq(cnt, 1)
  assert_eq(recs[0].data_type, @gdsii.Real4)
  assert_eq(recs[0].payload, @gdsii.Real8s([1.0, -0.5]))
}

///|
test "encode_record rejects oversized >65535 byte record" {
  let big : Array[Int32] = Array(capacity=16500)
  for i = 0; i < 16500; i = i + 1 {
    big.push(i)
  }
  let buf = @buffer.Buffer()
  let r : Result[Unit, @gdsii.GdsError] = Ok(
    @gdsii.encode_record(buf, Xy, Int4s(big)),
  ) catch {
    e => Err(e)
  }
  assert_true(r is Err(@gdsii.InvalidRecordLength(_)))
}

///|
test "stream scanner handles empty chunks, post-ENDLIB garbage, and invalid finish" {
  let s = @gdsii.StreamScanner::new()
  s.feed(b""[:])
  assert_eq(s.next_record(), None)
  s.feed(b"\x00\x04\x04\x00"[:])
  assert_true(s.next_record() is Some(_))
  s.feed(b"\x00\x01"[:])
  let r_garb : Result[Unit, @gdsii.GdsError] = Ok(s.finish()) catch {
    e => Err(e)
  }
  assert_true(r_garb is Err(@gdsii.TruncatedPayload(_, _)))
  let s2 = @gdsii.StreamScanner::new()
  s2.feed(b"\x00\x05\x00\x02"[:])
  let r_len : Result[@gdsii.Record?, @gdsii.GdsError] = Ok(s2.next_record()) catch {
    e => Err(e)
  }
  assert_true(r_len is Err(@gdsii.InvalidRecordLength(5)))
  let s3 = @gdsii.StreamScanner::new()
  s3.feed(b"\x00\x05\x00\x02"[:])
  let r_fin : Result[Unit, @gdsii.GdsError] = Ok(s3.finish()) catch {
    e => Err(e)
  }
  assert_true(r_fin is Err(@gdsii.InvalidRecordLength(5)))
}

///|
test "real8 decode handles high positive exponent and tiny negative bit pattern" {
  let huge = @gdsii.decode_real8_u64(0x7F10_0000_0000_0000UL)
  assert_true(huge > 1.0e70 && huge.is_finite())
  assert_eq(@gdsii.decode_real8_u64(0x8000_0000_0000_0001UL) < 0.0, true)
  // Exp_ibm = 127 with large mantissa (0x7FFF...) fits in IEEE normal
  let huge2 = @gdsii.decode_real8_u64(0x7FFF_0000_0000_0000UL)
  assert_true(huge2 > 1.0e74 && huge2.is_finite())
}

///|
test "real8 subnormal rounding carry and negative zero byte representation" {
  let neg_z_bytes = @gdsii.encode_real8(-0.0)
  assert_eq(neg_z_bytes, b"\x00\x00\x00\x00\x00\x00\x00\x00")
  // Tiny subnormal below 2^-312 underflows to 0
  assert_eq(@gdsii.encode_real8_u64(1.0e-120), 0UL)
  assert_eq(@gdsii.decode_real8_u64(0x4110_0000_0000_0000UL), 1.0)
}

///|
test "real8 roundtrip exact binary fractions 0.0625, 0.03125, 1/256" {
  for v in [0.0625, 0.03125, 1.0 / 256.0, -0.0625, 1024.0, -4096.0] {
    let rt = @gdsii.decode_real8_u64(@gdsii.encode_real8_u64(v))
    assert_eq(rt, v)
  }
}

///|
test "real8 roundtrip typical lithography and IC grid scales" {
  for v in [0.005, 0.002, 0.0005, 1.0e-4, 2.5e-9, 5.0e-9, 1.0e-10] {
    let rt = @gdsii.decode_real8(@gdsii.encode_real8(v)[:])
    assert_true((rt - v).abs() / v < 1.0e-15)
  }
}

///|
test "real8 roundtrip angles 0, 15, 22.5, 30, 45, 60, 90, 135, 180, 270, 315" {
  for
    ang in [0.0, 15.0, 22.5, 30.0, 45.0, 60.0, 90.0, 135.0, 180.0, 270.0, 315.0] {
    let rt = @gdsii.decode_real8(@gdsii.encode_real8(ang)[:])
    assert_true((rt - ang).abs() < 1.0e-13)
  }
}

///|
test "stream scanner tracks byte offsets accurately across mixed records" {
  let b = @buffer.Buffer()
  @gdsii.encode_record(b, Header, Int2s([600]))
  @gdsii.encode_record(b, LibName, Ascii("AB"))
  @gdsii.encode_record(b, EndLib, Empty)
  let offs : Array[Int32] = []
  let _ = @gdsii.scan_chunks([b.to_bytes()], fn(_i, r) {
    offs.push(r.byte_offset)
  })
  assert_eq(offs, [0, 6, 12])
}

///|
test "bbox empty points returns None and union preserves bounds" {
  assert_eq(@gdsii.BBox::from_points([]), None)
  let a = @gdsii.BBox::new(0.0, 0.0, 10.0, 10.0)
  let b = @gdsii.BBox::new(-5.0, 2.0, 5.0, 20.0)
  let u = a.union(b)
  assert_eq(u, @gdsii.BBox::new(-5.0, 0.0, 10.0, 20.0))
  assert_eq(@gdsii.BBox::new(5.0, 5.0, 2.0, 5.0).area(), 0.0)
}
