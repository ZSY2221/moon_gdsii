///|
fn bridge_string(
  opts : Map[String, Json],
  key : String,
) -> String? raise @gdsii.GdsError {
  match opts.get(key) {
    None => None
    Some(String(s)) => Some(s)
    _ => raise @gdsii.InvalidGeometry(key + " must be a string")
  }
}

///|
fn bridge_number(
  opts : Map[String, Json],
  key : String,
  default : Double,
) -> Double raise @gdsii.GdsError {
  match opts.get(key) {
    None => default
    Some(Number(value, ..)) if value.is_finite() => value
    _ => raise @gdsii.InvalidGeometry(key + " must be a finite number")
  }
}

///|
fn bridge_layer(
  opts : Map[String, Json],
  key : String,
) -> (Int32, Int32) raise @gdsii.GdsError {
  fn int2(value : Double) -> Bool {
    value >= -32768.0 && value <= 32767.0 && value == value.round()
  }
  if opts.get(key) is Some(Array([Number(layer, ..), Number(datatype, ..)])) &&
    int2(layer) &&
    int2(datatype) {
    (layer.to_int(), datatype.to_int())
  } else {
    raise @gdsii.InvalidGeometry(
      key + " must be [layer, datatype] with signed INT2 values",
    )
  }
}

///|
fn bridge_spice(
  lib : @gdsii.GdsLibrary,
  cell : String,
) -> String raise @gdsii.GdsError {
  let spice = @gdsii.to_spice_subckt(lib, cell)
  // Read back the exported deck so the table uses the same node names and W/L.
  let circuit = @gdsii.parse_spice_subckt(spice)
  Json::object({
    "ok": Json(true),
    "cell": Json(cell),
    "spice": Json(spice),
    "ports": Json::array(circuit.ports.map(fn(port) { Json(port) })),
    "mosfets": Json::array(
      circuit.devices.map(fn(device) {
        Json::object({
          "name": Json(device.name),
          "drain": Json(device.drain),
          "gate": Json(device.gate),
          "source": Json(device.source),
          "bulk": Json(device.bulk),
          "model": Json(device.model),
          "width_m": Json(device.width_m),
          "length_m": Json(device.length_m),
        })
      }),
    ),
  }).stringify()
}

///|
fn bridge_demo_schematic(preset : String) -> String raise @gdsii.GdsError {
  match preset.to_lower() {
    "inv" =>
      (
        #|.SUBCKT INV IN OUT VDD GND
        #|MP OUT IN VDD VDD PMOS W=1.2u L=0.2u
        #|MN OUT IN GND GND NMOS W=1u L=0.2u
        #|.ENDS INV
      )
    "nand2" =>
      (
        #|.SUBCKT NAND2 A B Y VDD GND
        #|MP1 Y A VDD VDD PMOS W=1.2u L=0.35u
        #|MP2 Y B VDD VDD PMOS W=1.2u L=0.35u
        #|MN1 SERIES A GND GND NMOS W=1u L=0.35u
        #|MN2 Y B SERIES GND NMOS W=1u L=0.35u
        #|.ENDS NAND2
      )
    _ => raise @gdsii.InvalidGeometry("Unknown golden preset: " + preset)
  }
}

///|
fn bridge_lvs(
  lib : @gdsii.GdsLibrary,
  cell : String,
  opts : Map[String, Json],
) -> String raise @gdsii.GdsError {
  let schematic = match
    (bridge_string(opts, "schematic"), bridge_string(opts, "golden")) {
    (Some(text), None) => text
    (None, Some(preset)) => bridge_demo_schematic(preset)
    _ =>
      raise @gdsii.InvalidGeometry("Supply exactly one of schematic or golden")
  }
  let golden = @gdsii.parse_spice_subckt(
    schematic,
    cell=bridge_string(opts, "schematic_cell"),
  )
  let layout = @gdsii.extract_spice_subckt(lib, cell)
  let report = @gdsii.lvs_compare(
    layout,
    golden,
    relative_tolerance=bridge_number(opts, "relative_tolerance", 0.01),
    absolute_tolerance_m=bridge_number(opts, "absolute_tolerance_m", 1.0e-12),
  )
  Json::object({
    "ok": Json(true),
    "cell": Json(cell),
    "schematic_cell": Json(golden.name),
    "status": Json(@debug.to_string(report.status)),
    "layout_devices": Json(report.layout_devices),
    "schematic_devices": Json(report.schematic_devices),
    "issues": Json::array(
      report.issues.map(fn(issue) {
        Json::object({
          "kind": Json(@debug.to_string(issue.kind)),
          "message": Json(issue.message),
          "layout_device": issue.layout_device
          .map(fn(s) { Json(s) })
          .unwrap_or(Json::null()),
          "schematic_device": issue.schematic_device
          .map(fn(s) { Json(s) })
          .unwrap_or(Json::null()),
          "layout_members": @json.to_json(issue.layout_members),
          "schematic_members": @json.to_json(issue.schematic_members),
          "parameter": issue.parameter
          .map(fn(s) { Json(s) })
          .unwrap_or(Json::null()),
          "measured": issue.measured
          .map(fn(n) { Json(n) })
          .unwrap_or(Json::null()),
          "expected": issue.expected
          .map(fn(n) { Json(n) })
          .unwrap_or(Json::null()),
        })
      }),
    ),
  }).stringify()
}

