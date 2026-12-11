///|
fn summarize_lib(label : String, lib : @gdsii.GdsLibrary) -> Unit {
  let dag = @gdsii.build_cell_dag(lib)
  let rep = @gdsii.audit_library(lib)
  println("=== " + label + " ===")
  println(
    "Library: " +
    lib.name +
    " | Cells: " +
    lib.cells.length().to_string() +
    " | Top: " +
    dag.top_cells.join(", "),
  )
  println(
    "Audit: " +
    rep.error_count.to_string() +
    " errors, " +
    rep.warning_count.to_string() +
    " warnings",
  )
  if lib.cells.is_empty() {
    println("Empty library")
    return
  }
  let top = if dag.top_cells.is_empty() {
    lib.cells[0].name
  } else {
    dag.top_cells[0]
  }
  let den_res : Result[@gdsii.DensityReport, @gdsii.GdsError] = Ok(
    @gdsii.analyze_density(lib, top),
  ) catch {
    e => Err(e)
  }
  match den_res {
    Err(e) => println("Density skipped: " + e.to_string())
    Ok(den) => {
      println(
        "Chip area (um^2): " +
        den.chip_area_um2.to_string() +
        " | Single-layer CMP range: " +
        (den.min_tile_density * 100.0).to_string() +
        "%.." +
        (den.max_tile_density * 100.0).to_string() +
        "% (window=" +
        den.cmp_window_pass.to_string() +
        ")",
      )
      for l in den.layers {
        println(
          "  Layer (" +
          l.layer.to_string() +
          "," +
          l.datatype.to_string() +
          "): polys=" +
          l.polygon_count.to_string() +
          " area=" +
          l.area_um2.to_string() +
          " um^2 density=" +
          (l.density_ratio * 100.0).to_string() +
          "%",
        )
      }
    }
  }
  let nl_res : Result[@gdsii.NetlistReport, @gdsii.GdsError] = Ok(
    @gdsii.extract_nets(lib, top),
  ) catch {
    e => Err(e)
  }
  if nl_res is Ok(nl) {
    let names = nl.nets.map(fn(n) { n.name }).join(", ")
    println("Nets (" + nl.net_count.to_string() + "): " + names)
  }
  let mos_res : Result[@gdsii.MosReport, @gdsii.GdsError] = Ok(
    @gdsii.extract_mos_gates(lib, top),
  ) catch {
    e => Err(e)
  }
  if mos_res is Ok(mos) {
    println(
      "MOS Channels (Active & Poly): total=" +
      mos.gate_count.to_string() +
      " (PMOS=" +
      mos.pmos_count.to_string() +
      ", NMOS=" +
      mos.nmos_count.to_string() +
      ")",
    )
  }
  let drc_res : Result[@gdsii.DrcReport, @gdsii.GdsError] = Ok(
    @gdsii.check_drc(lib, top),
  ) catch {
    e => Err(e)
  }
  match drc_res {
    Err(e) => println("DRC skipped: " + e.to_string())
    Ok(drc) =>
      println(
        "DRC: " +
        drc.rules_checked.to_string() +
        " rules, " +
        drc.violation_count.to_string() +
        " violations",
      )
  }
  let enc_res : Result[Bytes, @gdsii.GdsError] = Ok(@gdsii.encode_library(lib)) catch {
    e => Err(e)
  }
  match enc_res {
    Ok(bytes) => {
      let stats_res : Result[@gdsii.StreamStats, @gdsii.GdsError] = Ok(
        @gdsii.scan_stream_stats([bytes]),
      ) catch {
        e => Err(e)
      }
      if stats_res is Ok(st) {
        println(
          "Encoded GDSII size: " +
          bytes.length().to_string() +
          " bytes | Records: " +
          st.record_count.to_string(),
        )
      }
    }
    Err(e) => println("Encode error: " + e.to_string())
  }
}

