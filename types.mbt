///|
/// Errors raised by GDSII v6.0 binary parsing, encoding, hierarchy flattening,
/// or float conversion operations.
#derive(Debug, Eq)
pub(all) suberror GdsError {
  TruncatedHeader(Int32)
  InvalidRecordLength(Int32)
  TruncatedPayload(Int32, Int32)
  InvalidDataType(Int32)
  UnexpectedRecord(String)
  MissingRequiredRecord(String)
  InvalidPayloadLength(String)
  InvalidFloat(String)
  Real8Overflow(Double)
  InvalidAscii(String)
  CyclicReference(Array[String])
  DanglingReference(String, String)
  InvalidGeometry(String)
}

///|
/// Formats a `GdsError` for human-readable diagnostics.
pub impl Show for GdsError with fn output(self, logger) {
  logger.write_string(@debug.to_string(self))
}

///|
/// Returns the string representation of a `GdsError`.
pub fn GdsError::to_string(self : GdsError) -> String {
  @debug.to_string(self)
}

///|
/// Twelve-byte GDSII modification, access, or creation timestamp.
/// Year is stored verbatim as encoded in the GDSII `INT2` field
/// (typically `calendar_year - 1900`, e.g., `126` for 2026).
#derive(Debug, Eq)
pub struct Timestamp {
  year : Int32
  month : Int32
  day : Int32
  hour : Int32
  minute : Int32
  second : Int32
}

///|
/// Creates a `Timestamp` with explicit calendar fields.
pub fn Timestamp::new(
  year : Int32,
  month : Int32,
  day : Int32,
  hour : Int32,
  minute : Int32,
  second : Int32,
) -> Timestamp {
  { year, month, day, hour, minute, second, }
}

///|
/// Returns a deterministic default GDSII timestamp (`2026-12-08 00:00:00`, year=126).
pub fn Timestamp::default() -> Timestamp {
  { year: 126, month: 12, day: 8, hour: 0, minute: 0, second: 0, }
}

///|
/// Integer coordinate point in database units (DBU).
#derive(Debug, Eq)
pub struct Point {
  x : Int32
  y : Int32
}

///|
/// Constructs an integer `Point` in DBU coordinates.
pub fn Point::new(x : Int32, y : Int32) -> Point {
  { x, y, }
}

///|
/// Double-precision coordinate point used after affine hierarchy flattening.
#derive(Debug, Eq)
pub struct PointF {
  x : Double
  y : Double
}

///|
/// Constructs a floating-point `PointF` in DBU coordinates.
pub fn PointF::new(x : Double, y : Double) -> PointF {
  { x, y, }
}

///|
/// Axis-aligned bounding box in DBU coordinates.
#derive(Debug, Eq)
pub struct BBox {
  min_x : Double
  min_y : Double
  max_x : Double
  max_y : Double
}

///|
/// Constructs a `BBox` directly from bounds.
pub fn BBox::new(
  min_x : Double,
  min_y : Double,
  max_x : Double,
  max_y : Double,
) -> BBox {
  { min_x, min_y, max_x, max_y, }
}

///|
/// Computes the tight bounding box of a sequence of `PointF` vertices.
pub fn BBox::from_points(points : Array[PointF]) -> BBox? {
  if points.is_empty() {
    return None
  }
  let mut min_x = points[0].x
  let mut min_y = points[0].y
  let mut max_x = points[0].x
  let mut max_y = points[0].y
  for i = 1; i < points.length(); i = i + 1 {
    let p = points[i]
    if p.x < min_x {
      min_x = p.x
    }
    if p.y < min_y {
      min_y = p.y
    }
    if p.x > max_x {
      max_x = p.x
    }
    if p.y > max_y {
      max_y = p.y
    }
  }
  Some({ min_x, min_y, max_x, max_y, })
}

///|
/// Returns the bounding box width (`max_x - min_x`).
pub fn BBox::width(self : BBox) -> Double {
  self.max_x - self.min_x
}

///|
/// Returns the bounding box height (`max_y - min_y`).
pub fn BBox::height(self : BBox) -> Double {
  self.max_y - self.min_y
}

///|
/// Returns the bounding box area (`width * height`).
pub fn BBox::area(self : BBox) -> Double {
  let w = self.width()
  let h = self.height()
  if w <= 0.0 || h <= 0.0 {
    0.0
  } else {
    w * h
  }
}

