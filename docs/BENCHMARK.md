# GDSII 0.1.2 performance baseline

## Fixture and method

`sample_ring_oscillator()` encodes a deterministic 2,346-byte GDSII stream with two cells. `RING_OSC_5_TOP` flattens to 100 polygons. The fixture SHA-256 is `f08c329e383af17dd90f92515aa9dffc291f81923b5c20b92d9f478f4b082500`.

MoonBit was measured in release mode with `moonbitlang/core/bench`. Each operation uses the median per-operation time across 25 calibrated batches. Setup is outside the clock. Parsing starts from bytes in memory. Flattening starts from a decoded library. Boolean unions Metal1 and Metal2 on the flattened cell. DRC runs the built-in CMOS rule set. CMP runs layer union and a 4×4 Metal1 grid. Both DRC and CMP include their own hierarchy expansion.

The `gdstk` row includes Python call overhead. Its parser opens a warm local file, and its flatten timing includes copying the source cell. The Boolean timing uses the same Metal1 and Metal2 polygons. The last two columns are narrower reference operations on pre-flattened polygons. The enclosure reference expands Via1 by 30 DBU and differences against Metal1 and Metal2. The CMP reference unions Metal1 and clips its 16 windows.

## Measured results

Measured on December 9, 2026, on an AMD Ryzen 9 8945HX with 32 logical CPUs. Native ran in Ubuntu 22.04 under WSL2 with GCC. Wasm-GC ran under `moonrun` and JS ran under Node.js 24.20.0 on Windows. The toolchain was `moon 0.1.20261119` and `moonc v0.10.22+124d61d05`. The comparison used Python 3.12.10 and `gdstk 1.0.2` on Windows. Times are microseconds per operation.

| Backend | Parse | Flatten | Boolean OR | DRC or enclosure reference | CMP or single-layer reference |
| --- | ---: | ---: | ---: | ---: | ---: |
| Native, Linux / WSL2 | 32.5 | 28.3 | 312.5 | 1175.6 | 577.7 |
| Wasm-GC, Windows | 31.5 | 13.4 | 241.7 | 686.9 | 355.7 |
| JS, Windows | 71.9 | 38.5 | 421.6 | 1426.6 | 814.6 |
| gdstk, Windows | 69.5 | 23.2 | 30.7 | 51.8 | 245.3 |

The small fixture is a reproducibility baseline for this revision. Platform, runtime, filesystem, and the scopes above affect comparisons. Layouts with more vertices, large arrays, or non-orthogonal overlap exercise different paths and resource limits. These values exclude viewer rendering, Web RPC, and startup.

## Reproduce

Use the repository root, MoonBit and Node.js 24. To run Native use a host with GCC or Clang. The external comparison uses the Python 3.12 dependencies in `tools/oracle/requirements.txt`.

```sh
# Linux or macOS. Run native and the two portable backends.
python3 -m venv tools/oracle/venv
tools/oracle/venv/bin/python -m pip install -r tools/oracle/requirements.txt
tools/oracle/venv/bin/python tools/bench/run.py
```

```powershell
# Windows without a native C toolchain
py -3.12 -m venv tools/oracle/venv
tools/oracle/venv/Scripts/python -m pip install -r tools/oracle/requirements.txt
tools/oracle/venv/Scripts/python tools/bench/run.py --targets wasm-gc js
```

In WSL or on another Linux host, `python3 tools/bench/run.py --targets native --skip-gdstk` runs the native row using the system Python and MoonBit. The script prints JSON with medians and the local environment.
