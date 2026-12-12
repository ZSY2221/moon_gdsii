///|
/// Result of comparing a layout netlist with its reference circuit.
#derive(Debug, Eq)
pub(all) enum LvsStatus {
  Clean
  Mismatch
  Inconclusive
}

///|
/// Category of a layout-versus-schematic difference.
#derive(Debug, Eq)
pub(all) enum LvsIssueKind {
  DeviceCount
  PortMismatch
  Open
  Short
  Polarity
  ModelMismatch
  Dimension
  Topology
  SearchLimit
}

///|
/// One LVS finding. Dimension values are expressed in metres.
#derive(Debug, Eq)
pub struct LvsIssue {
  kind : LvsIssueKind
  message : String
  layout_device : String?
  schematic_device : String?
  layout_members : Array[String]
  schematic_members : Array[String]
  parameter : String?
  measured : Double?
  expected : Double?
}

///|
/// Structured result of MOS connectivity and parameter comparison.
#derive(Debug, Eq)
pub struct LvsReport {
  status : LvsStatus
  layout_devices : Int32
  schematic_devices : Int32
  issues : Array[LvsIssue]
}

///|
fn lvs_issue(kind : LvsIssueKind, message : String) -> LvsIssue {
  {
    kind,
    message,
    layout_device: None,
    schematic_device: None,
    layout_members: [],
    schematic_members: [],
    parameter: None,
    measured: None,
    expected: None,
  }
}

///|
// One vertex per MOS or net. D and S share one edge role. Each of G and B
// has its own role. Parallel edges retain multiplicity for tied terminals.
priv struct LvsGraph {
  devices : Array[SpiceMos]
  anchors : Map[String, Int32]
  adjacency : Array[Array[(Int32, Int32)]]
  edge_counts : Map[(Int32, Int32, Int32), Int32]
  seeds : Array[String]
}

///|
fn lvs_graph(
  circuit : SpiceSubcircuit,
  include_bulk~ : Bool = true,
) -> LvsGraph raise GdsError {
  let count = circuit.devices.length()
  let anchors : Map[String, Int32] = Map([])
  let nets : Map[String, Int32] = Map([])
  let adjacency : Array[Array[(Int32, Int32)]] = Array::makei(count, fn(_) {
    []
  })
  let terminal_names : Array[Array[String]] = Array::makei(count, fn(_) { [] })
  let edge_counts : Map[(Int32, Int32, Int32), Int32] = Map([])
  fn node(name : String) -> Int32 raise GdsError {
    let key = name.to_upper()
    if key.is_empty() {
      raise GdsError::InvalidGeometry("LVS requires nonempty node names")
    }
    match nets.get(key) {
      Some(id) => id
      None => {
        let id = adjacency.length()
        nets[key] = id
        adjacency.push([])
        terminal_names.push([])
        id
      }
    }
  }
  if circuit.ports.length() != circuit.port_nodes.length() {
    raise GdsError::InvalidGeometry(
      "LVS port names and their node mappings have different sizes",
    )
  }
  for i, pin in circuit.ports {
    let key = pin.to_upper()
    if key.is_empty() || anchors.contains(key) {
      raise GdsError::InvalidGeometry(
        "LVS port names must be nonempty and unique",
      )
    }
    let id = node(circuit.port_nodes[i])
    anchors[key] = id
    terminal_names[id].push(key)
  }
  let device_names : Map[String, Bool] = Map([])
  for i, device in circuit.devices {
    let name = device.name.to_upper()
    if name.is_empty() ||
      device_names.contains(name) ||
      device.model.is_empty() ||
      !device.width_m.is_finite() ||
      !device.length_m.is_finite() ||
      device.width_m <= 0.0 ||
      device.length_m <= 0.0 {
      raise GdsError::InvalidGeometry(
        "LVS requires unique MOS names, models and finite positive W/L",
      )
    }
    device_names[name] = true
    for
      (role, terminal) in [
        (0, device.drain),
        (0, device.source),
        (1, device.gate),
        (2, device.bulk),
      ] {
      if role == 2 && !include_bulk {
        continue
      }
      let id = node(terminal)
      adjacency[i].push((role, id))
      adjacency[id].push((role, i))
      let out = (i, role, id)
      let inc = (id, role, i)
      let multiplicity = edge_counts.get(out).unwrap_or(0) + 1
      edge_counts[out] = multiplicity
      edge_counts[inc] = multiplicity
    }
  }
  if nets.get("0") is Some(ground) {
    terminal_names[ground].push("")
  }
  let seeds = terminal_names.mapi(fn(i, pins) {
    if i < count {
      "M"
    } else {
      pins.sort()
      let seed = StringBuilder()
      seed.write_string("N")
      for pin in pins {
        seed.write_string(pin.length().to_string() + ":" + pin)
      }
      seed.to_string()
    }
  })
  { devices: circuit.devices, anchors, adjacency, edge_counts, seeds, }
}