///|
/// Returns the union of two bounding boxes.
pub fn BBox::union(self : BBox, other : BBox) -> BBox {
  {
    min_x: if self.min_x < other.min_x {
      self.min_x
    } else {
      other.min_x
    },
    min_y: if self.min_y < other.min_y {
      self.min_y
    } else {
      other.min_y
    },
    max_x: if self.max_x > other.max_x {
      self.max_x
    } else {
      other.max_x
    },
    max_y: if self.max_y > other.max_y {
      self.max_y
    } else {
      other.max_y
    },
  }
}

///|
/// Returns true if `p` lies inside or on the boundary of this bounding box.
pub fn BBox::contains(self : BBox, p : PointF) -> Bool {
  p.x >= self.min_x &&
  p.x <= self.max_x &&
  p.y >= self.min_y &&
  p.y <= self.max_y
}

///|
/// GDSII `STRANS` 16-bit flags for `SREF`, `AREF`, and `TEXT`.
#derive(Debug, Eq)
pub struct Strans {
  reflection_x : Bool
  abs_mag : Bool
  abs_angle : Bool
}

///|
/// Creates a default `Strans` with all flags disabled.
pub fn Strans::default() -> Strans {
  { reflection_x: false, abs_mag: false, abs_angle: false, }
}

///|
/// Creates a `Strans` explicitly.
pub fn Strans::new(
  reflection_x~ : Bool = false,
  abs_mag~ : Bool = false,
  abs_angle~ : Bool = false,
) -> Strans {
  { reflection_x, abs_mag, abs_angle, }
}

///|
/// Decodes a 16-bit big-endian GDSII `STRANS` bitmask (`0x8000` X-mirror,
/// `0x0004` absolute magnification, `0x0002` absolute angle).
///
/// ```mbt check
/// test {
///   let st = @gdsii.Strans::from_bits(0x8002)
///   inspect(st.reflection_x, content="true")
///   inspect(st.abs_angle, content="true")
///   inspect(st.to_bits(), content="32770")
/// }
/// ```
pub fn Strans::from_bits(bits : Int32) -> Strans {
  {
    reflection_x: (bits & 0x8000) != 0,
    abs_mag: (bits & 0x0004) != 0,
    abs_angle: (bits & 0x0002) != 0,
  }
}

///|
/// Encodes `Strans` into the 16-bit GDSII `BIT_ARRAY` integer mask.
pub fn Strans::to_bits(self : Strans) -> Int32 {
  let mut bits = 0
  if self.reflection_x {
    bits = bits | 0x8000
  }
  if self.abs_mag {
    bits = bits | 0x0004
  }
  if self.abs_angle {
    bits = bits | 0x0002
  }
  bits
}

///|
/// GDSII `PRESENTATION` 16-bit flags for `TEXT` alignment and font index.
#derive(Debug, Eq)
pub struct TextPresentation {
  font : Int32
  vertical : Int32
  horizontal : Int32
}

///|
/// Decodes a 16-bit `PRESENTATION` value (`font`, `vertical`, `horizontal`).
pub fn TextPresentation::from_bits(bits : Int32) -> TextPresentation {
  {
    font: (bits >> 4) & 0x03,
    vertical: (bits >> 2) & 0x03,
    horizontal: bits & 0x03,
  }
}

///|
/// Encodes `TextPresentation` into its 16-bit `BIT_ARRAY` representation.
pub fn TextPresentation::to_bits(self : TextPresentation) -> Int32 {
  ((self.font & 0x03) << 4) |
  ((self.vertical & 0x03) << 2) |
  (self.horizontal & 0x03)
}

///|
/// GDSII element user property (`PROPATTR` + `PROPVALUE`).
#derive(Debug, Eq)
pub struct Property {
  attr : Int32
  value : String
}

///|
/// Creates a `Property` pair.
pub fn Property::new(attr : Int32, value : String) -> Property {
  { attr, value, }
}

///|
/// Closed polygon element (`BOUNDARY`).
#derive(Debug, Eq)
pub struct Boundary {
  layer : Int32
  datatype : Int32
  points : Array[Point]
  elflags : Int32?
  plex : Int32?
  properties : Array[Property]
}

///|
/// Constructs a `Boundary` polygon on `(layer, datatype)`.
pub fn Boundary::new(
  layer : Int32,
  datatype : Int32,
  points : Array[Point],
  elflags~ : Int32? = None,
  plex~ : Int32? = None,
  properties~ : Array[Property] = [],
) -> Boundary {
  { layer, datatype, points, elflags, plex, properties, }
}

