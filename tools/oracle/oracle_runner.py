import argparse
import base64
import json
import math
import pathlib
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor, TimeoutError
from datetime import datetime, timezone

import gdstk

from geometry_suite import geometry_summary, run_geometry_checks
from pdk_suite import run_pdk_suite

ROOT = pathlib.Path(__file__).resolve().parents[2]
RUNNER_MJS = ROOT / "tools" / "oracle" / "mbt_runner.mjs"
REPORT_MD = ROOT / "docs" / "ORACLE_REPORT.md"


class BridgeClient:
    def __init__(self, timeout: float = 30):
        self.timeout = timeout
        self.stderr = tempfile.TemporaryFile(mode="w+t", encoding="utf-8")
        try:
            self.proc = subprocess.Popen(
                ["node", str(RUNNER_MJS), "--batch"],
                stdin=subprocess.PIPE,
                stdout=subprocess.PIPE,
                stderr=self.stderr,
                text=True,
                encoding="utf-8",
                errors="replace",
                cwd=ROOT,
            )
        except OSError:
            self.stderr.close()
            raise
        self.io = ThreadPoolExecutor(max_workers=1)

    def _roundtrip(self, request: str) -> str:
        assert self.proc.stdin is not None and self.proc.stdout is not None
        self.proc.stdin.write(request + "\n")
        self.proc.stdin.flush()
        return self.proc.stdout.readline()

    def call(self, engine: str, cmd: int, in_bytes: bytes = b"", arg0: int = 0, arg1: int = -1, arg2: int = 0):
        request = json.dumps({
            "engine": engine,
            "cmd": cmd,
            "arg0": arg0,
            "arg1": arg1,
            "arg2": arg2,
            "in_b64": base64.b64encode(in_bytes).decode("ascii"),
        })
        context = f"{engine} cmd={cmd}, input={len(in_bytes)} bytes"
        try:
            line = self.io.submit(self._roundtrip, request).result(timeout=self.timeout)
        except TimeoutError as exc:
            self.proc.kill()
            self.proc.wait()
            raise RuntimeError(f"Bridge timed out after {self.timeout:g}s ({context})") from exc
        except BrokenPipeError:
            line = ""
        if not line:
            self.proc.wait(timeout=5)
            self.stderr.seek(0)
            detail = self.stderr.read(4096).strip()
            raise RuntimeError(f"Bridge exited ({context}, exit={self.proc.returncode}): {detail}")
        response = json.loads(line)
        return response["status"], base64.b64decode(response["out_b64"], validate=True)

    def close(self):
        self.io.shutdown(wait=True)
        try:
            if self.proc.stdin:
                self.proc.stdin.close()
            self.proc.wait(timeout=5)
        except subprocess.TimeoutExpired:
            self.proc.kill()
            self.proc.wait()
        finally:
            if self.proc.stdout:
                self.proc.stdout.close()
            self.stderr.close()


