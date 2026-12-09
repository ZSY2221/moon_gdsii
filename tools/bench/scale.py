"""Compare the same hierarchical fixture with the release baseline."""
import argparse
import hashlib
import io
import json
from pathlib import Path
import shutil
import subprocess
import tarfile
import tempfile

from run import median_us

ROOT = Path(__file__).resolve().parents[2]
TARGETS = ("native", "wasm-gc", "js")


def run(root, *args):
    return subprocess.check_output(args, cwd=root, text=True, timeout=240).strip()


def moon(root, target, *args):
    return run(root, "moon", "-C", "tools/bench", "run", "--release",
               "--deny-warn", "--target", target, "scaling", "--", *args)


def collect(root, args):
    return {target: json.loads(moon(root, target, *args)) for target in TARGETS}


def gdstk_timings(data):
    import gdstk
    with tempfile.TemporaryDirectory() as temporary:
        file = Path(temporary) / "ring_array.gds"
        file.write_bytes(data)
        parsed = gdstk.read_gds(file)
        top = next(cell for cell in parsed.cells if cell.name == "ARRAY")
        return {
            "version": gdstk.__version__,
            "parse": median_us(lambda: gdstk.read_gds(file)),
            "flatten": median_us(lambda: top.copy("F").flatten(apply_repetitions=True)),
        }


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--baseline", default="2ad48ea", help="commit to compare against")
    parser.add_argument("--large", action="store_true", help="12x12 instead of 8x8")
    parser.add_argument("--skip-gdstk", action="store_true")
    config = parser.parse_args()
    args = ["--large"] if config.large else []
    with tempfile.TemporaryDirectory(prefix="gdsii-before-") as temporary:
        base = Path(temporary)
        archive = subprocess.check_output(
            ["git", "archive", config.baseline], cwd=ROOT, timeout=30
        )
        # Archives are authored by this repository and contain only Git-tracked files.
        with tarfile.open(fileobj=io.BytesIO(archive), mode="r:") as entries:
            entries.extractall(base, filter="data")
        shutil.copytree(ROOT / "tools/bench/scaling", base / "tools/bench/scaling",
                        dirs_exist_ok=True, ignore=shutil.ignore_patterns("_build"))
        data = bytes.fromhex(moon(ROOT, "native", *args, "--fixture"))
        if data != bytes.fromhex(moon(base, "native", *args, "--fixture")):
            raise RuntimeError("Base and candidate fixtures are not identical")
        before, after = collect(base, args), collect(ROOT, args)
    counts = ("polygons", "bytes", "violations", "nets", "gates")
    reference = {field: before["native"][field] for field in counts}
    median = {}
    for target in TARGETS:
        for report in (before[target], after[target]):
            if any(report[field] != reference[field] for field in counts):
                raise RuntimeError(f"Different analysis counts for {target}: {report}")
        median[target] = {}
        for old, new in zip(before[target]["timings"], after[target]["timings"], strict=True):
            if old["name"] != new["name"]:
                raise RuntimeError(f"Different operations for {target}")
            median[target][old["name"]] = {
                "before_us": old["median"], "after_us": new["median"],
                "speedup": old["median"] / new["median"],
            }
    output = {"baseline": config.baseline, "counts": reference, "median": median,
              "fixture_sha256": hashlib.sha256(data).hexdigest()}
    if not config.skip_gdstk:
        output["gdstk_us"] = gdstk_timings(data)
    print(json.dumps(output, indent=2))


if __name__ == "__main__":
    main()
