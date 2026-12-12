///|
let in_bytes : Array[Byte] = []

///|
let out_bytes : Array[Byte] = []

///|
let retained_bytes : Ref[Bytes?] = Ref(None)

///|
let retained_library : Ref[@gdsii.GdsLibrary?] = Ref(None)

///|
fn decode_input(
  raw : Bytes,
  use_retained : Bool,
) -> @gdsii.GdsLibrary raise @gdsii.GdsError {
  if use_retained {
    guard retained_library.val is Some(lib) else {
      raise @gdsii.InvalidGeometry("No decoded GDSII session is available")
    }
    lib
  } else {
    @gdsii.decode_bytes(raw)
  }
}

///|
#export_name("reset_in")
pub fn reset_in() -> Unit {
  in_bytes.clear()
}

///|
#export_name("push_in")
pub fn push_in(b : Int32) -> Unit {
  in_bytes.push((b & 0xFF).to_byte())
}

///|
#export_name("out_len")
pub fn out_len() -> Int32 {
  out_bytes.length()
}

///|
#export_name("out_byte")
pub fn out_byte(i : Int32) -> Int32 {
  if i >= 0 && i < out_bytes.length() {
    out_bytes[i].to_int()
  } else {
    0
  }
}

///|
fn set_out_bytes(bs : Bytes) -> Unit {
  out_bytes.clear()
  for b in bs {
    out_bytes.push(b)
  }
}

///|
fn set_out_str(s : String) -> Unit {
  set_out_bytes(@utf8.encode(s))
}

///|
fn write_json_str(sb : StringBuilder, s : String) -> Unit {
  sb.write_string(Json::string(s).stringify())
}

///|
fn write_bbox_json(sb : StringBuilder, bb : @gdsii.BBox?) -> Unit {
  match bb {
    None => sb.write_string("null")
    Some(b) => {
      sb.write_string("{\"min_x\":")
      sb.write_string(b.min_x.to_string())
      sb.write_string(",\"min_y\":")
      sb.write_string(b.min_y.to_string())
      sb.write_string(",\"max_x\":")
      sb.write_string(b.max_x.to_string())
      sb.write_string(",\"max_y\":")
      sb.write_string(b.max_y.to_string())
      sb.write_char('}')
    }
  }
}

///|
fn write_points_json(sb : StringBuilder, pts : Array[@gdsii.Point]) -> Unit {
  sb.write_char('[')
  for i, p in pts {
    if i > 0 {
      sb.write_char(',')
    }
    sb.write_char('[')
    sb.write_string(p.x.to_string())
    sb.write_char(',')
    sb.write_string(p.y.to_string())
    sb.write_char(']')
  }
  sb.write_char(']')
}

///|
fn write_points_f_json(sb : StringBuilder, pts : Array[@gdsii.PointF]) -> Unit {
  sb.write_char('[')
  for i, p in pts {
    if i > 0 {
      sb.write_char(',')
    }
    sb.write_char('[')
    sb.write_string(p.x.to_string())
    sb.write_char(',')
    sb.write_string(p.y.to_string())
    sb.write_char(']')
  }
  sb.write_char(']')
}

///|
fn write_props_json(sb : StringBuilder, props : Array[@gdsii.Property]) -> Unit {
  sb.write_char('[')
  for i, pr in props {
    if i > 0 {
      sb.write_char(',')
    }
    sb.write_string("{\"attr\":")
    sb.write_string(pr.attr.to_string())
    sb.write_string(",\"value\":")
    write_json_str(sb, pr.value)
    sb.write_char('}')
  }
  sb.write_char(']')
}

///|
fn write_strans_json(sb : StringBuilder, st : @gdsii.Strans?) -> Unit {
  match st {
    None => sb.write_string("null")
    Some(s) => {
      sb.write_string("{\"reflection_x\":")
      sb.write_string(if s.reflection_x { "true" } else { "false" })
      sb.write_string(",\"abs_mag\":")
      sb.write_string(if s.abs_mag { "true" } else { "false" })
      sb.write_string(",\"abs_angle\":")
      sb.write_string(if s.abs_angle { "true" } else { "false" })
      sb.write_char('}')
    }
  }
}

///|
fn write_opt_double(sb : StringBuilder, v : Double?) -> Unit {
  match v {
    None => sb.write_string("null")
    Some(x) => sb.write_string(x.to_string())
  }
}

///|
fn write_opt_int(sb : StringBuilder, v : Int32?) -> Unit {
  match v {
    None => sb.write_string("null")
    Some(x) => sb.write_string(x.to_string())
  }
}

///|
fn write_audit_json(sb : StringBuilder, rep : @gdsii.AuditReport) -> Unit {
  sb.write_string("{\"error_count\":")
  sb.write_string(rep.error_count.to_string())
  sb.write_string(",\"warning_count\":")
  sb.write_string(rep.warning_count.to_string())
  sb.write_string(",\"record_count\":")
  sb.write_string(rep.record_count.to_string())
  sb.write_string(",\"cell_count\":")
  sb.write_string(rep.cell_count.to_string())
  sb.write_string(",\"issues\":[")
  for i, iss in rep.issues {
    if i > 0 {
      sb.write_char(',')
    }
    sb.write_string("{\"severity\":")
    let sev = match iss.severity {
      Error => "error"
      Warning => "warning"
    }
    write_json_str(sb, sev)
    sb.write_string(",\"code\":")
    write_json_str(sb, iss.code)
    sb.write_string(",\"record_index\":")
    sb.write_string(iss.record_index.to_string())
    sb.write_string(",\"byte_offset\":")
    sb.write_string(iss.byte_offset.to_string())
    sb.write_string(",\"cell_name\":")
    write_json_str(sb, iss.cell_name)
    sb.write_string(",\"message\":")
    write_json_str(sb, iss.message)
    sb.write_char('}')
  }
  sb.write_string("]}")
}

///|
fn write_density_json(sb : StringBuilder, rep : @gdsii.DensityReport) -> Unit {
  sb.write_string("{\"cell_name\":")
  write_json_str(sb, rep.cell_name)
  sb.write_string(",\"chip_bbox\":")
  write_bbox_json(sb, rep.chip_bbox)
  sb.write_string(",\"chip_area_um2\":")
  sb.write_string(rep.chip_area_um2.to_string())
  sb.write_string(",\"cmp_layer\":")
  match rep.cmp_layer {
    None => sb.write_string("null")
    Some(pair) => {
      sb.write_char('[')
      sb.write_string(pair.0.to_string())
      sb.write_char(',')
      sb.write_string(pair.1.to_string())
      sb.write_char(']')
    }
  }
  sb.write_string(",\"cmp_window_pass\":")
  sb.write_string(if rep.cmp_window_pass { "true" } else { "false" })
  sb.write_string(",\"max_tile_density\":")
  sb.write_string(rep.max_tile_density.to_string())
  sb.write_string(",\"min_tile_density\":")
  sb.write_string(rep.min_tile_density.to_string())
  sb.write_string(",\"layers\":[")
  for i, l in rep.layers {
    if i > 0 {
      sb.write_char(',')
    }
    sb.write_string("{\"layer\":")
    sb.write_string(l.layer.to_string())
    sb.write_string(",\"datatype\":")
    sb.write_string(l.datatype.to_string())
    sb.write_string(",\"polygon_count\":")
    sb.write_string(l.polygon_count.to_string())
    sb.write_string(",\"area_dbu2\":")
    sb.write_string(l.area_dbu2.to_string())
    sb.write_string(",\"area_um2\":")
    sb.write_string(l.area_um2.to_string())
    sb.write_string(",\"density_ratio\":")
    sb.write_string(l.density_ratio.to_string())
    sb.write_string(",\"bbox\":")
    write_bbox_json(sb, l.bbox)
    sb.write_char('}')
  }
  sb.write_string("],\"tiles\":[")
  for i, t in rep.tiles {
    if i > 0 {
      sb.write_char(',')
    }
    sb.write_string("{\"col\":")
    sb.write_string(t.col.to_string())
    sb.write_string(",\"row\":")
    sb.write_string(t.row.to_string())
    sb.write_string(",\"density_ratio\":")
    sb.write_string(t.density_ratio.to_string())
    sb.write_string(",\"bbox\":")
    write_bbox_json(sb, Some(t.bbox))
    sb.write_char('}')
  }
  sb.write_string("]}")
}