///|
fn run_demo() -> Unit {
  summarize_lib("5-Stage CMOS Ring Oscillator", @gdsii.sample_ring_oscillator())
  summarize_lib("CMOS NAND2 Standard Cell", @gdsii.sample_cmos_nand2())
  summarize_lib("Hierarchical 4x4 SRAM Macro", @gdsii.sample_sram_4x4())
  let defect_bytes_res : Result[Bytes, @gdsii.GdsError] = Ok(
    @gdsii.sample_audit_defects(),
  ) catch {
    e => Err(e)
  }
  if defect_bytes_res is Ok(defect_bytes) {
    let aud = @gdsii.audit_bytes(defect_bytes)
    println("=== Defective Tapeout Audit Sample ===")
    println(
      "Errors: " +
      aud.error_count.to_string() +
      " | Warnings: " +
      aud.warning_count.to_string(),
    )
    for iss in aud.issues {
      println("  [" + iss.code + "] " + iss.cell_name + ": " + iss.message)
    }
    let def_lib_res : Result[@gdsii.GdsLibrary, @gdsii.GdsError] = Ok(
      @gdsii.decode_bytes(defect_bytes),
    ) catch {
      e => Err(e)
    }
    if def_lib_res is Ok(def_lib) {
      let drc_res : Result[@gdsii.DrcReport, @gdsii.GdsError] = Ok(
        @gdsii.check_drc(def_lib, "DEFECTIVE_TOP"),
      ) catch {
        e => Err(e)
      }
      if drc_res is Ok(drc) {
        println("Defects DRC violations: " + drc.violation_count.to_string())
        for v in drc.violations {
          println("  [" + v.rule_name + "] " + v.message)
        }
      }
    }
  }
}

///|
fn report_json(report : @gdsii.AuditReport) -> Json {
  Json::object({
    "errors": Json(report.error_count),
    "warnings": Json(report.warning_count),
    "records": Json(report.record_count),
    "issues": Json::array(
      report.issues.map(fn(issue) {
        Json::object({
          "code": Json(issue.code),
          "severity": Json(
            if issue.severity is Error {
              "error"
            } else {
              "warning"
            },
          ),
          "cell": Json(issue.cell_name),
          "record_index": Json(issue.record_index),
          "byte_offset": Json(issue.byte_offset),
          "message": Json(issue.message),
        })
      }),
    ),
  })
}

///|
fn bbox_json(box : @gdsii.BBox?) -> Json {
  match box {
    None => Json::null()
    Some(b) => Json([b.min_x, b.min_y, b.max_x, b.max_y])
  }
}

///|
fn analysis_json(run : () -> Json raise @gdsii.GdsError) -> Json {
  run() catch {
    error => Json::object({ "error": Json(error.to_string()) })
  }
}