///|
fn bridge_derived_layer(
  lib : @gdsii.GdsLibrary,
  cell : String,
  opts : Map[String, Json],
) -> String raise @gdsii.GdsError {
  let op = bridge_string(opts, "op").unwrap_or("").to_lower()
  let a_key = bridge_layer(opts, "a_layer")
  let is_offset = op == "offset"
  let b_key = if is_offset { a_key } else { bridge_layer(opts, "b_layer") }
  let flat = @gdsii.flatten_cell(
    lib,
    cell,
    options=@gdsii.FlattenOptions::new(layer_filter=Some([a_key, b_key])),
  )
  let a : Array[@gdsii.Region] = []
  let b : Array[@gdsii.Region] = []
  for poly in flat.polygons {
    let key = (poly.layer, poly.datatype)
    let region = @gdsii.Region::new(poly.points)
    if key == a_key {
      a.push(region)
    }
    if !is_offset && key == b_key {
      b.push(region)
    }
  }
  let precision = bridge_number(opts, "precision", 1.0e-6)
  let regions = if is_offset {
    guard opts.contains("distance") else {
      raise @gdsii.InvalidGeometry("distance is required for offset")
    }
    @gdsii.region_offset(
      a,
      bridge_number(opts, "distance", 0.0),
      precision~,
      miter_limit=bridge_number(opts, "miter_limit", 2.0),
    )
  } else {
    let boolean_op : @gdsii.BooleanOp = match op {
      "or" => Union
      "and" => Intersection
      "sub" => Difference
      "xor" => Xor
      _ => raise @gdsii.InvalidGeometry("Expected OR, AND, SUB, XOR, or OFFSET")
    }
    @gdsii.region_boolean(a, b, boolean_op, precision~)
  }
  let mut area = 0.0
  let mut bounds : @gdsii.BBox? = None
  for region in regions {
    area += region.area()
    if @gdsii.BBox::from_points(region.outer) is Some(bb) {
      bounds = Some(
        match bounds {
          None => bb
          Some(previous) => previous.union(bb)
        },
      )
    }
  }
  let scale = lib.meters_per_dbu * 1.0e6
  let area_um2 = area * scale * scale
  if !area.is_finite() || !area_um2.is_finite() {
    raise @gdsii.InvalidGeometry("Derived layer area exceeds numeric range")
  }
  let sb = StringBuilder(capacity=1024)
  sb.write_string("{\"ok\":true,\"cell\":")
  write_json_str(sb, cell)
  sb.write_string(",\"op\":")
  write_json_str(sb, op)
  sb.write_string(",\"total_area_dbu2\":")
  sb.write_string(area.to_string())
  sb.write_string(",\"total_area_um2\":")
  sb.write_string(area_um2.to_string())
  sb.write_string(",\"bbox\":")
  write_bbox_json(sb, bounds)
  sb.write_string(",\"regions\":")
  write_regions_json(sb, regions)
  sb.write_char('}')
  sb.to_string()
}

///|
fn bridge_extensions(
  lib : @gdsii.GdsLibrary,
  cell : String,
  opts : Map[String, Json],
) -> String raise @gdsii.GdsError {
  let axis_name = bridge_string(opts, "axis").unwrap_or("both").to_lower()
  let axis : @gdsii.EnclosureAxis = match axis_name {
    "x" => AlongX
    "y" => AlongY
    "both" => BothAxes
    _ => raise @gdsii.InvalidGeometry("axis must be x, y, or both")
  }
  // The legacy DRC and extraction APIs tolerate broken hierarchy. This
  // command validates the selected hierarchy before reporting either result.
  @gdsii.flatten_cell(
    lib,
    cell,
    options=@gdsii.FlattenOptions::new(layer_filter=Some([])),
  )
  |> ignore
  let rules = @gdsii.default_cmos_drc_rules()
    .filter(fn(rule) { rule.kind is @gdsii.Enclosure })
    .map(fn(rule) { rule.with_enclosure_axis(axis) })
  let drc = @gdsii.check_drc(lib, cell, rules~)
  let nets = @gdsii.extract_nets(lib, cell)
  let sb = StringBuilder(capacity=1024)
  sb.write_string("{\"ok\":true,\"axis\":")
  write_json_str(sb, axis_name)
  sb.write_string(",\"incomplete_diffusion\":")
  sb.write_string(nets.incomplete_diffusion.to_string())
  sb.write_string(",\"drc\":")
  write_drc_json(sb, drc)
  sb.write_string(",\"isolated_nets\":[")
  for i, net in nets.isolated_nets() {
    if i > 0 {
      sb.write_char(',')
    }
    write_extracted_net_json(sb, net)
  }
  sb.write_string("]}")
  sb.to_string()
}

///|
fn bridge_pex(
  lib : @gdsii.GdsLibrary,
  cell : String,
) -> String raise @gdsii.GdsError {
  let report = @gdsii.extract_pex(lib, cell)
  let spef = if report.net_count == 0 {
    Json::null()
  } else {
    Json(report.to_spef())
  }
  Json::object({
    "ok": Json(true),
    "report": @json.to_json(report),
    "spef": spef,
  }).stringify()
}

///|
fn run_analysis_command(
  cmd : Int32,
  raw : Bytes,
  use_retained : Bool,
  cell_index : Int32,
) -> Int32 raise @gdsii.GdsError {
  let (opts, lib) = match parse_framed_payload(raw, use_retained) {
    Ok(payload) => payload
    Err(message) => return err_json(message)
  }
  let cell = match bridge_string(opts, "cell") {
    Some(name) => name
    None => {
      guard lib.cells.get(cell_index) is Some(selected) else {
        return err_json("Invalid cell index " + cell_index.to_string())
      }
      selected.name
    }
  }
  let response = match cmd {
    17 => bridge_spice(lib, cell)
    18 => bridge_lvs(lib, cell, opts)
    19 => bridge_derived_layer(lib, cell, opts)
    21 => bridge_pex(lib, cell)
    _ => bridge_extensions(lib, cell, opts)
  }
  set_out_str(response)
  0
}
