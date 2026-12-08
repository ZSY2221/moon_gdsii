///|
fn encode_two_timestamps(
  buf : @buffer.Buffer,
  rec_type : RecordType,
  t1 : Timestamp,
  t2 : Timestamp,
) -> Unit raise GdsError {
  encode_record(
    buf,
    rec_type,
    Int2s([
      t1.year,
      t1.month,
      t1.day,
      t1.hour,
      t1.minute,
      t1.second,
      t2.year,
      t2.month,
      t2.day,
      t2.hour,
      t2.minute,
      t2.second,
    ]),
  )
}

///|
fn encode_common_prefix(
  buf : @buffer.Buffer,
  elflags : Int32?,
  plex : Int32?,
) -> Unit raise GdsError {
  if elflags is Some(flags) {
    encode_record(buf, ElFlags, BitArray(flags))
  }
  if plex is Some(p) {
    encode_record(buf, Plex, Int4s([p]))
  }
}

///|
fn encode_properties(
  buf : @buffer.Buffer,
  properties : Array[Property],
) -> Unit raise GdsError {
  for prop in properties {
    encode_record(buf, PropAttr, Int2s([prop.attr]))
    encode_record(buf, PropValue, Ascii(prop.value))
  }
}

///|
fn encode_xy_points(
  buf : @buffer.Buffer,
  points : Array[Point],
  ctx : String,
) -> Unit raise GdsError {
  if points.is_empty() {
    raise GdsError::InvalidGeometry(ctx + " has empty XY coordinate list")
  }
  // GDSII record length max is 65535 bytes -> max 8191 coordinate pairs per XY record.
  let max_pts_per_rec = 8191
  let mut idx = 0
  while idx < points.length() {
    let end = if idx + max_pts_per_rec < points.length() {
      idx + max_pts_per_rec
    } else {
      points.length()
    }
    let coords : Array[Int32] = Array(capacity=(end - idx) * 2)
    for i = idx; i < end; i = i + 1 {
      coords.push(points[i].x)
      coords.push(points[i].y)
    }
    encode_record(buf, Xy, Int4s(coords))
    idx = end
  }
}

///|
fn encode_transform_records(
  buf : @buffer.Buffer,
  strans : Strans?,
  mag : Double?,
  angle : Double?,
) -> Unit raise GdsError {
  if strans is Some(st) {
    encode_record(buf, Strans, BitArray(st.to_bits()))
  }
  if mag is Some(m) {
    if !m.is_finite() || m <= 0.0 {
      raise GdsError::InvalidFloat(
        "Magnification must be finite and positive, got " + m.to_string(),
      )
    }
    encode_record(buf, Mag, Real8s([m]))
  }
  if angle is Some(a) {
    if !a.is_finite() {
      raise GdsError::InvalidFloat(
        "Rotation angle must be finite, got " + a.to_string(),
      )
    }
    encode_record(buf, Angle, Real8s([a]))
  }
}

