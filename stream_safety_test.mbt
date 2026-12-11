///|
fn fragmented_decode(bytes : Bytes) -> @gdsii.GdsLibrary raise @gdsii.GdsError {
  let chunks = Array::makei(bytes.length(), fn(i) { bytes[i:i + 1].to_owned() })
  @gdsii.decode_chunks(chunks)
}

///|
fn stream_error(bytes : Bytes) -> @gdsii.GdsError? {
  let _ = fragmented_decode(bytes) catch { error => return Some(error) }
  None
}

///|
test "one-byte stream chunks accept the full sample and reject every truncated prefix" {
  let bytes = @gdsii.encode_library(@gdsii.sample_cmos_inv())
  assert_eq(fragmented_decode(bytes), @gdsii.decode_bytes(bytes))
  for size = 0; size < bytes.length(); size = size + 1 {
    let result = stream_error(bytes[0:size].to_owned())
    assert_true(result is Some(_))
  }
}

///|
fn probe_record(
  declared : Int32,
  available : Int32,
  datatype : Int32,
  record_type~ : Int32 = 0,
) -> Bytes {
  let bytes = Array::make(available, b'\x00')
  bytes[0] = (declared >> 8).to_byte()
  bytes[1] = (declared & 255).to_byte()
  bytes[2] = record_type.to_byte()
  bytes[3] = datatype.to_byte()
  Bytes::from_array(bytes)
}

///|
test "one-byte stream chunks classify 20 invalid lengths and truncated records" {
  for len in [0, 1, 2, 3, 5, 7, 255, 32767, 65535] {
    assert_eq(
      stream_error(probe_record(len, 4, 2)),
      Some(@gdsii.InvalidRecordLength(len)),
    )
  }
  let header = b"\x00\x06\x00"
  for length in [1, 2, 3] {
    assert_eq(
      stream_error(header[0:length].to_owned()),
      Some(@gdsii.TruncatedHeader(length)),
    )
  }
  for
    (declared, available) in [
      (6, 4),
      (6, 5),
      (20, 4),
      (20, 19),
      (32, 26),
      (256, 7),
      (32768, 400),
      (65534, 4),
    ] {
    assert_eq(
      stream_error(probe_record(declared, available, 2)),
      Some(@gdsii.TruncatedPayload(declared, available)),
    )
  }
}

///|
test "one-byte stream chunks classify 19 corrupt data types and payload sizes" {
  for datatype in [7, 8, 9, 64, 255] {
    assert_eq(
      stream_error(probe_record(4, 4, datatype)),
      Some(@gdsii.InvalidDataType(datatype)),
    )
  }
  for
    (datatype, sizes) in [
      (0, [2, 4]),
      (1, [0, 4]),
      (3, [2, 6]),
      (4, [2, 6]),
      (5, [2, 4, 6, 10, 12, 14]),
    ] {
    for size in sizes {
      assert_true(
        stream_error(probe_record(4 + size, 4 + size, datatype))
        is Some(InvalidPayloadLength(_)),
      )
    }
  }
}

///|
test "stream decoder rejects 10 malformed unit records" {
  let valid = @gdsii.encode_library(@gdsii.sample_cmos_inv())
  let mut units = -1
  let _ = @gdsii.scan_chunks([valid], (_, record) => {
    if record.record_type is Units {
      units = record.byte_offset
    }
  })
  assert_true(units >= 0)
  for field in [units + 4, units + 12] {
    let negative = valid.to_array()
    negative[field] = (negative[field].to_int() | 128).to_byte()
    assert_true(
      stream_error(Bytes::from_array(negative)) is Some(InvalidFloat(_)),
    )
    for sign in [b'\x00', b'\x80'] {
      let zero = valid.to_array()
      zero[field] = sign
      for i = field + 1; i < field + 8; i = i + 1 {
        zero[i] = b'\x00'
      }
      assert_true(
        stream_error(Bytes::from_array(zero)) is Some(InvalidFloat(_)),
      )
    }
  }
  for size in [0, 8, 24] {
    let malformed = @buffer.Buffer()
    malformed.write_bytesview(valid[0:units])
    let record = probe_record(4 + size, 4 + size, 5, record_type=3)
    malformed.write_bytesview(record[:])
    assert_true(
      stream_error(malformed.to_bytes()) is Some(InvalidPayloadLength(_)),
    )
  }
  let wrong_type = valid.to_array()
  wrong_type[units + 3] = b'\x03'
  assert_true(
    stream_error(Bytes::from_array(wrong_type)) is Some(UnexpectedRecord(_)),
  )
}

