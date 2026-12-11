///|
/// Summary statistics gathered in bounded memory by `scan_stream_stats`
/// without materializing the full layout AST.
#derive(Debug, Eq)
pub struct StreamStats {
  record_count : Int32
  cell_count : Int32
  boundary_count : Int32
  path_count : Int32
  sref_count : Int32
  aref_count : Int32
  text_count : Int32
  box_count : Int32
  node_count : Int32
  layers : Array[(Int32, Int32)]
}

///|
#derive(Debug)
priv enum DecodeState {
  ExpectHeader
  ExpectBgnLib
  InLibHeader
  InLibBody
  InCell
  InElement
}

///|
priv enum PendingElemKind {
  ElemBoundary
  ElemPath
  ElemSref
  ElemAref
  ElemText
  ElemBox
  ElemNode
}

///|
priv struct PendingElem {
  kind : PendingElemKind
  mut layer : Int32?
  mut sub_type : Int32?
  mut path_type : Int32?
  mut width : Int32?
  mut bgn_extn : Int32?
  mut end_extn : Int32?
  mut presentation : TextPresentation?
  mut strans : Strans?
  mut mag : Double?
  mut angle : Double?
  mut sname : String?
  mut cols : Int32?
  mut rows : Int32?
  points : Array[Point]
  mut text : String?
  mut elflags : Int32?
  mut plex : Int32?
  mut pending_propattr : Int32?
  properties : Array[Property]
}

///|
fn PendingElem::new(kind : PendingElemKind) -> PendingElem {
  {
    kind,
    layer: None,
    sub_type: None,
    path_type: None,
    width: None,
    bgn_extn: None,
    end_extn: None,
    presentation: None,
    strans: None,
    mag: None,
    angle: None,
    sname: None,
    cols: None,
    rows: None,
    points: [],
    text: None,
    elflags: None,
    plex: None,
    pending_propattr: None,
    properties: [],
  }
}

///|
fn parse_two_timestamps(
  payload : RecordPayload,
  ctx : String,
) -> (Timestamp, Timestamp) raise GdsError {
  match payload {
    Int2s(xs) => {
      if xs.length() != 12 {
        raise GdsError::InvalidPayloadLength(
          ctx + " requires 12 INT2 fields, got " + xs.length().to_string(),
        )
      }
      let t1 = Timestamp::new(xs[0], xs[1], xs[2], xs[3], xs[4], xs[5])
      let t2 = Timestamp::new(xs[6], xs[7], xs[8], xs[9], xs[10], xs[11])
      (t1, t2)
    }
    _ =>
      raise GdsError::UnexpectedRecord(ctx + " expects INT2 timestamp payload")
  }
}

///|
fn expect_single_int2(
  payload : RecordPayload,
  ctx : String,
) -> Int32 raise GdsError {
  match payload {
    Int2s(xs) => {
      if xs.length() != 1 {
        raise GdsError::InvalidPayloadLength(
          ctx + " requires 1 INT2 value, got " + xs.length().to_string(),
        )
      }
      xs[0]
    }
    _ => raise GdsError::UnexpectedRecord(ctx + " expects INT2 payload")
  }
}

///|
fn expect_single_int4(
  payload : RecordPayload,
  ctx : String,
) -> Int32 raise GdsError {
  match payload {
    Int4s(xs) => {
      if xs.length() != 1 {
        raise GdsError::InvalidPayloadLength(
          ctx + " requires 1 INT4 value, got " + xs.length().to_string(),
        )
      }
      xs[0]
    }
    _ => raise GdsError::UnexpectedRecord(ctx + " expects INT4 payload")
  }
}

///|
fn expect_single_real8(
  payload : RecordPayload,
  ctx : String,
) -> Double raise GdsError {
  match payload {
    Real8s(xs) => {
      if xs.length() != 1 {
        raise GdsError::InvalidPayloadLength(
          ctx + " requires 1 REAL8 value, got " + xs.length().to_string(),
        )
      }
      xs[0]
    }
    _ => raise GdsError::UnexpectedRecord(ctx + " expects REAL8 payload")
  }
}

