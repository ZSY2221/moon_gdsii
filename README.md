# `moon_gdsii` (`ZSY2221/gdsii`)

> **Pure MoonBit, zero-dependency, zero-FFI Calma GDSII v6.0 IC physical layout streaming codec, hierarchy flattener, tapeout conformance auditor, and CMP pattern density analyzer.** Compiles one codebase to **Wasm-GC**, **JS**, and **Native**.

[简体中文文档](./README.zh-CN.md) · [Deduplication Audit](./docs/DEDUP_AUDIT.md) · [gdstk Cross-Validation Report](./docs/ORACLE_REPORT.md)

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
| `real8.mbt` | Pure bitwise IBM System/360 64-bit Excess-64 base-16 float (`REAL8` & legacy `REAL4`) <-> IEEE-754 `Double` codec |
| `types.mbt` | Complete GDSII v6.0 AST (`GdsLibrary`, `GdsCell`, `Boundary`, `Path`, `Sref`, `Aref`, `Text`, `Box`, `Node`, `Strans`, `TextPresentation`, `Property`, `Timestamp`, `BBox`) |
| `record.mbt` | Big-endian 4-byte record framing (`encode_record`) and bounded-memory chunked `StreamScanner` (`scan_chunks`) |
| `decode.mbt` | State-machine stream decoder (`decode_bytes`, `decode_chunks`) + constant-memory `scan_stream_stats` |
| `encode.mbt` | Canonical Calma GDSII v6.0 binary writer (`encode_library`) with >8191 vertex `XY` record splitting & odd-ASCII `\0` padding |
| `geometry.mbt` | `Transform2D`, `CellDag` 3-color cycle DFS (`build_cell_dag`, `top_cells`, `find_cycles`), `path_to_polygon` (`PATHTYPE` 0/1/2/4 + miter/bevel), `flatten_cell`, Shoelace `polygon_area`, Sutherland-Hodgman CMP tile density (`analyze_density`), `filter_library_layers`, `clip_flattened_to_library` |
| `audit.mbt` | Zero-panic stream + geometry/hierarchy tapeout conformance auditor (`audit_bytes`, `audit_library`, rules `GDS-E001..E006`, `GDS-E101..E107`, `GDS-W001`, `GDS-W101..W106`) |
| `samples.mbt` | Built-in deterministic IC layouts (`sample_cmos_nand2`, `sample_sram_4x4`, `sample_audit_defects`) |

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

  // 3. Per-layer area & 4x4 CMP local tile density
  let density = @gdsii.analyze_density(sram, "SRAM_4X4_TOP", tile_cols=4, tile_rows=4)
  assert_eq(density.layers.length(), 6)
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
- `moon test --deny-warn`: **157 / 157** passed on `--target wasm-gc` and `--target js` (`--target native` runtime tests require `gcc`/`clang` on PATH, executed in Linux CI; locally verified `moon check --deny-warn --target native`)
- Core line coverage (`moon coverage report -f summary`): **98.00% (`1716 / 1751`)**
- Package purity (`moon package --list`): excludes `tools/`, `web/`, `examples/`, `deliverables/`, `docs/`

### External Oracle: Python `gdstk 1.0.2`

Verified across both compiled targets (`web/engine/gdsii_bridge.wasm` with `WebAssembly.Module.imports = []` and `web/engine/gdsii_bridge.js`):

| Verification Suite | Cases | Max `UNITS` Delta | Max Exact BBox Delta (DBU) | Max Layer Area Delta (`user^2`) | Result |
| --- | ---: | ---: | ---: | ---: | --- |
| **Suite A**: `gdstk.write_gds` -> MoonBit (`wasm-gc` & `js`) | 13 / 13 | `0.000e+00` | `0.000e+00` *(1.025 DBU on round-cap `PATHTYPE=1`)* | `8.527e-14` | **PASS** |
| **Suite B**: MoonBit Encode -> `gdstk.read_gds` | 4 / 4 | `0.000e+00` | `0.000e+00` | `4.441e-15` | **PASS** |
| **Suite C**: Adversarial / Truncated / Defect Streams | 16 / 16 | — | — | — | **PASS (0 panics)** |

Reproduce locally:

```bash
python -m venv tools/oracle/venv
tools/oracle/venv/Scripts/pip install gdstk
tools/oracle/venv/Scripts/python tools/oracle/oracle_runner.py
```

---

## Offline Wasm-GC IC Layout Viewer (`web/`)

The repository includes a zero-CDN, 100% offline KLayout-style browser layout viewer powered directly by MoonBit Wasm-GC (`228,932` bytes, zero host imports) with automatic JS fallback:

- 3 built-in IC macros (**CMOS NAND2**, **4×4 SRAM Array**, **Tapeout Defect Sample**) + local `.gds` drag-and-drop
- Pan/zoom Canvas with foundry layer hatching, Hierarchy vs Flattened view toggle, clickable Cell Hierarchy Tree, µm² & 4×4 CMP tile density bars, real-time tapeout audit diagnostics, and filtered/flattened `.gds` export
- Verified via `node web/smoke_test.mjs` and headless Chrome CDP under GitHub Pages `/moon_gdsii/` subpath with `0` console errors and `0` network 404s.

Preview locally:

```bash
python -m http.server 4173 --directory web
# Open http://127.0.0.1:4173/
```

---

## License

Apache-2.0