///|
test "streamed deep cyclic references stop in both strict and cycle-skipping modes" {
  let depth = 1200
  let cells = Array::makei(depth, fn(i) {
    @gdsii.GdsCell::new("C" + i.to_string(), elements=[
      Sref(
        @gdsii.Sref::new(
          "C" + ((i + 1) % depth).to_string(),
          @gdsii.Point::new(0, 0),
        ),
      ),
    ])
  })
  let cycle = @gdsii.GdsLibrary::new("DEEP_CYCLE", cells~)
  let decoded = @gdsii.decode_bytes(@gdsii.encode_library(cycle))
  assert_true(@gdsii.find_cycles(decoded).length() == 1)
  let flat : Result[@gdsii.FlattenedCell, @gdsii.GdsError] = Ok(
    @gdsii.flatten_cell(decoded, "C0"),
  ) catch {
    error => Err(error)
  }
  assert_true(flat is Err(CyclicReference(_)))
  let skipped = @gdsii.flatten_cell(
    decoded,
    "C0",
    options=@gdsii.FlattenOptions::new(break_cycles=true),
  )
  assert_true(skipped.polygons.is_empty())
}

///|
test "queued scanner reads split records from sliced chunks with absolute offsets" {
  let scanner = @gdsii.StreamScanner::new()
  let stream = b"\xff\x00\x06\x00\x02\x02\x58\x00\x04\x04\x00\x00\x00\xff"
  scanner.feed(stream[1:2])
  assert_eq(scanner.next_record(), None)
  scanner.feed(stream[2:5])
  assert_eq(scanner.next_record(), None)
  scanner.feed(stream[5:9])
  scanner.feed(stream[9:13])
  let header = scanner.next_record().unwrap()
  assert_eq(header.record_type, @gdsii.Header)
  assert_eq(header.payload, @gdsii.Int2s([600]))
  assert_eq(header.byte_offset, 0)
  assert_eq(header.raw_length, 6)
  let ending = scanner.next_record().unwrap()
  assert_eq(ending.record_type, @gdsii.EndLib)
  assert_eq(ending.byte_offset, 6)
  assert_eq(scanner.next_record(), None)
  scanner.finish()
}

///|
test "plain BOUNDARY batch decoding agrees with bytewise decoding at every split" {
  let simple : @gdsii.GdsElement = Boundary(
    @gdsii.Boundary::rect(32767, 2, -2000000000, -41, -200000001, 41),
  )
  let metadata : @gdsii.GdsElement = Boundary(
    @gdsii.Boundary::new(
      9,
      1,
      [
        @gdsii.Point::new(3, 3),
        @gdsii.Point::new(8, 3),
        @gdsii.Point::new(4, 9),
        @gdsii.Point::new(3, 3),
      ],
      elflags=Some(1),
      properties=[@gdsii.Property::new(5, "tag")],
    ),
  )
  let lib = @gdsii.GdsLibrary::new("SPLIT", cells=[
    @gdsii.GdsCell::new("TEST", elements=[simple, metadata, simple]),
  ])
  let bytes = @gdsii.encode_library(lib)
  let fragmented = Array::makei(bytes.length(), fn(i) {
    bytes[i:i + 1].to_owned()
  })
  let expected = @gdsii.decode_chunks(fragmented)
  assert_eq(expected.cells[0].elements, [simple, metadata, simple])
  for i = 0; i <= bytes.length(); i = i + 1 {
    assert_eq(
      @gdsii.decode_chunks([bytes[:i].to_owned(), bytes[i:].to_owned()]),
      expected,
    )
  }
}
