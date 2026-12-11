# `moon_gdsii` (`ZSY2221/gdsii`) 0.3.0

Pure MoonBit GDSII streaming codec and layout library for hierarchical flattening, polygon Boolean and sizing, connectivity and MOS extraction, DRC/CMP, SPICE subcircuit export, and LVS. The core uses the MoonBit standard library and builds from the same source for Native, Wasm-GC, and JS.

[简体中文](https://github.com/ZSY2221/moon_gdsii/blob/v0.3.0/README.zh-CN.md) · [Benchmarks](https://github.com/ZSY2221/moon_gdsii/blob/v0.3.0/docs/BENCHMARK.md) · [gdstk Cross-Validation](https://github.com/ZSY2221/moon_gdsii/blob/v0.3.0/docs/ORACLE_REPORT.md) · [Ecosystem Audit](https://github.com/ZSY2221/moon_gdsii/blob/v0.3.0/docs/DEDUP_AUDIT.md) · [Bridge Protocol](https://github.com/ZSY2221/moon_gdsii/blob/v0.3.0/docs/BRIDGE.md) · [Live Viewer](https://zsy2221.github.io/moon_gdsii/)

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
| `region.mbt` | Boolean and signed sizing operations for straight-edge contours, including 45° geometry and explicit holes |
| `spatial.mbt` | Packed 2D R-tree for scanline, edge-distance, enclosure, and connectivity candidates |
| `drc.mbt` | Union-first Manhattan DRC using R-tree candidate lookup (`check_drc`, `default_cmos_drc_rules`): keyhole-invariant slab-scanline `MinWidth`, disjoint/edge-distance `MinSpacing`, and `Enclosure` checks with selectable extension axes |
| `connectivity.mbt` | Physical electrical net extractor & MOS device channel recognizer (`extract_nets`, `extract_mos_gates`, `default_cmos_connect_rules`) with `Active \ Poly` diffusion splitting, R-tree candidate lookup and DSU, `TEXT` label binding, `Active ∩ Poly` W/L extraction, and isolation candidates |
| `spice.mbt` | CMOS netlist assembly, port and model mapping, and four-terminal SPICE subcircuit export |
| `spice_parse.mbt`, `lvs.mbt` | Four-terminal MOS SPICE parser, port-anchored topology matching, and dimension diagnostics |
| `audit.mbt` | Stream, geometry, and hierarchy checks for common layout defects (`audit_bytes`, `audit_library`, rules `GDS-E001..E006`, `GDS-E101..E107`, `GDS-W001`, `GDS-W101..W106`) |
| `samples.mbt` | Built-in deterministic IC layouts (`sample_ring_oscillator`, `sample_sram_4x4`, `sample_cmos_nand2` — all 0 audit/0 DRC — plus `sample_audit_defects` combining stream defects and 6 DRC violations) |

---

## Quick Start

Install 0.3.0 in a separate project once the release is available on Mooncakes. To verify the release candidate, run the CLI and tests from this repository.

```sh
moon new --user example gds-hello
cd gds-hello
moon add ZSY2221/gdsii@0.3.0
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

### Review enclosure and isolation

```sh
moon -C examples/gds_cli run --target wasm-gc . -- --json --enclosure-axis x "$PWD/layout.gds"
```

With `--json`, choose `x`, `y`, or `both` to set the axis for the built-in enclosure rules. The default `both` requires margin on both axes. Single-axis extension requires margin along the selected axis and full coverage of the enclosed geometry on the perpendicular axis. Configure individual rules with `DrcRule::with_enclosure_axis`.

In each cell analysis, `netlist.isolated_net_ids` lists IDs for single-layer components with no bound label or via. These are review candidates and may include intentional unlabelled geometry or pins connected by a parent cell. The library exposes them through `NetlistReport::isolated_nets`.

### Export a SPICE subcircuit

Run from the repository root. `--cell` selects the subcircuit's source cell. Omitting it requires a single top-level cell.

```sh
node tools/oracle/mbt_runner.mjs --cmd 4 --arg0 4 --out inv.gds
moon -C examples/gds_cli run --deny-warn --target wasm-gc . -- --spice --cell INV "$PWD/inv.gds"
```

The built-in inverter produces this deck.

```spice
.SUBCKT INV IN OUT VDD GND
M1 OUT IN GND GND NMOS W=1u L=0.2u
M2 OUT IN VDD VDD PMOS W=1.2u L=0.2u
.ENDS INV
```

The `to_spice_subckt` API accepts a port order, body-bias net labels, and model names. It traces D/G/S through the flattened default CMOS stack, binds PMOS and NMOS bodies to `VDD` and `GND` by default, and emits W/L dimensions in micrometers. Export requires axis-aligned rectangular channels with unambiguous connections. Provide the corresponding NMOS and PMOS model cards for simulation.

An interoperability run in WSL used ngspice 36 and generic 1.8 V Level 1 model cards. The four exported decks produced the expected inverter DC transition, NAND2 truth table, ring oscillation, and SRAM storage-node voltages with the wordlines enabled and complementary bitlines driven.

A SPICE simulator with four-terminal MOS and `.SUBCKT` support can consume the deck. The inspected revision of `hsy-bit/moonbit-circuit-solver` represents MOS devices with D/G/S and a model name. Lossless import requires downstream support for B and W/L. [Downstream parser](https://github.com/hsy-bit/moonbit-circuit-solver/blob/249fad4b2863a4a81cb13a6c7a4924b2e13fa2b0/src/spice/parser.mbt#L228)

### Compare layout and schematic

Create an independent reference deck. This example uses `inv.gds` from the previous command.

```sh
cat > inv-golden.spice <<'EOF'
.SUBCKT INV IN OUT VDD GND
MP OUT IN VDD VDD PMOS W=1.2u L=200n
MN OUT IN GND GND NMOS W=1u L=0.2u
.ENDS INV
EOF
moon -C examples/gds_cli run --deny-warn --target wasm-gc . -- lvs --json "$PWD/inv.gds" "$PWD/inv-golden.spice"
```

The CLI reports `Clean`, `Mismatch`, or `Inconclusive` and returns structured port, topology, polarity, model, and W/L diagnostics. Exit codes are 0 for match, 3 for mismatch, 1 for I/O, extraction failure, or inconclusive comparison, and 2 for usage. Use `--cell` and `--schematic-cell` to select names explicitly.

The library provides `parse_spice_subckt`, `extract_spice_subckt`, and `lvs_compare`. The parser accepts a flat four-terminal MOS `.SUBCKT`. Comparison anchors named ports and allows swapping a device's drain and source. The default W/L tolerance is 1 pm plus 1% of the reference dimension. Ambiguous extraction and exhausted matching budgets require review. Supply process-specific rules, parasitics, model cards, and hierarchical SPICE expansion separately.

## Supported Geometry and Limits

- The codec handles common GDSII v6.0 elements and selected metadata. Multiple `XY` records for oversized shapes are a compatibility extension. `REAL8` conversion is subject to precision and range limits. `REAL4` is decoded only.
- The scanner retains views of supplied immutable chunks, reads contiguous records in place, and copies records that span chunks. Byte offsets are limited to signed 32-bit integers. Statistics also retain distinct layer keys, and full decoding retains the AST.
- Flattening caps depth at 8,192, expanded instances at 100,000, element visits at 1,000,000, and vertices at 2,000,000. CMP supports up to 4,096 tiles. Analysis work limits return descriptive errors. `clip_flattened_to_library` rejects coordinates outside the GDSII export range.
- CMP uses integer union for snappable orthogonal geometry and floating-point integration for other simple contours. DRC reports approximate checks against the built-in CMOS example rules. MOS recognizes co-oriented rotated rectangular channels and reports unchecked candidates. Net extraction can be incomplete for non-orthogonal diffusion.
- `region_boolean` computes union, intersection, XOR, and difference. `region_offset` and `size_layer` expand or shrink straight-edge contours in DBU. The region engine snaps input and output vertices to the requested grid and uses a local grid origin when world-coordinate indices exceed exact integer precision. Gaps, edges, and holes below the requested precision may merge or disappear.

## 0.3.0 Measurements

The table shows the median milliseconds from paired WSL release batches against 0.2.1 (`8b2620f`). The 4 MiB stream contains 65,536 rectangles. DRC includes flattening, and the harness compares full violation reports on an array programmed with defects.

| Backend | 4 MiB decode | DRC, 16,992 polygons | DRC, 57,112 polygons |
| --- | ---: | ---: | ---: |
| Native | 40.17 → 8.89 (4.52×) | 81.56 → 78.87 | 335.87 → 288.10 |
| Wasm-GC | 56.18 → 16.52 (3.40×) | 72.09 → 70.15 | 332.08 → 314.59 |
| JS | 67.24 → 27.15 (2.48×) | 142.13 → 133.45 | 583.97 → 518.46 |

Decode gains reproduced in a repeat. Native DRC on the largest layout improved about 1.17× in both runs. Wasm-GC and JS on that layout varied between runs. The benchmark report includes repeats, `gdstk` reference timings, and the historical 0.2.0 spatial-index results. [Benchmark Report](https://github.com/ZSY2221/moon_gdsii/blob/v0.3.0/docs/BENCHMARK.md)

### Boolean, Sizing, PDK, and SPICE Regression

- On the original 504 Boolean and signed sizing operations at a grid of `1e-6 DBU`, the maximum absolute area error against `gdstk` 1.0.2 fell from `8.40342e-05` to `3.09784e-05 DBU²`. The maximum symmetric-difference area fell from `1.18067e-04` to `3.52127e-05 DBU²`. Each Web engine passed 1,231 geometry operations and 1,284 oracle checks overall. Added geometry coverage includes finer grids, stress contours, chained operations, and translations near the INT4 limits. In 0.3.0 the 45° long-trace growth fixture has zero symmetric difference at `1e-6 DBU`. The round-cap residual in the process-feature fixture agrees with the chord areas for 16 versus 22 chords per semicircle.
- Two genuine SKY130 cells and one process-feature fixture passed bidirectional round trips. The process fixture exercises nested AREF/SREF, mirrors, free-angle rotation, PATH caps 0/1/2/4, element properties, and coordinates near the INT4 limits. [Oracle Report](https://github.com/ZSY2221/moon_gdsii/blob/v0.3.0/docs/ORACLE_REPORT.md) · [SKY130 Provenance](https://github.com/ZSY2221/moon_gdsii/blob/v0.3.0/tools/oracle/fixtures/sky130/SOURCE.md)
- CLI regression on all three backends verifies topology, polarity, W/L, and supply connectivity for 112 MOS devices in INV (2), NAND2 (4), a five-stage ring oscillator (10), and a routed 4×4 six-transistor SRAM (96).
- Four independent reference decks produced LVS `Clean`. All eight injected physical defects were detected, and a legal source/drain swap stayed `Clean`. The two Web engines verify SPICE, LVS, derived layers, directional enclosure, and isolation requests. The SKY130 HD NAND2 preset is checked against the original GDSII bytes.

### Reproduce the Release Checks

Release verification uses `moon 0.1.20261207`, `moonc v1.0.0-rc2`, and Linux Node.js 24 in WSL. External comparison uses Python 3.12 in a virtual environment.

Each core backend passes 244 tests, up 21 from 0.2.1. Fifty malformed-input cases cover record lengths, truncation, cycles, and invalid real encoding. The stream regression also checks every truncated prefix of the inverter fixture.

```sh
python3 -m venv tools/oracle/venv
tools/oracle/venv/bin/python -m pip install -r tools/oracle/requirements.txt
moon fmt --check
moon info
moon doc -q
for target in wasm-gc js native; do
  moon check --deny-warn --target "$target"
  moon test --deny-warn --target "$target"
done
node tools/build_web.mjs --check
node web/smoke_test.mjs
moon -C examples/gds_cli run --deny-warn --target wasm-gc .
tools/oracle/venv/bin/python tools/oracle/oracle_runner.py
tools/oracle/venv/bin/python tools/test_cli.py --targets wasm-gc js native
moon package --list
moon package
tools/oracle/venv/bin/python tools/check_package.py
```

## Offline Wasm-GC CAD Workbench (`web/`)

Live GitHub Pages Demo: [https://zsy2221.github.io/moon_gdsii/](https://zsy2221.github.io/moon_gdsii/)

The viewer runs from local HTTP or GitHub Pages and analyzes local files up to 32 MiB in the browser. The Wasm-GC engine has zero host imports and falls back to JS when it cannot load.

- 4 built-in IC macros (**5-Stage CMOS Ring Oscillator**, **4×4 SRAM Array**, **CMOS NAND2** — all 0 audit / 0 DRC — plus **Tapeout & DRC Defect Sample**) and local `.gds` drag-and-drop
- **2D Layout / 2.5D Exploded Process Stack / Single-Layer 4×4 CMP Thermal Map** viewport modes (`Si Substrate` isometric grid, `等轴测 / 侧剖面 / 俯视` presets, and target-layer CMP selector strictly in `0%–100%` with `20%–75%` reference window indicator)
- **2D & 2.5D Linked Net Trace + Derived MOS Channel Overlay (`Active ∩ Poly`)**: click an extracted net or press `N` on a polygon assigned to one to illuminate multi-layer routing and vertical Contact/Via1 pillars in 3D, or toggle `[DERIVED] MOS 沟道` in the LSW
- Interactive Layer Selection Window, clickable Cell Hierarchy Tree, Micron Ruler (`R` with vertex snapping), click-to-inspect Polygon card, and **contextual DRC Fly-To** (`max(span × 5.5, 1.8 µm)` with crosshair reticle & detail bar)
- **Binary & IBM `REAL8` Bit Inspector** (`UNITS` sign / Excess-64 exponent / 56-bit mantissa disassembly + paginated raw records) and filtered `.gds` / vector `.svg` mask / `.json` report export
- `node web/smoke_test.mjs` checks both engines. Chrome also verifies the `/moon_gdsii/` subpath, the desktop Wasm engine, the 420px JS fallback, and empty or corrupt file states.

Set **Settings → Pages → Source → GitHub Actions** to enable deployment. The workflow uploads the viewer, both engines, and the engine notices, then checks their public URLs.

Use Node.js 24 to build a preview for your current host. The preview is written to an ignored directory. Host-specific JavaScript number formatting does not affect preview builds.

```sh
node tools/build_web.mjs --preview
python -m http.server 4173 --directory _build/web-preview
```

Release engines are built on Linux. Run `node tools/build_web.mjs --refresh` on Linux or WSL with MoonBit and Node.js 24 to update `web/engine/`. CI uses `--check` for byte-for-byte verification. You can also serve `web/` directly to preview the committed engines.


---

## License

The core library is licensed under Apache-2.0. The distributed JS and Wasm-GC engines include Apache-2.0 MoonBit core and the BSD-3-Clause Go `strconv` Eisel-Lemire floating-point parser and tables. The JS header carries the complete Go BSD-3-Clause notice. The deployed engines also ship with a plain-text copy of the third-party notices. Those notices also identify the Apache-2.0 SKY130 HD NAND2 layout embedded in the engines. [Project License](https://github.com/ZSY2221/moon_gdsii/blob/v0.3.0/LICENSE) · [Third-Party Notices](https://github.com/ZSY2221/moon_gdsii/blob/v0.3.0/THIRD_PARTY_NOTICES.md) · [Engine Notice Copy](https://github.com/ZSY2221/moon_gdsii/blob/v0.3.0/web/engine/THIRD_PARTY_NOTICES.txt)