///|
fn write_element_json(sb : StringBuilder, elem : @gdsii.GdsElement) -> Unit {
  match elem {
    Boundary(b) => {
      sb.write_string("{\"kind\":\"boundary\",\"layer\":")
      sb.write_string(b.layer.to_string())
      sb.write_string(",\"datatype\":")
      sb.write_string(b.datatype.to_string())
      sb.write_string(",\"points\":")
      write_points_json(sb, b.points)
      sb.write_string(",\"properties\":")
      write_props_json(sb, b.properties)
      sb.write_char('}')
    }
    Path(p) => {
      sb.write_string("{\"kind\":\"path\",\"layer\":")
      sb.write_string(p.layer.to_string())
      sb.write_string(",\"datatype\":")
      sb.write_string(p.datatype.to_string())
      sb.write_string(",\"path_type\":")
      sb.write_string(p.path_type.to_string())
      sb.write_string(",\"width\":")
      sb.write_string(p.width.to_string())
      sb.write_string(",\"bgn_extn\":")
      write_opt_int(sb, p.bgn_extn)
      sb.write_string(",\"end_extn\":")
      write_opt_int(sb, p.end_extn)
      sb.write_string(",\"points\":")
      write_points_json(sb, p.points)
      sb.write_string(",\"polygon\":")
      write_points_f_json(sb, @gdsii.path_to_polygon(p))
      sb.write_string(",\"properties\":")
      write_props_json(sb, p.properties)
      sb.write_char('}')
    }
    Sref(s) => {
      sb.write_string("{\"kind\":\"sref\",\"sname\":")
      write_json_str(sb, s.sname)
      sb.write_string(",\"strans\":")
      write_strans_json(sb, s.strans)
      sb.write_string(",\"mag\":")
      write_opt_double(sb, s.mag)
      sb.write_string(",\"angle\":")
      write_opt_double(sb, s.angle)
      sb.write_string(",\"origin\":[")
      sb.write_string(s.origin.x.to_string())
      sb.write_char(',')
      sb.write_string(s.origin.y.to_string())
      sb.write_string("],\"properties\":")
      write_props_json(sb, s.properties)
      sb.write_char('}')
    }
    Aref(a) => {
      sb.write_string("{\"kind\":\"aref\",\"sname\":")
      write_json_str(sb, a.sname)
      sb.write_string(",\"cols\":")
      sb.write_string(a.cols.to_string())
      sb.write_string(",\"rows\":")
      sb.write_string(a.rows.to_string())
      sb.write_string(",\"strans\":")
      write_strans_json(sb, a.strans)
      sb.write_string(",\"mag\":")
      write_opt_double(sb, a.mag)
      sb.write_string(",\"angle\":")
      write_opt_double(sb, a.angle)
      sb.write_string(",\"origin\":[")
      sb.write_string(a.origin.x.to_string())
      sb.write_char(',')
      sb.write_string(a.origin.y.to_string())
      sb.write_string("],\"col_end\":[")
      sb.write_string(a.col_end.x.to_string())
      sb.write_char(',')
      sb.write_string(a.col_end.y.to_string())
      sb.write_string("],\"row_end\":[")
      sb.write_string(a.row_end.x.to_string())
      sb.write_char(',')
      sb.write_string(a.row_end.y.to_string())
      sb.write_string("],\"properties\":")
      write_props_json(sb, a.properties)
      sb.write_char('}')
    }
    Text(t) => {
      sb.write_string("{\"kind\":\"text\",\"layer\":")
      sb.write_string(t.layer.to_string())
      sb.write_string(",\"texttype\":")
      sb.write_string(t.texttype.to_string())
      sb.write_string(",\"presentation\":")
      match t.presentation {
        None => sb.write_string("null")
        Some(pres) => {
          sb.write_string("{\"font\":")
          sb.write_string(pres.font.to_string())
          sb.write_string(",\"vertical\":")
          sb.write_string(pres.vertical.to_string())
          sb.write_string(",\"horizontal\":")
          sb.write_string(pres.horizontal.to_string())
          sb.write_char('}')
        }
      }
      sb.write_string(",\"strans\":")
      write_strans_json(sb, t.strans)
      sb.write_string(",\"mag\":")
      write_opt_double(sb, t.mag)
      sb.write_string(",\"angle\":")
      write_opt_double(sb, t.angle)
      sb.write_string(",\"origin\":[")
      sb.write_string(t.origin.x.to_string())
      sb.write_char(',')
      sb.write_string(t.origin.y.to_string())
      sb.write_string("],\"text\":")
      write_json_str(sb, t.text)
      sb.write_string(",\"properties\":")
      write_props_json(sb, t.properties)
      sb.write_char('}')
    }
    Box(bx) => {
      sb.write_string("{\"kind\":\"box\",\"layer\":")
      sb.write_string(bx.layer.to_string())
      sb.write_string(",\"boxtype\":")
      sb.write_string(bx.boxtype.to_string())
      sb.write_string(",\"points\":")
      write_points_json(sb, bx.points)
      sb.write_string(",\"properties\":")
      write_props_json(sb, bx.properties)
      sb.write_char('}')
    }
    Node(nd) => {
      sb.write_string("{\"kind\":\"node\",\"layer\":")
      sb.write_string(nd.layer.to_string())
      sb.write_string(",\"nodetype\":")
      sb.write_string(nd.nodetype.to_string())
      sb.write_string(",\"points\":")
      write_points_json(sb, nd.points)
      sb.write_string(",\"properties\":")
      write_props_json(sb, nd.properties)
      sb.write_char('}')
    }
  }
}

///|
fn write_flat_json(sb : StringBuilder, flat : @gdsii.FlattenedCell) -> Unit {
  sb.write_string("{\"ok\":true,\"name\":")
  write_json_str(sb, flat.name)
  sb.write_string(",\"bbox\":")
  write_bbox_json(sb, flat.bbox)
  sb.write_string(",\"polygons\":[")
  for i, poly in flat.polygons {
    if i > 0 {
      sb.write_char(',')
    }
    sb.write_string("{\"layer\":")
    sb.write_string(poly.layer.to_string())
    sb.write_string(",\"datatype\":")
    sb.write_string(poly.datatype.to_string())
    sb.write_string(",\"source_cell\":")
    write_json_str(sb, poly.source_cell)
    sb.write_string(",\"points\":")
    write_points_f_json(sb, poly.points)
    sb.write_char('}')
  }
  sb.write_string("],\"texts\":[")
  for i, tx in flat.texts {
    if i > 0 {
      sb.write_char(',')
    }
    sb.write_string("{\"layer\":")
    sb.write_string(tx.layer.to_string())
    sb.write_string(",\"texttype\":")
    sb.write_string(tx.texttype.to_string())
    sb.write_string(",\"x\":")
    sb.write_string(tx.position.x.to_string())
    sb.write_string(",\"y\":")
    sb.write_string(tx.position.y.to_string())
    sb.write_string(",\"text\":")
    write_json_str(sb, tx.text)
    sb.write_string(",\"angle\":")
    sb.write_string(tx.angle.to_string())
    sb.write_string(",\"mag\":")
    sb.write_string(tx.mag.to_string())
    sb.write_char('}')
  }
  sb.write_string("]}")
}

