# Bidirectional Cross-Validation Report (`ZSY2221/gdsii` vs Python `gdstk`)

- **Date**: `2026-12-09 14:34:24 UTC`
- **Module version**: `0.2.0`
- **External Oracle**: `gdstk 1.0.2` (Python 3.12.12)
- **MoonBit Targets Verified**: `wasm-gc` (`web/engine/gdsii_bridge.wasm`) & `js` (`web/engine/gdsii_bridge.js`)
- **Result**: **ALL PASSED** (Suite A: 13/13, Suite B: 5/5, Suite C: 16/16, Suite D: 8/8, Suite E: 8/8, Suite F: 504/504, Suite G: 3/3)

## Summary Accuracy Metrics

- Max `UNITS` (`REAL8`) delta: `0.000e+00` (threshold `< 1e-12`)
- Max flattened bounding-box delta (exact geometry cases, DBU): `0.000e+00` (threshold `< 1e-6`)
- Max flattened bounding-box delta (`PATHTYPE=1` round-cap chordal vs `gdstk` 0.01 um tolerance, DBU): `1.025e+00`
- Max deduplicated per-layer area delta (Suite A, non-round-cap `user_unit^2`): `1.821e-11` (threshold `< 1e-9`)
- Max deduplicated per-layer area delta (Suite B readback): `1.243e-14` (threshold `< 1e-9`)

## Suite A: `gdstk.write_gds` -> MoonBit (`wasm-gc` & `js`) Decode / Flatten / Density

| Case | Cells | Max `UNITS` Err | Max BBox Err (DBU) | Max Area Err (`user^2`) | Status |
| --- | ---: | ---: | ---: | ---: | --- |
| `A01_polygons_neg_multilayer` | 1 | `0.00e+00` | `0.00e+00` | `0.00e+00` | PASS (wasm-gc & js) |
| `A02_paths_pathtype_0_2_4` | 1 | `0.00e+00` | `0.00e+00` | `1.78e-15` | PASS (wasm-gc & js) |
| `A02b_paths_round_caps` | 1 | `0.00e+00` | `1.02e+00` | `0.00e+00` | PASS (wasm-gc & js) |
| `A03_text_labels_transforms` | 1 | `0.00e+00` | `0.00e+00` | `0.00e+00` | PASS (wasm-gc & js) |
| `A04_properties_fidelity` | 2 | `0.00e+00` | `0.00e+00` | `0.00e+00` | PASS (wasm-gc & js) |
| `A05_sref_reflect_rotate_mag` | 2 | `0.00e+00` | `0.00e+00` | `6.48e-12` | PASS (wasm-gc & js) |
| `A06_aref_rot_reflect_scale` | 2 | `0.00e+00` | `0.00e+00` | `7.44e-12` | PASS (wasm-gc & js) |
| `A07_3level_hierarchy` | 3 | `0.00e+00` | `0.00e+00` | `1.82e-11` | PASS (wasm-gc & js) |
| `A08_nonstandard_units` | 1 | `0.00e+00` | `0.00e+00` | `0.00e+00` | PASS (wasm-gc & js) |
| `A09_stress_250_polys` | 1 | `0.00e+00` | `0.00e+00` | `1.14e-13` | PASS (wasm-gc & js) |
| `A10_nonmanhattan_octagons` | 1 | `0.00e+00` | `0.00e+00` | `0.00e+00` | PASS (wasm-gc & js) |
| `A11_multiple_top_cells` | 3 | `0.00e+00` | `0.00e+00` | `0.00e+00` | PASS (wasm-gc & js) |
| `A12_empty_and_label_only` | 2 | `0.00e+00` | `N/A` | `0.00e+00` | PASS (wasm-gc & js) |

## Suite B: MoonBit Encode -> `gdstk.read_gds` Readback Verification