///|
fn cell_report(
  lib : @gdsii.GdsLibrary,
  name : String,
  enclosure_axis : @gdsii.EnclosureAxis,
) -> Json {
  let density = analysis_json(() => {
    let rep = @gdsii.analyze_density(lib, name)
    Json::object({
      "bbox_dbu": bbox_json(rep.chip_bbox),
      "bbox_area_um2": Json(rep.chip_area_um2),
      "layers": Json::array(
        rep.layers.map(fn(layer) {
          Json::object({
            "layer": Json(layer.layer),
            "datatype": Json(layer.datatype),
            "polygons": Json(layer.polygon_count),
            "union_area_dbu2": Json(layer.area_dbu2),
            "union_area_um2": Json(layer.area_um2),
            "density_ratio": Json(layer.density_ratio),
          })
        }),
      ),
      "cmp": Json::object({
        "layer": match rep.cmp_layer {
          Some((layer, datatype)) => Json([layer, datatype])
          None => Json::null()
        },
        "tiles": Json(rep.tiles.length()),
        "min_density": Json(rep.min_tile_density),
        "max_density": Json(rep.max_tile_density),
        "reference_window_pass": Json(rep.cmp_window_pass),
      }),
    })
  })
  let nets = analysis_json(() => {
    let rep = @gdsii.extract_nets(lib, name)
    Json::object({
      "count": Json(rep.net_count),
      "incomplete_diffusion": Json(rep.incomplete_diffusion),
      "isolated_net_ids": Json(rep.isolated_nets().map(fn(net) { net.id })),
      "nets": Json::array(
        rep.nets.map(fn(net) {
          Json::object({
            "id": Json(net.id),
            "name": Json(net.name),
            "labels": Json(net.labels),
            "polygons": Json(net.poly_indices.length()),
            "vias": Json(net.via_count),
          })
        }),
      ),
    })
  })
  let mos = analysis_json(() => {
    let rep = @gdsii.extract_mos_gates(lib, name)
    Json::object({
      "channels": Json(rep.gate_count),
      "pmos": Json(rep.pmos_count),
      "nmos": Json(rep.nmos_count),
      "rotated_channel_estimates": Json(rep.rotated_channel_estimates),
      "unchecked_pairs": Json(rep.unchecked_pairs),
    })
  })
  let drc = analysis_json(() => {
    let rules = @gdsii.default_cmos_drc_rules().map(fn(rule) {
      rule.with_enclosure_axis(enclosure_axis)
    })
    let rep = @gdsii.check_drc(lib, name, rules~)
    Json::object({
      "enclosure_axis": Json(
        match enclosure_axis {
          BothAxes => "both"
          AlongX => "x"
          AlongY => "y"
        },
      ),
      "rules_configured": Json(rep.rules_checked),
      "rules_applied": Json(rep.rules_applied),
      "violation_count": Json(rep.violation_count),
      "approximate_rules": Json(rep.approximate_rules),
      "violations": Json::array(
        rep.violations.map(fn(v) {
          Json::object({
            "rule": Json(v.rule_name),
            "layer": Json(v.layer),
            "datatype": Json(v.datatype),
            "measured_dbu": Json(v.measured_dbu),
            "threshold_dbu": Json(v.threshold_dbu),
            "bbox_dbu": bbox_json(Some(v.bbox)),
          })
        }),
      ),
    })
  })
  Json::object({
    "cell": Json(name),
    "geometry": density,
    "netlist": nets,
    "mos": mos,
    "drc": drc,
  })
}

///|
fn inspect_file(
  path : String,
  json : Bool,
  spice : Bool,
  cell : String?,
  enclosure_axis : @gdsii.EnclosureAxis,
) -> Int32 {
  let bytes = @fs.read_file_to_bytes(path) catch {
    error => {
      print_cli_error(path, @debug.to_string(error), json)
      return 1
    }
  }
  let audit = @gdsii.audit_bytes(bytes)
  let lib = @gdsii.decode_bytes(bytes) catch {
    error => {
      if json {
        println(
          Json::object({
            "ok": Json(false),
            "file": Json(path),
            "error": Json(error.to_string()),
            "audit": report_json(audit),
          }).stringify(),
        )
      } else {
        println("Decode failed: " + error.to_string())
        for issue in audit.issues {
          println(
            "  " +
            issue.code +
            " @" +
            issue.byte_offset.to_string() +
            " " +
            issue.message,
          )
        }
      }
      return 1
    }
  }
  if spice {
    let top = match cell {
      Some(name) => name
      None => {
        guard @gdsii.build_cell_dag(lib).top_cells is [only] else {
          print_cli_error(
            path, "SPICE requires --cell NAME when the library does not have one top cell",
            false,
          )
          return 1
        }
        only
      }
    }
    let deck = @gdsii.to_spice_subckt(lib, top) catch {
      error => {
        print_cli_error(
          path,
          "SPICE export failed: " + error.to_string(),
          false,
        )
        return 1
      }
    }
    println(deck.trim_end(chars="\n").to_owned())
    return 0
  }
  if !json {
    summarize_lib(path, lib)
    return 0
  }
  let dag = @gdsii.build_cell_dag(lib)
  let targets = if dag.top_cells.is_empty() && !dag.cells.is_empty() {
    [dag.cells[0]]
  } else {
    dag.top_cells
  }
  println(
    Json::object({
      "ok": Json(true),
      "file": Json(path),
      "library": Json(lib.name),
      "meters_per_dbu": Json(lib.meters_per_dbu),
      "hierarchy": Json::object({
        "cell_count": Json(dag.cells.length()),
        "top_cells": Json(dag.top_cells),
        "reference_edges": Json(dag.edges.length()),
        "cycles": Json(dag.cycles),
        "dangling_references": Json::array(
          dag.dangling_refs.map(fn(edge) { Json([edge.0, edge.1]) }),
        ),
      }),
      "audit": report_json(audit),
      "analyses": Json::array(
        targets.map(fn(name) { cell_report(lib, name, enclosure_axis) }),
      ),
    }).stringify(indent=2),
  )
  0
}