///|
fn write_library_json(
  sb : StringBuilder,
  lib : @gdsii.GdsLibrary,
  audit : @gdsii.AuditReport,
) -> Unit {
  let dag = @gdsii.build_cell_dag(lib)
  sb.write_string("{\"ok\":true,\"version\":")
  sb.write_string(lib.version.to_string())
  sb.write_string(",\"name\":")
  write_json_str(sb, lib.name)
  sb.write_string(",\"user_unit_per_dbu\":")
  sb.write_string(lib.user_unit_per_dbu.to_string())
  sb.write_string(",\"meters_per_dbu\":")
  sb.write_string(lib.meters_per_dbu.to_string())
  sb.write_string(",\"top_cells\":[")
  for i, tc in dag.top_cells {
    if i > 0 {
      sb.write_char(',')
    }
    write_json_str(sb, tc)
  }
  sb.write_string("],\"dag\":{\"edges\":[")
  for i, e in dag.edges {
    if i > 0 {
      sb.write_char(',')
    }
    sb.write_char('[')
    write_json_str(sb, e.0)
    sb.write_char(',')
    write_json_str(sb, e.1)
    sb.write_char(']')
  }
  sb.write_string("],\"dangling_refs\":[")
  for i, d in dag.dangling_refs {
    if i > 0 {
      sb.write_char(',')
    }
    sb.write_char('[')
    write_json_str(sb, d.0)
    sb.write_char(',')
    write_json_str(sb, d.1)
    sb.write_char(']')
  }
  sb.write_string("],\"cycles\":[")
  for i, cyc in dag.cycles {
    if i > 0 {
      sb.write_char(',')
    }
    sb.write_char('[')
    for j, cn in cyc {
      if j > 0 {
        sb.write_char(',')
      }
      write_json_str(sb, cn)
    }
    sb.write_char(']')
  }
  sb.write_string("]},\"cells\":[")
  for i, cell in lib.cells {
    if i > 0 {
      sb.write_char(',')
    }
    sb.write_string("{\"name\":")
    write_json_str(sb, cell.name)
    sb.write_string(",\"elements\":[")
    for j, el in cell.elements {
      if j > 0 {
        sb.write_char(',')
      }
      write_element_json(sb, el)
    }
    sb.write_string("]}")
  }
  sb.write_string("],\"audit\":")
  write_audit_json(sb, audit)
  sb.write_char('}')
}

///|
fn json_str_or(obj : Map[String, Json], key : String, def : String) -> String {
  match obj.get(key) {
    Some(String(s)) => s
    _ => def
  }
}

///|
fn json_int_or(obj : Map[String, Json], key : String, def : Int32) -> Int32 {
  match obj.get(key) {
    Some(Number(n, ..)) => n.to_int()
    _ => def
  }
}

///|
fn json_opt_int(obj : Map[String, Json], key : String) -> Int32? {
  match obj.get(key) {
    Some(Number(n, ..)) => Some(n.to_int())
    _ => None
  }
}

///|
fn json_double_or(
  obj : Map[String, Json],
  key : String,
  def : Double,
) -> Double {
  match obj.get(key) {
    Some(Number(n, ..)) => n
    _ => def
  }
}

///|
fn json_opt_double(obj : Map[String, Json], key : String) -> Double? {
  match obj.get(key) {
    Some(Number(n, ..)) => Some(n)
    _ => None
  }
}

///|
fn json_bool_or(obj : Map[String, Json], key : String, def : Bool) -> Bool {
  match obj.get(key) {
    Some(True) => true
    Some(False) => false
    _ => def
  }
}

///|
fn parse_point_json(j : Json) -> @gdsii.Point {
  match j {
    Array(arr) =>
      if arr.length() >= 2 {
        let x = match arr[0] {
          Number(n, ..) => n.to_int()
          _ => 0
        }
        let y = match arr[1] {
          Number(n, ..) => n.to_int()
          _ => 0
        }
        @gdsii.Point::new(x, y)
      } else {
        @gdsii.Point::new(0, 0)
      }
    _ => @gdsii.Point::new(0, 0)
  }
}

///|
fn parse_points_json(
  obj : Map[String, Json],
  key : String,
) -> Array[@gdsii.Point] {
  let out : Array[@gdsii.Point] = []
  match obj.get(key) {
    Some(Array(arr)) =>
      for item in arr {
        out.push(parse_point_json(item))
      }
    _ => ()
  }
  out
}

///|
fn parse_props_json(obj : Map[String, Json]) -> Array[@gdsii.Property] {
  let out : Array[@gdsii.Property] = []
  match obj.get("properties") {
    Some(Array(arr)) =>
      for item in arr {
        if item is Object(po) {
          let attr = json_int_or(po, "attr", 1)
          let val = json_str_or(po, "value", "")
          out.push(@gdsii.Property::new(attr, val))
        }
      }
    _ => ()
  }
  out
}

///|
fn parse_strans_json(obj : Map[String, Json]) -> @gdsii.Strans? {
  match obj.get("strans") {
    Some(Object(so)) =>
      Some(
        @gdsii.Strans::new(
          reflection_x=json_bool_or(so, "reflection_x", false),
          abs_mag=json_bool_or(so, "abs_mag", false),
          abs_angle=json_bool_or(so, "abs_angle", false),
        ),
      )
    _ => None
  }
}

///|
fn parse_library_from_json(j : Json) -> @gdsii.GdsLibrary raise @gdsii.GdsError {
  guard j is Object(root) else {
    raise @gdsii.InvalidGeometry("JSON root must be an object")
  }
  let name = json_str_or(root, "name", "LIB")
  let version = json_int_or(root, "version", 600)
  let uu = json_double_or(root, "user_unit_per_dbu", 0.001)
  let m = json_double_or(root, "meters_per_dbu", 1.0e-9)
  let cells : Array[@gdsii.GdsCell] = []
  if root.get("cells") is Some(Array(cell_arr)) {
    for cj in cell_arr {
      guard cj is Object(co) else { continue }
      let cname = json_str_or(co, "name", "CELL")
      let elems : Array[@gdsii.GdsElement] = []
      if co.get("elements") is Some(Array(earr)) {
        for ej in earr {
          guard ej is Object(eo) else { continue }
          let kind = json_str_or(eo, "kind", "")
          let props = parse_props_json(eo)
          match kind {
            "boundary" =>
              elems.push(
                Boundary(
                  @gdsii.Boundary::new(
                    json_int_or(eo, "layer", 0),
                    json_int_or(eo, "datatype", 0),
                    parse_points_json(eo, "points"),
                    properties=props,
                  ),
                ),
              )
            "path" =>
              elems.push(
                Path(
                  @gdsii.Path::new(
                    json_int_or(eo, "layer", 0),
                    json_int_or(eo, "datatype", 0),
                    parse_points_json(eo, "points"),
                    width=json_int_or(eo, "width", 0),
                    path_type=json_int_or(eo, "path_type", 0),
                    bgn_extn=json_opt_int(eo, "bgn_extn"),
                    end_extn=json_opt_int(eo, "end_extn"),
                    properties=props,
                  ),
                ),
              )
            "sref" => {
              let orig = match eo.get("origin") {
                Some(pj) => parse_point_json(pj)
                None => @gdsii.Point::new(0, 0)
              }
              elems.push(
                Sref(
                  @gdsii.Sref::new(
                    json_str_or(eo, "sname", ""),
                    orig,
                    strans=parse_strans_json(eo),
                    mag=json_opt_double(eo, "mag"),
                    angle=json_opt_double(eo, "angle"),
                    properties=props,
                  ),
                ),
              )
            }
            "aref" => {
              let orig = match eo.get("origin") {
                Some(pj) => parse_point_json(pj)
                None => @gdsii.Point::new(0, 0)
              }
              let ce = match eo.get("col_end") {
                Some(pj) => parse_point_json(pj)
                None => orig
              }
              let re = match eo.get("row_end") {
                Some(pj) => parse_point_json(pj)
                None => orig
              }
              elems.push(
                Aref(
                  @gdsii.Aref::new(
                    json_str_or(eo, "sname", ""),
                    json_int_or(eo, "cols", 1),
                    json_int_or(eo, "rows", 1),
                    orig,
                    ce,
                    re,
                    strans=parse_strans_json(eo),
                    mag=json_opt_double(eo, "mag"),
                    angle=json_opt_double(eo, "angle"),
                    properties=props,
                  ),
                ),
              )
            }
            "text" => {
              let orig = match eo.get("origin") {
                Some(pj) => parse_point_json(pj)
                None => @gdsii.Point::new(0, 0)
              }
              let pres = match eo.get("presentation") {
                Some(Object(po)) =>
                  Some(
                    @gdsii.TextPresentation::from_bits(
                      ((json_int_or(po, "font", 0) & 3) << 4) |
                      ((json_int_or(po, "vertical", 0) & 3) << 2) |
                      (json_int_or(po, "horizontal", 0) & 3),
                    ),
                  )
                _ => None
              }
              elems.push(
                Text(
                  @gdsii.Text::new(
                    json_int_or(eo, "layer", 0),
                    json_int_or(eo, "texttype", 0),
                    orig,
                    json_str_or(eo, "text", ""),
                    presentation=pres,
                    strans=parse_strans_json(eo),
                    mag=json_opt_double(eo, "mag"),
                    angle=json_opt_double(eo, "angle"),
                    properties=props,
                  ),
                ),
              )
            }
            "box" =>
              elems.push(
                Box(
                  @gdsii.Box::new(
                    json_int_or(eo, "layer", 0),
                    json_int_or(eo, "boxtype", 0),
                    parse_points_json(eo, "points"),
                    properties=props,
                  ),
                ),
              )
            "node" =>
              elems.push(
                Node(
                  @gdsii.Node::new(
                    json_int_or(eo, "layer", 0),
                    json_int_or(eo, "nodetype", 0),
                    parse_points_json(eo, "points"),
                    properties=props,
                  ),
                ),
              )
            _ => ()
          }
        }
      }
      cells.push(@gdsii.GdsCell::new(cname, elements=elems))
    }
  }
  @gdsii.GdsLibrary::new(
    name,
    version~,
    user_unit_per_dbu=uu,
    meters_per_dbu=m,
    cells~,
  )
}