///|
fn expect_ascii(payload : RecordPayload, ctx : String) -> String raise GdsError {
  match payload {
    Ascii(s) => s
    _ => raise GdsError::UnexpectedRecord(ctx + " expects ASCII payload")
  }
}

///|
fn expect_bitarray(
  payload : RecordPayload,
  ctx : String,
) -> Int32 raise GdsError {
  match payload {
    BitArray(b) => b
    _ => raise GdsError::UnexpectedRecord(ctx + " expects BIT_ARRAY payload")
  }
}

///|
fn read_required_int(
  existing : Int32?,
  payload : RecordPayload,
  name : String,
) -> Int32 raise GdsError {
  if existing is Some(_) {
    raise GdsError::UnexpectedRecord("Duplicate " + name + " in element")
  }
  expect_single_int2(payload, name)
}

///|
fn read_element_field(
  elem : PendingElem,
  record_type : RecordType,
  payload : RecordPayload,
) -> Unit raise GdsError {
  match record_type {
    ElFlags => elem.elflags = Some(expect_bitarray(payload, "ELFLAGS"))
    Plex => elem.plex = Some(expect_single_int4(payload, "PLEX"))
    Layer => elem.layer = Some(read_required_int(elem.layer, payload, "LAYER"))
    Datatype | TextType | BoxType | NodeType => {
      let required = match elem.kind {
        ElemBoundary | ElemPath => Datatype
        ElemText => TextType
        ElemBox => BoxType
        ElemNode => NodeType
        _ => Unknown(-1)
      }
      if record_type != required {
        raise GdsError::UnexpectedRecord(
          "Unexpected subtype record: " + @debug.to_string(record_type),
        )
      }
      elem.sub_type = Some(
        read_required_int(elem.sub_type, payload, @debug.to_string(record_type)),
      )
    }
    PathType => elem.path_type = Some(expect_single_int2(payload, "PATHTYPE"))
    Width => elem.width = Some(expect_single_int4(payload, "WIDTH"))
    BgnExtn => elem.bgn_extn = Some(expect_single_int4(payload, "BGNEXTN"))
    EndExtn => elem.end_extn = Some(expect_single_int4(payload, "ENDEXTN"))
    Presentation =>
      elem.presentation = Some(
        TextPresentation::from_bits(expect_bitarray(payload, "PRESENTATION")),
      )
    Sname => elem.sname = Some(expect_ascii(payload, "SNAME"))
    Strans =>
      elem.strans = Some(Strans::from_bits(expect_bitarray(payload, "STRANS")))
    Mag => elem.mag = Some(expect_single_real8(payload, "MAG"))
    Angle => elem.angle = Some(expect_single_real8(payload, "ANGLE"))
    ColRow =>
      match payload {
        Int2s(xs) => {
          if xs.length() != 2 {
            raise GdsError::InvalidPayloadLength(
              "COLROW requires 2 INT2 values, got " + xs.length().to_string(),
            )
          }
          elem.cols = Some(xs[0])
          elem.rows = Some(xs[1])
        }
        _ => raise GdsError::UnexpectedRecord("COLROW expects INT2 payload")
      }
    Xy =>
      match payload {
        Int4s(xs) => {
          if xs.length() % 2 != 0 {
            raise GdsError::InvalidPayloadLength(
              "XY coordinate count must be even, got " + xs.length().to_string(),
            )
          }
          for i = 0; i < xs.length(); i = i + 2 {
            elem.points.push({ x: xs[i], y: xs[i + 1], })
          }
        }
        _ => raise GdsError::UnexpectedRecord("XY expects INT4 payload")
      }
    AsciiStringRec => elem.text = Some(expect_ascii(payload, "STRING"))
    PropAttr =>
      elem.pending_propattr = Some(expect_single_int2(payload, "PROPATTR"))
    PropValue => {
      let val = expect_ascii(payload, "PROPVALUE")
      match elem.pending_propattr {
        Some(attr) => {
          elem.properties.push({ attr, value: val, })
          elem.pending_propattr = None
        }
        None =>
          raise GdsError::UnexpectedRecord(
            "PROPVALUE without preceding PROPATTR",
          )
      }
    }
    _ =>
      raise GdsError::UnexpectedRecord(
        "Unexpected record inside element: " + @debug.to_string(record_type),
      )
  }
}

