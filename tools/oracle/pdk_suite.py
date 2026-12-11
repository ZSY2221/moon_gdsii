"""Pinned SKY130 inputs and a generated hierarchical stream interoperability case."""
import hashlib
import json
import math
from pathlib import Path
import tempfile

import gdstk

ENGINES = ("wasm-gc", "js")
FIXTURES = Path(__file__).with_name("fixtures") / "sky130"
HASHES = {
    "sky130_fd_sc_hd__inv_1.gds": "18a9cfa399957c7c7b5fc75175e03fc921d56ecc6b8de8fae34ba301bb7914c4",
    "sky130_fd_sc_hd__nand2_1.gds": "4e7fa6255df901f59151791d6e8ff4c421b63c1ea3822d6d5d25b48221782a3a",
}


def write_hierarchical_fixture(file):
    lib = gdstk.Library("PDK_STYLE", unit=1e-6, precision=1e-9)
    leaf = lib.new_cell("LEAF")
    for i, caps in enumerate(("flush", "round", "extended", (0.13, 0.27))):
        path = gdstk.FlexPath([(0, i * 2), (8, i * 2)], 0.6, ends=caps,
                              simple_path=True, layer=68 + i, datatype=20)
        path.set_gds_property(21 + i, f"CAP_{i}")
        leaf.add(path)
    polygon = gdstk.rectangle((0, 8), (4, 9), layer=65, datatype=20)
    polygon.set_gds_property(10, "ODD")
    polygon.set_gds_property(90, "DEVICE=DIFF")
    leaf.add(polygon, gdstk.Label("PIN", (1, 8.5), layer=65, texttype=16))
    bank = lib.new_cell("BANK")
    array = gdstk.Reference(leaf, (30, -5), columns=3, rows=2,
                            spacing=(30, 25), rotation=math.radians(17),
                            magnification=1.25, x_reflection=True)
    array.set_gds_property(11, "ARRAY_PROP")
    bank.add(array)
    top = lib.new_cell("TOP_PDK_STYLE")
    for origin, deg, reflect in [((-60, 75), 90, True), ((100, 30), -33, False)]:
        ref = gdstk.Reference(bank, origin, rotation=math.radians(deg),
                              x_reflection=reflect)
        ref.set_gds_property(15, "INSTANCE_PROP")
        top.add(ref)
    top.add(gdstk.rectangle((2_147_480, -2_147_483), (2_147_483, -2_147_480),
                            layer=72, datatype=20))
    lib.write_gds(file)


def signature(lib):
    """Compare gdstk-observed DBU geometry, transforms, path ends and properties."""
    dbu = lib.precision / lib.unit

    def point(xy):
        return tuple(round(float(value) / dbu, 6) for value in xy)

    def properties(obj):
        return tuple(sorted((prop[0], prop[1], prop[2].rstrip(b"\0"))
                            for prop in obj.properties if prop[0] == "S_GDS_PROPERTY"))

    by_name = {}
    for c in lib.cells:
        shapes = [(p.layer, p.datatype, tuple(map(point, p.points)), properties(p))
                  for p in c.polygons]
        paths = [(tuple(p.layers), tuple(p.datatypes), tuple(map(point, p.spine())),
                  tuple(map(point, p.widths())),
                  tuple(point(e) if isinstance(e, tuple) else e for e in p.ends),
                  p.scale_width, properties(p)) for p in c.paths]
        refs = [(r.cell_name, point(r.origin), round(r.rotation % math.tau, 10),
                 r.magnification, r.x_reflection,
                 tuple(sorted(map(point, r.repetition.get_offsets()))), properties(r))
                for r in c.references]
        texts = [(t.text, t.layer, t.texttype, point(t.origin), t.anchor,
                  round(t.rotation % math.tau, 10), t.magnification, t.x_reflection,
                  properties(t)) for t in c.labels]
        by_name[c.name] = [sorted(values, key=repr) for values in (shapes, paths, refs, texts)]
    return by_name


