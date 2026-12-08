///|
/// Diagnostic severity emitted by the GDSII tapeout conformance auditor.
#derive(Debug, Eq)
pub(all) enum Severity {
  Error
  Warning
}

///|
/// One structured tapeout conformance diagnostic with rule code, record index,
/// byte offset, cell name, and explanatory message.
#derive(Debug, Eq)
pub struct AuditIssue {
  severity : Severity
  code : String
  record_index : Int32
  byte_offset : Int32
  cell_name : String
  message : String
}

///|
/// Full tapeout conformance audit report returned by `audit_bytes` or `audit_library`.
#derive(Debug, Eq)
pub struct AuditReport {
  issues : Array[AuditIssue]
  error_count : Int32
  warning_count : Int32
  record_count : Int32
  cell_count : Int32
}

///|
fn push_issue(
  issues : Array[AuditIssue],
  severity : Severity,
  code : String,
  record_index : Int32,
  byte_offset : Int32,
  cell_name : String,
  message : String,
) -> Unit {
  issues.push({ severity, code, record_index, byte_offset, cell_name, message, })
}

///|
fn build_report(
  issues : Array[AuditIssue],
  record_count : Int32,
  cell_count : Int32,
) -> AuditReport {
  let mut err_n = 0
  let mut warn_n = 0
  for iss in issues {
    match iss.severity {
      Error => err_n = err_n + 1
      Warning => warn_n = warn_n + 1
    }
  }
  {
    issues,
    error_count: err_n,
    warning_count: warn_n,
    record_count,
    cell_count,
  }
}

///|
fn check_point_grid_and_dup(
  issues : Array[AuditIssue],
  pts : Array[Point],
  grid_dbu : Int32,
  cell_name : String,
  record_index : Int32,
  byte_offset : Int32,
  elem_label : String,
) -> Unit {
  if grid_dbu > 1 {
    let mut off_grid = false
    for p in pts {
      if p.x % grid_dbu != 0 || p.y % grid_dbu != 0 {
        off_grid = true
        break
      }
    }
    if off_grid {
      push_issue(
        issues,
        Warning,
        "GDS-W102",
        record_index,
        byte_offset,
        cell_name,
        elem_label +
        " contains off-grid coordinates relative to " +
        grid_dbu.to_string() +
        " DBU grid",
      )
    }
  }
  let mut has_dup = false
  for i = 0; i + 1 < pts.length(); i = i + 1 {
    if pts[i] == pts[i + 1] {
      has_dup = true
      break
    }
  }
  if has_dup {
    push_issue(
      issues,
      Warning,
      "GDS-W101",
      record_index,
      byte_offset,
      cell_name,
      elem_label + " contains duplicate consecutive vertices",
    )
  }
  let mut non_manhattan = false
  for i = 0; i + 1 < pts.length(); i = i + 1 {
    let dx = pts[i + 1].x - pts[i].x
    let dy = pts[i + 1].y - pts[i].y
    if dx != 0 && dy != 0 {
      non_manhattan = true
      break
    }
  }
  if non_manhattan {
    push_issue(
      issues,
      Warning,
      "GDS-W103",
      record_index,
      byte_offset,
      cell_name,
      elem_label + " contains non-Manhattan diagonal segment(s)",
    )
  }
}

///|
fn check_layer_range(
  issues : Array[AuditIssue],
  layer : Int32,
  dtype : Int32,
  cell_name : String,
  record_index : Int32,
  byte_offset : Int32,
) -> Unit {
  if layer < 0 || layer > 255 || dtype < 0 || dtype > 255 {
    push_issue(
      issues,
      Warning,
      "GDS-W106",
      record_index,
      byte_offset,
      cell_name,
      "Layer/datatype (" +
      layer.to_string() +
      ", " +
      dtype.to_string() +
      ") outside classic Calma 0..255 range",
    )
  }
}

