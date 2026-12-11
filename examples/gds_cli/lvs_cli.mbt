///|
const LVS_USAGE = "Usage: gds_cli lvs [--json] [--no-merge-parallel] [--cell NAME] [--schematic-cell NAME] [--] FILE.gds GOLDEN.spice"

///|
fn print_lvs_report(
  layout_path : String,
  schematic_path : String,
  layout_cell : String,
  schematic_cell : String,
  report : @gdsii.LvsReport,
  json : Bool,
) -> Unit {
  let status = @debug.to_string(report.status)
  if json {
    println(
      Json::object({
        "ok": Json(true),
        "status": Json(status),
        "layout_file": Json(layout_path),
        "schematic_file": Json(schematic_path),
        "layout_cell": Json(layout_cell),
        "schematic_cell": Json(schematic_cell),
        "layout_devices": Json(report.layout_devices),
        "schematic_devices": Json(report.schematic_devices),
        "issues": Json::array(
          report.issues.map(fn(issue) {
            Json::object({
              "kind": Json(@debug.to_string(issue.kind)),
              "message": Json(issue.message),
              "layout_device": issue.layout_device
              .map(fn(value) { Json(value) })
              .unwrap_or(Json::null()),
              "schematic_device": issue.schematic_device
              .map(fn(value) { Json(value) })
              .unwrap_or(Json::null()),
              "parameter": issue.parameter
              .map(fn(value) { Json(value) })
              .unwrap_or(Json::null()),
              "measured": issue.measured
              .map(fn(value) { Json(value) })
              .unwrap_or(Json::null()),
              "expected": issue.expected
              .map(fn(value) { Json(value) })
              .unwrap_or(Json::null()),
            })
          }),
        ),
      }).stringify(indent=2),
    )
  } else {
    println("LVS " + status + " (" + layout_cell + " / " + schematic_cell + ")")
    println(
      "MOS devices | Layout: " +
      report.layout_devices.to_string() +
      " | Schematic: " +
      report.schematic_devices.to_string(),
    )
    for issue in report.issues {
      println("  [" + @debug.to_string(issue.kind) + "] " + issue.message)
    }
  }
}

///|
fn check_lvs_files(
  layout_path : String,
  schematic_path : String,
  layout_cell : String?,
  schematic_cell : String?,
  json : Bool,
  merge_parallel_mos : Bool,
) -> Int32 {
  let bytes = @fs.read_file_to_bytes(layout_path) catch {
    error => {
      print_cli_error(
        layout_path,
        "Cannot read layout: " + @debug.to_string(error),
        json,
      )
      return 1
    }
  }
  let lib = @gdsii.decode_bytes(bytes) catch {
    error => {
      print_cli_error(
        layout_path,
        "Cannot decode layout: " + error.to_string(),
        json,
      )
      return 1
    }
  }
  let cell = match layout_cell {
    Some(name) => name
    None => {
      guard @gdsii.build_cell_dag(lib).top_cells is [only] else {
        print_cli_error(
          layout_path, "LVS requires --cell NAME when the library does not have one top cell",
          json,
        )
        return 1
      }
      only
    }
  }
  let schematic_bytes = @fs.read_file_to_bytes(schematic_path) catch {
    error => {
      print_cli_error(
        schematic_path,
        "Cannot read schematic: " + @debug.to_string(error),
        json,
      )
      return 1
    }
  }
  let text = @utf8.decode(schematic_bytes[:], ignore_bom=true) catch {
    _ => {
      print_cli_error(
        schematic_path, "Schematic must contain valid UTF-8 text", json,
      )
      return 1
    }
  }
  let reference = @gdsii.parse_spice_subckt(text, cell=schematic_cell) catch {
    error => {
      print_cli_error(
        schematic_path,
        "Cannot parse schematic: " + error.to_string(),
        json,
      )
      return 1
    }
  }
  let layout = @gdsii.extract_spice_subckt(lib, cell) catch {
    error => {
      print_cli_error(
        layout_path,
        "Cannot extract layout: " + error.to_string(),
        json,
      )
      return 1
    }
  }
  let report = @gdsii.lvs_compare(
    layout,
    reference,
    options=@gdsii.LvsOptions::new(merge_parallel_mos~),
  ) catch {
    error => {
      print_cli_error(
        layout_path,
        "Cannot compare subcircuits: " + error.to_string(),
        json,
      )
      return 1
    }
  }
  print_lvs_report(
    layout_path,
    schematic_path,
    cell,
    reference.name,
    report,
    json,
  )
  match report.status {
    Clean => 0
    Mismatch => 3
    Inconclusive => 1
  }
}

///|
fn run_lvs_cli(args : ArrayView[String]) -> Int32 {
  let mut json = false
  for arg in args {
    if arg == "--" {
      break
    }
    if arg == "--json" {
      json = true
    }
  }
  let mut options = true
  let mut merge_parallel_mos = true
  let mut layout_cell = None
  let mut schematic_cell = None
  let files : Array[String] = []
  let mut i = 0
  while i < args.length() {
    let arg = args[i]
    i += 1
    if !options {
      files.push(arg)
    } else {
      match arg {
        "--help" => {
          println(LVS_USAGE)
          return 0
        }
        "--" => options = false
        "--json" => ()
        "--no-merge-parallel" => merge_parallel_mos = false
        "--cell" | "--schematic-cell" => {
          guard args.get(i) is Some(name) &&
            !name.is_empty() &&
            !name.has_prefix("-") else {
            print_cli_error(
              "",
              "Expected NAME for " + arg + "\n" + LVS_USAGE,
              json,
            )
            return 2
          }
          i += 1
          if arg == "--cell" && layout_cell is None {
            layout_cell = Some(name)
          } else if arg == "--schematic-cell" && schematic_cell is None {
            schematic_cell = Some(name)
          } else {
            print_cli_error("", "Repeated " + arg + "\n" + LVS_USAGE, json)
            return 2
          }
        }
        _ =>
          if arg.has_prefix("-") {
            print_cli_error("", LVS_USAGE, json)
            return 2
          } else {
            files.push(arg)
          }
      }
    }
  }
  guard files is [layout_path, schematic_path] else {
    print_cli_error("", LVS_USAGE, json)
    return 2
  }
  check_lvs_files(
    layout_path, schematic_path, layout_cell, schematic_cell, json, merge_parallel_mos,
  )
}
