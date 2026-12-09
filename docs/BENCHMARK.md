# GDSII 0.2.0 performance

Measured on December 9, 2026 on a Ryzen 9 8945HX with 32 logical CPUs and Ubuntu 22.04.5 LTS under WSL2. Toolchain builds used `moon 0.1.20261207` (454d7df), `moonc v1.0.0-rc2+ca74ebe6d`, GCC 11.4.0 for Native, `moonrun 0.1.20261207` for Wasm-GC, and Linux Node.js 24.23.0 for JS. The reference used `gdstk` 1.0.2 with Python 3.12.12.

## Hierarchical array scaling

An AREF tiles the same five-stage oscillator at 20,000 × 10,000 DBU pitch. Both fixture streams are 2,448 bytes and have the same hash before and after the change. References retain hierarchy until flattening.

| Fixture | Flattened polygons | DRC violations | Nets | Channels | Stream SHA-256 |
| --- | ---: | ---: | ---: | ---: | --- |
| 8×8 | 7,552 | 0 | 448 | 640 | `d89bcdc7675d43da7244655cc5fb0dc07fe7da37340833f0900f4dd265ebecf4` |
| 12×12 | 16,992 | 0 | 1,008 | 1,440 | `a40894142a3cc59ce3c6745da151241d7b9765397e86236cd3ac34c42ec69608` |

The harness copies the same driver into a temporary archive of `2ad48ea`, compiles each tree with the same toolchain in release mode, and checks stream bytes and analysis counts before comparing per-operation medians from seven calibrated MoonBit batches. DRC, net extraction, and MOS extraction each include flattening. Both file-open and Python call overhead are included in the warm-file `gdstk` parse times. MoonBit parsing starts from memory. The `gdstk` flatten operation copies the cell, expands repetitions, and retains PATH objects. MoonBit flattening converts paths to polygons.

Cells below show **baseline → 0.2.0** median microseconds per operation. `gdstk` rows give reference medians for parse and flatten.

| Polygons | Backend | Parse (µs) | Flatten (µs) | DRC (µs) | Nets (µs) | MOS (µs) |
| ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 7,552 | Native | 31.7 → 36.0 | 2,151.8 → 2,359.1 | 115,098.2 → 42,522.6 | 29,409.7 → 19,971.6 | 13,289.2 → 6,333.0 |
| 7,552 | Wasm-GC | 31.5 → 32.1 | 1,023.7 → 1,372.1 | 109,789.6 → 37,994.0 | 31,618.9 → 19,027.9 | 12,844.2 → 4,131.6 |
| 7,552 | JS | 84.3 → 102.6 | 3,129.9 → 3,116.8 | 191,744.9 → 66,648.1 | 58,290.0 → 33,325.7 | 26,770.3 → 10,350.9 |
| 7,552 | gdstk | 17.7 | 992.4 | — | — | — |
| 16,992 | Native | 39.4 → 42.5 | 8,914.1 → 13,946.8 | 569,968.7 → 133,382.0 | 135,368.1 → 54,938.5 | 63,227.5 → 14,605.2 |
| 16,992 | Wasm-GC | 38.7 → 34.1 | 4,071.1 → 3,768.2 | 464,607.6 → 103,995.0 | 140,444.6 → 57,936.7 | 55,398.0 → 13,290.2 |
| 16,992 | JS | 108.6 → 96.0 | 16,403.6 → 15,885.6 | 776,885.8 → 218,900.8 | 258,166.8 → 109,191.7 | 82,125.4 → 33,493.2 |
| 16,992 | gdstk | 16.9 | 2,958.6 | — | — | — |

| Polygons | Backend | DRC speedup | Net speedup | MOS speedup |
| ---: | --- | ---: | ---: | ---: |
| 7,552 | Native | 2.71× | 1.47× | 2.10× |
| 7,552 | Wasm-GC | 2.89× | 1.66× | 3.11× |
| 7,552 | JS | 2.88× | 1.75× | 2.59× |
| 16,992 | Native | 4.27× | 2.46× | 4.33× |
| 16,992 | Wasm-GC | 4.47× | 2.42× | 4.17× |
| 16,992 | JS | 3.55× | 2.36× | 2.45× |

The index reduces candidate comparisons in sparse layouts. Dense overlap can still yield a quadratic number of candidate pairs. The tables also record parse and flatten changes, including a higher Native flatten median on the larger fixture. Timings depend on fixture geometry, runtime, filesystem, and compilation target. Viewer rendering and startup are outside the measured operations.

## Fixed ring-oscillator baseline

The 2,346-byte two-cell fixture flattens to 118 MoonBit polygons. The same fixture flattens to 100 polygons and 18 paths in `gdstk`. Its SHA-256 is `f08c329e383af17dd90f92515aa9dffc291f81923b5c20b92d9f478f4b082500`. MoonBit timings use medians from 25 calibrated batches. Parsing starts from memory, flattening starts from a decoded library, and Boolean OR uses Metal1 and Metal2. The DRC and Metal1 4×4 CMP measurements include hierarchy expansion. The `gdstk` enclosure reference expands Via1 by 30 DBU and differences against Metal1 and Metal2 on pre-flattened polygons. Its CMP reference unions Metal1 and clips 16 windows. The `gdstk` Boolean, enclosure, and CMP references use the flattened polygon objects, with retained PATH objects outside those timings.

| Backend | Parse (µs) | Flatten (µs) | Boolean OR (µs) | DRC or enclosure reference (µs) | CMP or single-layer reference (µs) |
| --- | ---: | ---: | ---: | ---: | ---: |
| Native | 34.2 | 33.3 | 301.0 | 614.7 | 609.7 |
| Wasm-GC | 31.3 | 15.2 | 236.8 | 447.6 | 402.3 |
| JS | 82.5 | 43.5 | 402.7 | 938.6 | 952.4 |
| gdstk | 18.2 | 16.9 | 22.3 | 44.7 | 218.7 |

## Reproduce

Run from a Git checkout in Linux or WSL with the stated toolchain, Node.js 24, GCC or Clang, and Python 3.12. The Git checkout must include the baseline commit.

```sh
python3 -m venv tools/oracle/venv
tools/oracle/venv/bin/python -m pip install -r tools/oracle/requirements.txt
tools/oracle/venv/bin/python tools/bench/scale.py --baseline 2ad48ea
tools/oracle/venv/bin/python tools/bench/scale.py --baseline 2ad48ea --large
tools/oracle/venv/bin/python tools/bench/run.py
```

Each script prints JSON. The array driver includes fixture hashes, analysis counts, and speedups. For MoonBit-only benchmarks, add `--skip-gdstk`.