///|
fn audit_element_geometry(
  issues : Array[AuditIssue],
  elem : GdsElement,
  cell_name : String,
  record_index : Int32,
  byte_offset : Int32,
  grid_dbu : Int32,
) -> Unit {
  match elem {
    Boundary(b) => {
      check_layer_range(
        issues,
        b.layer,
        b.datatype,
        cell_name,
        record_index,
        byte_offset,
      )
      if b.points.length() < 4 {
        push_issue(
          issues,
          Error,
          "GDS-E102",
          record_index,
          byte_offset,
          cell_name,
          "BOUNDARY has fewer than 4 vertices (" +
          b.points.length().to_string() +
          ")",
        )
      }
      if !b.points.is_empty() && b.points[0] != b.points[b.points.length() - 1] {
        push_issue(
          issues,
          Error,
          "GDS-E101",
          record_index,
          byte_offset,
          cell_name,
          "BOUNDARY polygon is not closed (first vertex != last vertex)",
        )
      }
      let pts_f : Array[PointF] = Array(capacity=b.points.length())
      for p in b.points {
        pts_f.push(PointF::new(p.x.to_double(), p.y.to_double()))
      }
      if b.points.length() >= 3 && polygon_area(pts_f) <= 1.0e-12 {
        push_issue(
          issues,
          Error,
          "GDS-E103",
          record_index,
          byte_offset,
          cell_name,
          "BOUNDARY polygon is degenerate with zero area",
        )
      }
      check_point_grid_and_dup(
        issues,
        b.points,
        grid_dbu,
        cell_name,
        record_index,
        byte_offset,
        "BOUNDARY",
      )
    }
    Path(p) => {
      check_layer_range(
        issues,
        p.layer,
        p.datatype,
        cell_name,
        record_index,
        byte_offset,
      )
      if p.points.length() < 2 {
        push_issue(
          issues,
          Error,
          "GDS-E107",
          record_index,
          byte_offset,
          cell_name,
          "PATH requires at least 2 centerline points",
        )
      }
      if p.width < 0 {
        push_issue(
          issues,
          Warning,
          "GDS-W104",
          record_index,
          byte_offset,
          cell_name,
          "PATH has negative width (" +
          p.width.to_string() +
          "), indicating fixed unscaled width",
        )
      } else if p.width == 0 {
        push_issue(
          issues,
          Warning,
          "GDS-W104",
          record_index,
          byte_offset,
          cell_name,
          "PATH has zero width",
        )
      }
      check_point_grid_and_dup(
        issues,
        p.points,
        grid_dbu,
        cell_name,
        record_index,
        byte_offset,
        "PATH",
      )
    }
    Sref(s) => {
      if s.mag is Some(m) {
        if !m.is_finite() || m <= 0.0 {
          push_issue(
            issues,
            Error,
            "GDS-E107",
            record_index,
            byte_offset,
            cell_name,
            "SREF has non-positive or non-finite MAG",
          )
        }
      }
      check_point_grid_and_dup(
        issues,
        [s.origin],
        grid_dbu,
        cell_name,
        record_index,
        byte_offset,
        "SREF",
      )
    }
    Aref(a) => {
      if a.cols <= 0 || a.rows <= 0 {
        push_issue(
          issues,
          Error,
          "GDS-E104",
          record_index,
          byte_offset,
          cell_name,
          "AREF COLROW must be positive, got (" +
          a.cols.to_string() +
          ", " +
          a.rows.to_string() +
          ")",
        )
      }
      if a.mag is Some(m) {
        if !m.is_finite() || m <= 0.0 {
          push_issue(
            issues,
            Error,
            "GDS-E107",
            record_index,
            byte_offset,
            cell_name,
            "AREF has non-positive or non-finite MAG",
          )
        }
      }
      if grid_dbu > 1 {
        let pts = [a.origin, a.col_end, a.row_end]
        for p in pts {
          if p.x % grid_dbu != 0 || p.y % grid_dbu != 0 {
            push_issue(
              issues,
              Warning,
              "GDS-W102",
              record_index,
              byte_offset,
              cell_name,
              "AREF anchor coordinates are off-grid",
            )
            break
          }
        }
      }
    }
    Text(t) => {
      check_layer_range(
        issues,
        t.layer,
        t.texttype,
        cell_name,
        record_index,
        byte_offset,
      )
      if t.mag is Some(m) {
        if !m.is_finite() || m <= 0.0 {
          push_issue(
            issues,
            Error,
            "GDS-E107",
            record_index,
            byte_offset,
            cell_name,
            "TEXT has non-positive or non-finite MAG",
          )
        }
      }
    }
    Box(bx) => {
      check_layer_range(
        issues,
        bx.layer,
        bx.boxtype,
        cell_name,
        record_index,
        byte_offset,
      )
      if bx.points.length() != 5 {
        push_issue(
          issues,
          Error,
          "GDS-E102",
          record_index,
          byte_offset,
          cell_name,
          "BOX requires 5 vertices, got " + bx.points.length().to_string(),
        )
      }
      if !bx.points.is_empty() &&
        bx.points[0] != bx.points[bx.points.length() - 1] {
        push_issue(
          issues,
          Error,
          "GDS-E101",
          record_index,
          byte_offset,
          cell_name,
          "BOX is not closed",
        )
      }
    }
    Node(nd) =>
      check_layer_range(
        issues,
        nd.layer,
        nd.nodetype,
        cell_name,
        record_index,
        byte_offset,
      )
  }
}

