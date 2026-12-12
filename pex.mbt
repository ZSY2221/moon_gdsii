///|
/// Per-layer process coefficients in ohms, femtofarads/µm² and femtofarads/µm.
/// Contact resistance is applied per cut on layers declared in the stack.
#derive(Debug, Eq)
pub struct PexLayerRule {
  layer : Int32
  datatype : Int32
  sheet_ohm : Double
  area_ff_per_um2 : Double
  fringe_ff_per_um : Double
  via_ohm : Double
}

///|
/// Creates one process table entry. Coefficients default to zero.
pub fn PexLayerRule::new(
  layer : Int32,
  datatype : Int32,
  sheet_ohm~ : Double = 0.0,
  area_ff_per_um2~ : Double = 0.0,
  fringe_ff_per_um~ : Double = 0.0,
  via_ohm~ : Double = 0.0,
) -> PexLayerRule {
  { layer, datatype, sheet_ohm, area_ff_per_um2, fringe_ff_per_um, via_ohm, }
}

///|
/// Illustrative coefficients for the default CMOS stack.
pub fn default_cmos_pex_rules() -> Array[PexLayerRule] {
  [
    PexLayerRule::new(
      2,
      0,
      sheet_ohm=25.0,
      area_ff_per_um2=0.3,
      fringe_ff_per_um=0.06,
    ),
    PexLayerRule::new(
      3,
      0,
      sheet_ohm=9.0,
      area_ff_per_um2=0.16,
      fringe_ff_per_um=0.05,
    ),
    PexLayerRule::new(6, 0, via_ohm=8.0),
    PexLayerRule::new(
      7,
      0,
      sheet_ohm=0.09,
      area_ff_per_um2=0.1,
      fringe_ff_per_um=0.04,
    ),
    PexLayerRule::new(8, 0, via_ohm=3.0),
    PexLayerRule::new(
      9,
      0,
      sheet_ohm=0.06,
      area_ff_per_um2=0.08,
      fringe_ff_per_um=0.03,
    ),
  ]
}

///|
/// Geometry and parasitic estimates for one layer of a net.
#derive(Debug, Eq, ToJson)
pub struct PexLayer {
  layer : Int32
  datatype : Int32
  length_um : Double
  area_um2 : Double
  perimeter_um : Double
  ground_cap_ff : Double
  series_ohm : Double
  via_count : Int32
  via_ohm : Double
}

///|
/// Net geometry, shunt capacitance and series resistance estimates.
#derive(Debug, Eq, ToJson)
pub struct PexNet {
  id : Int32
  name : String
  ports : Array[String]
  layers : Array[PexLayer]
  length_um : Double
  area_um2 : Double
  perimeter_um : Double
  ground_cap_ff : Double
  series_ohm : Double
  via_ohm : Double
  delay_ps : Double
}

///|
/// One *NAME_MAP entry. A net's first port also identifies its *D_NET.
/// Nets without ports have one entry with a null port.
#derive(Debug, Eq, ToJson)
pub struct SpefName {
  net_id : Int32
  net_name : String
  port : String?
  spef_id : String
  identifier : String
}

///|
/// Extracted nets sorted by decreasing lumped Elmore time constant (R × C).
#derive(Debug, Eq, ToJson)
pub struct PexReport {
  cell_name : String
  net_count : Int32
  nets : Array[PexNet]
  spef_names : Array[SpefName]
  unmodeled_layers : Array[(Int32, Int32)]
  ambiguous_ports : Array[String]
  incomplete_diffusion : Bool
  approximate_geometry : Bool
}