///|
fn require_element_int(
  value : Int32?,
  record_name : String,
) -> Int32 raise GdsError {
  match value {
    Some(n) => n
    None =>
      raise GdsError::MissingRequiredRecord("Element missing " + record_name)
  }
}

///|
fn finalize_element(e : PendingElem) -> GdsElement raise GdsError {
  if e.pending_propattr is Some(attr) {
    raise GdsError::MissingRequiredRecord(
      "PROPATTR " + attr.to_string() + " missing matching PROPVALUE",
    )
  }
  match e.kind {
    ElemBoundary => {
      if e.points.is_empty() {
        raise GdsError::MissingRequiredRecord("BOUNDARY missing XY coordinates")
      }
      Boundary({
        layer: require_element_int(e.layer, "LAYER"),
        datatype: require_element_int(e.sub_type, "DATATYPE"),
        points: e.points,
        elflags: e.elflags,
        plex: e.plex,
        properties: e.properties,
      })
    }
    ElemPath => {
      if e.points.is_empty() {
        raise GdsError::MissingRequiredRecord("PATH missing XY coordinates")
      }
      Path({
        layer: require_element_int(e.layer, "LAYER"),
        datatype: require_element_int(e.sub_type, "DATATYPE"),
        path_type: e.path_type.unwrap_or(0),
        width: e.width.unwrap_or(0),
        bgn_extn: e.bgn_extn,
        end_extn: e.end_extn,
        points: e.points,
        elflags: e.elflags,
        plex: e.plex,
        properties: e.properties,
      })
    }
    ElemSref => {
      let sname = match e.sname {
        Some(n) => n
        None => raise GdsError::MissingRequiredRecord("SREF missing SNAME")
      }
      if e.points.length() != 1 {
        raise GdsError::InvalidPayloadLength(
          "SREF XY requires 1 point, got " + e.points.length().to_string(),
        )
      }
      Sref({
        sname,
        strans: e.strans,
        mag: e.mag,
        angle: e.angle,
        origin: e.points[0],
        elflags: e.elflags,
        plex: e.plex,
        properties: e.properties,
      })
    }
    ElemAref => {
      let sname = match e.sname {
        Some(n) => n
        None => raise GdsError::MissingRequiredRecord("AREF missing SNAME")
      }
      let (cols, rows) = match (e.cols, e.rows) {
        (Some(c), Some(r)) => (c, r)
        _ => raise GdsError::MissingRequiredRecord("AREF missing COLROW")
      }
      if e.points.length() != 3 {
        raise GdsError::InvalidPayloadLength(
          "AREF XY requires 3 points, got " + e.points.length().to_string(),
        )
      }
      Aref({
        sname,
        strans: e.strans,
        mag: e.mag,
        angle: e.angle,
        cols,
        rows,
        origin: e.points[0],
        col_end: e.points[1],
        row_end: e.points[2],
        elflags: e.elflags,
        plex: e.plex,
        properties: e.properties,
      })
    }
    ElemText => {
      let text = match e.text {
        Some(s) => s
        None => raise GdsError::MissingRequiredRecord("TEXT missing STRING")
      }
      if e.points.length() != 1 {
        raise GdsError::InvalidPayloadLength(
          "TEXT XY requires 1 point, got " + e.points.length().to_string(),
        )
      }
      Text({
        layer: require_element_int(e.layer, "LAYER"),
        texttype: require_element_int(e.sub_type, "TEXTTYPE"),
        presentation: e.presentation,
        path_type: e.path_type,
        width: e.width,
        strans: e.strans,
        mag: e.mag,
        angle: e.angle,
        origin: e.points[0],
        text,
        elflags: e.elflags,
        plex: e.plex,
        properties: e.properties,
      })
    }
    ElemBox => {
      if e.points.is_empty() {
        raise GdsError::MissingRequiredRecord("BOX missing XY coordinates")
      }
      Box({
        layer: require_element_int(e.layer, "LAYER"),
        boxtype: require_element_int(e.sub_type, "BOXTYPE"),
        points: e.points,
        elflags: e.elflags,
        plex: e.plex,
        properties: e.properties,
      })
    }
    ElemNode => {
      if e.points.is_empty() {
        raise GdsError::MissingRequiredRecord("NODE missing XY coordinates")
      }
      Node({
        layer: require_element_int(e.layer, "LAYER"),
        nodetype: require_element_int(e.sub_type, "NODETYPE"),
        points: e.points,
        elflags: e.elflags,
        plex: e.plex,
        properties: e.properties,
      })
    }
  }
}