///|
fn lvs_color(intern : Map[String, Int32], key : String) -> Int32 {
  match intern.get(key) {
    Some(existing) => existing
    None => {
      let new = intern.length()
      intern[key] = new
      new
    }
  }
}

///|
fn lvs_refined_colors(
  graph : LvsGraph,
  previous : Array[Int32],
  intern : Map[String, Int32],
) -> Array[Int32] {
  graph.adjacency.mapi(fn(vertex, adjacent) {
    let neighbors = adjacent.map(fn(edge) { (edge.0, previous[edge.1]) })
    neighbors.sort_by(fn(a, b) {
      if a.0 == b.0 {
        a.1.compare(b.1)
      } else {
        a.0.compare(b.0)
      }
    })
    let stamp = StringBuilder()
    stamp.write_string(previous[vertex].to_string())
    for (role, color) in neighbors {
      stamp.write_string("/" + role.to_string() + ":" + color.to_string())
    }
    lvs_color(intern, stamp.to_string())
  })
}

///|
fn lvs_balanced(a : Array[Int32], b : Array[Int32], classes : Int32) -> Bool {
  let balance = Array::make(classes, 0)
  for color in a {
    balance[color] += 1
  }
  for color in b {
    balance[color] -= 1
  }
  balance.all(fn(value) { value == 0 })
}

///|
// Joint color refinement is only a filter. Exact edge checks below certify
// the mapping even for graphs that have identical refinement signatures.
fn lvs_refine(
  a : LvsGraph,
  b : LvsGraph,
) -> (Array[Int32], Array[Int32], Int32)? {
  let intern : Map[String, Int32] = Map([])
  let mut ca = a.seeds.map(fn(label) { lvs_color(intern, label) })
  let mut cb = b.seeds.map(fn(label) { lvs_color(intern, label) })
  let mut classes = intern.length()
  if !lvs_balanced(ca, cb, classes) {
    return None
  }
  for iteration = 0; iteration < 64; iteration = iteration + 1 {
    intern.clear()
    ca = lvs_refined_colors(a, ca, intern)
    cb = lvs_refined_colors(b, cb, intern)
    let next = intern.length()
    if !lvs_balanced(ca, cb, next) {
      return None
    }
    if next == classes {
      return Some((ca, cb, next))
    }
    classes = next
  }
  Some((ca, cb, classes))
}

///|
fn lvs_edges_match(
  a : LvsGraph,
  b : LvsGraph,
  x : Int32,
  y : Int32,
  mapping : Array[Int32],
) -> Bool {
  for (role, other) in a.adjacency[x] {
    let assigned = mapping[other]
    if assigned >= 0 &&
      a.edge_counts[(x, role, other)] !=
      b.edge_counts.get((y, role, assigned)).unwrap_or(0) {
      return false
    }
  }
  true
}

///|
priv enum LvsSearch {
  LvsFound(Array[Int32])
  LvsNoMapping
  LvsBudgetReached
}

