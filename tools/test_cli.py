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


def write_lvs_goldens(directory):
    def deck(cell, pins, devices):
        lines = [f".SUBCKT {cell} {' '.join(pins)}"]
        lines.extend(
            f"Mref{i} {d} {g} {s} {b} {model} W={width} L={length}"
            for i, (d, g, s, b, model, width, length) in enumerate(devices)
        )
        return "\n".join(lines + [f".ENDS {cell}", ""])

    def inverter(g, d):
        return [
            (d, g, "GND", "GND", "NMOS", "0.001m", "200n"),
            (d, g, "VDD", "VDD", "PMOS", "1.2u", "2e-7"),
        ]

    supply = ["VDD", "GND"]
    # Use the opposite D/S orientation for one device in the inverter.
    inv = inverter("IN", "OUT")
    d, g, s, b, model, w, l = inv[0]
    inv[0] = (s, g, d, b, model, w, l)
    nand = [
        ("Y", "A", "VDD", "VDD", "PMOS", "1.2u", "350n"),
        ("Y", "B", "VDD", "VDD", "PMOS", "1.2u", "350n"),
        ("Y", "B", "series", "GND", "NMOS", "1u", "350n"),
        ("series", "A", "GND", "GND", "NMOS", "1u", "350n"),
    ]
    nodes = ["OSC_OUT", "phase1", "phase2", "phase3", "phase4"]
    ring = [
        device
        for i, node in enumerate(nodes)
        for device in inverter(node, nodes[(i + 1) % len(nodes)])
    ]
    sram = []
    for row in range(4):
        for col in range(4):
            q, qb = f"q{row}_{col}", f"qb{row}_{col}"
            sram.extend([
                (q, qb, "VDD", "VDD", "PMOS", "900n", "200n"),
                (q, qb, "GND", "GND", "NMOS", "1.2u", "200n"),
                (qb, q, "VDD", "VDD", "PMOS", "900n", "200n"),
                (qb, q, "GND", "GND", "NMOS", "1.2u", "200n"),
                (q, f"WL{row}", f"BL{col}", "GND", "NMOS", "650n", "200n"),
                (qb, f"WL{row}", f"BLB{col}", "GND", "NMOS", "650n", "200n"),
            ])
    decks = {
        "inverter": deck("INV", ["IN", "OUT", *supply], inv),
        "nand2": deck("NAND2_X1", [*supply, "A", "B", "Y"], nand),
        "ring oscillator": deck("RING_OSC_5_TOP", [*supply, "OSC_OUT"], ring),
        "SRAM 4x4 6T": deck("SRAM_4X4_6T",
                            [*supply, *(f"{pin}{i}" for i in range(4) for pin in ("WL", "BL", "BLB"))],
                            sram),
    }
    for name, text in decks.items():
        (directory / f"{name} reference.spice").write_text(text, encoding="utf-8")
    ring_header = ".SUBCKT RING_OSC_5_TOP VDD GND OSC_OUT"
    ring_calls = [
        f"X{i + 1} {node} {nodes[(i + 1) % len(nodes)]} VDD GND INV_STAGE"
        for i, node in enumerate(nodes)
    ]
    stage = deck("INV_STAGE", ["IN", "OUT", *supply], inverter("IN", "OUT"))
    ring_hier = "\n".join([ring_header, stage, *ring_calls, ".ENDS RING_OSC_5_TOP", ""])
    ring_wrong = ring_hier.replace("W=0.001m", "W=3u")
    ring_model = ring_hier.replace(" NMOS ", " OTHER_NFET ")
    sram_pins = [*supply, *(f"{pin}{i}" for i in range(4) for pin in ("WL", "BL", "BLB"))]
    leaf = [
        ("q", "qb", "VDD", "VDD", "PMOS", "900n", "200n"),
        ("q", "qb", "GND", "GND", "NMOS", "1.2u", "200n"),
        ("qb", "q", "VDD", "VDD", "PMOS", "900n", "200n"),
        ("qb", "q", "GND", "GND", "NMOS", "1.2u", "200n"),
        ("q", "WL", "BL", "GND", "NMOS", "650n", "200n"),
        ("qb", "WL", "BLB", "GND", "NMOS", "650n", "200n"),
    ]
    bitcell = deck("BITCELL", [*supply, "WL", "BL", "BLB"], leaf)
    sram_calls = [
        f"X{r}_{c} VDD GND WL{r} BL{c} BLB{c} BITCELL"
        for r in range(4) for c in range(4)
    ]
    sram_hier = "\n".join([f".SUBCKT SRAM_4X4_6T {' '.join(sram_pins)}",
                           bitcell, *sram_calls, ".ENDS SRAM_4X4_6T", ""])
    for name, text in {
        "ring hierarchy": ring_hier,
        "ring hierarchy width": ring_wrong,
        "ring hierarchy model": ring_model,
        "sram hierarchy": sram_hier,
        "sram hierarchy length": sram_hier.replace("W=650n L=200n", "W=650n L=350n"),
        "sram hierarchy short": sram_hier.replace("X0_0 VDD GND WL0 BL0 BLB0",
                                                   "X0_0 VDD GND WL0 BL0 EXTRA"),
        "cyclic hierarchy": ".SUBCKT INV IN OUT VDD GND\nX1 IN OUT VDD GND INV\n.ENDS INV\n",
    }.items():
        (directory / f"{name}.spice").write_text(text, encoding="utf-8")
    inv_deck = decks["inverter"]
    (directory / "wide inverter.spice").write_text(inv_deck.replace("W=0.001m", "W=1.25u"),
                                                  encoding="utf-8")
    (directory / "multiple cells.spice").write_text(decks["nand2"] + inv_deck, encoding="utf-8")
    (directory / "invalid utf8.spice").write_bytes(b"\xff")


