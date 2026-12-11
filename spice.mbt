///|
fn spice_identifier(name : String) -> Bool {
  !name.is_empty() &&
  name != "0" &&
  name
  .iter()
  .all(fn(c) { c == '_' || c.is_ascii_alphabetic() || c.is_ascii_digit() })
}

///|
fn spice_label_net(
  labels : Map[String, Int32],
  name : String,
) -> Int32 raise GdsError {
  if labels.get(name.to_upper()) is Some(id) && id >= 0 {
    id
  } else {
    raise GdsError::InvalidGeometry(
      "Expected one connected SPICE label named " + name,
    )
  }
}

///|
fn touches_channel_edge(
  pts : Array[PointF],
  bb : BBox,
  along_x : Bool,
  upper : Bool,
) -> Bool {
  let (side, low, high) = if along_x {
    (if upper { bb.max_x } else { bb.min_x }, bb.min_y, bb.max_y)
  } else {
    (if upper { bb.max_y } else { bb.min_y }, bb.min_x, bb.max_x)
  }
  for i, p in pts {
    let q = pts[(i + 1) % pts.length()]
    let (on1, pos1, on2, pos2) = if along_x {
      (p.x, p.y, q.x, q.y)
    } else {
      (p.y, p.x, q.y, q.x)
    }
    if (on1 - side).abs() <= 1.0e-6 && (on2 - side).abs() <= 1.0e-6 {
      let lo = if pos1 < pos2 { pos1 } else { pos2 }
      let hi = if pos1 < pos2 { pos2 } else { pos1 }
      let from = if lo > low { lo } else { low }
      let to = if hi < high { hi } else { high }
      if to - from > 1.0e-6 {
        return true
      }
    }
  }
  false
}

///|
fn channel_diffusion(
  gate : MosGate,
  graph : PhysicalConnectivity,
  candidates : Array[Int32],
  along_x : Bool,
) -> (Int32, Int32)? {
  let mut low_net = -1
  let mut high_net = -1
  for node_index in candidates {
    let node = graph.nodes[node_index]
    let net = graph.node_to_net[node_index]
    if net < 0 {
      continue
    }
    let touches_low = touches_channel_edge(
      node.points,
      gate.bbox,
      along_x,
      false,
    )
    let touches_high = touches_channel_edge(
      node.points,
      gate.bbox,
      along_x,
      true,
    )
    if touches_low && touches_high {
      return None
    }
    if touches_low {
      if low_net >= 0 && low_net != net {
        return None
      }
      low_net = net
    }
    if touches_high {
      if high_net >= 0 && high_net != net {
        return None
      }
      high_net = net
    }
  }
  if low_net < 0 || high_net < 0 {
    None
  } else {
    Some((low_net, high_net))
  }
}

///|
fn channel_terminals(
  gate : MosGate,
  graph : PhysicalConnectivity,
  active : SpatialIndex,
  poly : SpatialIndex,
  bulk : Int32,
) -> (Int32, Int32, Int32) raise GdsError {
  let bb = gate.bbox
  let message = "Cannot resolve MOS channel M" + (gate.id + 1).to_string()
  if !is_axis_rect_pts(gate.points, bb) {
    raise GdsError::InvalidGeometry(
      message + ": expected a rectangular channel",
    )
  }
  let mid = PointF::new(
    (bb.min_x + bb.max_x) * 0.5,
    (bb.min_y + bb.max_y) * 0.5,
  )
  let mut gate_net = -1
  for i in poly.query(BBox::new(mid.x, mid.y, mid.x, mid.y)) {
    if !point_in_or_on_polygon(mid, graph.nodes[i].points) {
      continue
    }
    let net = graph.node_to_net[i]
    if gate_net >= 0 && gate_net != net {
      raise GdsError::InvalidGeometry(message + ": ambiguous gate net")
    }
    gate_net = net
  }
  let islands = active.query(bb, pad=1.0e-6)
  let x_pair = if (bb.width() - gate.length_dbu).abs() <= 1.0e-6 {
    channel_diffusion(gate, graph, islands, true)
  } else {
    None
  }
  let y_pair = if (bb.height() - gate.length_dbu).abs() <= 1.0e-6 {
    channel_diffusion(gate, graph, islands, false)
  } else {
    None
  }
  let (low, high) = match (x_pair, y_pair) {
    (Some(pair), None) | (None, Some(pair)) if gate_net >= 0 => pair
    _ =>
      raise GdsError::InvalidGeometry(
        message + ": missing or ambiguous D/G/S connection",
      )
  }
  // Symmetric source/drain devices may be interchanged. Prefer a supply-side source.
  if high == bulk {
    (low, gate_net, high)
  } else {
    (high, gate_net, low)
  }
}