///|
fn write_drc_json(sb : StringBuilder, rep : @gdsii.DrcReport) -> Unit {
  sb.write_string("{\"cell_name\":")
  write_json_str(sb, rep.cell_name)
  sb.write_string(",\"rules_checked\":")
  sb.write_string(rep.rules_checked.to_string())
  sb.write_string(",\"rules_applied\":")
  sb.write_string(rep.rules_applied.to_string())
  sb.write_string(",\"violation_count\":")
  sb.write_string(rep.violation_count.to_string())
  sb.write_string(",\"approximate_rules\":[")
  for i, name in rep.approximate_rules {
    if i > 0 {
      sb.write_char(',')
    }
    write_json_str(sb, name)
  }
  sb.write_char(']')
  sb.write_string(",\"violations\":[")
  for i, v in rep.violations {
    if i > 0 {
      sb.write_char(',')
    }
    sb.write_string("{\"rule_name\":")
    write_json_str(sb, v.rule_name)
    sb.write_string(",\"kind\":")
    let kind_s = match v.kind {
      MinWidth => "min_width"
      MinSpacing => "min_spacing"
      Enclosure => "enclosure"
    }
    write_json_str(sb, kind_s)
    sb.write_string(",\"layer\":")
    sb.write_string(v.layer.to_string())
    sb.write_string(",\"datatype\":")
    sb.write_string(v.datatype.to_string())
    sb.write_string(",\"measured_dbu\":")
    sb.write_string(v.measured_dbu.to_string())
    sb.write_string(",\"threshold_dbu\":")
    sb.write_string(v.threshold_dbu.to_string())
    sb.write_string(",\"bbox\":")
    write_bbox_json(sb, Some(v.bbox))
    sb.write_string(",\"poly_indices\":[")
    for j, pidx in v.poly_indices {
      if j > 0 {
        sb.write_char(',')
      }
      sb.write_string(pidx.to_string())
    }
    sb.write_string("],\"message\":")
    write_json_str(sb, v.message)
    sb.write_char('}')
  }
  sb.write_string("]}")
}

///|
fn write_real8_inspect_json(
  sb : StringBuilder,
  info : @gdsii.Real8Inspect,
) -> Unit {
  sb.write_string("{\"hex\":")
  write_json_str(sb, info.hex)
  sb.write_string(",\"sign\":")
  sb.write_string(info.sign.to_string())
  sb.write_string(",\"exp_ibm\":")
  sb.write_string(info.exp_ibm.to_string())
  sb.write_string(",\"exp_unbiased\":")
  sb.write_string(info.exp_unbiased.to_string())
  sb.write_string(",\"mantissa_hex\":")
  write_json_str(sb, info.mantissa_hex)
  sb.write_string(",\"value\":")
  sb.write_string(info.value.to_string())
  sb.write_char('}')
}

///|
fn write_units_real8_json(sb : StringBuilder, raw : Bytes) -> Unit {
  let n = raw.length()
  let mut pos = 0
  let mut seen_endlib = false
  while pos + 4 <= n {
    let rec_len = (raw[pos].to_int() << 8) | raw[pos + 1].to_int()
    if rec_len == 0 && seen_endlib {
      pos = pos + 2
      continue
    }
    if rec_len < 4 || rec_len % 2 != 0 || pos + rec_len > n {
      break
    }
    let rt = raw[pos + 2].to_int()
    let dt = raw[pos + 3].to_int()
    if rt == 0x03 && dt == 0x05 && rec_len == 20 {
      let r1 : Result[@gdsii.Real8Inspect, @gdsii.GdsError] = Ok(
        @gdsii.inspect_real8_bytes(raw[pos + 4:pos + 12]),
      ) catch {
        e => Err(e)
      }
      let r2 : Result[@gdsii.Real8Inspect, @gdsii.GdsError] = Ok(
        @gdsii.inspect_real8_bytes(raw[pos + 12:pos + 20]),
      ) catch {
        e => Err(e)
      }
      match (r1, r2) {
        (Ok(u1), Ok(u2)) => {
          sb.write_string("{\"byte_offset\":")
          sb.write_string(pos.to_string())
          sb.write_string(",\"user_unit\":")
          write_real8_inspect_json(sb, u1)
          sb.write_string(",\"meters_per_dbu\":")
          write_real8_inspect_json(sb, u2)
          sb.write_char('}')
          return
        }
        _ => ()
      }
    }
    if rt == 0x04 {
      seen_endlib = true
    }
    pos = pos + rec_len
  }
  sb.write_string("null")
}

///|
fn write_records_json(
  sb : StringBuilder,
  recs : Array[@gdsii.RecordSummary],
) -> Unit {
  sb.write_char('[')
  for i, r in recs {
    if i > 0 {
      sb.write_char(',')
    }
    sb.write_string("{\"index\":")
    sb.write_string(r.index.to_string())
    sb.write_string(",\"byte_offset\":")
    sb.write_string(r.byte_offset.to_string())
    sb.write_string(",\"byte_len\":")
    sb.write_string(r.byte_len.to_string())
    sb.write_string(",\"record_type\":")
    write_json_str(sb, r.record_type)
    sb.write_string(",\"data_type\":")
    write_json_str(sb, r.data_type)
    sb.write_string(",\"summary\":")
    write_json_str(sb, r.summary)
    sb.write_string(",\"raw_hex\":")
    write_json_str(sb, r.raw_hex)
    sb.write_char('}')
  }
  sb.write_char(']')
}

///|
fn frame_length(a : Byte, b : Byte, c : Byte, d : Byte) -> Int32 {
  (a.to_int() << 24) | (b.to_int() << 16) | (c.to_int() << 8) | d.to_int()
}

///|
fn parse_framed_payload(
  raw : Bytes,
  use_retained : Bool,
) -> Result[(Map[String, Json], @gdsii.GdsLibrary), String] {
  if raw.length() < 4 {
    return Err("Export payload too short")
  }
  let jlen = frame_length(raw[0], raw[1], raw[2], raw[3])
  if jlen < 0 || jlen > raw.length() - 4 {
    return Err("Invalid export header length")
  }
  let opt_txt = @utf8.decode(raw[4:4 + jlen]) catch {
    _ => return Err("Invalid UTF-8 in JSON options")
  }
  let gds_raw = if use_retained { b"" } else { raw[4 + jlen:].to_owned() }
  let lib_res : Result[@gdsii.GdsLibrary, @gdsii.GdsError] = Ok(
    decode_input(gds_raw, use_retained),
  ) catch {
    e => Err(e)
  }
  match lib_res {
    Err(e) => Err(e.to_string())
    Ok(lib) => {
      let parsed : Result[Json, Error] = Ok(@json.parse(opt_txt)) catch {
        e => Err(e)
      }
      match parsed {
        Ok(Object(opts)) => Ok((opts, lib))
        _ => Err("Invalid export JSON options")
      }
    }
  }
}