def write_lvs_faults(directory):
    result = run("node", "tools/oracle/mbt_runner.mjs", "--cmd", "1",
                 "--in", str(directory / "inverter.gds"))
    assert result.returncode == 0, result
    spec = json.loads(result.stdout)
    cell, = spec["cells"]
    elements = cell["elements"]
    (gate_via,) = (element for element in elements if element["kind"] == "boundary"
                   and element["layer"] == 8 and [750, 2050] in element["points"])
    metal_bridge = {
        "kind": "boundary", "layer": 9, "datatype": 0,
        "points": [[850, 2040], [1150, 2040], [1150, 2160], [850, 2160], [850, 2040]],
    }
    def boundary(layer, x0, y0, x1, y1):
        return {"kind": "boundary", "layer": layer, "datatype": 0,
                "points": [[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]]}

    replaced = {(2, 200, 600), (6, 330, 1030), (6, 1130, 1030),
                (7, 280, 200), (7, 1080, 980)}
    retained = [shape for shape in elements if not (
        shape["kind"] == "boundary" and
        (shape["layer"], *shape["points"][0]) in replaced
    )]
    assert len(elements) - len(retained) == len(replaced)
    multifinger = [*retained,
                   boundary(2, 200, 600, 1400, 1000),
                   boundary(2, 200, 1150, 1400, 1750),
                   boundary(7, 280, 200, 520, 1580),
                   boundary(7, 1080, 700, 1320, 3320)]
    for y in (800, 1500):
        for x in (400, 1200):
            multifinger.append(boundary(6, x - 70, y - 70, x + 70, y + 70))

    source = directory / "lvs layout.json"
    for fault, shapes in (("open", [element for element in elements if element is not gate_via]),
                          ("short", [*elements, metal_bridge]),
                          ("multifinger", multifinger)):
        cell["elements"] = shapes
        source.write_text(json.dumps(spec), encoding="utf-8")
        result = run("node", "tools/oracle/mbt_runner.mjs", "--cmd", "3",
                     "--in", str(source), "--out", str(directory / f"inverter {fault}.gds"))
        assert result.returncode == 0, result