///|
fn lvs_search(
  a : LvsGraph,
  b : LvsGraph,
  ca : Array[Int32],
  cb : Array[Int32],
  classes : Int32,
  allowed : (SpiceMos, SpiceMos) -> Bool,
) -> LvsSearch {
  let groups : Array[Array[Int32]] = Array::makei(classes, fn(_) { [] })
  for id, color in cb {
    groups[color].push(id)
  }
  let order = Array::makei(ca.length(), fn(i) { i })
  order.sort_by(fn(x, y) {
    let cx = groups[ca[x]].length()
    let cy = groups[ca[y]].length()
    if cx != cy {
      cx.compare(cy)
    } else {
      let ax = a.adjacency[x].length()
      let ay = a.adjacency[y].length()
      if ax != ay {
        ay.compare(ax)
      } else {
        x.compare(y)
      }
    }
  })
  let maps = Array::make(ca.length(), -1)
  let inverse = Array::make(cb.length(), -1)
  let cursors = Array::make(order.length(), 0)
  let mut depth = 0
  let mut steps = 0
  while depth >= 0 && depth < order.length() {
    let x = order[depth]
    let group = groups[ca[x]]
    let at = cursors[depth]
    if at >= group.length() {
      cursors[depth] = 0
      depth -= 1
      if depth >= 0 {
        let previous = order[depth]
        inverse[maps[previous]] = -1
        maps[previous] = -1
      }
      continue
    }
    let y = group[at]
    cursors[depth] += 1
    steps += 1
    if steps > 250_000 {
      return LvsBudgetReached
    }
    if inverse[y] >= 0 {
      continue
    }
    if x < a.devices.length() && !allowed(a.devices[x], b.devices[y]) {
      continue
    }
    if lvs_edges_match(a, b, x, y, maps) && lvs_edges_match(b, a, y, x, inverse) {
      maps[x] = y
      inverse[y] = x
      depth += 1
    }
  }
  if depth == order.length() {
    LvsFound(maps)
  } else {
    LvsNoMapping
  }
}

///|
fn lvs_mos_polarity(model : String) -> Int32 {
  if model == "NMOS" || model == "NCH" || model.contains("NFET") {
    1
  } else if model == "PMOS" || model == "PCH" || model.contains("PFET") {
    -1
  } else {
    0
  }
}

///|
fn lvs_same_model(a : SpiceMos, b : SpiceMos) -> Bool {
  a.model.to_upper() == b.model.to_upper()
}

///|
fn lvs_model_issue(x : SpiceMos, y : SpiceMos) -> LvsIssue {
  let actual = lvs_mos_polarity(x.model.to_upper())
  let expected = lvs_mos_polarity(y.model.to_upper())
  let kind = if actual * expected == -1 { Polarity } else { ModelMismatch }
  {
    ..lvs_issue(kind, "Expected MOS model " + y.model + ", found " + x.model),
    layout_device: Some(x.name),
    schematic_device: Some(y.name),
  }
}

///|
/// Infer model differences from D/G/S when swapped polarity also changes a
/// layout's declared body tie. Full four-terminal connectivity remains a
/// separate requirement for a clean comparison.
fn lvs_diagnose_models(
  layout : SpiceSubcircuit,
  schematic : SpiceSubcircuit,
  issues : Array[LvsIssue],
) -> Unit raise GdsError {
  let a = lvs_graph(layout, include_bulk=false)
  let b = lvs_graph(schematic, include_bulk=false)
  guard lvs_refine(a, b) is Some((ca, cb, classes)) else { return }
  if lvs_search(a, b, ca, cb, classes, lvs_same_model) is LvsNoMapping &&
    lvs_search(a, b, ca, cb, classes, fn(_, _) { true }) is LvsFound(mapping) {
    for i, x in a.devices {
      let y = b.devices[mapping[i]]
      if !lvs_same_model(x, y) {
        issues.push(lvs_model_issue(x, y))
      }
    }
  }
}

///|
fn lvs_port_issues(
  a : LvsGraph,
  b : LvsGraph,
  issues : Array[LvsIssue],
) -> Unit {
  let by_layout : Map[Int32, (Int32, String)] = Map([])
  let by_schematic : Map[Int32, (Int32, String)] = Map([])
  for pin, actual in a.anchors {
    guard b.anchors.get(pin) is Some(expected) else {
      issues.push(lvs_issue(PortMismatch, "Unexpected layout port " + pin))
      continue
    }
    if a.adjacency[actual].is_empty() && !b.adjacency[expected].is_empty() {
      issues.push(
        lvs_issue(Open, "Layout port has no connected MOS terminals: " + pin),
      )
    }
    match by_layout.get(actual) {
      Some((other, label)) if other != expected =>
        issues.push(
          lvs_issue(
            Short,
            "Layout shorts distinct reference ports " + label + " and " + pin,
          ),
        )
      None => by_layout[actual] = (expected, pin)
      _ => ()
    }
    match by_schematic.get(expected) {
      Some((other, label)) if other != actual =>
        issues.push(
          lvs_issue(
            Open,
            "Layout separates reference ports " + label + " and " + pin,
          ),
        )
      None => by_schematic[expected] = (actual, pin)
      _ => ()
    }
  }
  for pin, _ in b.anchors {
    if !a.anchors.contains(pin) {
      issues.push(lvs_issue(PortMismatch, "Missing layout port " + pin))
    }
  }
}