///|
priv struct DecoderMachine {
  mut state : DecodeState
  mut version : Int32
  mut mod_time : Timestamp
  mut access_time : Timestamp
  mut libname : String?
  mut user_unit_per_dbu : Double
  mut meters_per_dbu : Double
  reflibs : Array[String]
  fonts : Array[String]
  mut attrtable : String?
  mut generations : Int32?
  cells : Array[GdsCell]
  mut cur_cell_name : String?
  mut cur_cell_ctime : Timestamp
  mut cur_cell_mtime : Timestamp
  mut cur_cell_elements : Array[GdsElement]
  mut cur_elem : PendingElem?
  mut seen_endlib : Bool
}

///|
fn DecoderMachine::new() -> DecoderMachine {
  {
    state: ExpectHeader,
    version: 600,
    mod_time: Timestamp::default(),
    access_time: Timestamp::default(),
    libname: None,
    user_unit_per_dbu: 0.001,
    meters_per_dbu: 1.0e-9,
    reflibs: [],
    fonts: [],
    attrtable: None,
    generations: None,
    cells: [],
    cur_cell_name: None,
    cur_cell_ctime: Timestamp::default(),
    cur_cell_mtime: Timestamp::default(),
    cur_cell_elements: [],
    cur_elem: None,
    seen_endlib: false,
  }
}