///|
fn pex_perimeter(points : Array[PointF], snappable : Bool) -> Double {
  let horizontal : Map[(Int32, Int32, Int32), Int32] = Map([])
  let mut perimeter = 0.0
  for i, p in points {
    let q = points[(i + 1) % points.length()]
    if snappable && p.y == q.y && p.x != q.x {
      // A Boolean-union keyhole traverses its zero-width slit in both
      // directions. Count its net signed traversal, leaving the hole edge.
      let (left, right, sign) = if p.x < q.x {
        (p.x, q.x, 1)
      } else {
        (q.x, p.x, -1)
      }
      let key = (p.y.to_int(), left.to_int(), right.to_int())
      horizontal[key] = horizontal.get(key).unwrap_or(0) + sign
    } else {
      let dx = q.x - p.x
      let dy = q.y - p.y
      perimeter += (dx * dx + dy * dy).sqrt()
    }
  }
  for (_, left, right), count in horizontal {
    perimeter += count.abs().to_double() *
      (right.to_double() - left.to_double())
  }
  perimeter
}

///|
fn pex_net_ports(
  cell : GdsCell,
  physical : PhysicalConnectivity,
) -> (Array[Array[String]], Array[String]) {
  let names : Map[String, Int32] = Map([])
  for element in cell.elements {
    guard element is Text(text) && !text.text.is_empty() else { continue }
    let pos = PointF::new(text.origin.x.to_double(), text.origin.y.to_double())
    for
      index in matching_label_nodes(
        physical.nodes,
        physical.label_indexes,
        text.layer,
        pos,
      ) {
      let net = physical.node_to_net[index]
      match names.get(text.text) {
        None => names[text.text] = net
        Some(other) if net != other => names[text.text] = -1
        _ => ()
      }
    }
  }
  let ports = Array::makei(physical.report.net_count, fn(_) { [] })
  let ambiguous : Array[String] = []
  for name, net in names {
    if net < 0 {
      ambiguous.push(name)
    } else {
      ports[net].push(name)
    }
  }
  for labels in ports {
    labels.sort()
  }
  ambiguous.sort()
  (ports, ambiguous)
}