def check_lvs(cli, directory):
    def invoke(*args):
        return run(*cli, "--", "lvs", *map(str, args))

    golden = directory / "inverter reference.spice"
    inverter = directory / "inverter.gds"
    for layout, count in (("inverter", 2), ("nand2", 4), ("ring oscillator", 10), ("SRAM 4x4 6T", 96)):
        result = invoke("--json", directory / f"{layout}.gds", directory / f"{layout} reference.spice")
        assert result.returncode == 0, result
        report = json.loads(result.stdout)
        assert report["ok"] and report["status"] == "Clean" and not report["issues"], report
        assert report["layout_devices"] == report["schematic_devices"] == count, report

    for layout, schematic, count in (("ring oscillator", "ring hierarchy", 10),
                                      ("SRAM 4x4 6T", "sram hierarchy", 96),
                                      ("inverter multifinger", "inverter reference", 2)):
        result = invoke("--json", directory / f"{layout}.gds", directory / f"{schematic}.spice")
        assert result.returncode == 0, result
        report = json.loads(result.stdout)
        assert report["status"] == "Clean" and not report["issues"], report
        assert report["layout_devices"] == report["schematic_devices"] == count, report
    separate = invoke("--json", "--no-merge-parallel", directory / "inverter multifinger.gds", golden)
    assert separate.returncode == 3, separate
    report = json.loads(separate.stdout)
    assert report["layout_devices"] == 3 and report["schematic_devices"] == 2, report
    assert report["issues"][0]["kind"] == "DeviceCount", report

    for layout, schematic, kind, detail in (
        ("ring oscillator", "ring hierarchy width", "Dimension", "W"),
        ("ring oscillator", "ring hierarchy model", "ModelMismatch", None),
        ("SRAM 4x4 6T", "sram hierarchy length", "Dimension", "L"),
        ("SRAM 4x4 6T", "sram hierarchy short", "Short", None),
        ("inverter multifinger", "wide inverter", "Dimension", "W"),
    ):
        result = invoke("--json", directory / f"{layout}.gds", directory / f"{schematic}.spice")
        assert result.returncode == 3, result
        report = json.loads(result.stdout)
        matched = [issue for issue in report["issues"] if issue["kind"] == kind]
        assert report["status"] == "Mismatch" and matched, report
        if detail:
            assert all(issue["parameter"] == detail for issue in matched), report
        if layout != "inverter multifinger" and kind in ("Dimension", "ModelMismatch"):
            assert all(issue["schematic_device"].startswith("X") and "/" in issue["schematic_device"]
                       for issue in matched), report

    result = invoke("--json", inverter, directory / "cyclic hierarchy.spice")
    assert result.returncode == 1 and "Cyclic .SUBCKT" in json.loads(result.stdout)["error"], result

    explicit = invoke("--cell", "INV", "--schematic-cell", "inv", "--",
                      inverter, directory / "multiple cells.spice")
    assert explicit.returncode == 0 and "LVS Clean (INV / INV)" in explicit.stdout, explicit
    for fault in ("open", "short"):
        result = invoke("--json", directory / f"inverter {fault}.gds", golden)
        assert result.returncode == 3, result
        report = json.loads(result.stdout)
        assert report["ok"] and report["status"] == "Mismatch", report
        assert report["layout_devices"] == report["schematic_devices"] == 2, report
        assert fault.capitalize() in {issue["kind"] for issue in report["issues"]}, report

    result = invoke("--json", inverter, directory / "wide inverter.spice")
    assert result.returncode == 3, result
    report = json.loads(result.stdout)
    assert report["ok"] and report["status"] == "Mismatch", report
    (dimension,) = (issue for issue in report["issues"] if issue["kind"] == "Dimension")
    assert dimension["parameter"].upper() == "W", dimension
    assert abs(dimension["measured"] - 1e-6) < 1e-15, dimension
    assert abs(dimension["expected"] - 1.25e-6) < 1e-15, dimension

    for args, diagnostic in (
        ((inverter, directory / "absent.spice"), "Cannot read schematic"),
        ((inverter, directory / "invalid utf8.spice"), "UTF-8"),
        ((inverter, directory / "multiple cells.spice"), "Cannot parse schematic"),
        ((directory / "broken.gds", golden), "Cannot decode layout"),
        (("--cell", "ABSENT", inverter, golden), "Cannot extract layout"),
    ):
        result = invoke("--json", *args)
        assert result.returncode == 1, result
        report = json.loads(result.stdout)
        assert not report["ok"] and diagnostic in report["error"], report

    for args in ((inverter,), ("--cell",), ("--schematic-cell", "--", inverter, golden),
                 ("--cell", "INV", "--cell", "INV", inverter, golden)):
        result = invoke("--json", *args)
        assert result.returncode == 2, result
        assert json.loads(result.stdout)["ok"] is False, result
    result = invoke("--help")
    assert result.returncode == 0 and "Usage: gds_cli lvs" in result.stdout, result


