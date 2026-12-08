///|
let in_bytes : Array[Byte] = []

///|
let out_bytes : Array[Byte] = []

///|
pub fn reset_in() -> Unit {
  in_bytes.clear()
}

///|
pub fn push_in(b : Int32) -> Unit {
  in_bytes.push((b & 0xFF).to_byte())
}

///|
pub fn out_len() -> Int32 {
  out_bytes.length()
}

///|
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
/// - `cmd == 2`: flatten cell `arg0` (max_depth=`arg1`, allow_dangling=`arg2 != 0`) -> JSON
/// - `cmd == 3`: encode JSON library in `in_bytes` -> raw `.gds` bytes
/// - `cmd == 4`: generate built-in IC sample (`arg0` = 0: NAND2, 1: SRAM4x4, 2: Defects) -> `.gds`
/// - `cmd == 5`: re-export filtered/flattened `.gds` (`[4B json_len][json][gds_bytes]`) -> `.gds`
/// - `cmd == 6`: `audit_bytes(in_bytes, grid_dbu=arg0)` -> JSON `AuditReport`
/// - `cmd == 7`: `analyze_density` for cell index `arg0` (`tile_cols=arg1`, `tile_rows=arg2`) -> JSON
pub fn run_cmd(cmd : Int32, arg0 : Int32, arg1 : Int32, arg2 : Int32) -> Int32 {
  let raw = Bytes::from_array(in_bytes)
  match cmd {
    1 => {
      let lib_res : Result[@gdsii.GdsLibrary, @gdsii.GdsError] = Ok(
        @gdsii.decode_bytes(raw),
      ) catch {
        e => Err(e)
      }
      match lib_res {
        Err(e) => err_json(e.to_string())
        Ok(lib) => {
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
        @gdsii.decode_bytes(raw),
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
    5 => {
      if raw.length() < 4 {
        return err_json("Export payload too short")
      }
      let jlen = (raw[0].to_int() << 24) |
        (raw[1].to_int() << 16) |
        (raw[2].to_int() << 8) |
        raw[3].to_int()
      if jlen < 0 || 4 + jlen > raw.length() {
        return err_json("Invalid export header length")
      }
      let opt_txt = @utf8.decode_lossy(raw[4:4 + jlen])
      let gds_arr : Array[Byte] = Array(capacity=raw.length() - 4 - jlen)
      for i = 4 + jlen; i < raw.length(); i = i + 1 {
        gds_arr.push(raw[i])
      }
      let gds_raw = Bytes::from_array(gds_arr)
      let lib_res : Result[@gdsii.GdsLibrary, @gdsii.GdsError] = Ok(
        @gdsii.decode_bytes(gds_raw),
      ) catch {
        e => Err(e)
      }
      match lib_res {
        Err(e) => err_json(e.to_string())
        Ok(lib) => {
          let parsed : Result[Json, Error] = Ok(@json.parse(opt_txt)) catch {
            e => Err(e)
          }
          match parsed {
            Err(_) => err_json("Invalid export JSON options")
            Ok(Object(opts)) => {
              let mut working = lib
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
            _ => err_json("Export options must be a JSON object")
          }
        }
      }
    }
    6 => {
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
        @gdsii.decode_bytes(raw),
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
            @gdsii.analyze_density(lib, cname, tile_cols=tc, tile_rows=tr),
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
    _ => err_json("Unknown bridge command " + cmd.to_string())
  }
}