///|
/// Estimates interconnect parasitics from physical connectivity, layer union
/// area, exposed perimeter and via cuts. Each connected layer contour is
/// approximated by a rectangle with the same area and perimeter for the
/// sheet-resistance estimate. GDSII top-cell labels become bidirectional
/// ports when each label binds to exactly one physical net.
pub fn extract_pex(
  lib : GdsLibrary,
  cell_name : String,
  process~ : Array[PexLayerRule] = default_cmos_pex_rules(),
  connect_rules~ : Array[StackConnectRule] = default_cmos_connect_rules(),
) -> PexReport raise GdsError {
  let um_per_dbu = lib.meters_per_dbu * 1.0e6
  if um_per_dbu <= 0.0 || !um_per_dbu.is_finite() {
    raise GdsError::InvalidGeometry(
      "PEX requires finite positive GDSII database units",
    )
  }
  let technology : Map[(Int32, Int32), PexLayerRule] = Map([])
  for rule in process {
    let key = (rule.layer, rule.datatype)
    if technology.contains(key) ||
      ![
        rule.sheet_ohm,
        rule.area_ff_per_um2,
        rule.fringe_ff_per_um,
        rule.via_ohm,
      ].all(fn(value) { value.is_finite() && value >= 0.0 }) {
      raise GdsError::InvalidGeometry(
        "PEX process layers must be unique with finite nonnegative coefficients",
      )
    }
    technology[key] = rule
  }
  let flat = flatten_cell(lib, cell_name)
  let cell = indexed_cells(lib).get(cell_name).unwrap()
  let physical = extract_flat_connectivity(
    flat,
    cell_name,
    connect_rules,
    include_floating=true,
  )
  let (ports, ambiguous_ports) = pex_net_ports(cell, physical)
  let members : Array[Map[(Int32, Int32), Array[ConnNode]]] = Array::makei(
    physical.report.net_count,
    fn(_) { Map([]) },
  )
  for i, node in physical.nodes {
    let net = physical.node_to_net[i]
    let key = (node.layer, node.datatype)
    match members[net].get(key) {
      Some(nodes) => nodes.push(node)
      None => members[net][key] = [node]
    }
  }
  let mut approximate_geometry = false
  let missing : Map[(Int32, Int32), Bool] = Map([])
  let nets : Array[PexNet] = []
  for net in physical.report.nets {
    let layers : Array[PexLayer] = []
    let mut length_um = 0.0
    let mut area_um2 = 0.0
    let mut perimeter_um = 0.0
    let mut ground_cap_ff = 0.0
    let mut series_ohm = 0.0
    let mut via_ohm = 0.0
    for (layer, datatype) in net.layers {
      let key = (layer, datatype)
      let nodes = members[net.id][key]
      let via_count = if nodes[0].is_via { nodes.length() } else { 0 }
      let rule = match technology.get(key) {
        Some(rule) => rule
        None => {
          missing[key] = true
          PexLayerRule::new(layer, datatype)
        }
      }
      let mut area = 0.0
      let mut perimeter = 0.0
      let mut length = 0.0
      let mut resistance = 0.0
      for poly in union_layer_f(nodes.map(fn(node) { node.points })) {
        let snappable = try_snap_orth_points(poly) is Some(_)
        approximate_geometry = approximate_geometry || !snappable
        let a = polygon_area(poly)
        let p = pex_perimeter(poly, snappable)
        area += a * um_per_dbu * um_per_dbu
        perimeter += p * um_per_dbu
        if via_count == 0 && a > 0.0 {
          let side = p * 0.25
          let l = side + (side * side - a).max(0.0).sqrt()
          length += l * um_per_dbu
          resistance += rule.sheet_ohm * l * l / a
        }
      }
      let cap = rule.area_ff_per_um2 * area + rule.fringe_ff_per_um * perimeter
      let cut = rule.via_ohm * via_count.to_double()
      layers.push({
        layer,
        datatype,
        length_um: length,
        area_um2: area,
        perimeter_um: perimeter,
        ground_cap_ff: cap,
        series_ohm: resistance,
        via_count,
        via_ohm: cut,
      })
      length_um += length
      area_um2 += area
      perimeter_um += perimeter
      ground_cap_ff += cap
      series_ohm += resistance
      via_ohm += cut
    }
    let delay_ps = (series_ohm + via_ohm) * (ground_cap_ff * 1.0e-3)
    if ![
        length_um,
        area_um2,
        perimeter_um,
        ground_cap_ff,
        series_ohm + via_ohm,
        delay_ps,
      ].all(fn(value) { value.is_finite() }) {
      raise GdsError::InvalidGeometry(
        "Non-finite PEX estimate for net " + net.name,
      )
    }
    nets.push({
      id: net.id,
      name: net.name,
      ports: ports[net.id],
      layers,
      length_um,
      area_um2,
      perimeter_um,
      ground_cap_ff,
      series_ohm,
      via_ohm,
      delay_ps,
    })
  }
  nets.sort_by(fn(a, b) {
    if a.delay_ps == b.delay_ps {
      a.id.compare(b.id)
    } else {
      b.delay_ps.compare(a.delay_ps)
    }
  })
  let unmodeled_layers = missing.keys().collect()
  unmodeled_layers.sort_by(fn(a, b) {
    if a.0 == b.0 {
      a.1.compare(b.1)
    } else {
      a.0.compare(b.0)
    }
  })
  {
    cell_name,
    net_count: nets.length(),
    spef_names: spef_names(nets),
    nets,
    unmodeled_layers,
    ambiguous_ports,
    incomplete_diffusion: physical.report.incomplete_diffusion,
    approximate_geometry,
  }
}

///|
fn spef_identifier(name : String) -> String {
  let out = StringBuilder()
  let mut first = true
  for c in name.iter() {
    if first && !c.is_ascii_alphabetic() && c != '_' {
      out.write_char('_')
    }
    first = false
    out.write_char(
      if c.is_ascii_alphabetic() || c.is_ascii_digit() || c == '_' {
        c
      } else {
        '_'
      },
    )
  }
  if name.is_empty() {
    "N"
  } else {
    out.to_string()
  }
}