///|
/// Extracts a four-terminal MOS subcircuit from the default CMOS layer stack
/// (1: N-Well, 2: Active, 3: Poly, 6: Contact, 7: Metal1, 8: Via1, 9: Metal2,
/// datatype 0). Dimensions use metres. Distinct labels on a shared conductor
/// remain distinct ports with the same node. An unbound port has its own node.
/// By default, direct TEXT labels in the selected cell define port order.
pub fn extract_spice_subckt(
  lib : GdsLibrary,
  cell : String,
  ports~ : Array[String]? = None,
  pmos_bulk~ : String = "VDD",
  nmos_bulk~ : String = "GND",
  pmos_model~ : String = "PMOS",
  nmos_model~ : String = "NMOS",
) -> SpiceSubcircuit raise GdsError {
  build_spice_subckt(
    lib,
    cell,
    ports,
    pmos_bulk,
    nmos_bulk,
    pmos_model,
    nmos_model,
    None,
  )
}

///|
/// Exports a strict four-terminal MOS subcircuit in SPICE text. PMOS and NMOS
/// body connections use explicit net labels and default to VDD and GND.
/// Model cards come from the simulator. Use ports to select or reorder labels.
/// Unsupported geometry, unbound ports, and shorted port labels raise GdsError.
pub fn to_spice_subckt(
  lib : GdsLibrary,
  cell : String,
  ports~ : Array[String]? = None,
  pmos_bulk~ : String = "VDD",
  nmos_bulk~ : String = "GND",
  pmos_model~ : String = "PMOS",
  nmos_model~ : String = "NMOS",
) -> String raise GdsError {
  let dimensions : Array[(Double, Double)] = []
  let circuit = build_spice_subckt(
    lib,
    cell,
    ports,
    pmos_bulk,
    nmos_bulk,
    pmos_model,
    nmos_model,
    Some(dimensions),
  )
  let deck = StringBuilder()
  deck.write_string(".SUBCKT " + circuit.name)
  for port in circuit.ports {
    deck.write_string(" " + port)
  }
  deck.write_char('\n')
  for i, device in circuit.devices {
    let (width, length) = dimensions[i]
    deck.write_string(
      device.name +
      " " +
      device.drain +
      " " +
      device.gate +
      " " +
      device.source +
      " " +
      device.bulk +
      " " +
      device.model +
      " W=" +
      width.to_string() +
      "u L=" +
      length.to_string() +
      "u\n",
    )
  }
  deck.write_string(".ENDS " + circuit.name + "\n")
  deck.to_string()
}

///|
fn spice_bulk_node(
  labels : Map[String, Int32],
  ports : Array[String],
  label : String,
  strict : Bool,
) -> Int32 raise GdsError {
  let key = label.to_upper()
  if !strict &&
    !labels.contains(key) &&
    ports.iter().any(fn(p) { p.to_upper() == key }) {
    -1
  } else {
    spice_label_net(labels, label)
  }
}

