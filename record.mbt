///|
/// GDSII v6.0 binary record data types (byte 3 of each 4-byte record header).
#derive(Debug, Eq)
pub(all) enum DataType {
  NoData
  BitArray
  Int2
  Int4
  Real4
  Real8
  AsciiString
  Unknown(Int32)
}

///|
/// Decodes raw data type byte into `DataType`.
pub fn DataType::from_code(code : Int32) -> DataType {
  match code {
    0 => NoData
    1 => BitArray
    2 => Int2
    3 => Int4
    4 => Real4
    5 => Real8
    6 => AsciiString
    _ => Unknown(code)
  }
}

///|
/// Encodes `DataType` into its GDSII specification byte code.
pub fn DataType::to_code(self : DataType) -> Int32 {
  match self {
    NoData => 0
    BitArray => 1
    Int2 => 2
    Int4 => 3
    Real4 => 4
    Real8 => 5
    AsciiString => 6
    Unknown(c) => c
  }
}

///|
/// Calma GDSII v6.0 record type identifiers (byte 2 of each 4-byte record header).
#derive(Debug, Eq)
pub(all) enum RecordType {
  Header
  BgnLib
  LibName
  Units
  EndLib
  BgnStr
  StrName
  EndStr
  Boundary
  Path
  Sref
  Aref
  Text
  Layer
  Datatype
  Width
  Xy
  EndEl
  Sname
  ColRow
  TextNode
  Node
  TextType
  Presentation
  Spacing
  AsciiStringRec
  Strans
  Mag
  Angle
  UInteger
  UString
  RefLibs
  Fonts
  PathType
  Generations
  AttrTable
  StypTable
  StrType
  ElFlags
  ElKey
  LinkType
  LinkKeys
  NodeType
  PropAttr
  PropValue
  Box
  BoxType
  Plex
  BgnExtn
  EndExtn
  TapeNum
  TapeCode
  StrClass
  Reserved
  Format
  Mask
  EndMasks
  LibDirSize
  SrfName
  LibSecur
  Unknown(Int32)
}

///|
/// Decodes raw GDSII record type byte (`0x00`..`0x3B`) into `RecordType`.
pub fn RecordType::from_code(code : Int32) -> RecordType {
  match code {
    0x00 => Header
    0x01 => BgnLib
    0x02 => LibName
    0x03 => Units
    0x04 => EndLib
    0x05 => BgnStr
    0x06 => StrName
    0x07 => EndStr
    0x08 => Boundary
    0x09 => Path
    0x0A => Sref
    0x0B => Aref
    0x0C => Text
    0x0D => Layer
    0x0E => Datatype
    0x0F => Width
    0x10 => Xy
    0x11 => EndEl
    0x12 => Sname
    0x13 => ColRow
    0x14 => TextNode
    0x15 => Node
    0x16 => TextType
    0x17 => Presentation
    0x18 => Spacing
    0x19 => AsciiStringRec
    0x1A => Strans
    0x1B => Mag
    0x1C => Angle
    0x1D => UInteger
    0x1E => UString
    0x1F => RefLibs
    0x20 => Fonts
    0x21 => PathType
    0x22 => Generations
    0x23 => AttrTable
    0x24 => StypTable
    0x25 => StrType
    0x26 => ElFlags
    0x27 => ElKey
    0x28 => LinkType
    0x29 => LinkKeys
    0x2A => NodeType
    0x2B => PropAttr
    0x2C => PropValue
    0x2D => Box
    0x2E => BoxType
    0x2F => Plex
    0x30 => BgnExtn
    0x31 => EndExtn
    0x32 => TapeNum
    0x33 => TapeCode
    0x34 => StrClass
    0x35 => Reserved
    0x36 => Format
    0x37 => Mask
    0x38 => EndMasks
    0x39 => LibDirSize
    0x3A => SrfName
    0x3B => LibSecur
    _ => Unknown(code)
  }
}