| Case | Cells Loaded by `gdstk` | Max Layer Area Delta | Status |
| --- | ---: | ---: | --- |
| `B01_mbt_cmos_nand2` | 1 | `3.55e-15` | PASS (`gdstk.read_gds` + roundtrip) |
| `B02_mbt_sram_4x4` | 4 | `1.78e-15` | PASS (`gdstk.read_gds` + roundtrip) |
| `B05_mbt_ring_oscillator` | 2 | `1.24e-14` | PASS (`gdstk.read_gds` + roundtrip) |
| `B03_custom_json_to_gds` | 2 | `8.88e-16` | PASS (`gdstk.read_gds` + roundtrip) |
| `B04_flat_filtered_export` | 1 | `1.33e-15` | PASS (`gdstk.read_gds` + roundtrip) |

## Suite C: Adversarial & Malformed Binary Inputs (`audit_bytes` Zero-Panic Check)

| Case | Expected Code Triggered | Errors | Warnings | Status |
| --- | --- | ---: | ---: | --- |
| `C01_empty` | `GDS-E001` | 1 | 0 | PASS (0 panics on wasm-gc & js) |
| `C02_1byte` | `GDS-E001` | 2 | 0 | PASS (0 panics on wasm-gc & js) |
| `C03_truncated_hdr` | `GDS-E001` | 2 | 0 | PASS (0 panics on wasm-gc & js) |
| `C04_odd_rec_len` | `GDS-E001` | 2 | 0 | PASS (0 panics on wasm-gc & js) |
| `C05_len_2_rec` | `GDS-E001` | 2 | 0 | PASS (0 panics on wasm-gc & js) |
| `C06_truncated_payload` | `GDS-E002` | 2 | 0 | PASS (0 panics on wasm-gc & js) |
| `C07_invalid_datatype` | `GDS-E003` | 2 | 0 | PASS (0 panics on wasm-gc & js) |
| `C08_missing_header` | `GDS-E004` | 4 | 0 | PASS (0 panics on wasm-gc & js) |
| `C09_trunc_nand_50pct` | `GDS-E002` | 2 | 0 | PASS (0 panics on wasm-gc & js) |
| `C10_trunc_nand_95pct` | `GDS-E001` | 2 | 0 | PASS (0 panics on wasm-gc & js) |
| `C11_post_endlib_rec` | `GDS-E005` | 1 | 0 | PASS (0 panics on wasm-gc & js) |
| `C12_trailing_1byte_junk` | `GDS-W001` | 0 | 1 | PASS (0 panics on wasm-gc & js) |
| `C13_defect_sample_unclosed` | `GDS-E101` | 6 | 4 | PASS (0 panics on wasm-gc & js) |
| `C14_defect_sample_cycle` | `GDS-E105` | 6 | 4 | PASS (0 panics on wasm-gc & js) |
| `C15_defect_sample_dangling` | `GDS-E106` | 6 | 4 | PASS (0 panics on wasm-gc & js) |
| `C16_deterministic_garbage` | `GDS-E002` | 2 | 0 | PASS (0 panics on wasm-gc & js) |

## Suite D: Deterministic Manhattan DRC & Binary `REAL8` Inspector Verification

| Case | Rules Checked | Violations | Observed Details | Status |
| --- | ---: | ---: | --- | --- |
| `D01_mbt_ring_osc_drc_clean` | 13 | 0 | `PASS (wasm-gc == js)` | PASS (wasm-gc == js) |
| `D02_mbt_sram_4x4_drc_clean` | 13 | 0 | `PASS (wasm-gc == js)` | PASS (wasm-gc == js) |
| `D03_mbt_nand2_drc_clean` | 13 | 0 | `PASS (wasm-gc == js)` | PASS (wasm-gc == js) |
| `D03b_mbt_defects_6_drc` | 13 | 6 | `PASS (wasm-gc == js)` | PASS (wasm-gc == js) |
| `D04_gdstk_min_width_lshape` | 13 | 2 | `POLY=90/120, M1=60/80 DBU` | PASS (wasm-gc == js) |
| `D05_gdstk_min_spacing` | 13 | 1 | `M1 gap=80/120 DBU` | PASS (wasm-gc == js) |
| `D06_gdstk_via_enclosure` | 13 | 3 | `M1=0,15/30; M2=0/30` | PASS (wasm-gc == js) |
| `D07_binary_real8_inspect` | 2 | 0 | `hex=3E4189374BC6A7F0 (0.001)` | PASS (wasm-gc == js) |