///|
/// Controls equivalences applied before exact MOS graph comparison.
#derive(Debug, Eq)
pub struct LvsOptions {
  merge_parallel_mos : Bool
}

///|
/// Enables parallel MOS width folding by default.
pub fn LvsOptions::new(merge_parallel_mos~ : Bool = true) -> LvsOptions {
  { merge_parallel_mos, }
}

///|
// A positive finite channel length, rounded to twelve significant digits.
// Keep the decade separate so extreme exponents cannot overflow a fixed grid.
fn lvs_length_key(length : Double) -> (Int32, Int64) {
  let mut v = length
  let mut decade = 0
  while v < 1.0 {
    v *= 10.0
    decade -= 1
  }
  while v >= 10.0 {
    v /= 10.0
    decade += 1
  }
  let digits = (v * 1.0e11).round().to_int64()
  if digits == 1000000000000L {
    (decade + 1, 100000000000L)
  } else {
    (decade, digits)
  }
}

///|
fn lvs_fold_parallel(
  circuit : SpiceSubcircuit,
  members : Map[String, Array[String]],
) -> SpiceSubcircuit raise GdsError {
  let names : Map[String, Bool] = Map([])
  let groups : Map[
    ((String, String), (String, String, String, (Int32, Int64))),
    Int32,
  ] = Map([])
  let devices : Array[SpiceMos] = []
  for mos in circuit.devices {
    let name = mos.name.to_upper()
    let d = mos.drain.to_upper()
    let s = mos.source.to_upper()
    if name.is_empty() ||
      names.contains(name) ||
      mos.model.is_empty() ||
      !mos.width_m.is_finite() ||
      !mos.length_m.is_finite() ||
      mos.width_m <= 0.0 ||
      mos.length_m <= 0.0 {
      raise GdsError::InvalidGeometry(
        "LVS requires unique MOS names, models and finite positive W/L",
      )
    }
    if d.is_empty() ||
      s.is_empty() ||
      mos.gate.is_empty() ||
      mos.bulk.is_empty() {
      raise GdsError::InvalidGeometry("LVS requires nonempty node names")
    }
    names[name] = true
    let terminals = if d <= s { (d, s) } else { (s, d) }
    let key = (
      terminals,
      (
        mos.gate.to_upper(),
        mos.bulk.to_upper(),
        mos.model.to_upper(),
        lvs_length_key(mos.length_m),
      ),
    )
    match groups.get(key) {
      Some(index) => {
        let first = devices[index]
        let width = first.width_m + mos.width_m
        if !width.is_finite() {
          raise GdsError::InvalidGeometry(
            "Combined parallel MOS width is not finite",
          )
        }
        match members.get(first.name) {
          Some(paths) => paths.push(mos.name)
          None => members[first.name] = [first.name, mos.name]
        }
        devices[index] = { ..first, width_m: width, }
      }
      None => {
        groups[key] = devices.length()
        devices.push(mos)
      }
    }
  }
  { ..circuit, devices, }
}

