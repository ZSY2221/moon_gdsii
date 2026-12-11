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
  parent : Int32
  line : Int32
  name : String
  ports : Array[String]
  children : Map[String, Int32]
  body : Array[(Int32, Array[String])]
}

///|
fn spice_sections(
  statements : Array[(Int32, Array[String])],
) -> Array[SpiceSection] raise GdsError {
  let sections = [
    { parent: -1, line: 0, name: "", ports: [], children: Map([]), body: [], },
  ]
  let mut active = 0
  for (line, tokens) in statements {
    let scope = sections[active]
    match tokens[0].to_upper() {
      ".SUBCKT" => {
        guard tokens.get(1) is Some(name) && spice_symbol(name) else {
          raise spice_parse_error(line, "Expected .SUBCKT name")
        }
        let key = name.to_upper()
        if scope.children.contains(key) {
          raise spice_parse_error(line, "Duplicate .SUBCKT " + name)
        }
        let index = sections.length()
        scope.children[key] = index
        sections.push({
          parent: active,
          line,
          name,
          ports: tokens[2:].to_owned(),
          children: Map([]),
          body: [],
        })
        active = index
      }
      ".ENDS" => {
        if active == 0 {
          raise spice_parse_error(line, ".ENDS without a matching .SUBCKT")
        }
        if tokens.length() > 2 ||
          (
            tokens.length() == 2 &&
            tokens[1].to_upper() != scope.name.to_upper()
          ) {
          raise spice_parse_error(
            line,
            ".ENDS does not match .SUBCKT " + scope.name,
          )
        }
        active = scope.parent
      }
      _ => if active != 0 { scope.body.push((line, tokens)) }
    }
  }
  if active != 0 {
    let scope = sections[active]
    raise spice_parse_error(scope.line, "Missing .ENDS for " + scope.name)
  }
  sections
}

///|
priv enum SpiceElement {
  Mos(SpiceMos)
  Instance(Int32, String, Int32, Array[String])
}

///|
fn spice_elements(
  sections : Array[SpiceSection],
  id : Int32,
) -> Array[SpiceElement] raise GdsError {
  let section = sections[id]
  let seen_ports : Map[String, Bool] = Map([])
  for port in section.ports {
    let key = port.to_upper()
    if port == "0" || !spice_symbol(port) || seen_ports.contains(key) {
      raise spice_parse_error(section.line, "Invalid or repeated port " + port)
    }
    seen_ports[key] = true
  }
  let seen_devices : Map[String, Bool] = Map([])
  let devices : Array[SpiceElement] = []
  for (line, tokens) in section.body {
    let name = tokens[0]
    let key = name.to_upper()
    if seen_devices.contains(key) {
      raise spice_parse_error(line, "Duplicate SPICE instance " + name)
    }
    seen_devices[key] = true
    if !key.has_prefix("X") {
      devices.push(Mos(parse_spice_mos(tokens, line)))
      continue
    }
    if tokens.length() < 2 || !tokens.all(spice_symbol) {
      raise spice_parse_error(
        line, "Expected X instance, nodes and .SUBCKT name",
      )
    }
    let target = tokens[tokens.length() - 1]
    let target_key = target.to_upper()
    let child = for scope = id; scope >= 0; scope = sections[scope].parent {
      if sections[scope].children.get(target_key) is Some(child) {
        break child
      }
    } nobreak {
      raise spice_parse_error(
        line,
        "Unknown .SUBCKT " + target + " called by " + name,
      )
    }
    let pins = tokens[1:tokens.length() - 1].to_owned()
    if pins.length() != sections[child].ports.length() {
      raise spice_parse_error(
        line,
        "Wrong port count for " + name + " calling " + target,
      )
    }
    devices.push(Instance(line, name, child, pins))
  }
  devices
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
// A slash inside an input symbol must stay distinct from a hierarchy separator.
fn spice_segment(name : String) -> String {
  name.replace_all(old="/", new="%2F")
}

///|
/// Parses and flattens a MOS SPICE subcircuit. X calls bind ordered ports,
/// resolve nested definitions in lexical scope and prefix local names with
/// the instance path. Node 0 stays global. MOS W and L are numeric and the
/// result uses metres. Select a top-level cell by name when the deck has
/// multiple top-level definitions.
pub fn parse_spice_subckt(
  text : String,
  cell~ : String? = None,
) -> SpiceSubcircuit raise GdsError {
  let sections = spice_sections(spice_statements(text))
  let roots = sections[0].children
  let root = match cell {
    Some(name) => {
      guard roots.get(name.to_upper()) is Some(root) else {
        raise spice_parse_error(0, "No .SUBCKT named " + name)
      }
      root
    }
    None => {
      if roots.is_empty() {
        raise spice_parse_error(0, "No .SUBCKT found")
      }
      if roots.length() != 1 {
        raise spice_parse_error(
          0, "Multiple .SUBCKT declarations require an explicit cell",
        )
      }
      for _, root in roots {
        break root
      } nobreak {
        abort("Expected one SPICE root")
      }
    }
  }
  let devices : Array[SpiceMos] = []
  let cache : Map[Int32, Array[SpiceElement]] = Map([])
  let root_elements = spice_elements(sections, root)
  cache[root] = root_elements
  let hierarchical = root_elements.any(fn(element) {
    element is Instance(_, _, _, _)
  })
  let active : Map[Int32, Bool] = Map([])
  let mut expanded = 0
  fn visit(
    id : Int32,
    path : String,
    bindings : Map[String, String],
    line : Int32,
  ) -> Unit raise GdsError {
    if active.contains(id) {
      raise spice_parse_error(line, "Cyclic .SUBCKT call at " + path)
    }
    if active.length() >= 256 || expanded >= 100_000 {
      raise spice_parse_error(
        line, "SPICE hierarchy expansion exceeds depth or instance budget",
      )
    }
    expanded += 1
    active[id] = true
    let elements = match cache.get(id) {
      Some(elements) => elements
      None => {
        let elements = spice_elements(sections, id)
        cache[id] = elements
        elements
      }
    }
    fn scoped(name : String) -> String {
      if !hierarchical {
        name
      } else if path.is_empty() {
        spice_segment(name)
      } else {
        path + "/" + spice_segment(name)
      }
    }
    fn resolve(name : String) -> String {
      if name == "0" {
        return "0"
      }
      bindings.get(name.to_upper()).unwrap_or(scoped(name))
    }
    for element in elements {
      match element {
        Mos(mos) => {
          if devices.length() >= 100_000 {
            raise spice_parse_error(
              line, "SPICE expansion exceeds 100000 MOS devices",
            )
          }
          devices.push({
            ..mos,
            name: scoped(mos.name),
            drain: resolve(mos.drain),
            gate: resolve(mos.gate),
            source: resolve(mos.source),
            bulk: resolve(mos.bulk),
          })
        }
        Instance(line, name, child, pins) => {
          let child_bindings : Map[String, String] = Map([])
          for i, port in sections[child].ports {
            child_bindings[port.to_upper()] = resolve(pins[i])
          }
          visit(child, scoped(name), child_bindings, line)
        }
      }
    }
    active.remove(id)
  }
  visit(root, "", Map([]), sections[root].line)
  let top = sections[root]
  let port_nodes = if hierarchical {
    top.ports.map(spice_segment)
  } else {
    top.ports.copy()
  }
  SpiceSubcircuit::new(
    top.name,
    top.ports,
    devices,
    port_nodes=Some(port_nodes),
  )
}
