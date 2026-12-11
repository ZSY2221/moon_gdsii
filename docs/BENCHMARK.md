# GDSII performance

The 0.2.0 and 0.2.1 results were measured on December 9, 2026. The 0.3.0 paired runs were measured on December 11, 2026 on the same Ryzen 9 8945HX with 32 logical CPUs and Ubuntu 22.04.5 LTS under WSL2. Toolchain builds used `moon 0.1.20261207` (454d7df), `moonc v1.0.0-rc2+ca74ebe6d`, GCC 11.4.0 for Native, `moonrun 0.1.20261207` for Wasm-GC, and Linux Node.js 24.23.0 for JS. The reference used `gdstk` 1.0.2 with Python 3.12.12.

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

## 0.2.1 large hierarchical array

A 22×22 AREF of the oscillator expands nested SREFs into 57,112 polygons. The 2,448-byte stream yields 0 DRC violations, 3,388 nets and 4,840 MOS channels on each backend. Stream SHA-256 is `44f1e83410315533df510f66b1b7725d6ad000defafb150947e00b6b3f59ffd8`.

Cells show `c03cce6` → 0.2.1 scanner-candidate medians. Both trees compile the same driver in release mode and run seven calibrated benchmark batches per operation. DRC, net and MOS timings include flattening. The retained change is in record scanning. Flatten, DRC and extraction use the same implementations as the baseline, so the observed shifts on those paths describe run-to-run variation.

| Backend | Parse (µs) | Flatten (ms) | DRC (ms) | Nets (ms) | MOS (ms) |
| --- | ---: | ---: | ---: | ---: | ---: |
| Native | 43.79 → 31.11 | 20.50 → 26.44 | 427.08 → 476.54 | 208.11 → 213.47 | 55.79 → 58.54 |
| Wasm-GC | 30.74 → 28.96 | 19.28 → 26.26 | 398.03 → 433.22 | 216.03 → 215.52 | 52.65 → 59.22 |
| JS | 117.44 → 42.56 | 47.40 → 41.13 | 992.97 → 710.91 | 437.20 → 365.18 | 164.39 → 107.31 |
| gdstk | 16.31 | 9.96 | — | — | — |

The `gdstk` flatten reference expands 48,400 polygons and 8,712 retained PATH objects. MoonBit converts those paths to polygons. The reference parse includes warm-file access and the Python call.

## 0.2.1 chunked-stream benchmark

The generated layout serializes 65,536 rectangles as 327,688 GDSII records in 4,194,420 bytes. The harness uses identical input on both releases and splits it into chunks of at most 64 KiB before timing. Decode builds the library AST. The statistics scan counts records, elements and layers. The timed paths exclude serialization, chunk allocation and disk I/O. The scanner borrows contiguous record bytes from immutable chunks and copies across chunk boundaries.

Stream SHA-256 is `729b02e35d79cb3d9140111fd85b16fd1378f253f89011fb97cccf217acaf842`. Timings are medians of seven calibrated batches in release mode. `c03cce6` is the 0.2.0 baseline.

| Backend | Decode, baseline → 0.2.1 (ms) | Scan, baseline → 0.2.1 (ms) | Decode throughput (MiB/s) | Scan throughput (MiB/s) |
| --- | ---: | ---: | ---: | ---: |
| Native | 60.85 → 48.53 | 29.46 → 18.03 | 65.7 → 82.4 | 135.8 → 221.9 |
| Wasm-GC | 76.50 → 52.96 | 36.22 → 20.28 | 52.3 → 75.5 | 110.4 → 197.2 |
| JS | 137.91 → 76.28 | 86.44 → 35.87 | 29.0 → 52.4 | 46.3 → 111.5 |

The `gdstk` warm-file parse median for the same bytes was 13.93 ms, including file access and Python call overhead.

## 0.3.0 paired results

The release driver builds both trees with the same toolchain, uses `8b2620f` as the 0.2.1 baseline, and reports the median of seven release-mode batches per backend and operation. The stream and array fixture hashes match the earlier tables.

| Backend | 4 MiB decode (ms), 0.2.1 → 0.3.0 | Speedup | 16,992-polygon DRC (ms) | Speedup | 57,112-polygon DRC (ms) | Speedup |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Native | 40.17 → 8.89 | 4.52× | 81.56 → 78.87 | 1.03× | 335.87 → 288.10 | 1.17× |
| Wasm-GC | 56.18 → 16.52 | 3.40× | 72.09 → 70.15 | 1.03× | 332.08 → 314.59 | 1.06× |
| JS | 67.24 → 27.15 | 2.48× | 142.13 → 133.45 | 1.07× | 583.97 → 518.46 | 1.13× |