///|
fn DecoderMachine::step(
  self : DecoderMachine,
  rec : Record,
) -> Unit raise GdsError {
  if self.seen_endlib {
    raise GdsError::UnexpectedRecord(
      "Unexpected record after ENDLIB: " + @debug.to_string(rec.record_type),
    )
  }
  match self.state {
    ExpectHeader =>
      match rec.record_type {
        Header => {
          self.version = expect_single_int2(rec.payload, "HEADER")
          self.state = ExpectBgnLib
        }
        _ =>
          raise GdsError::UnexpectedRecord(
            "Expected HEADER, got " + @debug.to_string(rec.record_type),
          )
      }
    ExpectBgnLib =>
      match rec.record_type {
        BgnLib => {
          let (m, a) = parse_two_timestamps(rec.payload, "BGNLIB")
          self.mod_time = m
          self.access_time = a
          self.state = InLibHeader
        }
        _ =>
          raise GdsError::UnexpectedRecord(
            "Expected BGNLIB, got " + @debug.to_string(rec.record_type),
          )
      }
    InLibHeader =>
      match rec.record_type {
        LibName => self.libname = Some(expect_ascii(rec.payload, "LIBNAME"))
        RefLibs => self.reflibs.push(expect_ascii(rec.payload, "REFLIBS"))
        Fonts => self.fonts.push(expect_ascii(rec.payload, "FONTS"))
        AttrTable =>
          self.attrtable = Some(expect_ascii(rec.payload, "ATTRTABLE"))
        Generations =>
          self.generations = Some(
            expect_single_int2(rec.payload, "GENERATIONS"),
          )
        LibDirSize | SrfName | LibSecur | Format | Mask | EndMasks => ()
        Units => {
          match rec.payload {
            Real8s(xs) => {
              if xs.length() != 2 {
                raise GdsError::InvalidPayloadLength(
                  "UNITS requires 2 REAL8 values, got " +
                  xs.length().to_string(),
                )
              }
              if xs[0] <= 0.0 || xs[1] <= 0.0 {
                raise GdsError::InvalidFloat("UNITS values must be positive")
              }
              self.user_unit_per_dbu = xs[0]
              self.meters_per_dbu = xs[1]
            }
            _ => raise GdsError::UnexpectedRecord("UNITS expects REAL8 payload")
          }
          self.state = InLibBody
        }
        _ =>
          raise GdsError::UnexpectedRecord(
            "Unexpected record in library header: " +
            @debug.to_string(rec.record_type),
          )
      }
    InLibBody =>
      match rec.record_type {
        Format | Mask | EndMasks => ()
        BgnStr => {
          let (ct, mt) = parse_two_timestamps(rec.payload, "BGNSTR")
          self.cur_cell_ctime = ct
          self.cur_cell_mtime = mt
          self.cur_cell_name = None
          self.cur_cell_elements = []
          self.state = InCell
        }
        EndLib => self.seen_endlib = true
        _ =>
          raise GdsError::UnexpectedRecord(
            "Expected BGNSTR or ENDLIB, got " +
            @debug.to_string(rec.record_type),
          )
      }
    InCell =>
      match rec.record_type {
        StrName =>
          self.cur_cell_name = Some(expect_ascii(rec.payload, "STRNAME"))
        StrClass => ()
        Boundary => {
          self.cur_elem = Some(PendingElem::new(ElemBoundary))
          self.state = InElement
        }
        Path => {
          self.cur_elem = Some(PendingElem::new(ElemPath))
          self.state = InElement
        }
        Sref => {
          self.cur_elem = Some(PendingElem::new(ElemSref))
          self.state = InElement
        }
        Aref => {
          self.cur_elem = Some(PendingElem::new(ElemAref))
          self.state = InElement
        }
        Text => {
          self.cur_elem = Some(PendingElem::new(ElemText))
          self.state = InElement
        }
        Box => {
          self.cur_elem = Some(PendingElem::new(ElemBox))
          self.state = InElement
        }
        Node => {
          self.cur_elem = Some(PendingElem::new(ElemNode))
          self.state = InElement
        }
        EndStr => {
          let cname = match self.cur_cell_name {
            Some(n) => n
            None =>
              raise GdsError::MissingRequiredRecord(
                "Structure missing STRNAME before ENDSTR",
              )
          }
          self.cells.push({
            name: cname,
            creation_time: self.cur_cell_ctime,
            mod_time: self.cur_cell_mtime,
            elements: self.cur_cell_elements,
          })
          self.cur_cell_name = None
          self.cur_cell_elements = []
          self.state = InLibBody
        }
        _ =>
          raise GdsError::UnexpectedRecord(
            "Unexpected record inside cell: " +
            @debug.to_string(rec.record_type),
          )
      }
    InElement => {
      let elem = match self.cur_elem {
        Some(e) => e
        None =>
          raise GdsError::UnexpectedRecord(
            "Internal decoder state error: missing element",
          )
      }
      match rec.record_type {
        EndEl => {
          let finalized = finalize_element(elem)
          self.cur_cell_elements.push(finalized)
          self.cur_elem = None
          self.state = InCell
        }
        _ => read_element_field(elem, rec.record_type, rec.payload)
      }
    }
  }
}

///|
fn DecoderMachine::finish(self : DecoderMachine) -> GdsLibrary raise GdsError {
  if !self.seen_endlib {
    raise GdsError::MissingRequiredRecord(
      "GDSII stream ended before ENDLIB (state: " +
      @debug.to_string(self.state) +
      ")",
    )
  }
  let name = match self.libname {
    Some(n) => n
    None => raise GdsError::MissingRequiredRecord("Library missing LIBNAME")
  }
  {
    version: self.version,
    name,
    mod_time: self.mod_time,
    access_time: self.access_time,
    user_unit_per_dbu: self.user_unit_per_dbu,
    meters_per_dbu: self.meters_per_dbu,
    reflibs: self.reflibs,
    fonts: self.fonts,
    attrtable: self.attrtable,
    generations: self.generations,
    cells: self.cells,
  }
}

///|
/// Decodes a chunked GDSII v6.0 binary stream into a `GdsLibrary` AST using
/// the bounded-memory `StreamScanner`.
pub fn decode_chunks(chunks : Array[Bytes]) -> GdsLibrary raise GdsError {
  decode_chunks_inner(chunks)
}

