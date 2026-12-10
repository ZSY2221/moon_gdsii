import argparse
import json
from pathlib import Path
import subprocess
import tempfile

from spice_topology import FIXTURES

ROOT = Path(__file__).resolve().parents[1]


def run(*args):
    return subprocess.run(args, cwd=ROOT, encoding="utf-8", errors="replace",
                          capture_output=True, timeout=120)


def write_enclosure_fixture(directory):
    def rectangle(layer, x0, y0, x1, y1):
        return {"kind": "boundary", "layer": layer, "datatype": 0,
                "points": [[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]]}

    spec = {
        "name": "ENCLOSURE_FIXTURE",
        "cells": [{"name": "TOP", "elements": [
            rectangle(6, 100, 100, 300, 300),
            rectangle(7, 60, 97, 340, 303),
            rectangle(7, 800, 800, 960, 960),
        ]}],
    }
    source = directory / "axis.json"
    source.write_text(json.dumps(spec), encoding="utf-8")
    fixture = run("node", "tools/oracle/mbt_runner.mjs", "--cmd", "3",
                  "--in", str(source), "--out", str(directory / "axis.gds"))
    assert fixture.returncode == 0, fixture


def check_enclosure_axis(cli, stream):
    def report(*args):
        result = run(*cli, "--", "--json", *args, str(stream))
        assert result.returncode == 0, result
        payload = json.loads(result.stdout)
        assert payload["ok"], payload
        cell, = payload["analyses"]
        return cell

    default = report()
    assert default == report("--enclosure-axis", "both"), default
    nets = default["netlist"]
    (isolated_id,) = nets["isolated_net_ids"]
    assert nets["count"] == 2 and nets["nets"], nets
    (isolated,) = (net for net in nets["nets"] if net["id"] == isolated_id)
    assert not isolated["labels"] and isolated["vias"] == 0 and isolated["polygons"] == 1, isolated
    for mode, count in (("x", 0), ("y", 1), ("both", 1)):
        analysis = default if mode == "both" else report("--enclosure-axis", mode)
        assert analysis["netlist"] == nets, analysis
        drc = analysis["drc"]
        assert drc["enclosure_axis"] == mode and drc["violation_count"] == count, drc
        if count:
            (violation,) = drc["violations"]
            assert violation["rule"] == "CO.E.M1", violation
            assert violation["measured_dbu"] == 3 and violation["threshold_dbu"] == 30, violation

    for args in (
        (str(stream), "--enclosure-axis"),
        ("--enclosure-axis", "z", str(stream)),
        ("--enclosure-axis", "x", "--enclosure-axis", "both", str(stream)),
    ):
        rejected = run(*cli, "--", "--json", *args)
        assert rejected.returncode == 2 and json.loads(rejected.stdout)["ok"] is False, rejected
    for args in (("--enclosure-axis", "x"), ("--spice", "--enclosure-axis", "x")):
        rejected = run(*cli, "--", *args, str(stream))
        assert rejected.returncode == 2 and "--enclosure-axis" in rejected.stdout, rejected


def check_target(target, directory):
    cli = ["moon", "-C", "examples/gds_cli", "run", "--deny-warn", "--target", target, "."]
    stream = directory / "ring oscillator.gds"
    result = run(*cli, "--", "--json", str(stream))
    assert result.returncode == 0, result.stderr
    report = json.loads(result.stdout)
    assert report["ok"] and report["library"] == "RING_OSC_5_LIB", report
    assert report["hierarchy"]["top_cells"] == ["RING_OSC_5_TOP"]
    top, = report["analyses"]
    assert top["geometry"]["bbox_area_um2"] > 0 and len(top["geometry"]["layers"]) == 9
    assert top["geometry"]["cmp"]["tiles"] == 16
    assert top["netlist"]["count"] == 7 and top["mos"]["channels"] == 10
    assert top["drc"]["rules_applied"] > 0 and top["drc"]["violation_count"] == 0
    assert top["drc"]["enclosure_axis"] == "both"
    assert set(top["netlist"]["isolated_net_ids"]) <= {net["id"] for net in top["netlist"]["nets"]}
    check_enclosure_axis(cli, directory / "axis.gds")
    result = run(*cli, "--", str(stream))
    assert result.returncode == 0 and "RING_OSC_5_LIB" in result.stdout, result.stderr
    result = run(*cli, "--", "--json", str(directory / "absent.gds"))
    assert result.returncode == 1 and json.loads(result.stdout)["ok"] is False, result
    result = run(*cli, "--", "--json", str(directory / "broken.gds"))
    assert result.returncode == 1 and json.loads(result.stdout)["audit"]["errors"] >= 1, result
    for name, verify in FIXTURES.values():
        result = run(*cli, "--", "--spice", str(directory / f"{name}.gds"))
        assert result.returncode == 0, (name, result.stdout, result.stderr)
        verify(result.stdout)
    result = run(*cli, "--", "--spice", "--cell", "INV", str(directory / "inverter.gds"))
    assert result.returncode == 0, result
    FIXTURES[4][1](result.stdout)
    result = run(*cli, "--", "--spice", "--cell", "ABSENT", str(stream))
    assert result.returncode == 1 and "SPICE export failed" in result.stdout, result
    result = run(*cli, "--", "--spice", "--json", str(stream))
    assert result.returncode == 2 and json.loads(result.stdout)["ok"] is False, result
    sky130 = ROOT / "tools" / "oracle" / "fixtures" / "sky130"
    for cell in ("inv", "nand2"):
        sample = f"sky130_fd_sc_hd__{cell}_1"
        result = run(*cli, "--", "--json", str(sky130 / f"{sample}.gds"))
        assert result.returncode == 0, (sample, result.stderr)
        report = json.loads(result.stdout)
        assert report["ok"] and report["hierarchy"]["top_cells"] == [sample]
        analysis, = report["analyses"]
        assert analysis["geometry"]["bbox_area_um2"] > 0
        assert all(layer["union_area_um2"] > 0 for layer in analysis["geometry"]["layers"])
    print(f"{target}: GDS text/JSON, directional enclosure and isolated nets, 2 SKY130 layouts, "
          "malformed input, and 112 MOS in four SPICE decks verified")


def main():
    if not __debug__:
        raise SystemExit("CLI regression requires assertions enabled.")
    parser = argparse.ArgumentParser()
    parser.add_argument("--targets", nargs="+", default=("wasm-gc", "js"),
                        choices=("wasm-gc", "js", "native"))
    args = parser.parse_args()
    with tempfile.TemporaryDirectory(prefix="moon-gdsii-cli-") as temp:
        directory = Path(temp)
        write_enclosure_fixture(directory)
        for index, (name, _) in FIXTURES.items():
            fixture = run("node", "tools/oracle/mbt_runner.mjs", "--cmd", "4", "--arg0", str(index),
                          "--out", str(directory / f"{name}.gds"))
            assert fixture.returncode == 0, fixture.stderr
        (directory / "broken.gds").write_bytes(b"\x00\x06")
        for target in args.targets:
            check_target(target, directory)


if __name__ == "__main__":
    main()