///|
/// Encodes `RecordType` into its GDSII specification byte value.
pub fn RecordType::to_code(self : RecordType) -> Int32 {
  match self {
    Header => 0x00
    BgnLib => 0x01
    LibName => 0x02
    Units => 0x03
    EndLib => 0x04
    BgnStr => 0x05
    StrName => 0x06
    EndStr => 0x07
    Boundary => 0x08
    Path => 0x09
    Sref => 0x0A
    Aref => 0x0B
    Text => 0x0C
    Layer => 0x0D
    Datatype => 0x0E
    Width => 0x0F
    Xy => 0x10
    EndEl => 0x11
    Sname => 0x12
    ColRow => 0x13
    TextNode => 0x14
    Node => 0x15
    TextType => 0x16
    Presentation => 0x17
    Spacing => 0x18
    AsciiStringRec => 0x19
    Strans => 0x1A
    Mag => 0x1B
    Angle => 0x1C
    UInteger => 0x1D
    UString => 0x1E
    RefLibs => 0x1F
    Fonts => 0x20
    PathType => 0x21
    Generations => 0x22
    AttrTable => 0x23
    StypTable => 0x24
    StrType => 0x25
    ElFlags => 0x26
    ElKey => 0x27
    LinkType => 0x28
    LinkKeys => 0x29
    NodeType => 0x2A
    PropAttr => 0x2B
    PropValue => 0x2C
    Box => 0x2D
    BoxType => 0x2E
    Plex => 0x2F
    BgnExtn => 0x30
    EndExtn => 0x31
    TapeNum => 0x32
    TapeCode => 0x33
    StrClass => 0x34
    Reserved => 0x35
    Format => 0x36
    Mask => 0x37
    EndMasks => 0x38
    LibDirSize => 0x39
    SrfName => 0x3A
    LibSecur => 0x3B
    Unknown(c) => c
  }
}

///|
/// Decoded payload carried by a single GDSII binary record.
#derive(Debug, Eq)
pub(all) enum RecordPayload {
  Empty
  BitArray(Int32)
  Int2s(Array[Int32])
  Int4s(Array[Int32])
  Real8s(Array[Double])
  Ascii(String)
}

///|
/// One decoded GDSII v6.0 binary record with its byte offset and raw byte length.
#derive(Debug, Eq)
pub struct Record {
  record_type : RecordType
  data_type : DataType
  payload : RecordPayload
  byte_offset : Int32
  raw_length : Int32
}

///|
fn read_uint16_be_view(v : BytesView, off : Int32) -> Int32 {
  (v[off].to_int() << 8) | v[off + 1].to_int()
}

///|
fn read_int16_be_view(v : BytesView, off : Int32) -> Int32 {
  let u = read_uint16_be_view(v, off)
  if u >= 0x8000 {
    u - 0x10000
  } else {
    u
  }
}

///|
fn read_int32_be_view(v : BytesView, off : Int32) -> Int32 {
  let b0 = v[off].to_int()
  let b1 = v[off + 1].to_int()
  let b2 = v[off + 2].to_int()
  let b3 = v[off + 3].to_int()
  (b0 << 24) | (b1 << 16) | (b2 << 8) | b3
}

///|
fn decode_ascii_view(v : BytesView) -> String {
  let mut end = v.length()
  while end > 0 && v[end - 1] == b'\x00' {
    end = end - 1
  }
  let sb = StringBuilder::StringBuilder(capacity=end)
  for i = 0; i < end; i = i + 1 {
    let b = v[i].to_int()
    if b == 0 {
      break
    }
    sb.write_char(b.unsafe_to_char())
  }
  sb.to_string()
}