///|
fn print_cli_error(path : String, message : String, json : Bool) -> Unit {
  if json {
    println(
      Json::object({
        "ok": Json(false),
        "file": Json(path),
        "error": Json(message),
      }).stringify(),
    )
  } else {
    println(message)
  }
}

///|
fn main {
  let argv = @env.args()
  let executable = if argv.is_empty() { "" } else { argv[0] }
  let prefix = if executable == "node" ||
    executable.has_suffix("/node") ||
    executable.has_suffix("\\node.exe") ||
    executable.has_suffix("/node.exe") {
    2
  } else {
    1
  }
  if argv.get(prefix) == Some("lvs") {
    let status = run_lvs_cli(argv[prefix + 1:])
    if status != 0 {
      @env.exit(status)
    }
    return
  }
  if argv.get(prefix) == Some("pex") {
    let status = run_pex_cli(argv[prefix + 1:])
    if status != 0 {
      @env.exit(status)
    }
    return
  }
  let mut path = None
  let mut cell = None
  let mut json = false
  let mut spice = false
  let mut options = true
  let mut expect_cell = false
  let mut expect_axis = false
  let mut enclosure_axis : @gdsii.EnclosureAxis? = None
  let usage = "Usage: gds_cli [--json [--enclosure-axis x|y|both] | --spice [--cell NAME]] [--] FILE.gds (no arguments runs the built-in demo)"
  for i = prefix; i < argv.length(); i = i + 1 {
    let arg = argv[i]
    if expect_cell {
      cell = Some(arg)
      expect_cell = false
      continue
    }
    if expect_axis {
      enclosure_axis = match arg {
        "both" => Some(BothAxes)
        "x" => Some(AlongX)
        "y" => Some(AlongY)
        _ => {
          print_cli_error(
            "", "Expected x, y, or both for --enclosure-axis", json,
          )
          @env.exit(2)
          None
        }
      }
      expect_axis = false
      continue
    }
    if options && arg == "--help" {
      println(usage)
      println(LVS_USAGE)
      println(PEX_USAGE)
      return
    }
    if options && arg == "--json" {
      json = true
    } else if options && arg == "--spice" {
      spice = true
    } else if options && arg == "--enclosure-axis" && enclosure_axis is None {
      expect_axis = true
    } else if options && arg == "--cell" && cell is None {
      expect_cell = true
    } else if options && arg == "--" {
      options = false
    } else if (options && arg.has_prefix("-")) || path is Some(_) {
      print_cli_error("", usage, json)
      @env.exit(2)
    } else {
      path = Some(arg)
    }
  }
  if expect_cell ||
    expect_axis ||
    (spice && json) ||
    (!spice && cell is Some(_)) ||
    (!json && enclosure_axis is Some(_)) {
    print_cli_error("", usage, json)
    @env.exit(2)
  }
  match path {
    Some(file) => {
      let status = inspect_file(
        file,
        json,
        spice,
        cell,
        enclosure_axis.unwrap_or(BothAxes),
      )
      if status != 0 {
        @env.exit(status)
      }
    }
    None =>
      if json || spice {
        print_cli_error("", usage, json)
        @env.exit(2)
      } else {
        run_demo()
      }
  }
}
