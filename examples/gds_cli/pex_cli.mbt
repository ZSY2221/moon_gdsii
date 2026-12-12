///|
const PEX_USAGE = "Usage: gds_cli pex [--cell NAME] [--json] [--spef OUTPUT.spef] [--] FILE.gds"

///|
#cfg(target="js")
extern "js" fn pex_output_conflicts(
  input : String,
  output : String,
  _bytes : Bytes,
) -> Bool =
  #| (input, output, _) => {
  #|   try {
  #|     const fs = process.getBuiltinModule("fs");
  #|     const a = fs.statSync(input, {bigint: true});
  #|     const b = fs.statSync(output, {bigint: true});
  #|     return a.dev === b.dev && a.ino === b.ino;
  #|   } catch { return true; }
  #| }

///|
/// x/fs exposes no file IDs on these targets. An alias must read back
/// the input bytes. Fail closed for unreadable or identical destinations.
#cfg(not(target="js"))
fn pex_output_conflicts(
  _input : String,
  output : String,
  bytes : Bytes,
) -> Bool {
  let previous = @fs.read_file_to_bytes(output) catch { _ => return true }
  previous == bytes
}

///|
fn run_pex_cli(args : ArrayView[String]) -> Int32 {
  let mut json = false
  for arg in args {
    if arg == "--" {
      break
    }
    if arg == "--json" {
      json = true
    }
  }
  let mut parse_options = true
  let mut cell = None
  let mut output = None
  let mut input = None
  let mut i = 0
  while i < args.length() {
    let arg = args[i]
    i += 1
    if !parse_options {
      guard input is None else {
        print_cli_error("", PEX_USAGE, json)
        return 2
      }
      input = Some(arg)
      continue
    }
    match arg {
      "--help" => {
        println(PEX_USAGE)
        return 0
      }
      "--" => parse_options = false
      "--json" => ()
      "--cell" | "--spef" => {
        guard args.get(i) is Some(value) &&
          !value.is_empty() &&
          !value.has_prefix("-") else {
          print_cli_error(
            "",
            "Expected a value for " + arg + "\n" + PEX_USAGE,
            json,
          )
          return 2
        }
        i += 1
        if arg == "--cell" && cell is None {
          cell = Some(value)
        } else if arg == "--spef" && output is None {
          output = Some(value)
        } else {
          print_cli_error("", "Repeated " + arg, json)
          return 2
        }
      }
      _ => {
        guard !arg.has_prefix("-") && input is None else {
          print_cli_error("", PEX_USAGE, json)
          return 2
        }
        input = Some(arg)
      }
    }
  }
  guard input is Some(path) else {
    print_cli_error("", PEX_USAGE, json)
    return 2
  }
  if output is Some(file) &&
    @path.Path(file).normalize() == @path.Path(path).normalize() {
    print_cli_error(
      path, "SPEF output must use a different path from the layout", json,
    )
    return 2
  }
  let bytes = @fs.read_file_to_bytes(path) catch {
    error => {
      print_cli_error(
        path,
        "Cannot read layout: " + @debug.to_string(error),
        json,
      )
      return 1
    }
  }
  let lib = @gdsii.decode_bytes(bytes) catch {
    error => {
      print_cli_error(path, "Cannot decode layout: " + error.to_string(), json)
      return 1
    }
  }
  let top = match cell {
    Some(name) => name
    None => {
      guard @gdsii.top_cells(lib) is [only] else {
        print_cli_error(
          path, "PEX requires --cell NAME when the library does not have one top cell",
          json,
        )
        return 1
      }
      only
    }
  }
  let report = @gdsii.extract_pex(lib, top) catch {
    error => {
      print_cli_error(
        path,
        "Cannot extract parasitics: " + error.to_string(),
        json,
      )
      return 1
    }
  }
  if !json || output is Some(_) {
    let spef = report.to_spef() catch {
      error => {
        print_cli_error(path, error.to_string(), json)
        return 1
      }
    }
    match output {
      Some(file) => {
        if @fs.path_exists(file) && pex_output_conflicts(path, file, bytes) {
          print_cli_error(
            path, "SPEF output must be distinct from the layout", json,
          )
          return 2
        }
        @fs.write_string_to_file(file, spef) catch {
          error => {
            print_cli_error(
              file,
              "Cannot write SPEF: " + @debug.to_string(error),
              json,
            )
            return 1
          }
        }
      }
      None => println(spef.strip_suffix("\n").unwrap().to_owned())
    }
  }
  if json {
    println(
      Json::object({ "ok": Json(true), "report": @json.to_json(report) }).stringify(
        indent=2,
      ),
    )
  }
  0
}
