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
| `real8.mbt` | Pure bitwise IBM System/360 64-bit Excess-64 base-16 float (`REAL8`, `REAL4`, and bit-field `Real8Inspect` disassembly) <-> IEEE-754 `Double` codec |
| `types.mbt` | Complete GDSII v6.0 AST (`GdsLibrary`, `GdsCell`, `Boundary`, `Path`, `Sref`, `Aref`, `Text`, `Box`, `Node`, `Strans`, `TextPresentation`, `Property`, `Timestamp`, `BBox`) |
| `record.mbt` | Big-endian 4-byte record framing (`encode_record`), bounded-memory chunked `StreamScanner` (`scan_chunks`), and paginated raw hex record inspector (`inspect_records`) |
| `decode.mbt` | State-machine stream decoder (`decode_bytes`, `decode_chunks`) + constant-memory `scan_stream_stats` |
| `encode.mbt` | Canonical Calma GDSII v6.0 binary writer (`encode_library`) with >8191 vertex `XY` record splitting & odd-ASCII `\0` padding |
| `geometry.mbt` | `Transform2D`, `CellDag` 3-color cycle DFS (`build_cell_dag`, `top_cells`, `find_cycles`), `path_to_polygon` (`PATHTYPE` 0/1/2/4 + miter/bevel), `flatten_cell`, Shoelace `polygon_area`, deduplicated single-layer union CMP tile density (`analyze_density`, strict `0–100%`), `filter_library_layers`, `clip_flattened_to_library` |
| `boolean.mbt` | Pure integer-DBU orthogonal polygon Boolean engine (`boolean_op`, `boolean_or`, `boolean_and`, `boolean_sub`, `boolean_xor`, `union_layer`, `union_layer_f`, `boolean_and_f`, `boolean_sub_f`) via vertical slab decomposition, sharpest-left loop tracing, and keyhole hole-bridging |
| `drc.mbt` | Union-first spatial-grid accelerated Manhattan DRC engine (`check_drc`, `default_cmos_drc_rules`): keyhole-invariant slab-scanline `MinWidth`, disjoint/edge-distance `MinSpacing`, and exact polygon-containment `Enclosure` checks |
| `connectivity.mbt` | Physical electrical net extractor & MOS device channel recognizer (`extract_nets`, `extract_mos_gates`, `default_cmos_connect_rules`) with `Active \ Poly` diffusion splitting, spatial grid + DSU, `TEXT` label binding, and `Active ∩ Poly` W/L extraction |
| `audit.mbt` | Zero-panic stream + geometry/hierarchy tapeout conformance auditor (`audit_bytes`, `audit_library`, rules `GDS-E001..E006`, `GDS-E101..E107`, `GDS-W001`, `GDS-W101..W106`) |
| `samples.mbt` | Built-in deterministic IC layouts (`sample_ring_oscillator`, `sample_sram_4x4`, `sample_cmos_nand2` — all 0 audit/0 DRC — plus `sample_audit_defects` combining stream defects and 6 DRC violations) |

---

## Quick Start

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

Run the standalone CLI demo:

```bash
moon -C examples/gds_cli run . --target wasm-gc
```

---

## Verification & Bidirectional Cross-Validation (`gdstk 1.0.2`)

### Multi-Backend MoonBit Checks & Tests

- `moon fmt --check`, `moon info`, `moon doc -q`: **Pass**
- `moon check --deny-warn`: **Pass** on `--target wasm-gc`, `--target js`, `--target native`
- `moon test --deny-warn`: **187 / 187** passed on `--target wasm-gc` and `--target js` (`--target native` runtime tests require `gcc`/`clang` on PATH, executed in Linux CI; locally verified `moon check --deny-warn --target native`)
- Core line coverage (`moon coverage report -f summary`): **98.61% (`3188 / 3233`)** (`geometry.mbt` `454/457`, `connectivity.mbt` `367/371`, `drc.mbt` `425/433`, `boolean.mbt` `443/459`, `decode.mbt` `297/299`, `record.mbt` `402/405`)
- Package purity (`moon package --list`): excludes `tools/`, `web/`, `examples/`, `deliverables/`, `docs/`

