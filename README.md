# `moon_gdsii` (`ZSY2221/gdsii`)

> **Pure MoonBit, zero-dependency, zero-FFI Calma GDSII v6.0 IC physical layout streaming codec, hierarchy flattener, tapeout conformance auditor, and CMP pattern density analyzer.** Compiles one codebase to **Wasm-GC**, **JS**, and **Native**.

[简体中文文档](https://github.com/ZSY2221/moon_gdsii/blob/main/README.zh-CN.md) · [Deduplication Audit](https://github.com/ZSY2221/moon_gdsii/blob/main/docs/DEDUP_AUDIT.md) · [gdstk Cross-Validation Report](https://github.com/ZSY2221/moon_gdsii/blob/main/docs/ORACLE_REPORT.md) · [Live CAD Demo](https://zsy2221.github.io/moon_gdsii/)

---

## Completing the MoonBit EDA Toolchain

While the MoonBit registry (`mooncakes.io`, checked `2026-12-08`) already hosts upstream circuit, timing, parasitic, routing, and PCB packages, no pure-MoonBit library handled **IC silicon photomask GDSII v6.0 stream files**:

| Package | EDA Flow Stage | Domain |
| --- | --- | --- |
| `hsy-bit/moonbit-circuit-solver` | Analog / Transistor Simulation | SPICE MNA netlists |
| `SongYZZZ/moon-liberty` | Standard-Cell Library | Liberty (`.lib`) NLDM timing |
| `yesuifengliu/sta` | Gate-Level Timing | Static Timing Analysis |
| `alicedhaha/moonrcinspect` | Parasitic Audit | SPEF RC networks |
| `zhuguiyuan/eda-router` | Place & Route | Congestion-aware routing |
| `001-Elsa/gerberguard` | PCB Manufacturing | RS-274X Gerber board preflight |
| **`ZSY2221/gdsii` (This Project)** | **IC Physical Layout & Tapeout** | **Calma GDSII v6.0 binary stream, hierarchy flattening, CMP density & tapeout DRC/stream audit** |

---

## Architecture Overview

| Module File | Responsibilities |
| --- | --- |
| `real8.mbt` | IBM `REAL8` and IEEE-754 `Double` conversion, legacy `REAL4` decoding, and `Real8Inspect` bit-field inspection |
| `types.mbt` | AST for common GDSII v6.0 elements and selected metadata (`GdsLibrary`, `GdsCell`, `Boundary`, `Path`, `Sref`, `Aref`, `Text`, `Box`, `Node`, `Strans`, `TextPresentation`, `Property`, `Timestamp`, `BBox`) |
| `record.mbt` | Big-endian 4-byte record framing (`encode_record`), chunked `StreamScanner` (`scan_chunks`), and paginated raw hex record inspector (`inspect_records`) |
| `decode.mbt` | State-machine stream decoder (`decode_bytes`, `decode_chunks`) + AST-free `scan_stream_stats` |
| `encode.mbt` | Binary writer for common Calma GDSII v6.0 records (`encode_library`) with >8191 vertex `XY` record splitting & odd-ASCII `\0` padding |
| `geometry.mbt` | `Transform2D`, `CellDag` 3-color cycle DFS (`build_cell_dag`, `top_cells`, `find_cycles`), `path_to_polygon` (`PATHTYPE` 0/1/2/4 + miter/bevel), `flatten_cell`, Shoelace `polygon_area`, deduplicated single-layer union CMP tile density (`analyze_density`, strict `0–100%`), `filter_library_layers`, `clip_flattened_to_library` |
| `boolean.mbt` | Pure integer-DBU orthogonal polygon Boolean engine (`boolean_op`, `boolean_or`, `boolean_and`, `boolean_sub`, `boolean_xor`, `union_layer`, `union_layer_f`, `boolean_and_f`, `boolean_sub_f`) via vertical slab decomposition, sharpest-left loop tracing, and keyhole hole-bridging |
| `drc.mbt` | Union-first spatial-grid accelerated Manhattan DRC engine (`check_drc`, `default_cmos_drc_rules`): keyhole-invariant slab-scanline `MinWidth`, disjoint/edge-distance `MinSpacing`, and `Enclosure` checks |
| `connectivity.mbt` | Physical electrical net extractor & MOS device channel recognizer (`extract_nets`, `extract_mos_gates`, `default_cmos_connect_rules`) with `Active \ Poly` diffusion splitting, spatial grid + DSU, `TEXT` label binding, and `Active ∩ Poly` W/L extraction |
| `audit.mbt` | Stream, geometry, and hierarchy checks for common layout defects (`audit_bytes`, `audit_library`, rules `GDS-E001..E006`, `GDS-E101..E107`, `GDS-W001`, `GDS-W101..W106`) |
| `samples.mbt` | Built-in deterministic IC layouts (`sample_ring_oscillator`, `sample_sram_4x4`, `sample_cmos_nand2` — all 0 audit/0 DRC — plus `sample_audit_defects` combining stream defects and 6 DRC violations) |

---

## Quick Start

The checkout is release candidate `0.1.2`. These commands install the version available on Mooncakes into a separate project. The repository CLI and tests use the release candidate source.

```sh
moon new --user example gds-hello
cd gds-hello
moon add ZSY2221/gdsii
```

Replace `cmd/main/moon.pkg` with the following.

```moonbit
import {
  "ZSY2221/gdsii" @gdsii,
}

pkgtype(kind: "executable")
```

Replace `cmd/main/main.mbt` with the following.

```moonbit
fn main {
  let lib = @gdsii.sample_cmos_nand2()
  println(lib.name)
}
```

```sh
moon run --target wasm-gc cmd/main
# CMOS_NAND2_LIB
```

The API example below encodes and audits a layout and computes its density.


```moonbit
test "decode, flatten, audit, and analyze CMP density" {
  let sram = @gdsii.sample_sram_4x4()
  let raw = @gdsii.encode_library(sram)

  // 1. Tapeout conformance audit
  let audit = @gdsii.audit_bytes(raw)
  assert_eq(audit.error_count, 0)

  // 2. Hierarchy DAG & flattening
  assert_eq(@gdsii.top_cells(sram), ["SRAM_4X4_TOP"])
  let flat = @gdsii.flatten_cell(sram, "SRAM_4X4_TOP")
  assert_eq(flat.polygons.length(), 189)

  // 3. Single-layer union CMP density, connectivity, MOS gates & Manhattan DRC
  let density = @gdsii.analyze_density(sram, "SRAM_4X4_TOP", tile_cols=4, tile_rows=4)
  assert_eq(density.layers.length(), 6)

  let osc = @gdsii.sample_ring_oscillator()
  let drc = @gdsii.check_drc(osc, "RING_OSC_5_TOP")
  assert_eq(drc.violation_count, 0)
  let mos = @gdsii.extract_mos_gates(osc, "RING_OSC_5_TOP")
  assert_eq(mos.gate_count, 10)
}
```

### Analyze a local GDS file

Run from the repository root and replace `layout.gds` with an existing file. The quoted `"$PWD/layout.gds"` works in Bash, zsh, and PowerShell. With no arguments the CLI runs the built-in demo.

```sh
moon -C examples/gds_cli run --target wasm-gc .
moon -C examples/gds_cli run --target wasm-gc . -- "$PWD/layout.gds"
moon -C examples/gds_cli run --target wasm-gc . -- --json "$PWD/layout.gds"
```

JSON includes layer union areas, bounding boxes, CMP, nets, MOS channels, and DRC for each top cell, plus library hierarchy and audit diagnostics. Read or decode failures exit 1, and argument errors exit 2. Successful decoding exits 0, with violations and individual analysis errors reported in the output.


---

## Supported Geometry and Limits

- The codec handles common GDSII v6.0 elements and selected metadata. Multiple `XY` records for oversized shapes are a compatibility extension. `REAL8` conversion is subject to precision and range limits. `REAL4` is decoded only.
- Scanner working memory depends on the largest supplied chunk. Statistics also retain distinct layer keys, and full decoding retains the AST.
- Flattening caps depth at 8,192, expanded instances at 100,000, element visits at 1,000,000, and vertices at 2,000,000. CMP supports up to 4,096 tiles. Analysis work limits return descriptive errors. `clip_flattened_to_library` rejects coordinates outside the GDSII export range.
- CMP uses integer union for snappable orthogonal geometry and floating-point integration for other simple contours. DRC reports approximate checks against the built-in CMOS example rules. MOS recognizes co-oriented rotated rectangular channels and reports unchecked candidates. Net extraction can be incomplete for non-orthogonal diffusion.

## Verification & Bidirectional Cross-Validation (`gdstk 1.0.2`)

### Multi-Backend MoonBit Checks & Tests

- `moon fmt --check`, `moon info`, `moon doc -q`: **Pass**
- `moon check --deny-warn`: **Pass** on `--target wasm-gc`, `--target js`, `--target native`
- `moon test --deny-warn`: **197 / 197** on each of Wasm-GC, JS, and Linux Native.
- Core line coverage (`moon coverage report -f summary`): **97.25% (3354 / 3449)**.
- Package purity (`moon package --list`): excludes `tools/`, `web/`, `examples/`, `deliverables/`, `docs/`

See `BENCHMARK.md` in the repository docs for the fixed-fixture timings and commands. [Project docs](https://github.com/ZSY2221/moon_gdsii/tree/main/docs)

### External Oracle: Python `gdstk 1.0.2`

Verified across both compiled targets (`web/engine/gdsii_bridge.wasm` with `WebAssembly.Module.imports = []` and `web/engine/gdsii_bridge.js`):

| Verification Suite | Cases | Max `UNITS` Delta | Max Exact BBox Delta (DBU) | Max Area / Tile Delta | Result |
| --- | ---: | ---: | ---: | ---: | --- |
| **Suite A**: `gdstk.write_gds` -> MoonBit (`wasm-gc` & `js`) | 13 / 13 | `0.000e+00` | `0.000e+00` *(1.025 DBU on round-cap `PATHTYPE=1`)* | `1.821e-11` `user^2` | **PASS** |
| **Suite B**: MoonBit Encode -> `gdstk.read_gds` | 5 / 5 | `0.000e+00` | `0.000e+00` | `1.243e-14` `user^2` | **PASS** |
| **Suite C**: Adversarial / Truncated / Defect Streams | 16 / 16 | — | — | — | **PASS (0 panics)** |
| **Suite D**: Union-First DRC & Binary `REAL8` Inspector | 8 / 8 | — | — | — | **PASS (`wasm-gc == js`)** |
| **Suite E**: Orthogonal Boolean, Single-Layer CMP, & Netlist | 8 / 8 | — | `0.000e+00` | `5.55e-16` tile / `0.00e+00` bool | **PASS (`wasm-gc == js`)** |

Reproduce with Python 3.12 and Node.js 24. Add `--write-report` to update the checked-in report.

```bash
python -m venv tools/oracle/venv
# Linux / macOS
tools/oracle/venv/bin/python -m pip install -r tools/oracle/requirements.txt
tools/oracle/venv/bin/python tools/oracle/oracle_runner.py
```

```powershell
# Windows
tools/oracle/venv/Scripts/python -m pip install -r tools/oracle/requirements.txt
tools/oracle/venv/Scripts/python tools/oracle/oracle_runner.py
```

---

## Offline Wasm-GC CAD Workbench (`web/`)

Live GitHub Pages Demo: [https://zsy2221.github.io/moon_gdsii/](https://zsy2221.github.io/moon_gdsii/)

The viewer runs from local HTTP or GitHub Pages and analyzes local files up to 32 MiB in the browser. The Wasm-GC engine has zero host imports and falls back to JS when it cannot load.

- 4 built-in IC macros (**5-Stage CMOS Ring Oscillator**, **4×4 SRAM Array**, **CMOS NAND2** — all 0 audit / 0 DRC — plus **Tapeout & DRC Defect Sample**) and local `.gds` drag-and-drop
- **2D Layout / 2.5D Exploded Process Stack / Single-Layer 4×4 CMP Thermal Map** viewport modes (`Si Substrate` isometric grid, `等轴测 / 侧剖面 / 俯视` presets, and target-layer CMP selector strictly in `0%–100%` with `20%–75%` reference window indicator)
- **2D & 2.5D Linked Net Trace + Derived MOS Channel Overlay (`Active ∩ Poly`)**: click an extracted net or press `N` on a polygon assigned to one to illuminate multi-layer routing and vertical Contact/Via1 pillars in 3D, or toggle `[DERIVED] MOS 沟道` in the LSW
- Interactive Layer Selection Window, clickable Cell Hierarchy Tree, Micron Ruler (`R` with vertex snapping), click-to-inspect Polygon card, and **contextual DRC Fly-To** (`max(span × 5.5, 1.8 µm)` with crosshair reticle & detail bar)
- **Binary & IBM `REAL8` Bit Inspector** (`UNITS` sign / Excess-64 exponent / 56-bit mantissa disassembly + paginated raw records) and filtered `.gds` / vector `.svg` mask / `.json` report export
- `node web/smoke_test.mjs` checks both engines. Chrome also verifies the `/moon_gdsii/` subpath, the desktop Wasm engine, the 420px JS fallback, and empty or corrupt file states.

Set **Settings → Pages → Source → GitHub Actions** to enable deployment. The workflow uploads the viewer and both engines and checks their public URLs.

Use Node.js 24 to build a preview for your current host. The preview is written to an ignored directory. Host-specific JavaScript number formatting does not affect preview builds.

```sh
node tools/build_web.mjs --preview
python -m http.server 4173 --directory _build/web-preview
```

Release engines are built on Linux. Run `node tools/build_web.mjs --refresh` on Linux or WSL with MoonBit and Node.js 24 to update `web/engine/`. CI uses `--check` for byte-for-byte verification. You can also serve `web/` directly to preview the committed engines.


---

## License

The core library is licensed under Apache-2.0. The distributed engines include MoonBit core and Go strconv code and tables under their respective licenses. [Third-party notices](https://github.com/ZSY2221/moon_gdsii/blob/main/THIRD_PARTY_NOTICES.md)