///|
fn decode_chunks_inner(chunks : Array[Bytes]) -> GdsLibrary raise GdsError {
  let scanner = StreamScanner::new()
  let machine = DecoderMachine::new()
  for chunk in chunks {
    scanner.feed(chunk[:])
    while true {
      if machine.state is InCell &&
        !machine.seen_endlib &&
        scanner.next_plain_boundary() is Some(boundary) {
        machine.cur_cell_elements.push(Boundary(boundary))
        continue
      }
      match scanner.next_record() {
        Some(rec) => machine.step(rec)
        None => break
      }
    }
  }
  scanner.finish()
  machine.finish()
}

///|
/// Decodes an entire GDSII v6.0 binary byte buffer into a `GdsLibrary`.
///
/// ```mbt check
/// test {
///   let buf = @buffer.Buffer()
///   @gdsii.encode_record(buf, Header, Int2s([600]))
///   @gdsii.encode_record(
///     buf,
///     BgnLib,
///     Int2s([126, 12, 8, 0, 0, 0, 126, 12, 8, 0, 0, 0]),
///   )
///   @gdsii.encode_record(buf, LibName, Ascii("DEMO"))
///   @gdsii.encode_record(buf, Units, Real8s([0.001, 1.0e-9]))
///   @gdsii.encode_record(buf, EndLib, Empty)
///   let lib = @gdsii.decode_bytes(buf.to_bytes())
///   inspect(lib.name, content="DEMO")
/// }
/// ```
pub fn decode_bytes(data : Bytes) -> GdsLibrary raise GdsError {
  decode_chunks_inner([data])
}

///|
/// Scans a chunked GDSII stream without retaining an AST. Working memory depends
/// on the largest supplied chunk and the number of distinct layer keys. Returns `(layer, datatype)` pairs.
pub fn scan_stream_stats(chunks : Array[Bytes]) -> StreamStats raise GdsError {
  let scanner = StreamScanner::new()
  let mut record_count = 0
  let mut cell_count = 0
  let mut boundary_count = 0
  let mut path_count = 0
  let mut sref_count = 0
  let mut aref_count = 0
  let mut text_count = 0
  let mut box_count = 0
  let mut node_count = 0
  let mut in_layered_elem = false
  let mut cur_layer = 0
  let mut cur_sub = 0
  let layer_seen : Map[(Int32, Int32), Bool] = Map([])
  for chunk in chunks {
    scanner.feed(chunk[:])
    while true {
      match scanner.next_record() {
        Some(rec) => {
          record_count = record_count + 1
          match rec.record_type {
            BgnStr => cell_count = cell_count + 1
            Boundary => {
              boundary_count = boundary_count + 1
              in_layered_elem = true
              cur_layer = 0
              cur_sub = 0
            }
            Path => {
              path_count = path_count + 1
              in_layered_elem = true
              cur_layer = 0
              cur_sub = 0
            }
            Sref => {
              sref_count = sref_count + 1
              in_layered_elem = false
            }
            Aref => {
              aref_count = aref_count + 1
              in_layered_elem = false
            }
            Text => {
              text_count = text_count + 1
              in_layered_elem = true
              cur_layer = 0
              cur_sub = 0
            }
            Box => {
              box_count = box_count + 1
              in_layered_elem = true
              cur_layer = 0
              cur_sub = 0
            }
            Node => {
              node_count = node_count + 1
              in_layered_elem = true
              cur_layer = 0
              cur_sub = 0
            }
            Layer =>
              if in_layered_elem {
                cur_layer = expect_single_int2(rec.payload, "LAYER")
              }
            Datatype | TextType | BoxType | NodeType =>
              if in_layered_elem {
                cur_sub = expect_single_int2(rec.payload, "DATATYPE")
              }
            EndEl => {
              if in_layered_elem {
                layer_seen[(cur_layer, cur_sub)] = true
              }
              in_layered_elem = false
            }
            _ => ()
          }
        }
        None => break
      }
    }
  }
  scanner.finish()
  let layers : Array[(Int32, Int32)] = []
  for pair, _ in layer_seen {
    layers.push(pair)
  }
  layers.sort_by(fn(a, b) {
    if a.0 != b.0 {
      a.0.compare(b.0)
    } else {
      a.1.compare(b.1)
    }
  })
  {
    record_count,
    cell_count,
    boundary_count,
    path_count,
    sref_count,
    aref_count,
    text_count,
    box_count,
    node_count,
    layers,
  }
}