///|
fn parse_layer_pairs(opts : Map[String, Json]) -> Array[(Int32, Int32)]? {
  if opts.get("layers") is Some(Array(larr)) {
    let keep : Array[(Int32, Int32)] = []
    for item in larr {
      if item is Array(pair) && pair.length() >= 2 {
        let l = match pair[0] {
          Number(n, ..) => n.to_int()
          _ => 0
        }
        let d = match pair[1] {
          Number(n, ..) => n.to_int()
          _ => 0
        }
        keep.push((l, d))
      }
    }
    Some(keep)
  } else {
    None
  }
}

///|
fn svg_layer_color(layer : Int32) -> String {
  match layer {
    1 => "#3B82F6"
    2 => "#22C55E"
    3 => "#EF4444"
    4 => "#14B8A6"
    5 => "#F97316"
    6 => "#FACC15"
    7 => "#38BDF8"
    8 => "#A3E635"
    9 => "#E879F9"
    _ => {
      let palette = [
        "#60A5FA", "#34D399", "#FB7185", "#FBBF24", "#2DD4BF", "#F472B6",
      ]
      let idx = (layer % 6 + 6) % 6
      palette[idx]
    }
  }
}

///|
fn write_xml_escaped(sb : StringBuilder, s : String) -> Unit {
  for ch in s {
    match ch {
      '&' => sb.write_string("&amp;")
      '<' => sb.write_string("&lt;")
      '>' => sb.write_string("&gt;")
      '"' => sb.write_string("&quot;")
      _ => sb.write_char(ch)
    }
  }
}

///|
fn build_flat_svg(
  flat : @gdsii.FlattenedCell,
  theme : String,
  keep_set : Map[(Int32, Int32), Bool]?,
) -> String {
  let polys : Array[@gdsii.FlatPolygon] = []
  let mut bb : @gdsii.BBox? = None
  for p in flat.polygons {
    let keep = match keep_set {
      Some(m) => m.contains((p.layer, p.datatype))
      None => true
    }
    if keep {
      polys.push(p)
      if @gdsii.BBox::from_points(p.points) is Some(pb) {
        bb = match bb {
          None => Some(pb)
          Some(acc) => Some(acc.union(pb))
        }
      }
    }
  }
  let box_val = bb.unwrap_or(@gdsii.BBox::new(0.0, 0.0, 1000.0, 1000.0))
  let raw_w = if box_val.width() > 1.0 { box_val.width() } else { 100.0 }
  let raw_h = if box_val.height() > 1.0 { box_val.height() } else { 100.0 }
  let pad = 0.06 * (if raw_w > raw_h { raw_w } else { raw_h })
  let vw = raw_w + 2.0 * pad
  let vh = raw_h + 2.0 * pad
  let is_light = theme == "light"
  let bg = if is_light { "#FFFFFF" } else { "#0B0F14" }
  let label_fill = if is_light { "#111827" } else { "#F8FAFC" }
  let sw = (vw * 0.0014).to_string()
  let font_sz = (vw * 0.018).to_string()
  let sb = StringBuilder::StringBuilder(capacity=4096)
  sb.write_string("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 ")
  sb.write_string(vw.to_string())
  sb.write_char(' ')
  sb.write_string(vh.to_string())
  sb.write_string("\">\n<rect width=\"100%\" height=\"100%\" fill=\"")
  sb.write_string(bg)
  sb.write_string("\"/>\n")
  let grouped : Map[(Int32, Int32), Array[@gdsii.FlatPolygon]] = Map([])
  let order : Array[(Int32, Int32)] = []
  for p in polys {
    let key = (p.layer, p.datatype)
    match grouped.get(key) {
      Some(arr) => arr.push(p)
      None => {
        grouped[key] = [p]
        order.push(key)
      }
    }
  }
  order.sort_by(fn(a, b) {
    if a.0 != b.0 {
      a.0.compare(b.0)
    } else {
      a.1.compare(b.1)
    }
  })
  for key in order {
    let color = svg_layer_color(key.0)
    sb.write_string("<g id=\"layer-")
    sb.write_string(key.0.to_string())
    sb.write_char('-')
    sb.write_string(key.1.to_string())
    sb.write_string("\" fill=\"")
    sb.write_string(color)
    sb.write_string("\" fill-opacity=\"0.35\" stroke=\"")
    sb.write_string(color)
    sb.write_string("\" stroke-width=\"")
    sb.write_string(sw)
    sb.write_string("\">\n")
    for p in grouped.get(key).unwrap_or([]) {
      sb.write_string("<polygon points=\"")
      for j, pt in p.points {
        if j > 0 {
          sb.write_char(' ')
        }
        let sx = pt.x - box_val.min_x + pad
        let sy = box_val.max_y - pt.y + pad
        sb.write_string(sx.to_string())
        sb.write_char(',')
        sb.write_string(sy.to_string())
      }
      sb.write_string("\"/>\n")
    }
    sb.write_string("</g>\n")
  }
  let visible_texts : Array[@gdsii.FlatText] = []
  for tx in flat.texts {
    let keep = match keep_set {
      Some(m) =>
        m.contains((tx.layer, tx.texttype)) || m.contains((tx.layer, 0))
      None => true
    }
    if keep {
      visible_texts.push(tx)
    }
  }
  if !visible_texts.is_empty() {
    sb.write_string("<g id=\"labels\" fill=\"")
    sb.write_string(label_fill)
    sb.write_string(
      "\" font-family=\"ui-monospace,Consolas,monospace\" font-size=\"",
    )
    sb.write_string(font_sz)
    sb.write_string("\" text-anchor=\"middle\" dominant-baseline=\"middle\">\n")
    for tx in visible_texts {
      let sx = tx.position.x - box_val.min_x + pad
      let sy = box_val.max_y - tx.position.y + pad
      sb.write_string("<text x=\"")
      sb.write_string(sx.to_string())
      sb.write_string("\" y=\"")
      sb.write_string(sy.to_string())
      sb.write_string("\">")
      write_xml_escaped(sb, tx.text)
      sb.write_string("</text>\n")
    }
    sb.write_string("</g>\n")
  }
  sb.write_string("</svg>\n")
  sb.to_string()
}

///|
fn write_netlist_json(sb : StringBuilder, nl : @gdsii.NetlistReport) -> Unit {
  sb.write_string("{\"cell_name\":")
  write_json_str(sb, nl.cell_name)
  sb.write_string(",\"net_count\":")
  sb.write_string(nl.net_count.to_string())
  sb.write_string(",\"incomplete_diffusion\":")
  sb.write_string(nl.incomplete_diffusion.to_string())
  sb.write_string(",\"poly_to_net\":[")
  for i, nid in nl.poly_to_net {
    if i > 0 {
      sb.write_char(',')
    }
    sb.write_string(nid.to_string())
  }
  sb.write_string("],\"nets\":[")
  for i, net in nl.nets {
    if i > 0 {
      sb.write_char(',')
    }
    write_extracted_net_json(sb, net)
  }
  sb.write_string("]}")
}

///|
fn write_extracted_net_json(
  sb : StringBuilder,
  net : @gdsii.ExtractedNet,
) -> Unit {
  sb.write_string("{\"id\":")
  sb.write_string(net.id.to_string())
  sb.write_string(",\"name\":")
  write_json_str(sb, net.name)
  sb.write_string(",\"labels\":[")
  for j, lbl in net.labels {
    if j > 0 {
      sb.write_char(',')
    }
    write_json_str(sb, lbl)
  }
  sb.write_string("],\"poly_indices\":[")
  for j, pidx in net.poly_indices {
    if j > 0 {
      sb.write_char(',')
    }
    sb.write_string(pidx.to_string())
  }
  sb.write_string("],\"layers\":[")
  for j, pair in net.layers {
    if j > 0 {
      sb.write_char(',')
    }
    sb.write_char('[')
    sb.write_string(pair.0.to_string())
    sb.write_char(',')
    sb.write_string(pair.1.to_string())
    sb.write_char(']')
  }
  sb.write_string("],\"via_count\":")
  sb.write_string(net.via_count.to_string())
  sb.write_string(",\"bbox\":")
  write_bbox_json(sb, Some(net.bbox))
  sb.write_char('}')
}