///|
/// Compares flat four-terminal MOS netlists. Ports and node 0 are anchored by
/// name, internal node and instance names are ignored, and D/S may swap.
/// Dimensions match within absolute tolerance plus relative tolerance times
/// the reference value. By default parallel MOS devices with equal model,
/// length, gate and bulk are folded to total width. Counts describe the
/// folded circuit. Topology is certified by an exact, bounded search.
pub fn lvs_compare(
  layout : SpiceSubcircuit,
  schematic : SpiceSubcircuit,
  relative_tolerance~ : Double = 0.01,
  absolute_tolerance_m~ : Double = 1.0e-12,
  options~ : LvsOptions = LvsOptions::new(),
) -> LvsReport raise GdsError {
  if !relative_tolerance.is_finite() ||
    !absolute_tolerance_m.is_finite() ||
    relative_tolerance < 0.0 ||
    absolute_tolerance_m < 0.0 {
    raise GdsError::InvalidGeometry(
      "LVS tolerances must be finite and nonnegative",
    )
  }
  let raw_layout_devices = layout.devices.length()
  let raw_schematic_devices = schematic.devices.length()
  let within_budget = raw_layout_devices <= 16_384 &&
    raw_schematic_devices <= 16_384 &&
    layout.ports.length() <= 16_384 &&
    schematic.ports.length() <= 16_384
  let layout_groups : Map[String, Array[String]] = Map([])
  let schematic_groups : Map[String, Array[String]] = Map([])
  let (layout, schematic) = if within_budget && options.merge_parallel_mos {
    (
      lvs_fold_parallel(layout, layout_groups),
      lvs_fold_parallel(schematic, schematic_groups),
    )
  } else {
    (layout, schematic)
  }
  let layout_devices = layout.devices.length()
  let schematic_devices = schematic.devices.length()
  let issues : Array[LvsIssue] = []
  fn paths(
    groups : Map[String, Array[String]],
    device : String?,
  ) -> Array[String] {
    match device {
      None => []
      Some(name) => groups.get(name).unwrap_or([name])
    }
  }
  fn report(status : LvsStatus) -> LvsReport {
    for i, issue in issues {
      issues[i] = {
        ..issue,
        layout_members: paths(layout_groups, issue.layout_device),
        schematic_members: paths(schematic_groups, issue.schematic_device),
      }
    }
    { status, layout_devices, schematic_devices, issues, }
  }
  fn limited() -> LvsReport {
    issues.push(
      lvs_issue(
        SearchLimit,
        "LVS comparison exceeded its device or search budget",
      ),
    )
    report(Inconclusive)
  }
  if !within_budget {
    return limited()
  }
  let a = lvs_graph(layout)
  let b = lvs_graph(schematic)
  lvs_port_issues(a, b, issues)
  if layout_devices != schematic_devices {
    issues.push({
      ..lvs_issue(
        DeviceCount,
        "Layout and schematic contain different MOS counts",
      ),
      measured: Some(layout_devices.to_double()),
      expected: Some(schematic_devices.to_double()),
    })
  }
  if !issues.is_empty() {
    return report(Mismatch)
  }
  fn disconnected() -> LvsReport raise GdsError {
    let actual = a.adjacency.length() - layout_devices
    let expected = b.adjacency.length() - schematic_devices
    if actual != expected {
      let (kind, message) = if actual > expected {
        (
          Open,
          "Layout has more nets with the same number of MOS terminals; a split net is suspected",
        )
      } else {
        (
          Short,
          "Layout has fewer nets with the same number of MOS terminals; a merged net is suspected",
        )
      }
      issues.push({
        ..lvs_issue(kind, message),
        measured: Some(actual.to_double()),
        expected: Some(expected.to_double()),
      })
    }
    issues.push(
      lvs_issue(Topology, "MOS terminal adjacency does not match the schematic"),
    )
    if actual == expected {
      lvs_diagnose_models(layout, schematic, issues)
    }
    report(Mismatch)
  }
  guard lvs_refine(a, b) is Some((ca, cb, classes)) else {
    return disconnected()
  }
  fn close(actual : Double, expected : Double) -> Bool {
    (actual - expected).abs() <=
    absolute_tolerance_m + relative_tolerance * expected
  }
  match
    lvs_search(a, b, ca, cb, classes, fn(x, y) {
      lvs_same_model(x, y) &&
      close(x.width_m, y.width_m) &&
      close(x.length_m, y.length_m)
    }) {
    LvsFound(_) => return report(Clean)
    LvsBudgetReached => return limited()
    LvsNoMapping => ()
  }
  let match_models = lvs_search(a, b, ca, cb, classes, lvs_same_model)
  let selected = match match_models {
    LvsNoMapping => lvs_search(a, b, ca, cb, classes, fn(_, _) { true })
    _ => match_models
  }
  guard selected is LvsFound(mapping) else {
    return if selected is LvsBudgetReached { limited() } else { disconnected() }
  }
  for i, x in a.devices {
    let y = b.devices[mapping[i]]
    if !lvs_same_model(x, y) {
      issues.push(lvs_model_issue(x, y))
    }
    for
      (parameter, actual, expected) in [
        ("W", x.width_m, y.width_m),
        ("L", x.length_m, y.length_m),
      ] {
      if !close(actual, expected) {
        issues.push({
          ..lvs_issue(
            Dimension,
            parameter + " is outside the reference tolerance",
          ),
          layout_device: Some(x.name),
          schematic_device: Some(y.name),
          parameter: Some(parameter),
          measured: Some(actual),
          expected: Some(expected),
        })
      }
    }
  }
  report(Mismatch)
}