def compare_writeback(reference, returned):
    """gdstk can rewrite quantized regular AREFs as equivalent rounded SREFs."""
    def placements(refs):
        items = []
        for cell, (x, y), angle, mag, reflect, offsets, props in refs:
            for dx, dy in offsets or [(0.0, 0.0)]:
                items.append(((cell, angle, mag, reflect, props), (x + dx, y + dy)))
        return sorted(items)
    assert reference.keys() == returned.keys()
    for name, (polys, paths, refs, texts) in reference.items():
        got_polys, got_paths, got_refs, got_texts = returned[name]
        assert (polys, paths, texts) == (got_polys, got_paths, got_texts), name
        for (kind, expected), (actual_kind, actual) in zip(
            placements(refs), placements(got_refs), strict=True
        ):
            assert kind == actual_kind and all(abs(x - y) < 0.501
                                              for x, y in zip(expected, actual)), (name, expected, actual)


def flat_comparison(moon, library, top):
    dbu = library.precision / library.unit
    flat = top.copy("_ORACLE_FLAT").flatten(apply_repetitions=True)
    polygons = flat.polygons + [poly for path in flat.paths for poly in path.to_polygons()]
    assert len(moon["polygons"]) == len(polygons)
    assert len(moon["texts"]) == len(flat.labels)
    areas, limits, expected_boxes = {}, {}, {}
    for poly in polygons:
        key = (poly.layer, poly.datatype)
        areas[key] = areas.get(key, 0.0) + poly.area() / (dbu * dbu)
        expected_boxes.setdefault(key, []).append(tuple(float(v) / dbu
                                                        for p in poly.bounding_box() for v in p))
    for path in flat.paths:
        if path.ends == ("round",):
            limits[(path.layers[0], path.datatypes[0])] = 1.0e-3
    actual, actual_boxes = {}, {}
    for poly in moon["polygons"]:
        key = (poly["layer"], poly["datatype"])
        contour = gdstk.Polygon(poly["points"])
        actual[key] = actual.get(key, 0.0) + contour.area()
        actual_boxes.setdefault(key, []).append(tuple(float(v) for p in contour.bounding_box() for v in p))
    assert actual.keys() == areas.keys()
    area_error = 0.0
    for key, area in areas.items():
        error = abs(actual[key] - area) / max(area, 1)
        assert error < limits.get(key, 1.0e-7), (top.name, key, area, actual[key], error)
        area_error = max(area_error, error)
        for lhs, rhs in zip(sorted(actual_boxes[key]), sorted(expected_boxes[key]), strict=True):
            tolerance = 3.0 if key in limits else 2.0e-6
            assert max(abs(a-b) for a, b in zip(lhs, rhs)) < tolerance, (key, tolerance, lhs, rhs)
    labels = sorted((t.text, t.layer, t.texttype, t.origin[0]/dbu, t.origin[1]/dbu)
                    for t in flat.labels)
    extracted = sorted((t["text"], t["layer"], t["texttype"], t["x"], t["y"]) for t in moon["texts"])
    for expected, observed in zip(labels, extracted, strict=True):
        assert expected[:3] == observed[:3] and math.dist(expected[3:], observed[3:]) < 2.0e-6
    caps = None
    if top.name == "TOP_PDK_STYLE":
        key = (69, 20)
        round_paths = [path for path in flat.paths if path.ends == ("round",)]
        reference = [poly for poly in polygons if (poly.layer, poly.datatype) == key]
        observed = [poly["points"] for poly in moon["polygons"]
                    if (poly["layer"], poly["datatype"]) == key]
        assert len(round_paths) == len(reference) == len(observed) == 12

        def chord_counts(vertices):
            # Each semicircle with n chords contributes n + 1 vertices.
            return (vertices - 2) // 2

        moon_segments = {chord_counts(len(pts) - (pts[0] == pts[-1])) for pts in observed}
        reference_segments = {chord_counts(len(poly.points)) for poly in reference}
        moon_n, = moon_segments
        reference_n, = reference_segments
        assert moon_n == 16
        path = round_paths[0]
        length = math.dist(*path.spine())
        width = float(path.widths()[0, 0])
        radius = width / 2
        body = length * width
        moon_area = actual[key] * dbu**2 / len(observed)
        gdstk_area = areas[key] * dbu**2 / len(reference)
        for measured, n in ((moon_area, moon_n), (gdstk_area, reference_n)):
            assert math.isclose(measured, body + n * radius**2 * math.sin(math.pi / n),
                                rel_tol=1e-12), (top.name, measured, n)
        exact_error = max(abs(actual[k] - value) / value
                          for k, value in areas.items() if k != key)
        caps = (moon_n, reference_n, moon_area, gdstk_area, exact_error)
    return area_error, caps