///|
fn encode_element(
  buf : @buffer.Buffer,
  elem : GdsElement,
) -> Unit raise GdsError {
  match elem {
    Boundary(b) => {
      encode_record(buf, Boundary, Empty)
      encode_common_prefix(buf, b.elflags, b.plex)
      encode_record(buf, Layer, Int2s([b.layer]))
      encode_record(buf, Datatype, Int2s([b.datatype]))
      encode_xy_points(buf, b.points, "BOUNDARY")
      encode_properties(buf, b.properties)
      encode_record(buf, EndEl, Empty)
    }
    Path(p) => {
      encode_record(buf, Path, Empty)
      encode_common_prefix(buf, p.elflags, p.plex)
      encode_record(buf, Layer, Int2s([p.layer]))
      encode_record(buf, Datatype, Int2s([p.datatype]))
      if p.path_type != 0 || p.bgn_extn is Some(_) || p.end_extn is Some(_) {
        encode_record(buf, PathType, Int2s([p.path_type]))
      }
      if p.width != 0 {
        encode_record(buf, Width, Int4s([p.width]))
      }
      if p.bgn_extn is Some(be) {
        encode_record(buf, BgnExtn, Int4s([be]))
      }
      if p.end_extn is Some(ee) {
        encode_record(buf, EndExtn, Int4s([ee]))
      }
      encode_xy_points(buf, p.points, "PATH")
      encode_properties(buf, p.properties)
      encode_record(buf, EndEl, Empty)
    }
    Sref(s) => {
      encode_record(buf, Sref, Empty)
      encode_common_prefix(buf, s.elflags, s.plex)
      encode_record(buf, Sname, Ascii(s.sname))
      encode_transform_records(buf, s.strans, s.mag, s.angle)
      encode_record(buf, Xy, Int4s([s.origin.x, s.origin.y]))
      encode_properties(buf, s.properties)
      encode_record(buf, EndEl, Empty)
    }
    Aref(a) => {
      encode_record(buf, Aref, Empty)
      encode_common_prefix(buf, a.elflags, a.plex)
      encode_record(buf, Sname, Ascii(a.sname))
      encode_transform_records(buf, a.strans, a.mag, a.angle)
      encode_record(buf, ColRow, Int2s([a.cols, a.rows]))
      encode_record(
        buf,
        Xy,
        Int4s([
          a.origin.x,
          a.origin.y,
          a.col_end.x,
          a.col_end.y,
          a.row_end.x,
          a.row_end.y,
        ]),
      )
      encode_properties(buf, a.properties)
      encode_record(buf, EndEl, Empty)
    }
    Text(t) => {
      encode_record(buf, Text, Empty)
      encode_common_prefix(buf, t.elflags, t.plex)
      encode_record(buf, Layer, Int2s([t.layer]))
      encode_record(buf, TextType, Int2s([t.texttype]))
      if t.presentation is Some(pres) {
        encode_record(buf, Presentation, BitArray(pres.to_bits()))
      }
      if t.path_type is Some(pt) {
        encode_record(buf, PathType, Int2s([pt]))
      }
      if t.width is Some(w) {
        encode_record(buf, Width, Int4s([w]))
      }
      encode_transform_records(buf, t.strans, t.mag, t.angle)
      encode_record(buf, Xy, Int4s([t.origin.x, t.origin.y]))
      encode_record(buf, AsciiStringRec, Ascii(t.text))
      encode_properties(buf, t.properties)
      encode_record(buf, EndEl, Empty)
    }
    Box(bx) => {
      encode_record(buf, Box, Empty)
      encode_common_prefix(buf, bx.elflags, bx.plex)
      encode_record(buf, Layer, Int2s([bx.layer]))
      encode_record(buf, BoxType, Int2s([bx.boxtype]))
      encode_xy_points(buf, bx.points, "BOX")
      encode_properties(buf, bx.properties)
      encode_record(buf, EndEl, Empty)
    }
    Node(nd) => {
      encode_record(buf, Node, Empty)
      encode_common_prefix(buf, nd.elflags, nd.plex)
      encode_record(buf, Layer, Int2s([nd.layer]))
      encode_record(buf, NodeType, Int2s([nd.nodetype]))
      encode_xy_points(buf, nd.points, "NODE")
      encode_properties(buf, nd.properties)
      encode_record(buf, EndEl, Empty)
    }
  }
}

///|
/// Encodes a `GdsLibrary` AST into a canonical big-endian Calma GDSII v6.0 binary stream.
///
/// ```mbt check
/// test {
///   let cell = @gdsii.GdsCell::new("INV", elements=[
///     @gdsii.Boundary(@gdsii.Boundary::rect(1, 0, 0, 0, 500, 1000)),
///   ])
///   let lib = @gdsii.GdsLibrary::new("STD", cells=[cell])
///   let bytes = @gdsii.encode_library(lib)
///   let decoded = @gdsii.decode_bytes(bytes)
///   inspect(decoded.cells[0].name, content="INV")
/// }
/// ```
pub fn encode_library(lib : GdsLibrary) -> Bytes raise GdsError {
  if !lib.user_unit_per_dbu.is_finite() || lib.user_unit_per_dbu <= 0.0 {
    raise GdsError::InvalidFloat("user_unit_per_dbu must be finite and > 0")
  }
  if !lib.meters_per_dbu.is_finite() || lib.meters_per_dbu <= 0.0 {
    raise GdsError::InvalidFloat("meters_per_dbu must be finite and > 0")
  }
  let buf = @buffer.Buffer(capacity=1024)
  encode_record(buf, Header, Int2s([lib.version]))
  encode_two_timestamps(buf, BgnLib, lib.mod_time, lib.access_time)
  encode_record(buf, LibName, Ascii(lib.name))
  for rlib in lib.reflibs {
    encode_record(buf, RefLibs, Ascii(rlib))
  }
  for font in lib.fonts {
    encode_record(buf, Fonts, Ascii(font))
  }
  if lib.attrtable is Some(attr) {
    encode_record(buf, AttrTable, Ascii(attr))
  }
  if lib.generations is Some(gen) {
    encode_record(buf, Generations, Int2s([gen]))
  }
  encode_record(buf, Units, Real8s([lib.user_unit_per_dbu, lib.meters_per_dbu]))
  for cell in lib.cells {
    encode_two_timestamps(buf, BgnStr, cell.creation_time, cell.mod_time)
    encode_record(buf, StrName, Ascii(cell.name))
    for elem in cell.elements {
      encode_element(buf, elem)
    }
    encode_record(buf, EndStr, Empty)
  }
  encode_record(buf, EndLib, Empty)
  buf.to_bytes()
}
