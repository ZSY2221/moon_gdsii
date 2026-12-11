///|
/// A four-terminal MOS instance. Width and length are in metres.
#derive(Debug, Eq)
pub struct SpiceMos {
  name : String
  drain : String
  gate : String
  source : String
  bulk : String
  model : String
  width_m : Double
  length_m : Double
}

///|
/// Constructs a four-terminal MOS instance.
pub fn SpiceMos::new(
  name : String,
  drain : String,
  gate : String,
  source : String,
  bulk : String,
  model : String,
  width_m : Double,
  length_m : Double,
) -> SpiceMos {
  { name, drain, gate, source, bulk, model, width_m, length_m, }
}

///|
/// A flat MOS subcircuit in declaration order. Each port name is paired with
/// its electrical node in port_nodes. A layout short can map distinct port
/// names to one node.
#derive(Debug, Eq)
pub struct SpiceSubcircuit {
  name : String
  ports : Array[String]
  port_nodes : Array[String]
  devices : Array[SpiceMos]
}

///|
/// Constructs a subcircuit. When port_nodes is omitted, each port uses its name
/// as its node.
pub fn SpiceSubcircuit::new(
  name : String,
  ports : Array[String],
  devices : Array[SpiceMos],
  port_nodes~ : Array[String]? = None,
) -> SpiceSubcircuit {
  let nodes = match port_nodes {
    Some(nodes) => nodes
    None => ports.copy()
  }
  { name, ports, port_nodes: nodes, devices, }
}

///|
fn spice_parse_error(line : Int32, detail : String) -> GdsError {
  let prefix = if line > 0 { "SPICE line " + line.to_string() } else { "SPICE" }
  GdsError::InvalidGeometry(prefix + ": " + detail)
}

///|
fn spice_symbol(name : String) -> Bool {
  !name.is_empty() &&
  name
  .iter()
  .all(fn(c) {
    c.is_ascii_alphabetic() ||
    c.is_ascii_digit() ||
    c == '_' ||
    c == '.' ||
    c == ':' ||
    c == '-' ||
    c == '!' ||
    c == '[' ||
    c == ']' ||
    c == '/'
  })
}

///|
fn spice_line_tokens(line : StringView) -> Array[String] {
  let tokens : Array[String] = []
  let token = StringBuilder()
  for c in line.iter() {
    if c == '$' || c == ';' {
      break
    }
    if c.is_ascii_whitespace() || c == '=' {
      let value = token.to_string()
      if !value.is_empty() {
        tokens.push(value)
        token.reset()
      }
      if c == '=' {
        tokens.push("=")
      }
    } else {
      token.write_char(c)
    }
  }
  let tail = token.to_string()
  if !tail.is_empty() {
    tokens.push(tail)
  }
  tokens
}

///|
fn spice_statements(
  text : String,
) -> Array[(Int32, Array[String])] raise GdsError {
  let statements : Array[(Int32, Array[String])] = []
  let mut line = 0
  for raw in text.split("\n") {
    line = line + 1
    let body = raw.trim()
    if body.is_empty() || body.has_prefix("*") {
      continue
    }
    match body.strip_prefix("+") {
      Some(continuation) => {
        guard statements.last() is Some((_, preceding)) else {
          raise spice_parse_error(
            line, "Continuation without a preceding statement",
          )
        }
        for token in spice_line_tokens(continuation) {
          preceding.push(token)
        }
      }
      None => {
        let tokens = spice_line_tokens(body)
        if !tokens.is_empty() {
          statements.push((line, tokens))
        }
      }
    }
  }
  statements
}

///|
priv struct SpiceSection {
  begin : Int32
  end : Int32
}

///|
fn spice_section(
  statements : Array[(Int32, Array[String])],
  cell : String?,
) -> SpiceSection raise GdsError {
  let sections : Map[String, SpiceSection] = Map([])
  let mut begin = -1
  let mut name = ""
  for i, (line, tokens) in statements {
    match tokens[0].to_upper() {
      ".SUBCKT" => {
        if begin >= 0 {
          raise spice_parse_error(
            line, "Nested .SUBCKT declarations are unsupported",
          )
        }
        guard tokens.get(1) is Some(candidate) && spice_symbol(candidate) else {
          raise spice_parse_error(line, "Expected .SUBCKT name")
        }
        name = candidate.to_upper()
        if sections.contains(name) {
          raise spice_parse_error(line, "Duplicate .SUBCKT " + candidate)
        }
        begin = i
      }
      ".ENDS" => {
        if begin < 0 {
          raise spice_parse_error(line, ".ENDS without a matching .SUBCKT")
        }
        if tokens.length() > 2 ||
          (tokens.length() == 2 && tokens[1].to_upper() != name) {
          raise spice_parse_error(line, ".ENDS does not match .SUBCKT " + name)
        }
        sections[name] = { begin, end: i, }
        begin = -1
      }
      _ => ()
    }
  }
  if begin >= 0 {
    raise spice_parse_error(statements[begin].0, "Missing .ENDS for " + name)
  }
  match cell {
    Some(name) =>
      match sections.get(name.to_upper()) {
        Some(section) => section
        None => raise spice_parse_error(0, "No .SUBCKT named " + name)
      }
    None => {
      if sections.is_empty() {
        raise spice_parse_error(0, "No .SUBCKT found")
      }
      if sections.length() != 1 {
        raise spice_parse_error(
          0, "Multiple .SUBCKT declarations require an explicit cell",
        )
      }
      sections[name]
    }
  }
}