## Suite E: Orthogonal Polygon Boolean (`OR/AND/SUB/XOR`), Single-Layer CMP Union, & Connectivity

| Case | Area / Tile Delta | BBox Delta (DBU) | Verified Details | Status |
| --- | ---: | ---: | --- | --- |
| `E01_bool_or_l_cross` | `0.00e+00` | `0.00e+00` | `area=216700 DBU^2` | PASS (wasm-gc == js) |
| `E02_bool_and_overlap` | `0.00e+00` | `0.00e+00` | `area=70400 DBU^2` | PASS (wasm-gc == js) |
| `E03_bool_sub_holes` | `0.00e+00` | `0.00e+00` | `area=775000 DBU^2` | PASS (wasm-gc == js) |
| `E04_bool_xor_diff` | `0.00e+00` | `0.00e+00` | `area=117400 DBU^2` | PASS (wasm-gc == js) |
| `E05_ring_osc_mos_gates` | `9.31e-10` | `0.00e+00` | `10 gates (2200000 DBU^2)` | PASS (wasm-gc == js) |
| `E06_single_layer_cmp_union` | `5.55e-16` | `0.00e+00` | `32 tiles in 0..100%` | PASS (wasm-gc == js) |
| `E07_net_extraction_parity` | `0.00e+00` | `0.00e+00` | `RingOsc+NAND2+SRAM` | PASS (wasm-gc == js) |
| `E08_split_active_no_short` | `—` | `—` | `LEFT, RIGHT, GATE remain separate` | PASS (wasm-gc == js) |

## Suite F — Arbitrary-edge Boolean and signed sizing

- 84 layout pairs, with 504 operations per engine. Cases cover concavity, shared edges and vertices, rings with holes, keyholes, and positive/negative offset.
- Maximum absolute area error 8.40342e-05 DBU². Maximum symmetric-difference area 0.000118067 DBU².
- Both engines return identical contour data. Symmetric difference is the sum of the two directed difference areas on a 1e-6 DBU grid. The topology test compares components and holes after a 32 × precision inset, which removes point-only connections and sub-grid slivers.

## Suite G — SKY130 stream interoperability

| Fixture | Cells | Maximum relative flattened area delta |
| --- | ---: | ---: |
| `sky130_fd_sc_hd__inv_1` | 1 | 7.324e-16 |
| `sky130_fd_sc_hd__nand2_1` | 1 | 1.208e-15 |
| `pdk_style` | 3 | 1.679e-04 |

The two [pinned SKY130 fixtures](../tools/oracle/fixtures/sky130/SOURCE.md) are byte-verified before testing. The generated layout adds a mirrored, 17° AREF beneath SREFs, PATH cap types 0/1/2/4, GDS properties and coordinates near the signed INT4 limits. The stream comparison retains the original hierarchy through MoonBit re-encoding and checks gdstk's expanded AREF placements to within 0.501 DBU per axis.

## Three-backend stream safety

The five core tests in stream_safety_test.mbt check 50 explicit error cases and every strict prefix of the encoded INV fixture. They feed input one byte at a time and cover truncated headers and bodies, invalid record lengths and data types, misaligned REAL8, invalid UNITS and a 1,200-cell cycle. The stream decoder returns typed GdsError variants, and strict flattening detects CyclicReference.

## Reproduction

```bash
python -m pip install -r tools/oracle/requirements.txt
python tools/oracle/oracle_runner.py --write-report
for target in wasm-gc js native; do
  moon test --deny-warn --target "$target" stream_safety_test.mbt
done
```