///|
fn write_mos_json(sb : StringBuilder, mos : @gdsii.MosReport) -> Unit {
  sb.write_string("{\"cell_name\":")
  write_json_str(sb, mos.cell_name)
  sb.write_string(",\"gate_count\":")
  sb.write_string(mos.gate_count.to_string())
  sb.write_string(",\"pmos_count\":")
  sb.write_string(mos.pmos_count.to_string())
  sb.write_string(",\"nmos_count\":")
  sb.write_string(mos.nmos_count.to_string())
  sb.write_string(",\"rotated_channel_estimates\":")
  sb.write_string(mos.rotated_channel_estimates.to_string())
  sb.write_string(",\"unchecked_pairs\":")
  sb.write_string(mos.unchecked_pairs.to_string())
  sb.write_string(",\"gates\":[")
  for i, g in mos.gates {
    if i > 0 {
      sb.write_char(',')
    }
    sb.write_string("{\"id\":")
    sb.write_string(g.id.to_string())
    sb.write_string(",\"kind\":")
    write_json_str(sb, g.kind)
    sb.write_string(",\"width_dbu\":")
    sb.write_string(g.width_dbu.to_string())
    sb.write_string(",\"length_dbu\":")
    sb.write_string(g.length_dbu.to_string())
    sb.write_string(",\"w_over_l\":")
    sb.write_string(g.w_over_l.to_string())
    sb.write_string(",\"area_dbu2\":")
    sb.write_string(g.area_dbu2.to_string())
    sb.write_string(",\"bbox\":")
    write_bbox_json(sb, Some(g.bbox))
    sb.write_string(",\"points\":")
    write_points_f_json(sb, g.points)
    sb.write_char('}')
  }
  sb.write_string("]}")
}

///|
fn parse_poly_list_json(
  obj : Map[String, Json],
  key : String,
) -> Array[Array[@gdsii.Point]] {
  let out : Array[Array[@gdsii.Point]] = []
  if obj.get(key) is Some(Array(polys)) {
    for poly_j in polys {
      if poly_j is Array(pts_j) {
        let pts : Array[@gdsii.Point] = []
        for p_j in pts_j {
          pts.push(parse_point_json(p_j))
        }
        out.push(pts)
      }
    }
  }
  out
}

///|
fn decode_region_ring(
  json : Json,
) -> Array[@gdsii.PointF] raise @gdsii.GdsError {
  guard json is Array(points) else {
    raise @gdsii.InvalidGeometry("Expected a region ring")
  }
  let result : Array[@gdsii.PointF] = []
  for point in points {
    guard point is Array([Number(x, ..), Number(y, ..)]) else {
      raise @gdsii.InvalidGeometry("Expected a pair of DBU coordinates")
    }
    result.push(@gdsii.PointF::new(x, y))
  }
  result
}

///|
fn decode_regions(json : Json) -> Array[@gdsii.Region] raise @gdsii.GdsError {
  guard json is Array(items) else {
    raise @gdsii.InvalidGeometry("Expected a list of regions")
  }
  let regions : Array[@gdsii.Region] = []
  for item in items {
    guard item is Object(fields) && fields.get("outer") is Some(outer) else {
      raise @gdsii.InvalidGeometry("Region requires an outer ring")
    }
    let holes : Array[Array[@gdsii.PointF]] = []
    if fields.get("holes") is Some(Array(rings)) {
      for ring in rings {
        holes.push(decode_region_ring(ring))
      }
    }
    regions.push(@gdsii.Region::new(decode_region_ring(outer), holes~))
  }
  regions
}

///|
fn run_region_command(raw : Bytes) -> Int32 raise Error {
  guard @json.parse(@utf8.decode_lossy(raw[:])) is Object(request) else {
    raise @gdsii.InvalidGeometry("Expected a region request")
  }
  let a = decode_regions(request.get("a").unwrap_or(Json::array([])))
  let b = decode_regions(request.get("b").unwrap_or(Json::array([])))
  let precision = json_double_or(request, "precision", 1.0e-6)
  let regions = match json_str_or(request, "op", "or") {
    "or" => @gdsii.region_boolean(a, b, Union, precision~)
    "and" => @gdsii.region_boolean(a, b, Intersection, precision~)
    "not" => @gdsii.region_boolean(a, b, Difference, precision~)
    "xor" => @gdsii.region_boolean(a, b, Xor, precision~)
    "offset" =>
      @gdsii.region_offset(
        a,
        json_double_or(request, "distance", 0.0),
        precision~,
        miter_limit=json_double_or(request, "miter_limit", 2.0),
      )
    _ => raise @gdsii.InvalidGeometry("Unknown region operation")
  }
  let sb = StringBuilder::StringBuilder(capacity=1024)
  sb.write_string("{\"ok\":true,\"regions\":")
  write_regions_json(sb, regions)
  sb.write_char('}')
  set_out_str(sb.to_string())
  0
}

///|
fn write_regions_json(
  sb : StringBuilder,
  regions : Array[@gdsii.Region],
) -> Unit {
  sb.write_char('[')
  for i, region in regions {
    if i > 0 {
      sb.write_char(',')
    }
    sb.write_string("{\"outer\":")
    write_points_f_json(sb, region.outer)
    sb.write_string(",\"holes\":[")
    for j, hole in region.holes {
      if j > 0 {
        sb.write_char(',')
      }
      write_points_f_json(sb, hole)
    }
    sb.write_string("]}")
  }
  sb.write_char(']')
}

///|
fn err_json(msg : String) -> Int32 {
  let sb = StringBuilder::StringBuilder()
  sb.write_string("{\"ok\":false,\"error\":")
  write_json_str(sb, msg)
  sb.write_char('}')
  set_out_str(sb.to_string())
  1
}

