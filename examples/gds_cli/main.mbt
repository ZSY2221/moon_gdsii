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
fn main {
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