def check_pex(cli, directory):
    def invoke(*args):
        return run(*cli, "--", "pex", *map(str, args))

    stream = directory / "inverter.gds"
    output = directory / "extracted RC.spef"
    result = invoke("--cell", "INV", "--spef", output, "--json", stream)
    assert result.returncode == 0, result
    summary = json.loads(result.stdout)["report"]
    assert summary["cell_name"] == "INV" and summary["net_count"] == len(summary["nets"]), summary
    assert sorted(port for net in summary["nets"] for port in net["ports"]) == ["GND", "IN", "OUT", "VDD"]
    assert not summary["unmodeled_layers"] and not summary["ambiguous_ports"], summary
    delays = [net["delay_ps"] for net in summary["nets"]]
    assert delays == sorted(delays, reverse=True) and delays[0] > 0, delays
    for net in summary["nets"]:
        assert abs(net["delay_ps"] - (net["series_ohm"] + net["via_ohm"]) *
                   net["ground_cap_ff"] * 0.001) < 1e-12, net
    text = output.read_text()
    assert text.startswith('*SPEF "IEEE 1481-1998"\n*DESIGN "INV"\n'), text
    assert "*PORTS\n" in text and text.count("*D_NET ") == summary["net_count"], text
    assert text.count("*CAP\n") == text.count("*RES\n") == text.count("*END\n") == summary["net_count"]
    original = stream.read_bytes()
    symbolic = directory / "symbolic.gds"
    hard = directory / "hard.gds"
    if not symbolic.exists():
        symbolic.symlink_to(stream)
        hard.hardlink_to(stream)
    (directory / "nested").mkdir(exist_ok=True)
    for alias in (stream, f"{directory}/./{stream.name}", directory / "nested" / ".." / stream.name,
                  symbolic, hard):
        denied = invoke("--json", "--spef", alias, stream)
        assert denied.returncode == 2 and not json.loads(denied.stdout)["ok"], denied
        assert stream.read_bytes() == original and Path(alias).samefile(stream)
    assert invoke("--spef", output, stream).returncode == 0
    plain = invoke(stream)
    assert plain.returncode == 0 and plain.stdout == text, plain
    invalid = invoke("--json", "--cell", "ABSENT", stream)
    assert invalid.returncode == 1 and not json.loads(invalid.stdout)["ok"], invalid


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
    check_lvs(cli, directory)
    check_pex(cli, directory)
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
          "malformed input, 112 MOS in four SPICE decks, hierarchical and multi-finger LVS, and PEX/SPEF verified")


def main():
    if not __debug__:
        raise SystemExit("CLI regression requires assertions enabled.")
    parser = argparse.ArgumentParser()
    parser.add_argument("--targets", nargs="+", default=("wasm-gc", "js", "native"),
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
        write_lvs_goldens(directory)
        write_lvs_faults(directory)
        for target in args.targets:
            check_target(target, directory)


if __name__ == "__main__":
    main()