///|
let spice_unit_scales : Array[(String, Double)] = [
  ("MEG", 1.0e6),
  ("MIL", 25.4e-6),
  ("UM", 1.0e-6),
  ("NM", 1.0e-9),
  ("MM", 1.0e-3),
  ("PM", 1.0e-12),
  ("T", 1.0e12),
  ("G", 1.0e9),
  ("K", 1.0e3),
  ("M", 1.0e-3),
  ("U", 1.0e-6),
  ("N", 1.0e-9),
  ("P", 1.0e-12),
  ("F", 1.0e-15),
]

///|
fn spice_dimension(text : String, line : Int32) -> Double raise GdsError {
  let normalized = text.to_upper()
  let (numeric, scale) = for (suffix, scale) in spice_unit_scales {
    if normalized.strip_suffix(suffix) is Some(numeric) {
      break (numeric, scale)
    }
  } nobreak {
    (normalized[:], 1.0)
  }
  // Accept decimal mantissas and E notation. Exclude prefixed bases, special
  // values, and symbolic simulator expressions.
  if numeric.is_empty() ||
    !numeric
    .iter()
    .all(fn(c) {
      c.is_ascii_digit() || c == '.' || c == '+' || c == '-' || c == 'E'
    }) {
    raise spice_parse_error(line, "Invalid MOS dimension " + text)
  }
  let value = (@string.parse_double(numeric) * scale) catch {
    _ => raise spice_parse_error(line, "Invalid MOS dimension " + text)
  }
  if value <= 0.0 || !value.is_finite() {
    raise spice_parse_error(line, "MOS dimensions must be positive and finite")
  }
  value
}

///|
fn parse_spice_mos(
  tokens : Array[String],
  line : Int32,
) -> SpiceMos raise GdsError {
  if tokens.length() < 6 || !tokens[0].to_upper().has_prefix("M") {
    raise spice_parse_error(line, "Expected a four-terminal MOS instance")
  }
  for i = 0; i < 6; i = i + 1 {
    if !spice_symbol(tokens[i]) {
      raise spice_parse_error(line, "Invalid MOS identifier " + tokens[i])
    }
  }
  let mut width = None
  let mut length = None
  for i = 6; i < tokens.length(); i = i + 3 {
    if i + 2 >= tokens.length() || tokens[i + 1] != "=" {
      raise spice_parse_error(line, "Expected MOS parameter assignment")
    }
    match tokens[i].to_upper() {
      "W" if width is None => width = Some(spice_dimension(tokens[i + 2], line))
      "L" if length is None =>
        length = Some(spice_dimension(tokens[i + 2], line))
      _ =>
        raise spice_parse_error(
          line,
          "Repeated or unsupported MOS parameter " + tokens[i],
        )
    }
  }
  guard width is Some(w) && length is Some(l) else {
    raise spice_parse_error(line, "MOS instance requires both W and L")
  }
  SpiceMos::new(
    tokens[0],
    tokens[1],
    tokens[2],
    tokens[3],
    tokens[4],
    tokens[5],
    w,
    l,
  )
}

///|
/// Parses one flat SPICE .SUBCKT containing four-terminal MOS instances with
/// numeric W and L assignments. Widths and lengths are converted to metres.
/// Supports engineering suffixes, decimal exponents, SPICE comments and
/// continuations. Select cell by name when the file has multiple subcircuits.
/// Model names are kept as identities. Statements outside the selected
/// subcircuit and simulator directives are not evaluated.
pub fn parse_spice_subckt(
  text : String,
  cell~ : String? = None,
) -> SpiceSubcircuit raise GdsError {
  let statements = spice_statements(text)
  let section = spice_section(statements, cell)
  let (line, header) = statements[section.begin]
  let ports = header[2:].to_owned()
  let seen_ports : Map[String, Bool] = Map([])
  for port in ports {
    let key = port.to_upper()
    if port == "0" || !spice_symbol(port) || seen_ports.contains(key) {
      raise spice_parse_error(line, "Invalid or repeated port " + port)
    }
    seen_ports[key] = true
  }
  let devices : Array[SpiceMos] = []
  let seen_devices : Map[String, Bool] = Map([])
  for i = section.begin + 1; i < section.end; i = i + 1 {
    let (line, tokens) = statements[i]
    let device = parse_spice_mos(tokens, line)
    let key = device.name.to_upper()
    if seen_devices.contains(key) {
      raise spice_parse_error(line, "Duplicate MOS instance " + device.name)
    }
    seen_devices[key] = true
    devices.push(device)
  }
  SpiceSubcircuit::new(header[1], ports, devices)
}
