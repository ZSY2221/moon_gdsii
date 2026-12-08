import base64
import json
import math
import os
import pathlib
import subprocess
import sys
import tempfile
from datetime import datetime

import gdstk

ROOT = pathlib.Path(__file__).resolve().parents[2]
RUNNER_MJS = ROOT / "tools" / "oracle" / "mbt_runner.mjs"
REPORT_MD = ROOT / "docs" / "ORACLE_REPORT.md"


class BridgeClient:
    def __init__(self):
        self.proc = subprocess.Popen(
            ["node", str(RUNNER_MJS), "--batch"],
            stdin=subprocess.PIPE,
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            text=True,
            encoding="utf-8",
            cwd=str(ROOT),
        )

    def call(self, engine: str, cmd: int, in_bytes: bytes = b"", arg0: int = 0, arg1: int = -1, arg2: int = 0):
        req = {
            "engine": engine,
            "cmd": cmd,
            "arg0": arg0,
            "arg1": arg1,
            "arg2": arg2,
            "in_b64": base64.b64encode(in_bytes).decode("ascii"),
        }
        assert self.proc.stdin is not None
        assert self.proc.stdout is not None
        self.proc.stdin.write(json.dumps(req) + "\n")
        self.proc.stdin.flush()
        line = self.proc.stdout.readline()
        if not line:
            err = self.proc.stderr.read() if self.proc.stderr else ""
            raise RuntimeError(f"Bridge process exited unexpectedly: {err}")
        resp = json.loads(line)
        out = base64.b64decode(resp["out_b64"])
        return resp["status"], out

    def close(self):
        if self.proc.stdin:
            self.proc.stdin.close()
        self.proc.wait(timeout=5)


def gdstk_layer_areas(cell: gdstk.Cell) -> dict[tuple[int, int], float]:
    areas: dict[tuple[int, int], float] = {}
    for poly in cell.polygons:
        key = (int(poly.layer), int(poly.datatype))
        areas[key] = areas.get(key, 0.0) + float(poly.area())
    for fp in cell.paths:
        for poly in fp.to_polygons():
            key = (int(poly.layer), int(poly.datatype))
            areas[key] = areas.get(key, 0.0) + float(poly.area())
    return areas