def run_pdk_suite(bridge):
    rows = []
    cap_samples = []
    with tempfile.TemporaryDirectory(prefix="gdsii-pdk-") as temporary:
        directory = Path(temporary)
        generated = directory / "pdk_style.gds"
        write_hierarchical_fixture(generated)
        for name, digest in HASHES.items():
            assert hashlib.sha256((FIXTURES / name).read_bytes()).hexdigest() == digest, name
        for file in [*(FIXTURES / name for name in HASHES), generated]:
            data = file.read_bytes()
            lib = gdstk.read_gds(file)
            reference = signature(lib)
            top, = lib.top_level()
            option = b"{}"
            payload = len(option).to_bytes(4, "big") + option + data
            mirrored = directory / "moonbit.gds"
            reimported = directory / "gdstk.gds"
            error = 0.0
            prior = None
            for engine in ENGINES:
                status, result = bridge.call(engine, 1, data, arg0=1)
                assert status == 0, (file.name, engine, result)
                decoded = json.loads(result)
                assert math.isclose(decoded["meters_per_dbu"], lib.precision, rel_tol=1e-12)
                assert decoded["top_cells"] == [top.name]
                cells = [c["name"] for c in decoded["cells"]]
                idx = cells.index(top.name)
                assert set(cells) == set(reference)
                status, result = bridge.call(engine, 2, data, arg0=idx, arg1=-1)
                assert status == 0, (file.name, engine, result)
                flat_error, caps = flat_comparison(json.loads(result), lib, top)
                error = max(error, flat_error)
                if caps:
                    cap_samples.append(caps)
                status, raw = bridge.call(engine, 5, payload)
                assert status == 0, (file.name, engine, raw)
                if prior is not None:
                    assert prior == raw, (file.name, "MoonBit encoders disagree")
                prior = raw
                status, moon_reencoded = bridge.call(engine, 1, raw, arg0=1)
                assert status == 0, (file.name, engine, moon_reencoded)
                assert json.loads(moon_reencoded)["cells"] == decoded["cells"], (file.name, "MoonBit rewrite")
                mirrored.write_bytes(raw)
                readback = gdstk.read_gds(mirrored)
                assert signature(readback) == reference, (file.name, engine, "MoonBit readback")
                readback.write_gds(reimported)
                returned_lib = gdstk.read_gds(reimported)
                compare_writeback(reference, signature(returned_lib))
                returned_top, = returned_lib.top_level()
                returned = reimported.read_bytes()
                status, again = bridge.call(engine, 1, returned, arg0=1)
                assert status == 0, (file.name, engine, again)
                reloaded = [c["name"] for c in json.loads(again)["cells"]]
                assert set(reloaded) == set(cells)
                status, flat = bridge.call(engine, 2, returned, arg0=reloaded.index(top.name), arg1=-1)
                assert status == 0, (file.name, engine, flat)
                flat_error, caps = flat_comparison(json.loads(flat), returned_lib, returned_top)
                error = max(error, flat_error)
                if caps:
                    cap_samples.append(caps)
            rows.append((file.stem, len(lib.cells), error))
    assert len(rows) == 3
    assert len(cap_samples) == 4
    moon_n, reference_n, moon_area, gdstk_area, _ = cap_samples[0]
    remaining = max(metrics[-1] for metrics in cap_samples)
    return rows, (moon_n, reference_n, moon_area, gdstk_area, remaining)