///|
fn spef_names(nets : Array[PexNet]) -> Array[SpefName] {
  let names : Array[SpefName] = []
  let used : Map[String, Bool] = Map([])
  fn register(net : PexNet, port : String?) -> Unit {
    let base = spef_identifier(port.unwrap_or(net.name))
    let mut name = base
    let mut suffix = names.length() + 1
    while used.contains(name) {
      name = base + "_" + suffix.to_string()
      suffix += 1
    }
    used[name] = true
    names.push({
      net_id: net.id,
      net_name: net.name,
      port,
      spef_id: "*" + (names.length() + 1).to_string(),
      identifier: name,
    })
  }
  // Ports have priority over generated internal net names.
  for net in nets {
    for port in net.ports {
      register(net, Some(port))
    }
  }
  for net in nets {
    if net.ports.is_empty() {
      register(net, None)
    }
  }
  names
}

///|
/// Exports IEEE 1481-1998 lumped SPEF, using ps, fF and ohms. A grounded
/// capacitor at the far node and a series resistor reproduce each R×C
/// estimate. Top-level aliases are connected to the first port.
pub fn PexReport::to_spef(self : PexReport) -> String raise GdsError {
  if self.nets.is_empty() {
    raise GdsError::InvalidGeometry(
      "SPEF export requires at least one extracted net",
    )
  }
  let ids : Map[Int32, Array[String]] = Map([])
  for entry in self.spef_names {
    match ids.get(entry.net_id) {
      Some(group) => group.push(entry.spef_id)
      None => ids[entry.net_id] = [entry.spef_id]
    }
  }
  let design = spef_identifier(self.cell_name)
  let out = StringBuilder()
  out.write_string(
    "*SPEF \"IEEE 1481-1998\"\n*DESIGN \"" +
    design +
    "\"\n*DATE \"\"\n*VENDOR \"ZSY2221\"\n*PROGRAM \"gdsii\"\n*VERSION \"0.4.0\"\n" +
    "*DESIGN_FLOW \"PIN_CAP NONE\"\n*DIVIDER /\n*DELIMITER :\n*BUS_DELIMITER [ ]\n" +
    "*T_UNIT 1 PS\n*C_UNIT 1 FF\n*R_UNIT 1 OHM\n*L_UNIT 1 HENRY\n\n*NAME_MAP\n",
  )
  for entry in self.spef_names {
    out.write_string(entry.spef_id + " " + entry.identifier + "\n")
  }
  if self.nets.any(fn(net) { !net.ports.is_empty() }) {
    out.write_string("\n*PORTS\n")
    for net in self.nets {
      if net.ports.is_empty() {
        continue
      }
      for port in ids[net.id] {
        out.write_string(port + " B\n")
      }
    }
  }
  for net in self.nets {
    let id = ids[net.id][0]
    let ports = if net.ports.is_empty() { [] } else { ids[net.id] }
    let near = ports.get(0).unwrap_or(id + ":1")
    let far = id + ":2"
    let cap = net.ground_cap_ff.to_string()
    out.write_string("\n*D_NET " + id + " " + cap + "\n")
    if !ports.is_empty() {
      out.write_string("*CONN\n")
      for port in ports {
        out.write_string("*P " + port + " B\n")
      }
    }
    out.write_string("*CAP\n1 " + far + " " + cap + "\n*RES\n")
    out.write_string(
      "1 " +
      near +
      " " +
      far +
      " " +
      (net.series_ohm + net.via_ohm).to_string() +
      "\n",
    )
    for j = 1; j < ports.length(); j = j + 1 {
      out.write_string(
        (j + 1).to_string() + " " + near + " " + ports[j] + " 0\n",
      )
    }
    out.write_string("*END\n")
  }
  out.to_string()
}