def make_suite_a_cases():
    cases = []

    # Case 1: Polygons + negative coords + multi-layer/datatype
    def c1():
        lib = gdstk.Library(name="CASE1_POLY", unit=1e-6, precision=1e-9)
        top = lib.new_cell("TOP")
        top.add(gdstk.rectangle((-2.5, -1.5), (3.5, 2.5), layer=1, datatype=0))
        top.add(gdstk.Polygon([(0.0, 0.0), (4.0, 0.0), (4.0, 3.0), (2.0, 5.0), (0.0, 3.0)], layer=7, datatype=2))
        return lib, "TOP"
    cases.append(("A01_polygons_neg_multilayer", c1))

    # Case 2: PATH elements with pathtype 0, 2, 4 + bends (exact analytical match)
    def c2():
        lib = gdstk.Library(name="CASE2_PATH_EXACT", unit=1e-6, precision=1e-9)
        top = lib.new_cell("TOP")
        top.add(gdstk.FlexPath([(0.0, 0.0), (5.0, 0.0), (5.0, 4.0)], 0.4, ends="flush", simple_path=True, layer=7, datatype=0))
        top.add(gdstk.FlexPath([(0.0, 4.0), (4.0, 4.0)], 0.5, ends="extended", simple_path=True, layer=9, datatype=0))
        top.add(gdstk.FlexPath([(0.0, 6.0), (4.0, 6.0)], 0.4, ends=(0.15, 0.35), simple_path=True, layer=10, datatype=0))
        return lib, "TOP"
    cases.append(("A02_paths_pathtype_0_2_4", c2))

    # Case 2b: PATH pathtype 1 round caps (polygonal chord discretization)
    def c2b():
        lib = gdstk.Library(name="CASE2B_PATH_ROUND", unit=1e-6, precision=1e-9)
        top = lib.new_cell("TOP")
        top.add(gdstk.FlexPath([(0.0, 2.0), (4.0, 2.0)], 0.6, ends="round", simple_path=True, layer=8, datatype=0))
        return lib, "TOP"
    cases.append(("A02b_paths_round_caps", c2b))

    # Case 3: TEXT labels with anchor/presentation, reflection, mag, angle
    def c3():
        lib = gdstk.Library(name="CASE3_TEXT", unit=1e-6, precision=1e-9)
        top = lib.new_cell("TOP")
        top.add(gdstk.rectangle((0.0, 0.0), (10.0, 10.0), layer=1, datatype=0))
        top.add(gdstk.Label("VDD", (1.0, 2.0), anchor="nw", rotation=math.radians(90.0), magnification=2.0, x_reflection=True, layer=7, texttype=1))
        top.add(gdstk.Label("GND_PIN", (8.0, 3.0), anchor="o", rotation=math.radians(45.0), magnification=1.5, layer=9, texttype=2))
        return lib, "TOP"
    cases.append(("A03_text_labels_transforms", c3))

    # Case 4: GDS properties on polygons & references
    def c4():
        lib = gdstk.Library(name="CASE4_PROPS", unit=1e-6, precision=1e-9)
        sub = lib.new_cell("SUB")
        p = gdstk.rectangle((0.0, 0.0), (2.0, 1.0), layer=2, datatype=0)
        p.set_gds_property(1, "NET=CLK")
        p.set_gds_property(2, "ODD")
        sub.add(p)
        top = lib.new_cell("TOP")
        ref = gdstk.Reference(sub, (3.0, 4.0))
        ref.set_gds_property(10, "INST_U1")
        top.add(ref)
        return lib, "TOP"
    cases.append(("A04_properties_fidelity", c4))

    # Case 5: SREF reflection + rotation + magnification combinations
    def c5():
        lib = gdstk.Library(name="CASE5_SREF", unit=1e-6, precision=1e-9)
        leaf = lib.new_cell("LEAF")
        leaf.add(gdstk.Polygon([(0.0, 0.0), (2.0, 0.0), (2.0, 1.0), (1.0, 3.0), (0.0, 1.0)], layer=3, datatype=0))
        top = lib.new_cell("TOP")
        top.add(gdstk.Reference(leaf, (1.0, 2.0), rotation=math.radians(90.0), magnification=1.5, x_reflection=True))
        top.add(gdstk.Reference(leaf, (-3.0, -4.0), rotation=math.radians(37.5), magnification=0.5, x_reflection=False))
        top.add(gdstk.Reference(leaf, (5.0, -2.0), rotation=math.radians(180.0), magnification=2.0, x_reflection=True))
        return lib, "TOP"
    cases.append(("A05_sref_reflect_rotate_mag", c5))

    # Case 6: AREF orthogonal, rotated 90, rotated 45, X-reflected, scaled
    def c6():
        lib = gdstk.Library(name="CASE6_AREF", unit=1e-6, precision=1e-9)
        unit = lib.new_cell("U")
        unit.add(gdstk.rectangle((0.0, 0.0), (1.0, 2.0), layer=6, datatype=0))
        top = lib.new_cell("TOP")
        top.add(gdstk.Reference(unit, (0.0, 0.0), columns=3, rows=2, spacing=(2.0, 3.0)))
        top.add(gdstk.Reference(unit, (20.0, 0.0), rotation=math.radians(90.0), magnification=1.5, columns=2, rows=3, spacing=(4.0, 5.0)))
        top.add(gdstk.Reference(unit, (-10.0, 15.0), rotation=math.radians(45.0), x_reflection=True, columns=2, rows=2, spacing=(3.0, 4.0)))
        return lib, "TOP"
    cases.append(("A06_aref_rot_reflect_scale", c6))

    # Case 7: 3-level nested hierarchy TOP -> MID -> LEAF
    def c7():
        lib = gdstk.Library(name="CASE7_HIER3", unit=1e-6, precision=1e-9)
        leaf = lib.new_cell("LEAF")
        leaf.add(gdstk.rectangle((0.0, 0.0), (0.5, 0.8), layer=1, datatype=0))
        mid = lib.new_cell("MID")
        mid.add(gdstk.Reference(leaf, (1.0, 1.0), rotation=math.radians(90.0), x_reflection=True))
        mid.add(gdstk.Reference(leaf, (3.0, 0.0), columns=2, rows=2, spacing=(1.0, 1.5)))
        top = lib.new_cell("TOP")
        top.add(gdstk.Reference(mid, (10.0, -5.0), magnification=2.0, rotation=math.radians(30.0)))
        top.add(gdstk.Reference(mid, (-8.0, 4.0), x_reflection=True))
        return lib, "TOP"
    cases.append(("A07_3level_hierarchy", c7))

    # Case 8: Non-standard UNITS (unit=1e-5, precision=2e-9)
    def c8():
        lib = gdstk.Library(name="CASE8_UNITS", unit=1e-5, precision=2e-9)
        top = lib.new_cell("TOP")
        top.add(gdstk.rectangle((0.0, 0.0), (2.5, 1.5), layer=4, datatype=1))
        return lib, "TOP"
    cases.append(("A08_nonstandard_units", c8))

    # Case 9: 250-polygon stress fixture across 6 layers
    def c9():
        lib = gdstk.Library(name="CASE9_STRESS250", unit=1e-6, precision=1e-9)
        top = lib.new_cell("TOP")
        for i in range(250):
            layer = (i % 6) + 1
            x0 = float((i % 25) * 2)
            y0 = float((i // 25) * 3)
            top.add(gdstk.rectangle((x0, y0), (x0 + 1.2, y0 + 1.8), layer=layer, datatype=i % 2))
        return lib, "TOP"
    cases.append(("A09_stress_250_polys", c9))

    # Case 10: Diagonal octagonal / non-Manhattan polygons
    def c10():
        lib = gdstk.Library(name="CASE10_OCT", unit=1e-6, precision=1e-9)
        top = lib.new_cell("TOP")
        top.add(gdstk.Polygon([(2.0, 0.0), (8.0, 0.0), (10.0, 2.0), (10.0, 8.0), (8.0, 10.0), (2.0, 10.0), (0.0, 8.0), (0.0, 2.0)], layer=5, datatype=0))
        top.add(gdstk.Polygon([(-5.0, -5.0), (-1.0, -5.0), (-3.0, -1.0)], layer=5, datatype=1))
        return lib, "TOP"
    cases.append(("A10_nonmanhattan_octagons", c10))

    # Case 11: Multiple top cells in library
    def c11():
        lib = gdstk.Library(name="CASE11_MULTITOP", unit=1e-6, precision=1e-9)
        sub = lib.new_cell("SHARED")
        sub.add(gdstk.rectangle((0.0, 0.0), (1.0, 1.0), layer=2, datatype=0))
        top_a = lib.new_cell("TOP_A")
        top_a.add(gdstk.Reference(sub, (0.0, 0.0)))
        top_b = lib.new_cell("TOP_B")
        top_b.add(gdstk.Reference(sub, (5.0, 5.0)))
        top_b.add(gdstk.rectangle((0.0, 0.0), (2.0, 2.0), layer=7, datatype=0))
        return lib, "TOP_B"
    cases.append(("A11_multiple_top_cells", c11))

    # Case 12: Empty cell + label-only cell
    def c12():
        lib = gdstk.Library(name="CASE12_EMPTY_LBL", unit=1e-6, precision=1e-9)
        _ = lib.new_cell("EMPTY_SUB")
        top = lib.new_cell("TOP")
        top.add(gdstk.Label("ONLY_TEXT", (1.25, 2.75), layer=1, texttype=0))
        return lib, "TOP"
    cases.append(("A12_empty_and_label_only", c12))

    return cases


def compare_gdstk_and_moonbit(bridge: BridgeClient, lib: gdstk.Library, target_cell: str, gds_bytes: bytes, case_name: str):
    uu_expected = lib.precision / lib.unit
    mpd_expected = lib.precision

    results = {}
    for engine in ["wasm-gc", "js"]:
        st, dec_out = bridge.call(engine, 1, gds_bytes, arg0=1)
        if st != 0:
            raise AssertionError(f"[{case_name}/{engine}] decode failed: {dec_out.decode('utf-8', 'replace')}")
        dec = json.loads(dec_out.decode("utf-8"))
        assert dec["ok"] is True

        uu_err = abs(dec["user_unit_per_dbu"] - uu_expected)
        mpd_err = abs(dec["meters_per_dbu"] - mpd_expected)
        assert uu_err < 1e-12, f"{case_name} user_unit_per_dbu diff {uu_err}"
        assert mpd_err < 1e-18, f"{case_name} meters_per_dbu diff {mpd_err}"

        # Compare cell names & top cells
        gdstk_top_names = sorted(c.name for c in lib.top_level())
        mbt_top_names = sorted(dec["top_cells"])
        assert gdstk_top_names == mbt_top_names, f"{case_name} top_cells {mbt_top_names} != {gdstk_top_names}"
        assert sorted(c["name"] for c in dec["cells"]) == sorted(c.name for c in lib.cells)

        # Find cell index for target_cell and flatten
        idx = [c["name"] for c in dec["cells"]].index(target_cell)
        st2, flat_out = bridge.call(engine, 2, gds_bytes, arg0=idx, arg1=-1, arg2=0)
        assert st2 == 0, f"[{case_name}/{engine}] flatten failed: {flat_out.decode('utf-8', 'replace')}"
        flat_mbt = json.loads(flat_out.decode("utf-8"))

        st3, den_out = bridge.call(engine, 7, gds_bytes, arg0=idx, arg1=4, arg2=4)
        assert st3 == 0, f"[{case_name}/{engine}] density failed: {den_out.decode('utf-8', 'replace')}"
        den_mbt = json.loads(den_out.decode("utf-8"))["density"]

        # Reference flatten in gdstk
        src_cell = next(c for c in lib.cells if c.name == target_cell)
        flat_ref = src_cell.copy(name=f"_FLAT_{target_cell}")
        flat_ref.flatten(apply_repetitions=True)

        ref_bb = flat_ref.bounding_box()
        mbt_bb = flat_mbt["bbox"]
        round_layers = {
            (int(fp.layers[0]), int(fp.datatypes[0]))
            for fp in flat_ref.paths
            if "round" in str(fp.ends)
        }
        max_bb_err = 0.0
        if ref_bb is None:
            assert len(flat_mbt["texts"]) == len(flat_ref.labels)
        else:
            if mbt_bb is not None:
                ref_dbu = (
                    ref_bb[0][0] / uu_expected,
                    ref_bb[0][1] / uu_expected,
                    ref_bb[1][0] / uu_expected,
                    ref_bb[1][1] / uu_expected,
                )
                mbt_dbu = (mbt_bb["min_x"], mbt_bb["min_y"], mbt_bb["max_x"], mbt_bb["max_y"])
                if len(flat_mbt["polygons"]) > 0 and len(flat_ref.labels) == 0:
                    max_bb_err = max(abs(a - b) for a, b in zip(mbt_dbu, ref_dbu))
                    bb_tol = 2.0 if round_layers else 1e-6
                    assert max_bb_err < bb_tol, f"[{case_name}/{engine}] bbox err {max_bb_err}: {mbt_dbu} vs {ref_dbu}"
            assert len(flat_mbt["texts"]) == len(flat_ref.labels), f"{case_name} text count mismatch"

        # Per-layer area comparison
        ref_areas_user = gdstk_layer_areas(flat_ref)
        mbt_areas_user = {
            (int(l["layer"]), int(l["datatype"])): float(l["area_dbu2"]) * (uu_expected ** 2)
            for l in den_mbt["layers"]
        }
        max_area_err = 0.0
        assert set(ref_areas_user.keys()) == set(mbt_areas_user.keys()), (
            f"[{case_name}/{engine}] layer keys {mbt_areas_user.keys()} != {ref_areas_user.keys()}"
        )
        for k, ref_a in ref_areas_user.items():
            err = abs(mbt_areas_user[k] - ref_a)
            tol = 0.05 if k in round_layers else 1e-9
            if k not in round_layers:
                max_area_err = max(max_area_err, err)
            assert err < tol, f"[{case_name}/{engine}] layer {k} area diff {err}: {mbt_areas_user[k]} vs {ref_a}"

        # Compare exact integer polygon vertices directly when checking raw cell decoding
        for c_ref in lib.cells:
            c_mbt = next(c for c in dec["cells"] if c["name"] == c_ref.name)
            mbt_polys = [e for e in c_mbt["elements"] if e["kind"] == "boundary"]
            assert len(mbt_polys) == len(c_ref.polygons)
            for p_ref, p_mbt in zip(c_ref.polygons, mbt_polys):
                ref_pts = [[round(x / uu_expected), round(y / uu_expected)] for x, y in p_ref.points]
                # GDSII closes polygon with first==last
                if ref_pts[0] != ref_pts[-1]:
                    ref_pts.append(ref_pts[0])
                assert p_mbt["points"] == ref_pts, f"[{case_name}/{engine}] vertex mismatch"

        results[engine] = {
            "cells": len(dec["cells"]),
            "uu_err": uu_err,
            "bbox_err_dbu": max_bb_err,
            "area_err_user2": max_area_err,
        }
    return results


def run_suite_a(bridge: BridgeClient):
    rows = []
    with tempfile.TemporaryDirectory() as td:
        for name, builder in make_suite_a_cases():
            lib_orig, target_cell = builder()
            gds_path = pathlib.Path(td) / f"{name}.gds"
            lib_orig.write_gds(str(gds_path))
            gds_bytes = gds_path.read_bytes()
            # Re-read the actual serialized .gds file via gdstk so both decoders see identical INT4 DBU & REAL8 bytes
            lib = gdstk.read_gds(str(gds_path))
            res = compare_gdstk_and_moonbit(bridge, lib, target_cell, gds_bytes, name)
            rows.append((name, res))
    return rows


def run_suite_b(bridge: BridgeClient):
    rows = []
    with tempfile.TemporaryDirectory() as td:
        # B1: sample_cmos_nand2 from MoonBit Wasm-GC -> gdstk.read_gds
        # B2: sample_sram_4x4 from MoonBit Wasm-GC -> gdstk.read_gds
        for idx, name, target_cell in [
            (0, "B01_mbt_cmos_nand2", "NAND2_X1"),
            (1, "B02_mbt_sram_4x4", "SRAM_4X4_TOP"),
            (3, "B05_mbt_ring_oscillator", "RING_OSC_5_TOP"),
        ]:
            st, gds_bytes = bridge.call("wasm-gc", 4, b"", arg0=idx)
            assert st == 0
            p = pathlib.Path(td) / f"{name}.gds"
            p.write_bytes(gds_bytes)
            lib = gdstk.read_gds(str(p))
            # Verify roundtrip decode & parity in both MoonBit engines
            cmp_res = compare_gdstk_and_moonbit(bridge, lib, target_cell, gds_bytes, name)
            rows.append((name, len(lib.cells), cmp_res["wasm-gc"]["area_err_user2"]))

        # B3: Custom JSON -> MoonBit encode (Wasm-GC & JS) -> gdstk.read_gds
        spec = {
            "name": "MBT_CUSTOM_LIB",
            "version": 600,
            "user_unit_per_dbu": 0.001,
            "meters_per_dbu": 1e-9,
            "cells": [
                {
                    "name": "UNIT",
                    "elements": [
                        {
                            "kind": "boundary",
                            "layer": 7,
                            "datatype": 0,
                            "points": [[0, 0], [500, 0], [500, 300], [0, 300], [0, 0]],
                            "properties": [{"attr": 1, "value": "M1"}],
                        },
                        {
                            "kind": "path",
                            "layer": 9,
                            "datatype": 0,
                            "path_type": 2,
                            "width": 100,
                            "points": [[0, 500], [600, 500]],
                        },
                    ],
                },
                {
                    "name": "TOP_CUSTOM",
                    "elements": [
                        {
                            "kind": "aref",
                            "sname": "UNIT",
                            "cols": 3,
                            "rows": 2,
                            "origin": [1000, 1000],
                            "col_end": [4000, 1000],
                            "row_end": [1000, 3000],
                            "angle": 0.0,
                        },
                        {
                            "kind": "sref",
                            "sname": "UNIT",
                            "origin": [0, 0],
                            "strans": {"reflection_x": True, "abs_mag": False, "abs_angle": False},
                            "mag": 1.5,
                            "angle": 90.0,
                        },
                        {
                            "kind": "text",
                            "layer": 9,
                            "texttype": 1,
                            "origin": [2000, 2000],
                            "text": "CLK",
                        },
                    ],
                },
            ],
        }
        spec_bytes = json.dumps(spec).encode("utf-8")
        st_w, gds_w = bridge.call("wasm-gc", 3, spec_bytes)
        st_j, gds_j = bridge.call("js", 3, spec_bytes)
        assert st_w == 0 and st_j == 0
        assert gds_w == gds_j, "Wasm-GC and JS encoded bytes must be bit-identical"
        p3 = pathlib.Path(td) / "B03_custom_json_to_gds.gds"
        p3.write_bytes(gds_w)
        lib3 = gdstk.read_gds(str(p3))
        cmp3 = compare_gdstk_and_moonbit(bridge, lib3, "TOP_CUSTOM", gds_w, "B03_custom_json_to_gds")
        rows.append(("B03_custom_json_to_gds", len(lib3.cells), cmp3["wasm-gc"]["area_err_user2"]))

        # B4: Flattened & layer-filtered SRAM export -> gdstk.read_gds
        _, sram_gds = bridge.call("wasm-gc", 4, b"", arg0=1)
        opts_bytes = json.dumps({"cell": "SRAM_4X4_TOP", "flatten": True, "layers": [[7, 0], [9, 0]]}).encode("utf-8")
        hdr = len(opts_bytes).to_bytes(4, "big")
        st4, exp_gds = bridge.call("wasm-gc", 5, hdr + opts_bytes + sram_gds)
        assert st4 == 0
        p4 = pathlib.Path(td) / "B04_flat_filtered_export.gds"
        p4.write_bytes(exp_gds)
        lib4 = gdstk.read_gds(str(p4))
        assert len(lib4.cells) == 1 and lib4.cells[0].name == "SRAM_4X4_TOP"
        layers4 = sorted({(int(poly.layer), int(poly.datatype)) for poly in lib4.cells[0].polygons})
        assert layers4 == [(7, 0), (9, 0)], f"Unexpected exported layers {layers4}"
        cmp4 = compare_gdstk_and_moonbit(bridge, lib4, "SRAM_4X4_TOP", exp_gds, "B04_flat_filtered_export")
        rows.append(("B04_flat_filtered_export", len(lib4.cells), cmp4["wasm-gc"]["area_err_user2"]))

    return rows


def run_suite_c(bridge: BridgeClient):
    _, nand_gds = bridge.call("wasm-gc", 4, b"", arg0=0)
    _, defect_gds = bridge.call("wasm-gc", 4, b"", arg0=2)

    cases = [
        ("C01_empty", b"", "GDS-E001"),
        ("C02_1byte", b"\x00", "GDS-E001"),
        ("C03_truncated_hdr", b"\x00\x06\x00", "GDS-E001"),
        ("C04_odd_rec_len", b"\x00\x05\x00\x02\x00", "GDS-E001"),
        ("C05_len_2_rec", b"\x00\x02\x00\x02", "GDS-E001"),
        ("C06_truncated_payload", b"\x00\x08\x02\x06AB", "GDS-E002"),
        ("C07_invalid_datatype", b"\x00\x04\x00\x09", "GDS-E003"),
        ("C08_missing_header", b"\x00\x06\x02\x06AB", "GDS-E004"),
        ("C09_trunc_nand_50pct", nand_gds[: len(nand_gds) // 2], "GDS-E002"),
        ("C10_trunc_nand_95pct", nand_gds[:-3], "GDS-E001"),
        ("C11_post_endlib_rec", nand_gds + b"\x00\x06\x0D\x02\x00\x01", "GDS-E005"),
        ("C12_trailing_1byte_junk", nand_gds + b"\xFF", "GDS-W001"),
        ("C13_defect_sample_unclosed", defect_gds, "GDS-E101"),
        ("C14_defect_sample_cycle", defect_gds, "GDS-E105"),
        ("C15_defect_sample_dangling", defect_gds, "GDS-E106"),
        ("C16_deterministic_garbage", bytes((i * 73 + 19) & 0xFF for i in range(64)), "GDS-E002"),
    ]

    summary = []
    for name, payload, expected_code in cases:
        for engine in ["wasm-gc", "js"]:
            st, out = bridge.call(engine, 6, payload, arg0=5)
            assert st == 0, f"[{name}/{engine}] audit command crashed"
            rep = json.loads(out.decode("utf-8"))["audit"]
            codes = [iss["code"] for iss in rep["issues"]]
            assert expected_code in codes, f"[{name}/{engine}] expected {expected_code} in {codes}"
        summary.append((name, expected_code, rep["error_count"], rep["warning_count"]))
    return summary


def run_suite_d(bridge: BridgeClient):
    summary = []

    def check_drc_both(gds_bytes: bytes, target_cell: str, case_name: str):
        outs = {}
        for engine in ["wasm-gc", "js"]:
            st1, dec_out = bridge.call(engine, 1, gds_bytes, arg0=5)
            assert st1 == 0, f"[{case_name}/{engine}] decode failed"
            dec = json.loads(dec_out.decode("utf-8"))
            idx = [c["name"] for c in dec["cells"]].index(target_cell)
            st8, drc_out = bridge.call(engine, 8, gds_bytes, arg0=idx)
            assert st8 == 0, f"[{case_name}/{engine}] cmd=8 failed: {drc_out.decode('utf-8', 'replace')}"
            outs[engine] = json.loads(drc_out.decode("utf-8"))["drc"]
        assert outs["wasm-gc"] == outs["js"], f"[{case_name}] wasm-gc vs js DRC mismatch"
        return outs["wasm-gc"]

    # D01..D03: Built-in MoonBit IC macros
    for idx, name, cell_name, exp_cnt in [
        (3, "D01_mbt_ring_osc_drc_clean", "RING_OSC_5_TOP", 0),
        (1, "D02_mbt_sram_4x4_drc_spacing", "SRAM_4X4_TOP", 31),
        (0, "D03_mbt_nand2_drc_enclosure", "NAND2_X1", 2),
    ]:
        st, gds_bytes = bridge.call("wasm-gc", 4, b"", arg0=idx)
        assert st == 0
        drc = check_drc_both(gds_bytes, cell_name, name)
        assert drc["rules_checked"] == 13
        assert drc["violation_count"] == exp_cnt, f"{name} expected {exp_cnt}, got {drc['violation_count']}"
        if idx == 1:
            rules = {v["rule_name"] for v in drc["violations"]}
            assert rules == {"POLY.S.1", "M1.S.1"}
        if idx == 0:
            rules = [v["rule_name"] for v in drc["violations"]]
            assert rules == ["CO.E.M1", "VIA1.E.M2"]
        summary.append((name, drc["rules_checked"], drc["violation_count"], "PASS (wasm-gc == js)"))

    with tempfile.TemporaryDirectory() as td:
        # D04: gdstk L-shaped MinWidth (60 nm arm < 80 nm) + narrow Poly (90 nm < 120 nm)
        lib4 = gdstk.Library(name="DRC_MW", unit=1e-6, precision=1e-9)
        top4 = lib4.new_cell("TOP")
        top4.add(gdstk.Polygon([(0.0, 0.0), (1.0, 0.0), (1.0, 0.06), (0.2, 0.06), (0.2, 1.0), (0.0, 1.0)], layer=7, datatype=0))
        top4.add(gdstk.rectangle((2.0, 0.0), (2.09, 0.5), layer=3, datatype=0))
        p4 = pathlib.Path(td) / "d04.gds"
        lib4.write_gds(str(p4))
        drc4 = check_drc_both(p4.read_bytes(), "TOP", "D04_gdstk_min_width_lshape")
        assert drc4["violation_count"] == 2
        got4 = {v["rule_name"]: v["measured_dbu"] for v in drc4["violations"]}
        assert abs(got4["POLY.W.1"] - 90.0) < 1e-6 and abs(got4["M1.W.1"] - 60.0) < 1e-6
        summary.append(("D04_gdstk_min_width_lshape", drc4["rules_checked"], drc4["violation_count"], "POLY=90/120, M1=60/80 DBU"))

        # D05: gdstk MinSpacing (80 nm gap < 120 nm), touching (0 gap), far (500 nm)
        lib5 = gdstk.Library(name="DRC_SP", unit=1e-6, precision=1e-9)
        top5 = lib5.new_cell("TOP")
        top5.add(gdstk.rectangle((0.0, 0.0), (0.2, 0.2), layer=7, datatype=0))
        top5.add(gdstk.rectangle((0.28, 0.0), (0.48, 0.2), layer=7, datatype=0))
        top5.add(gdstk.rectangle((2.0, 0.0), (2.2, 0.2), layer=7, datatype=0))
        top5.add(gdstk.rectangle((2.2, 0.0), (2.4, 0.2), layer=7, datatype=0))
        top5.add(gdstk.rectangle((3.0, 0.0), (3.2, 0.2), layer=7, datatype=0))
        p5 = pathlib.Path(td) / "d05.gds"
        lib5.write_gds(str(p5))
        drc5 = check_drc_both(p5.read_bytes(), "TOP", "D05_gdstk_min_spacing")
        assert drc5["violation_count"] == 1
        assert drc5["violations"][0]["rule_name"] == "M1.S.1"
        assert abs(drc5["violations"][0]["measured_dbu"] - 80.0) < 1e-6
        summary.append(("D05_gdstk_min_spacing", drc5["rules_checked"], drc5["violation_count"], "M1 gap=80/120 DBU"))

        # D06: gdstk Via1 Enclosure (uncovered M1+M2, 15 nm M1 margin, and clean 50 nm via)
        lib6 = gdstk.Library(name="DRC_ENC", unit=1e-6, precision=1e-9)
        top6 = lib6.new_cell("TOP")
        top6.add(gdstk.rectangle((0.0, 0.0), (0.1, 0.1), layer=8, datatype=0))
        top6.add(gdstk.rectangle((1.0, 0.0), (1.1, 0.1), layer=8, datatype=0))
        top6.add(gdstk.rectangle((0.985, -0.05), (1.15, 0.15), layer=7, datatype=0))
        top6.add(gdstk.rectangle((0.95, -0.05), (1.15, 0.15), layer=9, datatype=0))
        top6.add(gdstk.rectangle((2.0, 0.0), (2.1, 0.1), layer=8, datatype=0))
        top6.add(gdstk.rectangle((1.95, -0.05), (2.15, 0.15), layer=7, datatype=0))
        top6.add(gdstk.rectangle((1.95, -0.05), (2.15, 0.15), layer=9, datatype=0))
        p6 = pathlib.Path(td) / "d06.gds"
        lib6.write_gds(str(p6))
        drc6 = check_drc_both(p6.read_bytes(), "TOP", "D06_gdstk_via_enclosure")
        assert drc6["violation_count"] == 3
        meas = sorted((v["rule_name"], round(v["measured_dbu"], 3)) for v in drc6["violations"])
        assert meas == [("VIA1.E.M1", 0.0), ("VIA1.E.M1", 15.0), ("VIA1.E.M2", 0.0)], meas
        summary.append(("D06_gdstk_via_enclosure", drc6["rules_checked"], drc6["violation_count"], "M1=0,15/30; M2=0/30"))

    # D07: Binary record stream & IBM REAL8 UNITS inspection
    _, osc_gds = bridge.call("wasm-gc", 4, b"", arg0=3)
    res_w = json.loads(bridge.call("wasm-gc", 9, osc_gds, arg0=0, arg1=32)[1].decode("utf-8"))
    res_j = json.loads(bridge.call("js", 9, osc_gds, arg0=0, arg1=32)[1].decode("utf-8"))
    assert res_w == res_j
    u_info = res_w["units_real8"]
    assert u_info is not None
    assert len(u_info["user_unit"]["hex"]) == 16
    assert abs(u_info["user_unit"]["value"] - 0.001) < 1e-18
    assert abs(u_info["meters_per_dbu"]["value"] - 1e-9) < 1e-24
    assert res_w["records"][0]["record_type"] == "Header"
    summary.append(("D07_binary_real8_inspect", 2, 0, f"hex={u_info['user_unit']['hex']} (0.001)"))
    return summary


def write_report(rows_a, rows_b, rows_c, rows_d):
    max_uu = max(max(r[1]["wasm-gc"]["uu_err"], r[1]["js"]["uu_err"]) for r in rows_a)
    max_bb_exact = max(
        max(r[1]["wasm-gc"]["bbox_err_dbu"], r[1]["js"]["bbox_err_dbu"])
        for r in rows_a
        if "round_caps" not in r[0]
    )
    max_bb_round = max(
        max(r[1]["wasm-gc"]["bbox_err_dbu"], r[1]["js"]["bbox_err_dbu"])
        for r in rows_a
        if "round_caps" in r[0]
    )
    max_area_a = max(max(r[1]["wasm-gc"]["area_err_user2"], r[1]["js"]["area_err_user2"]) for r in rows_a)
    max_area_b = max(r[2] for r in rows_b)

    lines = [
        "# Bidirectional Cross-Validation Report (`ZSY2221/gdsii` vs Python `gdstk`)",
        "",
        f"- **Date**: `{datetime.now().strftime('%Y-%m-%d %H:%M:%S')}`",
        f"- **External Oracle**: `gdstk {gdstk.__version__}` (Python {sys.version.split()[0]})",
        "- **MoonBit Targets Verified**: `wasm-gc` (`web/engine/gdsii_bridge.wasm`) & `js` (`web/engine/gdsii_bridge.js`)",
        f"- **Result**: **ALL PASSED** (Suite A: {len(rows_a)}/{len(rows_a)}, Suite B: {len(rows_b)}/{len(rows_b)}, Suite C: {len(rows_c)}/{len(rows_c)}, Suite D: {len(rows_d)}/{len(rows_d)}, 0 errors, 0 panics)",
        "",
        "## Summary Accuracy Metrics",
        "",
        f"- Max `UNITS` (`REAL8`) delta: `{max_uu:.3e}` (threshold `< 1e-12`)",
        f"- Max flattened bounding-box delta (exact geometry cases, DBU): `{max_bb_exact:.3e}` (threshold `< 1e-6`)",
        f"- Max flattened bounding-box delta (`PATHTYPE=1` round-cap chordal vs `gdstk` 0.01 um tolerance, DBU): `{max_bb_round:.3e}`",
        f"- Max per-layer area delta (Suite A, non-round-cap `user_unit^2`): `{max_area_a:.3e}` (threshold `< 1e-9`)",
        f"- Max per-layer area delta (Suite B readback): `{max_area_b:.3e}` (threshold `< 1e-9`)",
        "",
        "## Suite A: `gdstk.write_gds` -> MoonBit (`wasm-gc` & `js`) Decode / Flatten / Density",
        "",
        "| Case | Cells | Max `UNITS` Err | Max BBox Err (DBU) | Max Area Err (`user^2`) | Status |",
        "| --- | ---: | ---: | ---: | ---: | --- |",
    ]
    for name, res in rows_a:
        w = res["wasm-gc"]
        lines.append(
            f"| `{name}` | {w['cells']} | `{w['uu_err']:.2e}` | `{w['bbox_err_dbu']:.2e}` | `{w['area_err_user2']:.2e}` | PASS (wasm-gc & js) |"
        )
    lines += [
        "",
        "## Suite B: MoonBit Encode -> `gdstk.read_gds` Readback Verification",
        "",
        "| Case | Cells Loaded by `gdstk` | Max Layer Area Delta | Status |",
        "| --- | ---: | ---: | --- |",
    ]
    for name, ncells, aerr in rows_b:
        lines.append(f"| `{name}` | {ncells} | `{aerr:.2e}` | PASS (`gdstk.read_gds` + roundtrip) |")
    lines += [
        "",
        "## Suite C: Adversarial & Malformed Binary Inputs (`audit_bytes` Zero-Panic Check)",
        "",
        "| Case | Expected Code Triggered | Errors | Warnings | Status |",
        "| --- | --- | ---: | ---: | --- |",
    ]
    for name, code, ec, wc in rows_c:
        lines.append(f"| `{name}` | `{code}` | {ec} | {wc} | PASS (0 panics on wasm-gc & js) |")
    lines += [
        "",
        "## Suite D: Deterministic Manhattan DRC & Binary `REAL8` Inspector Verification",
        "",
        "| Case | Rules Checked | Violations | Observed Details | Status |",
        "| --- | ---: | ---: | --- | --- |",
    ]
    for name, rcnt, vcnt, details in rows_d:
        lines.append(f"| `{name}` | {rcnt} | {vcnt} | `{details}` | PASS (wasm-gc == js) |")
    lines += [
        "",
        "## Reproduction Command",
        "",
        "```powershell",
        "tools/oracle/venv/Scripts/python tools/oracle/oracle_runner.py",
        "```",
    ]
    REPORT_MD.write_text("\n".join(lines) + "\n", encoding="utf-8")


def main():
    bridge = BridgeClient()
    try:
        rows_a = run_suite_a(bridge)
        rows_b = run_suite_b(bridge)
        rows_c = run_suite_c(bridge)
        rows_d = run_suite_d(bridge)
    finally:
        bridge.close()
    write_report(rows_a, rows_b, rows_c, rows_d)
    print(f"ORACLE PASS: SuiteA={len(rows_a)}, SuiteB={len(rows_b)}, SuiteC={len(rows_c)}, SuiteD={len(rows_d)}, gdstk={gdstk.__version__}")
    print(f"Report written to {REPORT_MD}")


if __name__ == "__main__":
    main()