///|
fn audit_library_hierarchy_and_cells(
  issues : Array[AuditIssue],
  lib : GdsLibrary,
  grid_dbu : Int32,
  check_elements : Bool,
) -> Unit {
  if !lib.user_unit_per_dbu.is_finite() ||
    lib.user_unit_per_dbu <= 0.0 ||
    !lib.meters_per_dbu.is_finite() ||
    lib.meters_per_dbu <= 0.0 {
    push_issue(
      issues,
      Error,
      "GDS-E107",
      -1,
      0,
      "",
      "Library UNITS must be finite and strictly positive",
    )
  }
  let seen_cells : Map[String, Bool] = Map([])
  for cell in lib.cells {
    if seen_cells.contains(cell.name) {
      push_issue(
        issues,
        Warning,
        "GDS-W105",
        -1,
        0,
        cell.name,
        "Duplicate cell definition: " + cell.name,
      )
    } else {
      seen_cells[cell.name] = true
    }
    if cell.elements.is_empty() {
      push_issue(
        issues,
        Warning,
        "GDS-W105",
        -1,
        0,
        cell.name,
        "Cell " + cell.name + " contains no elements",
      )
    }
    if check_elements {
      for elem in cell.elements {
        audit_element_geometry(issues, elem, cell.name, -1, 0, grid_dbu)
      }
    }
  }
  let dag = build_cell_dag(lib)
  for pair in dag.dangling_refs {
    push_issue(
      issues,
      Error,
      "GDS-E106",
      -1,
      0,
      pair.0,
      "Dangling reference from cell " + pair.0 + " to undefined cell " + pair.1,
    )
  }
  for cyc in dag.cycles {
    let mut chain = ""
    for i, name in cyc {
      if i > 0 {
        chain = chain + " -> "
      }
      chain = chain + name
    }
    let head = if cyc.is_empty() { "" } else { cyc[0] }
    push_issue(
      issues,
      Error,
      "GDS-E105",
      -1,
      0,
      head,
      "Cyclic cell reference detected: " + chain,
    )
  }
}

///|
/// Audits an in-memory `GdsLibrary` AST for hierarchy cycles, dangling references,
/// unclosed/degenerate polygons, invalid `AREF` dimensions, off-grid vertices,
/// non-Manhattan edges, and duplicate/empty cells without ever panicking.
///
/// ```mbt check
/// test {
///   let lib = @gdsii.sample_cmos_nand2()
///   let rep = @gdsii.audit_library(lib)
///   inspect(rep.error_count, content="0")
///   inspect(rep.warning_count, content="0")
/// }
/// ```
pub fn audit_library(lib : GdsLibrary, grid_dbu~ : Int32 = 5) -> AuditReport {
  let issues : Array[AuditIssue] = []
  audit_library_hierarchy_and_cells(issues, lib, grid_dbu, true)
  build_report(issues, 0, lib.cells.length())
}