///|
/// Dispatches commands from the host (JS / Wasm-GC Node / Browser):
/// - `cmd == 1`: decode `.gds` in `in_bytes` -> JSON summary + cells + DAG + audit
/// - `cmd == 2`: flatten cell `arg0` (max_depth=`arg1`, allow_dangling/break_cycles=`arg2 != 0`) -> JSON
/// - `cmd == 3`: encode JSON library in `in_bytes` -> raw `.gds` bytes
/// - `cmd == 4`: generate built-in IC sample (`arg0` = 0: NAND2, 1: SRAM4x4, 2: Defects, 3: RingOsc, 4: INV, 5: 6T SRAM, 6: SKY130 HD NAND2) -> `.gds`
/// - `cmd == 5`: re-export filtered/flattened `.gds` (`[4B json_len][json][gds_bytes]`) -> `.gds`
/// - `cmd == 6`: `audit_bytes(in_bytes, grid_dbu=arg0)` -> JSON `AuditReport`
/// - `cmd == 7`: `analyze_density` for cell index `arg0` (`tile_cols=arg1`, `tile_rows=arg2`) -> JSON
/// - `cmd == 8`: `check_drc` for cell index `arg0` -> JSON `DrcReport`
/// - `cmd == 9`: `inspect_records(in_bytes, offset=arg0, limit=arg1)` + `UNITS` `Real8Inspect` -> JSON
/// - `cmd == 10`: vector `.svg` mask export (`[4B json_len][json][gds_bytes]`) -> UTF-8 SVG bytes
/// - `cmd == 11`: single-layer CMP density for cell index `arg0`, layer `arg1`, datatype `arg2` -> JSON
/// - `cmd == 12`: connectivity `extract_nets` + `extract_mos_gates` for cell index `arg0` -> JSON
/// - `cmd == 13`: direct orthogonal boolean RPC (`{"op","a","b"}`) -> JSON polygons + area + bbox
/// - Command 14 opens a retained layout session and returns the library summary.
/// - Command 15 clears that session. Add 100 to analysis and export command IDs
///   to reuse it. Existing commands continue to take explicit bytes.
/// - Command 16 accepts explicit regions with holes and returns Boolean or sizing results.
/// - Commands 17–20 accept framed layout options and return SPICE, LVS, derived
///   layers, and directional enclosure plus isolation candidates respectively.
/// - Command 21 returns parasitic RC estimates and lumped SPEF in framed JSON.
#export_name("run_cmd")
pub fn run_cmd(cmd : Int32, arg0 : Int32, arg1 : Int32, arg2 : Int32) -> Int32 {
  // Reject stray layout bytes before allocating a second copy of the input.
  if cmd >= 117 && cmd <= 121 && in_bytes.length() >= 4 {
    let size = frame_length(in_bytes[0], in_bytes[1], in_bytes[2], in_bytes[3])
    if size != in_bytes.length() - 4 {
      return err_json(
        "Invalid retained frame length: expected only JSON options",
      )
    }
  }
  let raw = Bytes::from_array(in_bytes)
  let use_retained = cmd >= 100
  let cmd = if use_retained { cmd - 100 } else { cmd }
  match cmd {
    15 => {
      retained_bytes.val = None
      retained_library.val = None
      set_out_bytes(b"")
      0
    }
    1 | 14 => {
      if cmd == 14 {
        retained_bytes.val = Some(raw)
        retained_library.val = None
      }
      let lib_res : Result[@gdsii.GdsLibrary, @gdsii.GdsError] = Ok(
        @gdsii.decode_bytes(raw),
      ) catch {
        e => Err(e)
      }
      match lib_res {
        Err(e) => err_json(e.to_string())
        Ok(lib) => {
          if cmd == 14 {
            retained_library.val = Some(lib)
          }
          let grid = if arg0 > 0 { arg0 } else { 5 }
          let rep = @gdsii.audit_bytes(raw, grid_dbu=grid)
          let sb = StringBuilder::StringBuilder(capacity=4096)
          write_library_json(sb, lib, rep)
          set_out_str(sb.to_string())
          0
        }
      }
    }
    2 => {
      let lib_res : Result[@gdsii.GdsLibrary, @gdsii.GdsError] = Ok(
        decode_input(raw, use_retained),
      ) catch {
        e => Err(e)
      }
      match lib_res {
        Err(e) => err_json(e.to_string())
        Ok(lib) => {
          if arg0 < 0 || arg0 >= lib.cells.length() {
            return err_json("Invalid cell index " + arg0.to_string())
          }
          let cname = lib.cells[arg0].name
          let opts = @gdsii.FlattenOptions::new(
            max_depth=arg1,
            allow_dangling=arg2 != 0,
            break_cycles=arg2 != 0,
          )
          let flat_res : Result[@gdsii.FlattenedCell, @gdsii.GdsError] = Ok(
            @gdsii.flatten_cell(lib, cname, options=opts),
          ) catch {
            e => Err(e)
          }
          match flat_res {
            Err(e) => err_json(e.to_string())
            Ok(flat) => {
              let sb = StringBuilder::StringBuilder(capacity=4096)
              write_flat_json(sb, flat)
              set_out_str(sb.to_string())
              0
            }
          }
        }
      }
    }
    3 => {
      let txt = @utf8.decode_lossy(raw[:])
      let parsed : Result[Json, Error] = Ok(@json.parse(txt)) catch {
        e => Err(e)
      }
      match parsed {
        Err(_) => err_json("Invalid JSON input")
        Ok(j) => {
          let res : Result[Bytes, @gdsii.GdsError] = Ok(
            @gdsii.encode_library(parse_library_from_json(j)),
          ) catch {
            e => Err(e)
          }
          match res {
            Err(e) => err_json(e.to_string())
            Ok(gds) => {
              set_out_bytes(gds)
              0
            }
          }
        }
      }
    }
    4 => {
      let res : Result[Bytes, @gdsii.GdsError] = Ok(
        match arg0 {
          0 => @gdsii.encode_library(@gdsii.sample_cmos_nand2())
          1 => @gdsii.encode_library(@gdsii.sample_sram_4x4())
          2 => @gdsii.sample_audit_defects()
          3 => @gdsii.encode_library(@gdsii.sample_ring_oscillator())
          4 => @gdsii.encode_library(@gdsii.sample_cmos_inv())
          5 => @gdsii.encode_library(@gdsii.sample_spice_sram_4x4())
          6 => sky130_nand2_bytes()
          _ => raise @gdsii.InvalidGeometry("Unknown sample index")
        },
      ) catch {
        e => Err(e)
      }
      match res {
        Err(e) => err_json(e.to_string())
        Ok(gds) => {
          set_out_bytes(gds)
          0
        }
      }
    }
    5 =>
      match parse_framed_payload(raw, use_retained) {
        Err(msg) => err_json(msg)
        Ok((opts, lib)) => {
          let mut working = lib
          if parse_layer_pairs(opts) is Some(keep) {
            working = @gdsii.filter_library_layers(working, keep)
          }
          let do_flatten = json_bool_or(opts, "flatten", false)
          let target_cell = json_str_or(
            opts,
            "cell",
            if working.cells.is_empty() {
              ""
            } else {
              working.cells[0].name
            },
          )
          let out_res : Result[Bytes, @gdsii.GdsError] = Ok(
            if do_flatten {
              let flat = @gdsii.flatten_cell(
                working,
                target_cell,
                options=@gdsii.FlattenOptions::new(allow_dangling=true),
              )
              @gdsii.encode_library(
                @gdsii.clip_flattened_to_library(
                  flat,
                  working.user_unit_per_dbu,
                  working.meters_per_dbu,
                  lib_name=working.name,
                ),
              )
            } else {
              @gdsii.encode_library(working)
            },
          ) catch {
            e => Err(e)
          }
          match out_res {
            Err(e) => err_json(e.to_string())
            Ok(out_gds) => {
              set_out_bytes(out_gds)
              0
            }
          }
        }
      }
    6 => {
      let raw = if use_retained {
        retained_bytes.val.unwrap_or(b"")
      } else {
        raw
      }
      let grid = if arg0 > 0 { arg0 } else { 5 }
      let rep = @gdsii.audit_bytes(raw, grid_dbu=grid)
      let sb = StringBuilder::StringBuilder(capacity=1024)
      sb.write_string("{\"ok\":true,\"audit\":")
      write_audit_json(sb, rep)
      sb.write_char('}')
      set_out_str(sb.to_string())
      0
    }
    7 => {
      let lib_res : Result[@gdsii.GdsLibrary, @gdsii.GdsError] = Ok(
        decode_input(raw, use_retained),
      ) catch {
        e => Err(e)
      }
      match lib_res {
        Err(e) => err_json(e.to_string())
        Ok(lib) => {
          if arg0 < 0 || arg0 >= lib.cells.length() {
            return err_json("Invalid cell index")
          }
          let cname = lib.cells[arg0].name
          let tc = if arg1 > 0 { arg1 } else { 4 }
          let tr = if arg2 > 0 { arg2 } else { 4 }
          let den_res : Result[@gdsii.DensityReport, @gdsii.GdsError] = Ok(
            @gdsii.analyze_density(
              lib,
              cname,
              tile_cols=tc,
              tile_rows=tr,
              allow_dangling=true,
              break_cycles=true,
            ),
          ) catch {
            e => Err(e)
          }
          match den_res {
            Err(e) => err_json(e.to_string())
            Ok(den) => {
              let sb = StringBuilder::StringBuilder(capacity=2048)
              sb.write_string("{\"ok\":true,\"density\":")
              write_density_json(sb, den)
              sb.write_char('}')
              set_out_str(sb.to_string())
              0
            }
          }
        }
      }
    }
    8 => {
      let lib_res : Result[@gdsii.GdsLibrary, @gdsii.GdsError] = Ok(
        decode_input(raw, use_retained),
      ) catch {
        e => Err(e)
      }
      match lib_res {
        Err(e) => err_json(e.to_string())
        Ok(lib) => {
          if arg0 < 0 || arg0 >= lib.cells.length() {
            return err_json("Invalid cell index")
          }
          let cname = lib.cells[arg0].name
          let drc_res : Result[@gdsii.DrcReport, @gdsii.GdsError] = Ok(
            @gdsii.check_drc(lib, cname),
          ) catch {
            e => Err(e)
          }
          match drc_res {
            Err(e) => err_json(e.to_string())
            Ok(drc) => {
              let sb = StringBuilder::StringBuilder(capacity=2048)
              sb.write_string("{\"ok\":true,\"drc\":")
              write_drc_json(sb, drc)
              sb.write_char('}')
              set_out_str(sb.to_string())
              0
            }
          }
        }
      }
    }
    9 => {
      let raw = if use_retained {
        retained_bytes.val.unwrap_or(b"")
      } else {
        raw
      }
      let offset = if arg0 > 0 { arg0 } else { 0 }
      let limit = if arg1 > 0 { arg1 } else { 256 }
      let (total, recs) = @gdsii.inspect_records(raw, offset~, limit~)
      let sb = StringBuilder::StringBuilder(capacity=4096)
      sb.write_string("{\"ok\":true,\"total_records\":")
      sb.write_string(total.to_string())
      sb.write_string(",\"byte_length\":")
      sb.write_string(raw.length().to_string())
      sb.write_string(",\"units_real8\":")
      write_units_real8_json(sb, raw)
      sb.write_string(",\"records\":")
      write_records_json(sb, recs)
      sb.write_char('}')
      set_out_str(sb.to_string())
      0
    }
    10 =>
      match parse_framed_payload(raw, use_retained) {
        Err(msg) => err_json(msg)
        Ok((opts, lib)) => {
          let target_cell = json_str_or(
            opts,
            "cell",
            if lib.cells.is_empty() {
              ""
            } else {
              lib.cells[0].name
            },
          )
          let theme = json_str_or(opts, "theme", "dark")
          let keep_set : Map[(Int32, Int32), Bool]? = match
            parse_layer_pairs(opts) {
            Some(pairs) => {
              let m : Map[(Int32, Int32), Bool] = Map([])
              for p in pairs {
                m[p] = true
              }
              Some(m)
            }
            None => None
          }
          let flat_res : Result[@gdsii.FlattenedCell, @gdsii.GdsError] = Ok(
            @gdsii.flatten_cell(
              lib,
              target_cell,
              options=@gdsii.FlattenOptions::new(allow_dangling=true),
            ),
          ) catch {
            e => Err(e)
          }
          match flat_res {
            Err(e) => err_json(e.to_string())
            Ok(flat) => {
              set_out_str(build_flat_svg(flat, theme, keep_set))
              0
            }
          }
        }
      }
    11 => {
      let lib_res : Result[@gdsii.GdsLibrary, @gdsii.GdsError] = Ok(
        decode_input(raw, use_retained),
      ) catch {
        e => Err(e)
      }
      match lib_res {
        Err(e) => err_json(e.to_string())
        Ok(lib) => {
          if arg0 < 0 || arg0 >= lib.cells.length() {
            return err_json("Invalid cell index")
          }
          let cname = lib.cells[arg0].name
          let target = if arg1 >= 0 {
            Some((arg1, if arg2 >= 0 { arg2 } else { 0 }))
          } else {
            None
          }
          let den_res : Result[@gdsii.DensityReport, @gdsii.GdsError] = Ok(
            @gdsii.analyze_density(
              lib,
              cname,
              tile_cols=4,
              tile_rows=4,
              cmp_layer=target,
              allow_dangling=true,
              break_cycles=true,
            ),
          ) catch {
            e => Err(e)
          }
          match den_res {
            Err(e) => err_json(e.to_string())
            Ok(den) => {
              let sb = StringBuilder::StringBuilder(capacity=2048)
              sb.write_string("{\"ok\":true,\"density\":")
              write_density_json(sb, den)
              sb.write_char('}')
              set_out_str(sb.to_string())
              0
            }
          }
        }
      }
    }
    12 => {
      let lib_res : Result[@gdsii.GdsLibrary, @gdsii.GdsError] = Ok(
        decode_input(raw, use_retained),
      ) catch {
        e => Err(e)
      }
      match lib_res {
        Err(e) => err_json(e.to_string())
        Ok(lib) => {
          if arg0 < 0 || arg0 >= lib.cells.length() {
            return err_json("Invalid cell index")
          }
          let cname = lib.cells[arg0].name
          let nl_res : Result[@gdsii.NetlistReport, @gdsii.GdsError] = Ok(
            @gdsii.extract_nets(lib, cname),
          ) catch {
            e => Err(e)
          }
          let mos_res : Result[@gdsii.MosReport, @gdsii.GdsError] = Ok(
            @gdsii.extract_mos_gates(lib, cname),
          ) catch {
            e => Err(e)
          }
          match (nl_res, mos_res) {
            (Ok(nl), Ok(mos)) => {
              let sb = StringBuilder::StringBuilder(capacity=4096)
              sb.write_string("{\"ok\":true,\"netlist\":")
              write_netlist_json(sb, nl)
              sb.write_string(",\"mos\":")
              write_mos_json(sb, mos)
              sb.write_char('}')
              set_out_str(sb.to_string())
              0
            }
            (Err(e), _) => err_json(e.to_string())
            (_, Err(e)) => err_json(e.to_string())
          }
        }
      }
    }
    13 => {
      let txt = @utf8.decode_lossy(raw[:])
      let parsed : Result[Json, Error] = Ok(@json.parse(txt)) catch {
        e => Err(e)
      }
      match parsed {
        Ok(Object(obj)) => {
          let op = json_str_or(obj, "op", "or")
          let a = parse_poly_list_json(obj, "a")
          let b = parse_poly_list_json(obj, "b")
          let res : Result[Array[Array[@gdsii.Point]], @gdsii.GdsError] = Ok(
            match op {
              "or" => @gdsii.boolean_or(a, b)
              "and" => @gdsii.boolean_and(a, b)
              "sub" | "not" => @gdsii.boolean_sub(a, b)
              "xor" => @gdsii.boolean_xor(a, b)
              "union" => @gdsii.union_layer(a)
              _ => raise @gdsii.InvalidGeometry("Unknown boolean op: " + op)
            },
          ) catch {
            e => Err(e)
          }
          match res {
            Err(e) => err_json(e.to_string())
            Ok(polys) => {
              let mut total_area = 0.0
              let mut bb : @gdsii.BBox? = None
              let sb = StringBuilder::StringBuilder(capacity=1024)
              sb.write_string("{\"ok\":true,\"polygons\":[")
              for i, poly in polys {
                if i > 0 {
                  sb.write_char(',')
                }
                write_points_json(sb, poly)
                let pts_f = poly.map(fn(p) {
                  @gdsii.PointF::new(p.x.to_double(), p.y.to_double())
                })
                total_area = total_area + @gdsii.polygon_area(pts_f)
                if @gdsii.BBox::from_points(pts_f) is Some(pb) {
                  bb = match bb {
                    None => Some(pb)
                    Some(prev) => Some(prev.union(pb))
                  }
                }
              }
              sb.write_string("],\"total_area_dbu2\":")
              sb.write_string(total_area.to_string())
              sb.write_string(",\"bbox\":")
              write_bbox_json(sb, bb)
              sb.write_char('}')
              set_out_str(sb.to_string())
              0
            }
          }
        }
        _ => err_json("Invalid JSON boolean request")
      }
    }
    16 => run_region_command(raw) catch { e => err_json(e.to_string()) }
    17 | 18 | 19 | 20 | 21 =>
      run_analysis_command(cmd, raw, use_retained, arg0) catch {
        e => err_json(e.to_string())
      }
    _ => err_json("Unknown bridge command " + cmd.to_string())
  }
}

///|
test "retained analysis rejects extra bytes and malformed UTF-8 before session lookup" {
  for cmd in [117, 118, 119, 120, 121] {
    for payload in [[0, 0, 0, 2, 123, 125, 1], [0, 0, 0, 1, 255]] {
      reset_in()
      for byte in payload {
        push_in(byte)
      }
      assert_eq(run_cmd(cmd, 0, 0, 0), 1)
      let msg = @utf8.decode(Bytes::from_array(out_bytes)[:])
      assert_true(
        msg.contains(
          if payload.length() == 7 {
            "frame length"
          } else {
            "UTF-8"
          },
        ),
      )
    }
  }
  reset_in()
}