def gdstk_layer_areas(cell: gdstk.Cell, uu_per_dbu: float) -> dict[tuple[int, int], float]:
    by_layer: dict[tuple[int, int], list[gdstk.Polygon]] = {}
    for poly in cell.polygons:
        key = (int(poly.layer), int(poly.datatype))
        by_layer.setdefault(key, []).append(poly)
    for fp in cell.paths:
        for poly in fp.to_polygons():
            key = (int(poly.layer), int(poly.datatype))
            by_layer.setdefault(key, []).append(poly)
    areas: dict[tuple[int, int], float] = {}
    for key, polys in by_layer.items():
        if len(polys) == 1:
            areas[key] = float(polys[0].area())
        else:
            unioned = gdstk.boolean(polys, [], "or", precision=uu_per_dbu * 1e-8)
            areas[key] = sum(float(u.area()) for u in unioned)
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

        # MoonBit's layout bbox excludes text. Use the same geometry-only scope
        # for the reference even when a file also contains labels.
        labels = flat_ref.labels
        assert len(flat_mbt["texts"]) == len(labels), f"[{case_name}/{engine}] text count mismatch"
        if labels:
            flat_ref.remove(*labels)
        ref_bb = flat_ref.bounding_box()
        mbt_bb = flat_mbt["bbox"]
        assert (ref_bb is None) == (mbt_bb is None), f"[{case_name}/{engine}] bbox presence mismatch"
        round_layers = {
            (int(fp.layers[0]), int(fp.datatypes[0]))
            for fp in flat_ref.paths
            if "round" in str(fp.ends)
        }
        max_bb_err = None
        if ref_bb is not None:
            ref_dbu = tuple(value / uu_expected for corner in ref_bb for value in corner)
            mbt_dbu = tuple(mbt_bb[key] for key in ("min_x", "min_y", "max_x", "max_y"))
            max_bb_err = max(abs(a - b) for a, b in zip(mbt_dbu, ref_dbu))
            bb_tol = 2.0 if round_layers else 1e-6
            assert max_bb_err < bb_tol, f"[{case_name}/{engine}] bbox err {max_bb_err}: {mbt_dbu} vs {ref_dbu}"

        # Per-layer deduplicated area comparison
        ref_areas_user = gdstk_layer_areas(flat_ref, uu_expected)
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
        ("C09_trunc_nand_50pct", nand_gds[: len(nand_gds) // 2 + 6], "GDS-E002"),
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

    # D01..D03b: Built-in MoonBit IC macros
    for idx, name, cell_name, exp_cnt in [
        (3, "D01_mbt_ring_osc_drc_clean", "RING_OSC_5_TOP", 0),
        (1, "D02_mbt_sram_4x4_drc_clean", "SRAM_4X4_TOP", 0),
        (0, "D03_mbt_nand2_drc_clean", "NAND2_X1", 0),
        (2, "D03b_mbt_defects_6_drc", "DEFECTIVE_TOP", 6),
    ]:
        st, gds_bytes = bridge.call("wasm-gc", 4, b"", arg0=idx)
        assert st == 0
        drc = check_drc_both(gds_bytes, cell_name, name)
        assert drc["rules_checked"] == 13
        assert drc["violation_count"] == exp_cnt, f"{name} expected {exp_cnt}, got {drc['violation_count']}"
        if idx == 2:
            rules = {v["rule_name"] for v in drc["violations"]}
            assert rules == {"POLY.W.1", "POLY.S.1", "M1.W.1", "M1.S.1", "CO.E.M1", "VIA1.E.M2"}, rules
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


def _poly_list_bbox(polys):
    if not polys:
        return None
    xs = [pt[0] for poly in polys for pt in poly]
    ys = [pt[1] for poly in polys for pt in poly]
    return (min(xs), min(ys), max(xs), max(ys))


def run_suite_e(bridge: BridgeClient):
    summary = []

    def check_bool(name: str, op_mbt: str, op_gdstk: str, a_rects: list[list[list[int]]], b_rects: list[list[list[int]]]):
        req = json.dumps({"op": op_mbt, "a": a_rects, "b": b_rects}).encode("utf-8")
        outs = {}
        for eng in ["wasm-gc", "js"]:
            st, raw = bridge.call(eng, 13, req)
            assert st == 0, f"[{name}/{eng}] cmd=13 failed"
            outs[eng] = json.loads(raw.decode("utf-8"))
        assert outs["wasm-gc"] == outs["js"], f"[{name}] wasm-gc vs js mismatch"
        res = outs["wasm-gc"]

        ga = [gdstk.Polygon([(x, y) for x, y in poly[:-1]]) for poly in a_rects]
        gb = [gdstk.Polygon([(x, y) for x, y in poly[:-1]]) for poly in b_rects]
        g_res = gdstk.boolean(ga, gb, op_gdstk)
        ref_area = sum(float(p.area()) for p in g_res)
        mbt_area = float(res["total_area_dbu2"])
        area_err = abs(mbt_area - ref_area)
        assert area_err < 1e-6, f"[{name}] area diff {area_err}: {mbt_area} vs {ref_area}"
        ref_bb = _poly_list_bbox([[[p[0], p[1]] for p in u.points] for u in g_res])
        mbt_bb = res["bbox"]
        bb_err = 0.0
        if ref_bb is not None and mbt_bb is not None:
            bb_err = max(
                abs(mbt_bb["min_x"] - ref_bb[0]),
                abs(mbt_bb["min_y"] - ref_bb[1]),
                abs(mbt_bb["max_x"] - ref_bb[2]),
                abs(mbt_bb["max_y"] - ref_bb[3]),
            )
            assert bb_err < 1e-6, f"[{name}] bbox diff {bb_err}"
        else:
            assert ref_bb is None and mbt_bb is None
        summary.append((name, f"{area_err:.2e}", f"{bb_err:.2e}", f"area={ref_area:.0f} DBU^2"))

    # E01..E04: Complex orthogonal geometries (L-cross, multi-overlap, double-hole donut, XOR diff)
    rect = lambda x0, y0, x1, y1: [[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]]
    l_shape = [[0, 0], [400, 0], [400, 120], [120, 120], [120, 400], [0, 400], [0, 0]]
    cross_h = [rect(-50, 150, 450, 260)]
    cross_v = [rect(150, -50, 260, 450)]
    check_bool("E01_bool_or_l_cross", "or", "or", [l_shape] + cross_h, cross_v + [rect(200, 200, 500, 500)])
    check_bool("E02_bool_and_overlap", "and", "and", [l_shape, rect(100, 100, 500, 300)], cross_h + cross_v)
    check_bool("E03_bool_sub_holes", "sub", "not", [rect(0, 0, 1000, 1000)], [rect(150, 200, 350, 700), rect(550, 250, 800, 750)])
    check_bool("E04_bool_xor_diff", "xor", "xor", [l_shape, rect(250, 250, 450, 450)], [rect(50, 50, 350, 350)])

    # E05: Ring Oscillator Active ∩ Poly MOS gate channels vs gdstk.boolean("and")
    with tempfile.TemporaryDirectory() as td:
        _, osc_gds = bridge.call("wasm-gc", 4, b"", arg0=3)
        p_osc = pathlib.Path(td) / "osc.gds"
        p_osc.write_bytes(osc_gds)
        glib_osc = gdstk.read_gds(str(p_osc))
        gflat = glib_osc.top_level()[0].copy("_FLAT").flatten()
        uu = glib_osc.precision / glib_osc.unit
        g_active = [p for p in gflat.polygons if p.layer == 2 and p.datatype == 0]
        g_poly = [p for p in gflat.polygons if p.layer == 3 and p.datatype == 0]
        g_gates = gdstk.boolean(g_active, g_poly, "and")
        ref_gate_area_dbu2 = sum(float(g.area()) for g in g_gates) / (uu ** 2)

        dec_osc = json.loads(bridge.call("wasm-gc", 1, osc_gds, arg0=5)[1].decode("utf-8"))
        osc_idx = [c["name"] for c in dec_osc["cells"]].index("RING_OSC_5_TOP")
        c_w = json.loads(bridge.call("wasm-gc", 12, osc_gds, arg0=osc_idx)[1].decode("utf-8"))
        c_j = json.loads(bridge.call("js", 12, osc_gds, arg0=osc_idx)[1].decode("utf-8"))
        assert c_w == c_j, "E05 connectivity wasm-gc vs js mismatch"
        assert c_w["mos"]["gate_count"] == len(g_gates) == 10
        mbt_gate_area_dbu2 = sum(float(g["area_dbu2"]) for g in c_w["mos"]["gates"])
        area_err5 = abs(mbt_gate_area_dbu2 - ref_gate_area_dbu2)
        assert area_err5 < 1e-6, f"E05 gate area diff {area_err5}"
        summary.append(("E05_ring_osc_mos_gates", f"{area_err5:.2e}", "0.00e+00", f"10 gates ({ref_gate_area_dbu2:.0f} DBU^2)"))

        # E06: Single-layer CMP 4x4 tile density (RingOsc M1 + SRAM M2) vs gdstk.boolean + gdstk.slice
        max_tile_err = 0.0
        for sample_idx, cname, layer_num in [(3, "RING_OSC_5_TOP", 7), (1, "SRAM_4X4_TOP", 9)]:
            _, gds_b = bridge.call("wasm-gc", 4, b"", arg0=sample_idx)
            p_f = pathlib.Path(td) / f"cmp_{sample_idx}.gds"
            p_f.write_bytes(gds_b)
            gl = gdstk.read_gds(str(p_f))
            gf = next(c for c in gl.cells if c.name == cname).copy("_FC").flatten()
            uu_s = gl.precision / gl.unit
            polys_l = list(p for p in gf.polygons if p.layer == layer_num and p.datatype == 0)
            for fp in gf.paths:
                if int(fp.layers[0]) == layer_num and int(fp.datatypes[0]) == 0:
                    polys_l.extend(fp.to_polygons())
            unioned_l = gdstk.boolean(polys_l, [], "or")
            cb = gf.bounding_box()
            x0_u, y0_u = cb[0]
            x1_u, y1_u = cb[1]
            dx_u = (x1_u - x0_u) / 4.0
            dy_u = (y1_u - y0_u) / 4.0

            dec_s = json.loads(bridge.call("wasm-gc", 1, gds_b, arg0=5)[1].decode("utf-8"))
            cidx = [c["name"] for c in dec_s["cells"]].index(cname)
            den_w = json.loads(bridge.call("wasm-gc", 11, gds_b, arg0=cidx, arg1=layer_num, arg2=0)[1].decode("utf-8"))["density"]
            den_j = json.loads(bridge.call("js", 11, gds_b, arg0=cidx, arg1=layer_num, arg2=0)[1].decode("utf-8"))["density"]
            assert den_w == den_j
            for tile in den_w["tiles"]:
                col, row = tile["col"], tile["row"]
                assert 0.0 <= tile["density_ratio"] <= 1.0
                tx0 = x0_u + col * dx_u
                tx1 = x1_u if col == 3 else tx0 + dx_u
                ty0 = y0_u + row * dy_u
                ty1 = y1_u if row == 3 else ty0 + dy_u
                tile_rect = gdstk.rectangle((tx0, ty0), (tx1, ty1))
                clipped = gdstk.boolean(unioned_l, [tile_rect], "and", precision=1e-7)
                ref_ratio = sum(float(p.area()) for p in clipped) / ((tx1 - tx0) * (ty1 - ty0))
                err = abs(tile["density_ratio"] - ref_ratio)
                max_tile_err = max(max_tile_err, err)
                assert err < 1e-6, f"E06 tile ({col},{row}) diff {err}: {tile['density_ratio']} vs {ref_ratio}"
        summary.append(("E06_single_layer_cmp_union", f"{max_tile_err:.2e}", "0.00e+00", "32 tiles in 0..100%"))

    # E07: Net extraction parity across RingOsc, NAND2, SRAM
    for sidx, cname, exp_nets in [(3, "RING_OSC_5_TOP", {"VDD", "GND", "OSC_OUT"}), (0, "NAND2_X1", {"VDD", "GND", "A", "B", "Y"}), (1, "SRAM_4X4_TOP", {"WL_DRV_1", "WL_DRV_4"})]:
        _, gb = bridge.call("wasm-gc", 4, b"", arg0=sidx)
        dec = json.loads(bridge.call("wasm-gc", 1, gb, arg0=5)[1].decode("utf-8"))
        cidx = [c["name"] for c in dec["cells"]].index(cname)
        cw = json.loads(bridge.call("wasm-gc", 12, gb, arg0=cidx)[1].decode("utf-8"))
        cj = json.loads(bridge.call("js", 12, gb, arg0=cidx)[1].decode("utf-8"))
        assert cw == cj
        names = {n["name"] for n in cw["netlist"]["nets"]}
        assert exp_nets.issubset(names), f"{cname} missing {exp_nets - names} in {names}"
    summary.append(("E07_net_extraction_parity", "0.00e+00", "0.00e+00", "RingOsc+NAND2+SRAM"))
    # E08: Two terminals on one active strip must stay isolated across Poly.
    lib = gdstk.Library()
    cell = lib.new_cell("SPLIT_ACTIVE")
    cell.add(
        gdstk.rectangle((0, 0), (2, 0.6), layer=2),
        gdstk.rectangle((0.9, -0.3), (1.1, 0.9), layer=3),
        gdstk.rectangle((0.2, 0.2), (0.3, 0.3), layer=6),
        gdstk.rectangle((1.7, 0.2), (1.8, 0.3), layer=6),
        gdstk.rectangle((0.1, 0.1), (0.5, 0.5), layer=7),
        gdstk.rectangle((1.5, 0.1), (1.9, 0.5), layer=7),
        gdstk.Label("LEFT", (0.25, 0.25), layer=7),
        gdstk.Label("RIGHT", (1.75, 0.25), layer=7),
        gdstk.Label("GATE", (1.0, -0.15), layer=3),
    )
    with tempfile.TemporaryDirectory() as td:
        gds = pathlib.Path(td) / "split-active.gds"
        lib.write_gds(gds)
        for engine in ("wasm-gc", "js"):
            status, raw = bridge.call(engine, 12, gds.read_bytes())
            assert status == 0, f"E08 {engine}: {raw!r}"
            result = json.loads(raw)
            netlist = result["netlist"]
            nets = {net["name"]: net for net in netlist["nets"]}
            assert netlist["net_count"] == 3 and set(nets) == {"LEFT", "RIGHT", "GATE"}, nets
            assert {tuple(net["labels"]) for net in nets.values()} == {("LEFT",), ("RIGHT",), ("GATE",)}, nets
            assert netlist["poly_to_net"][4:6] == [nets["LEFT"]["id"], nets["RIGHT"]["id"]]
            assert nets["LEFT"]["via_count"] == nets["RIGHT"]["via_count"] == 1
            assert result["mos"]["gate_count"] == 1
    summary.append(("E08_split_active_no_short", "—", "—", "LEFT, RIGHT, GATE remain separate"))
    return summary


def write_report(path, rows_a, rows_b, rows_c, rows_d, rows_e, rows_f, rows_g, cap_metrics):
    max_uu = max(max(r[1]["wasm-gc"]["uu_err"], r[1]["js"]["uu_err"]) for r in rows_a)
    max_bb_exact = max(
        max(r[1]["wasm-gc"]["bbox_err_dbu"], r[1]["js"]["bbox_err_dbu"])
        for r in rows_a
        if "round_caps" not in r[0] and r[1]["wasm-gc"]["bbox_err_dbu"] is not None
    )
    max_bb_round = max(
        max(r[1]["wasm-gc"]["bbox_err_dbu"], r[1]["js"]["bbox_err_dbu"])
        for r in rows_a
        if "round_caps" in r[0]
    )
    max_area_a = max(max(r[1]["wasm-gc"]["area_err_user2"], r[1]["js"]["area_err_user2"]) for r in rows_a)
    max_area_b = max(r[2] for r in rows_b)

    geometry_count = sum(len(rows) for _, _, rows in rows_f)

    module_version = next(
        line.split('"')[1] for line in (ROOT / "moon.mod").read_text(encoding="utf-8").splitlines()
        if line.startswith("version =")
    )
    lines = [
        "# Bidirectional Cross-Validation Report (`ZSY2221/gdsii` vs Python `gdstk`)",
        "",
        f"- **Date**: `{datetime.now(timezone.utc).strftime('%Y-%m-%d %H:%M:%S UTC')}`",
        f"- **Module version**: `{module_version}`",
        f"- **External Oracle**: `gdstk {gdstk.__version__}` (Python {sys.version.split()[0]})",
        "- **MoonBit Targets Verified**: `wasm-gc` (`web/engine/gdsii_bridge.wasm`) & `js` (`web/engine/gdsii_bridge.js`)",
        f"- **Result**: **ALL PASSED** (Suite A: {len(rows_a)}/{len(rows_a)}, Suite B: {len(rows_b)}/{len(rows_b)}, Suite C: {len(rows_c)}/{len(rows_c)}, Suite D: {len(rows_d)}/{len(rows_d)}, Suite E: {len(rows_e)}/{len(rows_e)}, Suite F: {geometry_count}/{geometry_count}, Suite G: {len(rows_g)}/{len(rows_g)})",
        "",
        "## Summary Accuracy Metrics",
        "",
        f"- Max `UNITS` (`REAL8`) delta: `{max_uu:.3e}` (threshold `< 1e-12`)",
        f"- Max flattened bounding-box delta (exact geometry cases, DBU): `{max_bb_exact:.3e}` (threshold `< 1e-6`)",
        f"- Max flattened bounding-box delta (`PATHTYPE=1` round-cap chordal vs `gdstk` 0.01 um tolerance, DBU): `{max_bb_round:.3e}`",
        f"- Max deduplicated per-layer area delta (Suite A, non-round-cap `user_unit^2`): `{max_area_a:.3e}` (threshold `< 1e-9`)",
        f"- Max deduplicated per-layer area delta (Suite B readback): `{max_area_b:.3e}` (threshold `< 1e-9`)",
        "",
        "## Suite A: `gdstk.write_gds` -> MoonBit (`wasm-gc` & `js`) Decode / Flatten / Density",
        "",
        "| Case | Cells | Max `UNITS` Err | Max BBox Err (DBU) | Max Area Err (`user^2`) | Status |",
        "| --- | ---: | ---: | ---: | ---: | --- |",
    ]
    for name, res in rows_a:
        w = res["wasm-gc"]
        bbox = "N/A" if w["bbox_err_dbu"] is None else f"{w['bbox_err_dbu']:.2e}"
        lines.append(
            f"| `{name}` | {w['cells']} | `{w['uu_err']:.2e}` | `{bbox}` | `{w['area_err_user2']:.2e}` | PASS (wasm-gc & js) |"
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
        "## Suite E: Orthogonal Polygon Boolean (`OR/AND/SUB/XOR`), Single-Layer CMP Union, & Connectivity",
        "",
        "| Case | Area / Tile Delta | BBox Delta (DBU) | Verified Details | Status |",
        "| --- | ---: | ---: | --- | --- |",
    ]
    for name, aerr, berr, details in rows_e:
        lines.append(f"| `{name}` | `{aerr}` | `{berr}` | `{details}` | PASS (wasm-gc == js) |")
    lines += [
        "",
        "## Suite F — Arbitrary-edge Boolean and signed sizing",
        "",
        "The matched run keeps the 84 original layout pairs and 504 operations from 0.2.0 at 1e-6 DBU. Its 0.2.0 area maximum was 8.40342e-05 DBU² (island/17deg/offset/1.25), and its symmetric-difference maximum was 1.18067e-04 DBU² (island/45deg/offset/-1.25). The 1e-7 DBU runs separately measure the effect of a finer requested grid.",
        "",
        "| Group | Grid (DBU) | Operations per engine | Max absolute area delta (DBU²) | Max symmetric-difference area (DBU²) |",
        "| --- | ---: | ---: | ---: | ---: |",
    ]
    for label, precision, rows in rows_f:
        worst_area, worst_symmetric = geometry_summary(rows)
        lines.append(
            f"| {label} | {precision:.7g} | {len(rows)} | {worst_area[1]:.6g}"
            f" (`{worst_area[0]}`) | {worst_symmetric[2]:.6g} (`{worst_symmetric[0]}`) |"
        )
    trace = {
        precision: next(row for row in rows if row[0] == "long_trace/45deg/offset/0.0207")
        for label, precision, rows in rows_f if label.startswith("Stress")
    }
    coarse, fine = trace[1e-6], trace[1e-7]
    lines += [
        "",
        f"For the 45° long trace grown by 0.0207 DBU, normalizing the input with the standalone Boolean lattice before translating the offset computation removed a one-grid-step displacement of one corner. At 1e-6 DBU the area delta fell from 0.00144799 to {coarse[1]:.3g} DBU² and symmetric difference is {coarse[2]:g} DBU². At 1e-7 DBU the corresponding results are {fine[1]:.3g} and {fine[2]:g} DBU². The comparison is to gdstk on the requested grid.",
        "",
        "Stress layouts cover an acute bevel, faceted circular contours, 20 regularly spaced holes, a 65,536:1 strip and a narrow neck. The subtractive and additive mask chains run each stage on the preceding result in both implementations.",
        "",
        "MoonBit targets return identical contour data. For standard and stress layouts, symmetric difference is the sum of the two directed difference areas at the stated grid, and topology compares components and holes after a 32-step inset to remove point contacts and rounding slivers. The translation fixture uses one representable Double step at 2e9 DBU and checks topology without insetting. gdstk receives the corresponding local coordinates for that fixture.",
        "",
        "## Suite G — SKY130 stream interoperability",
        "",
        "| Fixture | Cells | Maximum relative flattened area delta |",
        "| --- | ---: | ---: |",
    ]
    moon_n, ref_n, moon_area, ref_area, remaining = cap_metrics
    for name, cells, error in rows_g:
        lines.append(f"| `{name}` | {cells} | {error:.3e} |")
    lines += [
        "",
        "The two [pinned SKY130 fixtures](../tools/oracle/fixtures/sky130/SOURCE.md) are byte-verified before testing. The generated layout adds a mirrored, 17° AREF beneath SREFs, PATH cap types 0/1/2/4, GDS properties and coordinates near the signed INT4 limits. The stream comparison retains the original hierarchy through MoonBit re-encoding and checks gdstk's expanded AREF placements to within 0.501 DBU per axis.",
        "",
        f"The generated fixture's area residual occurs on round-cap layer (69, 20). Per instance, MoonBit uses {moon_n} chords per semicircle and yields {moon_area:.12f} µm². gdstk uses {ref_n} chords and yields {ref_area:.12f} µm². Both match the polygonal formula body area + n r² sin(π/n) with r = 0.375 µm. The maximum relative delta across the other layers was {remaining:.3e} after both round trips.",
        "",
        "## Three-backend stream safety",
        "",
        "The core tests in stream_safety_test.mbt check split positions around the batched BOUNDARY decoder, 50 explicit error cases, and every strict prefix of the encoded INV fixture. They feed input one byte at a time and cover truncated headers and bodies, invalid record lengths and data types, misaligned REAL8, invalid UNITS and a 1,200-cell cycle. They also verify record offsets across queued split chunks and trailing tape padding. The stream decoder returns typed GdsError variants, and strict flattening detects CyclicReference.",
        "",
        "## Reproduction",
        "",
        "```bash",
        "python -m pip install -r tools/oracle/requirements.txt",
        "python -W error::RuntimeWarning tools/oracle/oracle_runner.py --write-report",
        "for target in wasm-gc js native; do",
        '  moon test --deny-warn --target "$target" --package ZSY2221/gdsii --file stream_safety_test.mbt',
        "done",
        "```",
    ]
    path.write_text("\n".join(lines) + "\n", encoding="utf-8")


def main():
    if not __debug__:
        raise SystemExit("Run the oracle with assertions enabled (omit python -O).")
    parser = argparse.ArgumentParser(description="Cross-check the checked-in Web engines against gdstk.")
    parser.add_argument("--timeout", type=float, default=30, help="seconds per bridge request")
    parser.add_argument("--write-report", action="store_true", help=f"update {REPORT_MD.name}")
    args = parser.parse_args()
    if not math.isfinite(args.timeout) or args.timeout <= 0:
        parser.error("--timeout must be positive and finite")
    bridge = BridgeClient(args.timeout)
    try:
        rows_a = run_suite_a(bridge)
        rows_b = run_suite_b(bridge)
        rows_c = run_suite_c(bridge)
        rows_d = run_suite_d(bridge)
        rows_e = run_suite_e(bridge)
        rows_f = run_geometry_checks(bridge)
        rows_g, cap_metrics = run_pdk_suite(bridge)
    finally:
        bridge.close()
    if args.write_report:
        write_report(REPORT_MD, rows_a, rows_b, rows_c, rows_d, rows_e, rows_f, rows_g, cap_metrics)
        print(f"Report written to {REPORT_MD.relative_to(ROOT)}")
    geometry_count = sum(len(rows) for _, _, rows in rows_f)
    print(f"ORACLE PASS: SuiteA={len(rows_a)}, SuiteB={len(rows_b)}, SuiteC={len(rows_c)}, SuiteD={len(rows_d)}, SuiteE={len(rows_e)}, SuiteF={geometry_count}, SuiteG={len(rows_g)}, gdstk={gdstk.__version__}")


if __name__ == "__main__":
    main()