///|
/// Audits raw GDSII binary bytes across both framing/stream syntax and
/// cell hierarchy/geometry rules, returning structured `AuditIssue` diagnostics
/// and guaranteeing zero panics on any truncated or corrupted input.
///
/// ```mbt check
/// test {
///   let bad = @gdsii.sample_audit_defects()
///   let rep = @gdsii.audit_bytes(bad)
///   inspect(rep.error_count > 0, content="true")
/// }
/// ```
pub fn audit_bytes(data : Bytes, grid_dbu~ : Int32 = 5) -> AuditReport {
  let issues : Array[AuditIssue] = []
  let n = data.length()
  if n == 0 {
    push_issue(
      issues,
      Error,
      "GDS-E001",
      0,
      0,
      "",
      "Empty GDSII stream (0 bytes)",
    )
    return build_report(issues, 0, 0)
  }
  let mut pos = 0
  let mut rec_idx = 0
  let mut seen_header = false
  let mut seen_bgnlib = false
  let mut seen_libname = false
  let mut seen_units = false
  let mut seen_endlib = false
  let mut in_cell = false
  let mut cur_cell_name : String? = None
  let mut cur_cell_ctime = Timestamp::default()
  let mut cur_cell_mtime = Timestamp::default()
  let mut cur_elems : Array[GdsElement] = []
  let mut cur_elem : PendingElem? = None
  let mut cur_elem_rec_idx = 0
  let mut cur_elem_offset = 0
  let mut version = 600
  let mut lib_mod = Timestamp::default()
  let mut lib_acc = Timestamp::default()
  let mut lib_name = "<unnamed>"
  let mut u_unit = 0.001
  let mut m_unit = 1.0e-9
  let cells : Array[GdsCell] = []
  while pos < n {
    let rem = n - pos
    if seen_endlib {
      let mut all_zero = true
      for i = pos; i < n; i = i + 1 {
        if data[i] != b'\x00' {
          all_zero = false
          break
        }
      }
      if all_zero {
        break
      }
      if rem < 2 {
        push_issue(
          issues,
          Warning,
          "GDS-W001",
          rec_idx,
          pos,
          "",
          "Trailing non-zero padding byte after ENDLIB",
        )
        break
      }
    }
    if rem < 4 {
      push_issue(
        issues,
        Error,
        "GDS-E001",
        rec_idx,
        pos,
        cur_cell_name.unwrap_or(""),
        "Truncated 4-byte record header at EOF (" +
        rem.to_string() +
        " bytes remaining)",
      )
      break
    }
    let rec_len = (data[pos].to_int() << 8) | data[pos + 1].to_int()
    if rec_len == 0 && seen_endlib {
      pos = pos + 2
      continue
    }
    if rec_len < 4 || rec_len % 2 != 0 {
      push_issue(
        issues,
        Error,
        "GDS-E001",
        rec_idx,
        pos,
        cur_cell_name.unwrap_or(""),
        "Invalid GDSII record length " + rec_len.to_string(),
      )
      break
    }
    if rem < rec_len {
      push_issue(
        issues,
        Error,
        "GDS-E002",
        rec_idx,
        pos,
        cur_cell_name.unwrap_or(""),
        "Truncated record payload: declared " +
        rec_len.to_string() +
        " bytes, only " +
        rem.to_string() +
        " remaining",
      )
      break
    }
    let rec_type = RecordType::from_code(data[pos + 2].to_int())
    let dt_code = data[pos + 3].to_int()
    let data_type = DataType::from_code(dt_code)
    let body = data[pos + 4:pos + rec_len]
    let payload_res : Result[RecordPayload, GdsError] = Ok(
      decode_payload(data_type, body),
    ) catch {
      e => Err(e)
    }
    let offset = pos
    pos = pos + rec_len
    let idx = rec_idx
    rec_idx = rec_idx + 1
    match payload_res {
      Err(err) => {
        push_issue(
          issues,
          Error,
          "GDS-E003",
          idx,
          offset,
          cur_cell_name.unwrap_or(""),
          "Record payload error: " + err.to_string(),
        )
        continue
      }
      Ok(payload) => {
        if seen_endlib {
          push_issue(
            issues,
            Error,
            "GDS-E005",
            idx,
            offset,
            "",
            "Record appears after ENDLIB: " + @debug.to_string(rec_type),
          )
          continue
        }
        if !seen_header {
          if rec_type == Header {
            seen_header = true
            match payload {
              Int2s(xs) =>
                if xs.length() == 1 {
                  version = xs[0]
                } else {
                  push_issue(
                    issues,
                    Error,
                    "GDS-E003",
                    idx,
                    offset,
                    "",
                    "HEADER must have 1 INT2 version word",
                  )
                }
              _ =>
                push_issue(
                  issues,
                  Error,
                  "GDS-E003",
                  idx,
                  offset,
                  "",
                  "HEADER must use INT2 payload",
                )
            }
          } else {
            push_issue(
              issues,
              Error,
              "GDS-E004",
              idx,
              offset,
              "",
              "First record must be HEADER, found " + @debug.to_string(rec_type),
            )
            seen_header = true
          }
          continue
        }
        if !seen_bgnlib && rec_type != BgnLib {
          push_issue(
            issues,
            Error,
            "GDS-E004",
            idx,
            offset,
            "",
            "Expected BGNLIB after HEADER, found " + @debug.to_string(rec_type),
          )
          seen_bgnlib = true
        }
        match rec_type {
          BgnLib => {
            seen_bgnlib = true
            let ts_res : Result[(Timestamp, Timestamp), GdsError] = Ok(
              parse_two_timestamps(payload, "BGNLIB"),
            ) catch {
              e => Err(e)
            }
            match ts_res {
              Ok((m, a)) => {
                lib_mod = m
                lib_acc = a
              }
              Err(e) =>
                push_issue(
                  issues,
                  Error,
                  "GDS-E003",
                  idx,
                  offset,
                  "",
                  e.to_string(),
                )
            }
          }
          LibName =>
            match payload {
              Ascii(s) => {
                lib_name = s
                seen_libname = true
              }
              _ =>
                push_issue(
                  issues,
                  Error,
                  "GDS-E003",
                  idx,
                  offset,
                  "",
                  "LIBNAME expects ASCII payload",
                )
            }
          Units => {
            seen_units = true
            match payload {
              Real8s(xs) =>
                if xs.length() == 2 {
                  u_unit = xs[0]
                  m_unit = xs[1]
                } else {
                  push_issue(
                    issues,
                    Error,
                    "GDS-E003",
                    idx,
                    offset,
                    "",
                    "UNITS requires 2 REAL8 values",
                  )
                }
              _ =>
                push_issue(
                  issues,
                  Error,
                  "GDS-E003",
                  idx,
                  offset,
                  "",
                  "UNITS expects REAL8 payload",
                )
            }
          }
          BgnStr => {
            if !seen_units {
              push_issue(
                issues,
                Error,
                "GDS-E005",
                idx,
                offset,
                "",
                "BGNSTR appeared before UNITS",
              )
            }
            if in_cell {
              push_issue(
                issues,
                Error,
                "GDS-E004",
                idx,
                offset,
                cur_cell_name.unwrap_or(""),
                "Nested BGNSTR before ENDSTR",
              )
            }
            in_cell = true
            cur_cell_name = None
            cur_elems = []
            cur_elem = None
            let ts_res : Result[(Timestamp, Timestamp), GdsError] = Ok(
              parse_two_timestamps(payload, "BGNSTR"),
            ) catch {
              e => Err(e)
            }
            match ts_res {
              Ok((ct, mt)) => {
                cur_cell_ctime = ct
                cur_cell_mtime = mt
              }
              Err(e) =>
                push_issue(
                  issues,
                  Error,
                  "GDS-E003",
                  idx,
                  offset,
                  "",
                  e.to_string(),
                )
            }
          }
          StrName =>
            if !in_cell {
              push_issue(
                issues,
                Error,
                "GDS-E005",
                idx,
                offset,
                "",
                "STRNAME outside structure",
              )
            } else {
              match payload {
                Ascii(s) => cur_cell_name = Some(s)
                _ =>
                  push_issue(
                    issues,
                    Error,
                    "GDS-E003",
                    idx,
                    offset,
                    "",
                    "STRNAME expects ASCII payload",
                  )
              }
            }
          EndStr => {
            if cur_elem is Some(_) {
              push_issue(
                issues,
                Error,
                "GDS-E004",
                idx,
                offset,
                cur_cell_name.unwrap_or(""),
                "ENDSTR encountered before ENDEL",
              )
              cur_elem = None
            }
            if !in_cell {
              push_issue(
                issues,
                Error,
                "GDS-E005",
                idx,
                offset,
                "",
                "ENDSTR outside structure",
              )
            } else {
              let cname = match cur_cell_name {
                Some(s) => s
                None => {
                  push_issue(
                    issues,
                    Error,
                    "GDS-E004",
                    idx,
                    offset,
                    "",
                    "Structure closed without STRNAME",
                  )
                  "<unnamed>"
                }
              }
              cells.push({
                name: cname,
                creation_time: cur_cell_ctime,
                mod_time: cur_cell_mtime,
                elements: cur_elems,
              })
              in_cell = false
              cur_cell_name = None
              cur_elems = []
            }
          }
          EndLib => {
            if cur_elem is Some(_) {
              push_issue(
                issues,
                Error,
                "GDS-E004",
                idx,
                offset,
                cur_cell_name.unwrap_or(""),
                "ENDLIB encountered before ENDEL",
              )
              cur_elem = None
            }
            if in_cell {
              push_issue(
                issues,
                Error,
                "GDS-E004",
                idx,
                offset,
                cur_cell_name.unwrap_or(""),
                "ENDLIB encountered before ENDSTR",
              )
              in_cell = false
            }
            seen_endlib = true
          }
          Boundary | Path | Sref | Aref | Text | Box | Node => {
            if !in_cell {
              push_issue(
                issues,
                Error,
                "GDS-E005",
                idx,
                offset,
                "",
                "Element appeared outside structure",
              )
              continue
            }
            if cur_elem is Some(_) {
              push_issue(
                issues,
                Error,
                "GDS-E004",
                idx,
                offset,
                cur_cell_name.unwrap_or(""),
                "New element started before previous ENDEL",
              )
            }
            let kind = match rec_type {
              Boundary => ElemBoundary
              Path => ElemPath
              Sref => ElemSref
              Aref => ElemAref
              Text => ElemText
              Box => ElemBox
              _ => ElemNode
            }
            cur_elem = Some(PendingElem::new(kind))
            cur_elem_rec_idx = idx
            cur_elem_offset = offset
          }
          EndEl =>
            match cur_elem {
              None =>
                push_issue(
                  issues,
                  Error,
                  "GDS-E005",
                  idx,
                  offset,
                  cur_cell_name.unwrap_or(""),
                  "ENDEL without active element",
                )
              Some(pe) => {
                let fin_res : Result[GdsElement, GdsError] = Ok(
                  finalize_element(pe),
                ) catch {
                  e => Err(e)
                }
                match fin_res {
                  Ok(el) => {
                    cur_elems.push(el)
                    audit_element_geometry(
                      issues,
                      el,
                      cur_cell_name.unwrap_or(""),
                      cur_elem_rec_idx,
                      cur_elem_offset,
                      grid_dbu,
                    )
                  }
                  Err(e) =>
                    push_issue(
                      issues,
                      Error,
                      "GDS-E006",
                      cur_elem_rec_idx,
                      cur_elem_offset,
                      cur_cell_name.unwrap_or(""),
                      e.to_string(),
                    )
                }
                cur_elem = None
              }
            }
          _ =>
            if cur_elem is Some(pe) {
              let step_res : Result[Unit, GdsError] = Ok(
                match rec_type {
                  ElFlags =>
                    pe.elflags = Some(expect_bitarray(payload, "ELFLAGS"))
                  Plex => pe.plex = Some(expect_single_int4(payload, "PLEX"))
                  Layer => pe.layer = expect_single_int2(payload, "LAYER")
                  Datatype | TextType | BoxType | NodeType =>
                    pe.sub_type = expect_single_int2(payload, "DATATYPE")
                  PathType =>
                    pe.path_type = Some(expect_single_int2(payload, "PATHTYPE"))
                  Width => pe.width = Some(expect_single_int4(payload, "WIDTH"))
                  BgnExtn =>
                    pe.bgn_extn = Some(expect_single_int4(payload, "BGNEXTN"))
                  EndExtn =>
                    pe.end_extn = Some(expect_single_int4(payload, "ENDEXTN"))
                  Presentation =>
                    pe.presentation = Some(
                      TextPresentation::from_bits(
                        expect_bitarray(payload, "PRESENTATION"),
                      ),
                    )
                  Sname => pe.sname = Some(expect_ascii(payload, "SNAME"))
                  Strans =>
                    pe.strans = Some(
                      Strans::from_bits(expect_bitarray(payload, "STRANS")),
                    )
                  Mag => pe.mag = Some(expect_single_real8(payload, "MAG"))
                  Angle =>
                    pe.angle = Some(expect_single_real8(payload, "ANGLE"))
                  ColRow =>
                    match payload {
                      Int2s(xs) =>
                        if xs.length() == 2 {
                          pe.cols = Some(xs[0])
                          pe.rows = Some(xs[1])
                        } else {
                          raise GdsError::InvalidPayloadLength(
                            "COLROW requires 2 INT2 values",
                          )
                        }
                      _ =>
                        raise GdsError::UnexpectedRecord(
                          "COLROW expects INT2 payload",
                        )
                    }
                  Xy =>
                    match payload {
                      Int4s(xs) =>
                        if xs.length() % 2 == 0 {
                          for i = 0; i < xs.length(); i = i + 2 {
                            pe.points.push({ x: xs[i], y: xs[i + 1], })
                          }
                        } else {
                          raise GdsError::InvalidPayloadLength(
                            "XY coordinates must be 8-byte aligned pairs",
                          )
                        }
                      _ =>
                        raise GdsError::UnexpectedRecord(
                          "XY expects INT4 payload",
                        )
                    }
                  AsciiStringRec =>
                    pe.text = Some(expect_ascii(payload, "STRING"))
                  PropAttr =>
                    pe.pending_propattr = Some(
                      expect_single_int2(payload, "PROPATTR"),
                    )
                  PropValue => {
                    let v = expect_ascii(payload, "PROPVALUE")
                    match pe.pending_propattr {
                      Some(a) => {
                        pe.properties.push({ attr: a, value: v, })
                        pe.pending_propattr = None
                      }
                      None =>
                        raise GdsError::UnexpectedRecord(
                          "PROPVALUE without preceding PROPATTR",
                        )
                    }
                  }
                  _ =>
                    raise GdsError::UnexpectedRecord(
                      "Unexpected record inside element: " +
                      @debug.to_string(rec_type),
                    )
                },
              ) catch {
                e => Err(e)
              }
              if step_res is Err(e) {
                let code = match e {
                  InvalidPayloadLength(_) => "GDS-E003"
                  _ => "GDS-E005"
                }
                push_issue(
                  issues,
                  Error,
                  code,
                  idx,
                  offset,
                  cur_cell_name.unwrap_or(""),
                  e.to_string(),
                )
              }
            }
        }
      }
    }
  }
  if !seen_libname && seen_header {
    push_issue(
      issues,
      Error,
      "GDS-E004",
      rec_idx,
      pos,
      "",
      "Missing required LIBNAME record",
    )
  }
  if !seen_units && seen_header {
    push_issue(
      issues,
      Error,
      "GDS-E004",
      rec_idx,
      pos,
      "",
      "Missing required UNITS record",
    )
  }
  if !seen_endlib {
    push_issue(
      issues,
      Error,
      "GDS-E004",
      rec_idx,
      pos,
      cur_cell_name.unwrap_or(""),
      "Stream terminated before ENDLIB",
    )
  }
  let lib : GdsLibrary = {
    version,
    name: lib_name,
    mod_time: lib_mod,
    access_time: lib_acc,
    user_unit_per_dbu: u_unit,
    meters_per_dbu: m_unit,
    reflibs: [],
    fonts: [],
    attrtable: None,
    generations: None,
    cells,
  }
  audit_library_hierarchy_and_cells(issues, lib, grid_dbu, false)
  build_report(issues, rec_idx, cells.length())
}
