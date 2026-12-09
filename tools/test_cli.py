import argparse
import json
from pathlib import Path
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[1]


def run(*args):
    return subprocess.run(args, cwd=ROOT, encoding="utf-8", errors="replace",
                          capture_output=True, timeout=120)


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
    result = run(*cli, "--", str(stream))
    assert result.returncode == 0 and "RING_OSC_5_LIB" in result.stdout, result.stderr
    result = run(*cli, "--", "--json", str(directory / "absent.gds"))
    assert result.returncode == 1 and json.loads(result.stdout)["ok"] is False, result
    result = run(*cli, "--", "--json", str(directory / "broken.gds"))
    assert result.returncode == 1 and json.loads(result.stdout)["audit"]["errors"] >= 1, result
    print(f"{target}: real GDS, text / JSON outputs, missing and malformed files verified")


def main():
    if not __debug__:
        raise SystemExit("CLI regression requires assertions enabled.")
    parser = argparse.ArgumentParser()
    parser.add_argument("--targets", nargs="+", default=("wasm-gc", "js"),
                        choices=("wasm-gc", "js", "native"))
    args = parser.parse_args()
    with tempfile.TemporaryDirectory(prefix="moon-gdsii-cli-") as temp:
        directory = Path(temp)
        fixture = run("node", "tools/oracle/mbt_runner.mjs", "--cmd", "4", "--arg0", "3",
                      "--out", str(directory / "ring oscillator.gds"))
        assert fixture.returncode == 0, fixture.stderr
        (directory / "broken.gds").write_bytes(b"\x00\x06")
        for target in args.targets:
            check_target(target, directory)


if __name__ == "__main__":
    main()
