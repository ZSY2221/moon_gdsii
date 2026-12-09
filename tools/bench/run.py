import argparse
import hashlib
import json
import os
from pathlib import Path
import platform
import statistics
import subprocess
import tempfile
import time

ROOT = Path(__file__).resolve().parents[2]
TARGETS = ("native", "wasm-gc", "js")
OPERATIONS = ("parse", "flatten", "boolean", "drc", "cmp")


def output(*args):
    return subprocess.run(args, cwd=ROOT, check=True, encoding="utf-8",
                          stdout=subprocess.PIPE, timeout=180).stdout.strip()


def moonbit(target):
    raw = output("moon", "-C", "tools/bench", "run", "--release",
                 "--deny-warn", "--target", target, ".")
    rows = json.loads(raw)
    if [row["name"] for row in rows] != list(OPERATIONS):
        raise RuntimeError(f"Unexpected benchmark result for {target}: {raw}")
    return {row["name"]: row["median"] for row in rows}


def median_us(operation):
    for _ in range(5):
        operation()
    start = time.perf_counter_ns()
    for _ in range(10):
        operation()
    elapsed = max(1, time.perf_counter_ns() - start)
    batch = max(1, min(20_000, round(100_000_000 * 10 / elapsed)))
    samples = []
    for _ in range(25):
        start = time.perf_counter_ns()
        for _ in range(batch):
            operation()
        samples.append((time.perf_counter_ns() - start) / batch / 1000)
    return statistics.median(samples)


def gdstk_bench():
    import gdstk

    with tempfile.TemporaryDirectory() as directory:
        stream = Path(directory) / "ring-oscillator.gds"
        output("node", "tools/oracle/mbt_runner.mjs", "--engine", "wasm-gc",
               "--cmd", "4", "--arg0", "3", "--out", str(stream))
        content = stream.read_bytes()
        lib = gdstk.read_gds(stream)
        cell = next(c for c in lib.cells if c.name == "RING_OSC_5_TOP")

        def flatten():
            return cell.copy("RING_FLAT").flatten(apply_repetitions=True)

        flat = flatten()

        def layer(number):
            return [p for p in flat.polygons if p.layer == number and p.datatype == 0]

        m1, m2, vias = (layer(n) for n in (7, 9, 8))
        assert m1 and m2 and vias, "Expected Metal1, Metal2 and Via1 in the fixture"
        precision = 0.001

        def boolean():
            return gdstk.boolean(m1, m2, "or", precision=precision)

        assert boolean(), "Boolean fixture produced no output"

        def via_enclosure_reference():
            expanded = gdstk.offset(vias, 0.030, join="miter", use_union=True, precision=precision)
            return [gdstk.boolean(expanded, metal, "not", precision=precision) for metal in (m1, m2)]

        assert via_enclosure_reference() == [[], []], "Via1 enclosure fixture must be clean"
        (x0, y0), (x1, y1) = flat.bounding_box()
        w, h = (x1 - x0) / 4, (y1 - y0) / 4
        windows = [
            gdstk.rectangle((x0 + i*w, y0 + j*h), (x0 + (i+1)*w, y0 + (j+1)*h))
            for i in range(4) for j in range(4)
        ]

        def cmp_reference():
            merged = gdstk.boolean(m1, [], "or", precision=precision)
            return [
                sum(p.area() for p in gdstk.boolean(merged, tile, "and", precision=precision)) / (w*h)
                for tile in windows
            ]

        assert len(cmp_reference()) == 16
        return {
            "version": gdstk.__version__,
            "fixture": {"bytes": len(content), "sha256": hashlib.sha256(content).hexdigest(),
                        "cells": len(lib.cells), "flat_polygons": len(flat.polygons)},
            "median_us": {
                "parse": median_us(lambda: gdstk.read_gds(stream)),
                "flatten": median_us(flatten),
                "boolean": median_us(boolean),
                "via_enclosure_reference": median_us(via_enclosure_reference),
                "single_layer_cmp_reference": median_us(cmp_reference),
            },
        }


def main():
    parser = argparse.ArgumentParser(description="Measure the fixed Ring Oscillator fixture in release mode.")
    parser.add_argument("--targets", choices=TARGETS, nargs="+", default=TARGETS)
    parser.add_argument("--skip-gdstk", action="store_true", help="run the MoonBit measurements only")
    args = parser.parse_args()
    out = {
        "environment": {"os": platform.system(), "architecture": platform.machine(),
                        "python": platform.python_version(), "logical_cpus": os.cpu_count(),
                        "moon": output("moon", "version", "--all", "--no-path")},
        "fixture": "sample_ring_oscillator / RING_OSC_5_TOP",
        "moonbit_median_us": {target: moonbit(target) for target in args.targets},
    }
    if not args.skip_gdstk:
        out["gdstk_reference"] = gdstk_bench()
    print(json.dumps(out, indent=2, ensure_ascii=False))


if __name__ == "__main__":
    main()