///|
/// Constructs an axis-aligned closed 5-vertex rectangle `Boundary`.
///
/// ```mbt check
/// test {
///   let rect = @gdsii.Boundary::rect(7, 0, 0, 0, 100, 50)
///   inspect(rect.points.length(), content="5")
///   inspect(rect.points[0] == rect.points[4], content="true")
/// }
/// ```
pub fn Boundary::rect(
  layer : Int32,
  datatype : Int32,
  x0 : Int32,
  y0 : Int32,
  x1 : Int32,
  y1 : Int32,
) -> Boundary {
  let min_x = if x0 < x1 { x0 } else { x1 }
  let max_x = if x0 > x1 { x0 } else { x1 }
  let min_y = if y0 < y1 { y0 } else { y1 }
  let max_y = if y0 > y1 { y0 } else { y1 }
  {
    layer,
    datatype,
    points: [
      { x: min_x, y: min_y, },
      { x: max_x, y: min_y, },
      { x: max_x, y: max_y, },
      { x: min_x, y: max_y, },
      { x: min_x, y: min_y, },
    ],
    elflags: None,
    plex: None,
    properties: [],
  }
}

///|
/// Polyline path element (`PATH`) supporting `PATHTYPE` 0, 1, 2, and 4.
#derive(Debug, Eq)
pub struct Path {
  layer : Int32
  datatype : Int32
  path_type : Int32
  width : Int32
  bgn_extn : Int32?
  end_extn : Int32?
  points : Array[Point]
  elflags : Int32?
  plex : Int32?
  properties : Array[Property]
}

///|
/// Constructs a `Path` element.
pub fn Path::new(
  layer : Int32,
  datatype : Int32,
  points : Array[Point],
  width~ : Int32 = 0,
  path_type~ : Int32 = 0,
  bgn_extn~ : Int32? = None,
  end_extn~ : Int32? = None,
  elflags~ : Int32? = None,
  plex~ : Int32? = None,
  properties~ : Array[Property] = [],
) -> Path {
  {
    layer,
    datatype,
    path_type,
    width,
    bgn_extn,
    end_extn,
    points,
    elflags,
    plex,
    properties,
  }
}

///|
/// Single structure reference (`SREF`).
#derive(Debug, Eq)
pub struct Sref {
  sname : String
  strans : Strans?
  mag : Double?
  angle : Double?
  origin : Point
  elflags : Int32?
  plex : Int32?
  properties : Array[Property]
}

///|
/// Constructs an `Sref` instance referencing `sname`.
pub fn Sref::new(
  sname : String,
  origin : Point,
  strans~ : Strans? = None,
  mag~ : Double? = None,
  angle~ : Double? = None,
  elflags~ : Int32? = None,
  plex~ : Int32? = None,
  properties~ : Array[Property] = [],
) -> Sref {
  { sname, strans, mag, angle, origin, elflags, plex, properties, }
}

///|
/// Two-dimensional array structure reference (`AREF`).
/// GDSII `XY` contains three points: `[origin, col_end, row_end]`.
#derive(Debug, Eq)
pub struct Aref {
  sname : String
  strans : Strans?
  mag : Double?
  angle : Double?
  cols : Int32
  rows : Int32
  origin : Point
  col_end : Point
  row_end : Point
  elflags : Int32?
  plex : Int32?
  properties : Array[Property]
}

///|
/// Constructs an `Aref` array reference.
pub fn Aref::new(
  sname : String,
  cols : Int32,
  rows : Int32,
  origin : Point,
  col_end : Point,
  row_end : Point,
  strans~ : Strans? = None,
  mag~ : Double? = None,
  angle~ : Double? = None,
  elflags~ : Int32? = None,
  plex~ : Int32? = None,
  properties~ : Array[Property] = [],
) -> Aref {
  {
    sname,
    strans,
    mag,
    angle,
    cols,
    rows,
    origin,
    col_end,
    row_end,
    elflags,
    plex,
    properties,
  }
}

///|
/// Text annotation element (`TEXT`).
#derive(Debug, Eq)
pub struct Text {
  layer : Int32
  texttype : Int32
  presentation : TextPresentation?
  path_type : Int32?
  width : Int32?
  strans : Strans?
  mag : Double?
  angle : Double?
  origin : Point
  text : String
  elflags : Int32?
  plex : Int32?
  properties : Array[Property]
}