### External Oracle: Python `gdstk 1.0.2`

Verified across both compiled targets (`web/engine/gdsii_bridge.wasm` with `WebAssembly.Module.imports = []` and `web/engine/gdsii_bridge.js`):

| Verification Suite | Cases | Max `UNITS` Delta | Max Exact BBox Delta (DBU) | Max Area / Tile Delta | Result |
| --- | ---: | ---: | ---: | ---: | --- |
| **Suite A**: `gdstk.write_gds` -> MoonBit (`wasm-gc` & `js`) | 13 / 13 | `0.000e+00` | `0.000e+00` *(1.025 DBU on round-cap `PATHTYPE=1`)* | `1.137e-13` `user^2` | **PASS** |
| **Suite B**: MoonBit Encode -> `gdstk.read_gds` | 5 / 5 | `0.000e+00` | `0.000e+00` | `5.329e-15` `user^2` | **PASS** |
| **Suite C**: Adversarial / Truncated / Defect Streams | 16 / 16 | — | — | — | **PASS (0 panics)** |
| **Suite D**: Union-First DRC & Binary `REAL8` Inspector | 8 / 8 | — | — | — | **PASS (`wasm-gc == js`)** |
| **Suite E**: Orthogonal Boolean, Single-Layer CMP, & Netlist | 7 / 7 | — | `0.000e+00` | `5.55e-16` tile / `0.00e+00` bool | **PASS (`wasm-gc == js`)** |

Reproduce locally:

```bash
python -m venv tools/oracle/venv
tools/oracle/venv/Scripts/pip install gdstk
tools/oracle/venv/Scripts/python tools/oracle/oracle_runner.py
```

---

## Offline Wasm-GC CAD Workbench (`web/`)

Live GitHub Pages Demo: [https://zsy2221.github.io/moon_gdsii/](https://zsy2221.github.io/moon_gdsii/)

The repository includes a zero-CDN, 100% offline KLayout-style CAD workbench powered directly by MoonBit Wasm-GC (`332,456` bytes, zero host imports) with automatic JS fallback and two precision themes (**Photomask Obsidian** dark & **Cleanroom Paper** light):

- 4 built-in IC macros (**5-Stage CMOS Ring Oscillator**, **4×4 SRAM Array**, **CMOS NAND2** — all 0 audit / 0 DRC — plus **Tapeout & DRC Defect Sample**) and local `.gds` drag-and-drop
- **2D Layout / 2.5D Exploded Process Stack / Single-Layer 4×4 CMP Thermal Map** viewport modes (`Si Substrate` isometric grid, `等轴测 / 侧剖面 / 俯视` presets, and target-layer CMP selector strictly in `0%–100%` with `20%–75%` foundry window indicator)
- **2D & 2.5D Linked Net Trace + Derived MOS Channel Overlay (`Active ∩ Poly`)**: click any net (or press `N` on a selected polygon) to illuminate multi-layer routing and vertical Contact/Via1 pillars in 3D, or toggle `[DERIVED] MOS 沟道` in the LSW
- Interactive Layer Selection Window, clickable Cell Hierarchy Tree, Micron Ruler (`R` with vertex snapping), click-to-inspect Polygon card, and **contextual DRC Fly-To** (`max(span × 5.5, 1.8 µm)` with crosshair reticle & detail bar)
- **Binary & IBM `REAL8` Bit Inspector** (`UNITS` sign / Excess-64 exponent / 56-bit mantissa disassembly + paginated raw records) and filtered `.gds` / vector `.svg` mask / `.json` report export
- Verified via `node web/smoke_test.mjs` and headless Chrome CDP across 9 desktop (`1440×900`) & mobile (`420×844`) views under `/moon_gdsii/` with `0` console errors, `0` network 404s, and `scrollWidth === 420`.

Preview locally:

```bash
python -m http.server 4173 --directory web
# Open http://127.0.0.1:4173/
```

---

## License

Apache-2.0