The decoder reads contiguous, attribute-free `BOUNDARY` records directly into a preallocated point array. Boundaries with extra records or spanning chunks use the general parser. The two runs measured 4.52–4.54× Native, 2.96–3.40× Wasm-GC, and 1.94–2.48× JS decode speedups on this rectangle-heavy fixture. The statistics-only scan still uses the existing scanner path. The stream warm-file `gdstk` median was 10.92 ms in the tabulated decode run.

The retained DRC change defers mapping violations to source polygon indices until an actual finding. For a clean layer it avoids building the provenance index and querying it for every shape. Both clean arrays and a 57,115-polygon array with injected width, spacing, and enclosure violations produced byte-identical structured DRC reports across versions on each target. A repeat measured 1.09–1.18× on 16,992 polygons, and 1.18× Native, 1.00× Wasm-GC, and 0.93× JS on 57,112 polygons. Only the large-array Native gain reproduced in both runs. The interval-merge trial and the variant that reused Boolean snapping classifications were removed after mixed backend results.

| `gdstk` reference | Warm-file parse (µs) | Flatten (ms) |
| --- | ---: | ---: |
| 16,992 MoonBit flat polygons | 12.81 | 1.89 |
| 57,112 MoonBit flat polygons | 14.17 | 8.53 |

The `gdstk` array rows time parsing and flattening, with PATHs retained. The MoonBit DRC rows include polygonizing PATHs, layer merging, and checking rules.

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
tools/oracle/venv/bin/python tools/bench/scale.py --baseline c03cce6 --stress
tools/oracle/venv/bin/python tools/bench/scale.py --baseline c03cce6 --stream
tools/oracle/venv/bin/python tools/bench/scale.py --baseline 8b2620f --stream
tools/oracle/venv/bin/python tools/bench/scale.py --baseline 8b2620f --large --drc-only
tools/oracle/venv/bin/python tools/bench/scale.py --baseline 8b2620f --stress --drc-only
tools/oracle/venv/bin/python tools/bench/scale.py --baseline 8b2620f --stress --defects --drc-only --verify-only --skip-gdstk
tools/oracle/venv/bin/python tools/bench/run.py
```

Each script prints JSON. The array driver includes fixture hashes, analysis counts, and speedups. For MoonBit-only benchmarks, add `--skip-gdstk`.

## 0.4.0 hierarchical DRC

On December 11, 2026, the same WSL2 host and toolchain ran both DRC paths from one release binary on identical decoded input. Each table entry reports the median of nine benchmark samples, flat → hierarchical in milliseconds, and the ratio of those medians. Timings include geometry preparation inside each call and exclude GDSII decoding.

| Backend | 16,992 polygons, clean | 57,112 polygons, clean | 57,115 polygons, four violations |
| --- | ---: | ---: | ---: |
| Native | 85.06 → 0.637 (133.5×) | 276.91 → 0.764 (362.6×) | 283.76 → 1.386 (204.7×) |
| Wasm-GC | 72.08 → 0.434 (166.0×) | 346.11 → 0.665 (520.8×) | 344.74 → 1.226 (281.3×) |
| JS | 155.85 → 0.970 (160.7×) | 617.59 → 1.409 (438.4×) | 625.35 → 2.222 (281.4×) |

A second run measured 144.9×, 167.9×, 140.3× on 16,992 polygons and 364.4×, 494.3×, 463.2× on 57,112 polygons, in Native, Wasm-GC and JS order.

The 12×12 and 22×22 layouts repeat a 118-polygon ring-oscillator body. Their placements are well separated. The hierarchy path evaluates the reusable body once per orientation and processes the small set of boundary components whose rule-distance halos interact. The defect fixture adds two Metal1 rectangles and one contact at the top level. It exercises minimum width, spacing between the rectangles, cross-instance spacing to a ring-oscillator rail, and contact enclosure. The measured ratios apply to this array workload. Dense interactions and unsupported transforms can use the flat path.

Full reports match exactly for both clean arrays and the defect array on all three backends. Equality includes rule order, kinds, measured values, threshold values, bounding boxes, original polygon indices, and approximation flags. The three-backend core suite also compares complete Ring Osc, 4×4 SRAM, and Defects reports and exercises rotated placements and dense fallback. gdstk 1.0.2 independently matches the flattened geometry counts for both clean arrays and the injected variant.

```sh
python tools/bench/scale.py --paired --large
python tools/bench/scale.py --paired --stress
python tools/bench/scale.py --paired --stress --defects
```