///|
/// Constructs a `Text` label element.
pub fn Text::new(
  layer : Int32,
  texttype : Int32,
  origin : Point,
  text : String,
  presentation~ : TextPresentation? = None,
  path_type~ : Int32? = None,
  width~ : Int32? = None,
  strans~ : Strans? = None,
  mag~ : Double? = None,
  angle~ : Double? = None,
  elflags~ : Int32? = None,
  plex~ : Int32? = None,
  properties~ : Array[Property] = [],
) -> Text {
  {
    layer,
    texttype,
    presentation,
    path_type,
    width,
    strans,
    mag,
    angle,
    origin,
    text,
    elflags,
    plex,
    properties,
  }
}

///|
/// Rectangular `BOX` element.
#derive(Debug, Eq)
pub struct Box {
  layer : Int32
  boxtype : Int32
  points : Array[Point]
  elflags : Int32?
  plex : Int32?
  properties : Array[Property]
}

///|
/// Constructs a `Box` element.
pub fn Box::new(
  layer : Int32,
  boxtype : Int32,
  points : Array[Point],
  elflags~ : Int32? = None,
  plex~ : Int32? = None,
  properties~ : Array[Property] = [],
) -> Box {
  { layer, boxtype, points, elflags, plex, properties, }
}

///|
/// Electrical connectivity `NODE` element.
#derive(Debug, Eq)
pub struct Node {
  layer : Int32
  nodetype : Int32
  points : Array[Point]
  elflags : Int32?
  plex : Int32?
  properties : Array[Property]
}

///|
/// Constructs a `Node` element.
pub fn Node::new(
  layer : Int32,
  nodetype : Int32,
  points : Array[Point],
  elflags~ : Int32? = None,
  plex~ : Int32? = None,
  properties~ : Array[Property] = [],
) -> Node {
  { layer, nodetype, points, elflags, plex, properties, }
}

///|
/// Tagged union of all seven Calma GDSII v6.0 layout elements.
#derive(Debug, Eq)
pub(all) enum GdsElement {
  Boundary(Boundary)
  Path(Path)
  Sref(Sref)
  Aref(Aref)
  Text(Text)
  Box(Box)
  Node(Node)
}

///|
/// A GDSII structure (`BGNSTR`..`ENDSTR`), commonly referred to as a layout cell.
#derive(Debug, Eq)
pub struct GdsCell {
  name : String
  creation_time : Timestamp
  mod_time : Timestamp
  elements : Array[GdsElement]
}

///|
/// Creates a `GdsCell` with optional timestamps and initial elements.
pub fn GdsCell::new(
  name : String,
  elements~ : Array[GdsElement] = [],
  creation_time~ : Timestamp = Timestamp::default(),
  mod_time~ : Timestamp = Timestamp::default(),
) -> GdsCell {
  { name, creation_time, mod_time, elements, }
}

///|
/// Top-level GDSII v6.0 library container (`HEADER`..`ENDLIB`).
#derive(Debug, Eq)
pub struct GdsLibrary {
  version : Int32
  name : String
  mod_time : Timestamp
  access_time : Timestamp
  user_unit_per_dbu : Double
  meters_per_dbu : Double
  reflibs : Array[String]
  fonts : Array[String]
  attrtable : String?
  generations : Int32?
  cells : Array[GdsCell]
}

///|
/// Creates a `GdsLibrary` defaulting to GDSII v6.0 (`version = 600`),
/// `1e-3` user units (um) per DBU, and `1e-9` meters (1 nm) per DBU.
///
/// ```mbt check
/// test {
///   let lib = @gdsii.GdsLibrary::new("TOP_LIB")
///   inspect(lib.version, content="600")
///   inspect(lib.name, content="TOP_LIB")
/// }
/// ```
pub fn GdsLibrary::new(
  name : String,
  version~ : Int32 = 600,
  user_unit_per_dbu~ : Double = 0.001,
  meters_per_dbu~ : Double = 1.0e-9,
  mod_time~ : Timestamp = Timestamp::default(),
  access_time~ : Timestamp = Timestamp::default(),
  reflibs~ : Array[String] = [],
  fonts~ : Array[String] = [],
  attrtable~ : String? = None,
  generations~ : Int32? = None,
  cells~ : Array[GdsCell] = [],
) -> GdsLibrary {
  {
    version,
    name,
    mod_time,
    access_time,
    user_unit_per_dbu,
    meters_per_dbu,
    reflibs,
    fonts,
    attrtable,
    generations,
    cells,
  }
}