///|
fn decode_payload(
  data_type : DataType,
  body : BytesView,
) -> RecordPayload raise GdsError {
  let n = body.length()
  match data_type {
    NoData => {
      if n != 0 {
        raise GdsError::InvalidPayloadLength(
          "NO_DATA record must have 0 payload bytes, got " + n.to_string(),
        )
      }
      Empty
    }
    BitArray => {
      if n != 2 {
        raise GdsError::InvalidPayloadLength(
          "BIT_ARRAY record requires 2 payload bytes, got " + n.to_string(),
        )
      }
      BitArray(read_uint16_be_view(body, 0))
    }
    Int2 => {
      if n % 2 != 0 {
        raise GdsError::InvalidPayloadLength(
          "INT2 payload must be 2-byte aligned, got " + n.to_string(),
        )
      }
      let count = n / 2
      let arr : Array[Int32] = Array(capacity=count)
      for i = 0; i < count; i = i + 1 {
        arr.push(read_int16_be_view(body, i * 2))
      }
      Int2s(arr)
    }
    Int4 => {
      if n % 4 != 0 {
        raise GdsError::InvalidPayloadLength(
          "INT4 payload must be 4-byte aligned, got " + n.to_string(),
        )
      }
      let count = n / 4
      let arr : Array[Int32] = Array(capacity=count)
      for i = 0; i < count; i = i + 1 {
        arr.push(read_int32_be_view(body, i * 4))
      }
      Int4s(arr)
    }
    Real4 => {
      if n % 4 != 0 {
        raise GdsError::InvalidPayloadLength(
          "REAL4 payload must be 4-byte aligned, got " + n.to_string(),
        )
      }
      let count = n / 4
      let arr : Array[Double] = Array(capacity=count)
      for i = 0; i < count; i = i + 1 {
        arr.push(decode_real4(body[i * 4:i * 4 + 4]))
      }
      Real8s(arr)
    }
    Real8 => {
      if n % 8 != 0 {
        raise GdsError::InvalidPayloadLength(
          "REAL8 payload must be 8-byte aligned, got " + n.to_string(),
        )
      }
      let count = n / 8
      let arr : Array[Double] = Array(capacity=count)
      for i = 0; i < count; i = i + 1 {
        arr.push(decode_real8(body[i * 8:i * 8 + 8]))
      }
      Real8s(arr)
    }
    AsciiString => Ascii(decode_ascii_view(body))
    Unknown(code) => raise GdsError::InvalidDataType(code)
  }
}

///|
/// Encodes one GDSII v6.0 binary record (`4-byte header + big-endian payload`)
/// into `buf`, automatically padding odd-length ASCII strings with `0x00`.
pub fn encode_record(
  buf : @buffer.Buffer,
  record_type : RecordType,
  payload : RecordPayload,
) -> Unit raise GdsError {
  if payload is Int2s(values) {
    for n in values {
      if n < -32768 || n > 32767 {
        raise GdsError::InvalidPayloadLength(
          @debug.to_string(record_type) +
          " INT2 value outside -32768..32767: " +
          n.to_string(),
        )
      }
    }
  }
  let (dt_code, body_len) = match payload {
    Empty => (0, 0)
    BitArray(_) => (1, 2)
    Int2s(xs) => (2, xs.length() * 2)
    Int4s(xs) => (3, xs.length() * 4)
    Real8s(xs) => (5, xs.length() * 8)
    Ascii(s) => {
      let n = s.length()
      let padded = if n % 2 == 1 { n + 1 } else { n }
      (6, padded)
    }
  }
  let total_len = 4 + body_len
  if total_len > 65535 {
    raise GdsError::InvalidRecordLength(total_len)
  }
  buf.write_uint16_be(total_len.to_uint16())
  buf.write_byte(record_type.to_code().to_byte())
  buf.write_byte(dt_code.to_byte())
  match payload {
    Empty => ()
    BitArray(bits) => buf.write_uint16_be(bits.to_uint16())
    Int2s(xs) =>
      for x in xs {
        buf.write_byte(((x >> 8) & 0xFF).to_byte())
        buf.write_byte((x & 0xFF).to_byte())
      }
    Int4s(xs) =>
      for x in xs {
        buf.write_int_be(x)
      }
    Real8s(xs) =>
      for x in xs {
        buf.write_uint64_be(encode_real8_u64(x))
      }
    Ascii(s) => {
      for ch in s {
        let code = ch.to_int()
        if code > 127 {
          raise GdsError::InvalidAscii(
            "Non-ASCII character in GDSII string: " + s,
          )
        }
        buf.write_byte(code.to_byte())
      }
      if s.length() % 2 == 1 {
        buf.write_byte(b'\x00')
      }
    }
  }
}

///|
/// Bounded-memory chunked GDSII record scanner.
/// Copies fed chunks into a pending buffer and compacts consumed bytes on later
/// feeds. Drain records between feeds and limit chunk size to bound memory.
pub struct StreamScanner {
  priv mut pending : Array[Byte]
  priv mut pos : Int32
  priv mut total_bytes_consumed : Int32
  priv mut seen_endlib : Bool
}

///|
/// Creates an empty `StreamScanner`.
pub fn StreamScanner::new() -> StreamScanner {
  { pending: [], pos: 0, total_bytes_consumed: 0, seen_endlib: false, }
}