///|
fn build_spice_subckt(
  lib : GdsLibrary,
  cell : String,
  ports : Array[String]?,
  pmos_bulk : String,
  nmos_bulk : String,
  pmos_model : String,
  nmos_model : String,
  text_dimensions : Array[(Double, Double)]?,
) -> SpiceSubcircuit raise GdsError {
  // Text cannot represent two independently named ports on a single node.
  // Its micrometre dimensions also preserve the legacy arithmetic order.
  let strict = text_dimensions is Some(_)
  if ![cell, pmos_model, nmos_model].all(spice_identifier) {
    raise GdsError::InvalidGeometry(
      "SPICE cell and model identifiers require ASCII letters, digits or underscores",
    )
  }
  let scale = lib.meters_per_dbu * 1.0e6
  if !scale.is_finite() || scale <= 0.0 {
    raise GdsError::InvalidGeometry(
      "SPICE export requires positive finite layout units",
    )
  }
  let flat = flatten_cell(lib, cell)
  let mos = recognize_mos_flat(flat, cell, (2, 0), (3, 0), (1, 0))
  if (strict && mos.gates.is_empty()) ||
    mos.rotated_channel_estimates ||
    mos.unchecked_pairs > 0 {
    raise GdsError::InvalidGeometry(
      "SPICE export requires fully recognized, axis-aligned CMOS channels",
    )
  }
  let graph = extract_flat_connectivity(
    flat,
    cell,
    default_cmos_connect_rules(),
    include_floating=true,
  )
  if graph.report.incomplete_diffusion {
    raise GdsError::InvalidGeometry(
      "SPICE export cannot resolve the diffusion geometry",
    )
  }
  let label_nets : Map[String, Int32] = Map([])
  for net in graph.report.nets {
    for label in net.labels {
      let key = label.to_upper()
      match label_nets.get(key) {
        Some(previous) if previous != net.id => label_nets[key] = -1
        _ => label_nets[key] = net.id
      }
    }
  }
  let port_order = match ports {
    Some(explicit) => explicit
    None => {
      let direct : Array[String] = []
      let seen : Map[String, Bool] = Map([])
      for entry in lib.cells {
        if entry.name != cell {
          continue
        }
        for elem in entry.elements {
          if elem is Text(label) && !seen.contains(label.text.to_upper()) {
            seen[label.text.to_upper()] = true
            direct.push(label.text)
          }
        }
      }
      direct
    }
  }
  let p_body = if mos.pmos_count > 0 {
    spice_bulk_node(label_nets, port_order, pmos_bulk, strict)
  } else {
    -1
  }
  let n_body = if mos.nmos_count > 0 {
    spice_bulk_node(label_nets, port_order, nmos_bulk, strict)
  } else {
    -1
  }
  let names = Array::make(graph.report.net_count, "")
  let used_names : Map[String, Bool] = Map([])
  let port_nodes : Array[String] = Array(capacity=port_order.length())
  for port in port_order {
    if !spice_identifier(port) || used_names.contains(port.to_upper()) {
      raise GdsError::InvalidGeometry(
        "Invalid or repeated SPICE port identifier: " + port,
      )
    }
    used_names[port.to_upper()] = true
    match label_nets.get(port.to_upper()) {
      None if !strict => port_nodes.push(port)
      _ => {
        let net = spice_label_net(label_nets, port)
        if names[net].is_empty() {
          names[net] = port
        } else if strict {
          raise GdsError::InvalidGeometry(
            "SPICE port labels share one physical net: " + port,
          )
        }
        port_nodes.push(names[net])
      }
    }
  }
  if mos.gates.is_empty() {
    return SpiceSubcircuit::new(
      cell,
      port_order,
      [],
      port_nodes=Some(port_nodes),
    )
  }
  guard graph.indexes.get((2, 0)) is Some(active) &&
    graph.indexes.get((3, 0)) is Some(poly) else {
    raise GdsError::InvalidGeometry(
      "SPICE export requires both Active and Poly",
    )
  }
  let mut serial = 0
  for i, name in names {
    if !name.is_empty() {
      continue
    }
    while true {
      serial = serial + 1
      let candidate = "N__" + serial.to_string()
      if !used_names.contains(candidate) {
        names[i] = candidate
        break
      }
    }
  }
  let devices : Array[SpiceMos] = Array(capacity=mos.gates.length())
  for gate in mos.gates {
    let (bulk, body_label, model) = match gate.kind {
      "PMOS" => (p_body, pmos_bulk, pmos_model)
      "NMOS" => (n_body, nmos_bulk, nmos_model)
      _ =>
        raise GdsError::InvalidGeometry("MOS polarity requires an N-Well layer")
    }
    let (d, g, s) = channel_terminals(gate, graph, active, poly, bulk)
    let width = gate.width_dbu * scale
    let length = gate.length_dbu * scale
    if !width.is_finite() ||
      !length.is_finite() ||
      width <= 0.0 ||
      length <= 0.0 {
      raise GdsError::InvalidGeometry(
        "MOS channel dimensions must be positive and finite",
      )
    }
    if text_dimensions is Some(dimensions) {
      dimensions.push((width, length))
    }
    let width_m = width / 1.0e6
    let length_m = length / 1.0e6
    if !strict && (width_m <= 0.0 || length_m <= 0.0) {
      raise GdsError::InvalidGeometry(
        "MOS channel dimensions underflow in metres",
      )
    }
    devices.push(
      SpiceMos::new(
        "M" + (gate.id + 1).to_string(),
        names[d],
        names[g],
        names[s],
        if bulk >= 0 {
          names[bulk]
        } else {
          body_label
        },
        model,
        width_m,
        length_m,
      ),
    )
  }
  SpiceSubcircuit::new(cell, port_order, devices, port_nodes=Some(port_nodes))
}