///|
/// Feeds an arbitrary chunk of bytes into the scanner.
pub fn StreamScanner::feed(self : StreamScanner, chunk : BytesView) -> Unit {
  if chunk.is_empty() {
    return
  }
  if self.pos > 0 {
    let rem = self.pending.length() - self.pos
    if rem == 0 {
      self.pending = []
      self.pos = 0
    } else if self.pos >= 4096 || self.pos * 2 >= self.pending.length() {
      let compacted : Array[Byte] = Array(capacity=rem + chunk.length())
      for i = self.pos; i < self.pending.length(); i = i + 1 {
        compacted.push(self.pending[i])
      }
      self.pending = compacted
      self.pos = 0
    }
  }
  for b in chunk {
    self.pending.push(b)
  }
}

///|
/// Returns the next complete `Record` if enough bytes have been buffered,
/// or `None` when more bytes are needed. Trailing `0x0000` tape padding words
/// after `ENDLIB` are ignored.
pub fn StreamScanner::next_record(
  self : StreamScanner,
) -> Record? raise GdsError {
  while true {
    let avail = self.pending.length() - self.pos
    if avail < 2 {
      return None
    }
    let rec_len = (self.pending[self.pos].to_int() << 8) |
      self.pending[self.pos + 1].to_int()
    if rec_len == 0 && self.seen_endlib {
      // Standard Calma GDSII tape block padding with zero words after ENDLIB
      self.pos = self.pos + 2
      self.total_bytes_consumed = self.total_bytes_consumed + 2
      continue
    }
    if avail < 4 {
      return None
    }
    if rec_len < 4 || rec_len % 2 != 0 {
      raise GdsError::InvalidRecordLength(rec_len)
    }
    if avail < rec_len {
      return None
    }
    let rec_type = RecordType::from_code(self.pending[self.pos + 2].to_int())
    let data_type = DataType::from_code(self.pending[self.pos + 3].to_int())
    let body_arr : Array[Byte] = Array(capacity=rec_len - 4)
    for i = 0; i < rec_len - 4; i = i + 1 {
      body_arr.push(self.pending[self.pos + 4 + i])
    }
    let body = Bytes::from_array(body_arr)
    let payload = decode_payload(data_type, body[:])
    let offset = self.total_bytes_consumed
    self.pos = self.pos + rec_len
    self.total_bytes_consumed = self.total_bytes_consumed + rec_len
    if rec_type == EndLib {
      self.seen_endlib = true
    }
    return Some({
      record_type: rec_type,
      data_type,
      payload,
      byte_offset: offset,
      raw_length: rec_len,
    })
  }
  None
}

///|
/// Verifies at end-of-stream that no trailing truncated record header or body remains.
pub fn StreamScanner::finish(self : StreamScanner) -> Unit raise GdsError {
  let avail = self.pending.length() - self.pos
  if avail == 0 {
    return
  }
  if self.seen_endlib {
    for i = self.pos; i < self.pending.length(); i = i + 1 {
      if self.pending[i] != b'\x00' {
        raise GdsError::TruncatedPayload(avail, avail)
      }
    }
    return
  }
  if avail < 4 {
    raise GdsError::TruncatedHeader(avail)
  }
  let rec_len = (self.pending[self.pos].to_int() << 8) |
    self.pending[self.pos + 1].to_int()
  if rec_len < 4 || rec_len % 2 != 0 {
    raise GdsError::InvalidRecordLength(rec_len)
  }
  raise GdsError::TruncatedPayload(rec_len, avail)
}

///|
/// Scans a chunked byte sequence with bounded memory, invoking `on_record(index, record)`
/// for every record and returning total scanned record count.
pub fn scan_chunks(
  chunks : Array[Bytes],
  on_record : (Int32, Record) -> Unit,
) -> Int32 raise GdsError {
  let scanner = StreamScanner::new()
  let mut idx = 0
  for chunk in chunks {
    scanner.feed(chunk[:])
    while true {
      match scanner.next_record() {
        Some(rec) => {
          on_record(idx, rec)
          idx = idx + 1
        }
        None => break
      }
    }
  }
  scanner.finish()
  idx
}

///|
/// Bounded record summary emitted by `inspect_records` for binary stream inspection.
#derive(Debug, Eq)
pub struct RecordSummary {
  index : Int32
  byte_offset : Int32
  byte_len : Int32
  record_type : String
  data_type : String
  summary : String
  raw_hex : String
}

///|
fn bytes_to_hex(data : BytesView, max_bytes : Int32) -> String {
  let hex_chars = "0123456789ABCDEF"
  let limit = if data.length() < max_bytes { data.length() } else { max_bytes }
  let sb = StringBuilder::StringBuilder(capacity=limit * 3)
  for i = 0; i < limit; i = i + 1 {
    if i > 0 {
      sb.write_char(' ')
    }
    let b = data[i].to_int()
    sb.write_char(hex_chars[(b >> 4) & 0xF].unsafe_to_char())
    sb.write_char(hex_chars[b & 0xF].unsafe_to_char())
  }
  if data.length() > max_bytes {
    sb.write_string(" ...")
  }
  sb.to_string()
}

///|
fn summarize_payload(rec : Record) -> String {
  match rec.payload {
    Empty => "-"
    BitArray(b) => {
      let mut s = "0x"
      let hex_chars = "0123456789ABCDEF"
      for shift in [12, 8, 4, 0] {
        s = s + hex_chars[(b >> shift) & 0xF].unsafe_to_char().to_string()
      }
      s
    }
    Int2s(xs) =>
      if xs.length() <= 4 {
        @debug.to_string(xs)
      } else {
        "[" + xs.length().to_string() + " INT2s]"
      }
    Int4s(xs) =>
      if rec.record_type == Xy {
        let pts = xs.length() / 2
        if pts > 0 {
          pts.to_string() +
          " pts [(" +
          xs[0].to_string() +
          "," +
          xs[1].to_string() +
          ")..]"
        } else {
          "0 pts"
        }
      } else if xs.length() <= 4 {
        @debug.to_string(xs)
      } else {
        "[" + xs.length().to_string() + " INT4s]"
      }
    Real8s(xs) =>
      if xs.length() == 2 {
        "user=" + xs[0].to_string() + ", m=" + xs[1].to_string()
      } else if xs.length() == 1 {
        xs[0].to_string()
      } else {
        "[" + xs.length().to_string() + " REAL8s]"
      }
    Ascii(s) => "\"" + s + "\""
  }
}

///|
/// Scans raw GDSII bytes (tolerating truncated tails safely) and returns
/// `(total_records_seen, paginated_summaries)` with `offset` and `limit`.
pub fn inspect_records(
  data : Bytes,
  offset~ : Int32 = 0,
  limit~ : Int32 = 256,
) -> (Int32, Array[RecordSummary]) {
  let out : Array[RecordSummary] = []
  let n = data.length()
  let mut pos = 0
  let mut idx = 0
  let mut seen_endlib = false
  let start_idx = if offset > 0 { offset } else { 0 }
  let max_items = if limit > 0 { limit } else { 0 }
  while pos < n {
    let rem = n - pos
    if rem < 2 {
      break
    }
    let rec_len = (data[pos].to_int() << 8) | data[pos + 1].to_int()
    if rec_len == 0 && seen_endlib {
      pos = pos + 2
      continue
    }
    if rem < 4 || rec_len < 4 || rec_len % 2 != 0 || rem < rec_len {
      break
    }
    let rt = RecordType::from_code(data[pos + 2].to_int())
    let dt = DataType::from_code(data[pos + 3].to_int())
    let body = data[pos + 4:pos + rec_len]
    let payload_res : Result[RecordPayload, GdsError] = Ok(
      decode_payload(dt, body),
    ) catch {
      e => Err(e)
    }
    if idx >= start_idx && out.length() < max_items {
      let summary = match payload_res {
        Ok(pl) =>
          summarize_payload({
            record_type: rt,
            data_type: dt,
            payload: pl,
            byte_offset: pos,
            raw_length: rec_len,
          })
        Err(e) => "ERR: " + e.to_string()
      }
      out.push({
        index: idx,
        byte_offset: pos,
        byte_len: rec_len,
        record_type: @debug.to_string(rt),
        data_type: @debug.to_string(dt),
        summary,
        raw_hex: bytes_to_hex(data[pos:pos + rec_len], 32),
      })
    }
    if rt == EndLib {
      seen_endlib = true
    }
    pos = pos + rec_len
    idx = idx + 1
  }
  (idx, out)
}
