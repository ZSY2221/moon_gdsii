# Bidirectional Cross-Validation Report (`ZSY2221/gdsii` vs Python `gdstk`)

- **Date**: `2026-12-08 13:45:31`
- **External Oracle**: `gdstk 1.0.2` (Python 3.12.10)
- **MoonBit Targets Verified**: `wasm-gc` (`web/engine/gdsii_bridge.wasm`) & `js` (`web/engine/gdsii_bridge.js`)
- **Result**: **ALL PASSED** (Suite A: 13/13, Suite B: 4/4, Suite C: 16/16, 0 errors, 0 panics)

## Summary Accuracy Metrics

- Max `UNITS` (`REAL8`) delta: `0.000e+00` (threshold `< 1e-12`)
- Max flattened bounding-box delta (exact geometry cases, DBU): `0.000e+00` (threshold `< 1e-6`)
- Max flattened bounding-box delta (`PATHTYPE=1` round-cap chordal vs `gdstk` 0.01 um tolerance, DBU): `1.025e+00`
- Max per-layer area delta (Suite A, non-round-cap `user_unit^2`): `8.527e-14` (threshold `< 1e-9`)
- Max per-layer area delta (Suite B readback): `4.441e-15` (threshold `< 1e-9`)

## Suite A: `gdstk.write_gds` -> MoonBit (`wasm-gc` & `js`) Decode / Flatten / Density

| Case | Cells | Max `UNITS` Err | Max BBox Err (DBU) | Max Area Err (`user^2`) | Status |
| --- | ---: | ---: | ---: | ---: | --- |
| `A01_polygons_neg_multilayer` | 1 | `0.00e+00` | `0.00e+00` | `0.00e+00` | PASS (wasm-gc & js) |
| `A02_paths_pathtype_0_2_4` | 1 | `0.00e+00` | `0.00e+00` | `1.78e-15` | PASS (wasm-gc & js) |
| `A02b_paths_round_caps` | 1 | `0.00e+00` | `1.02e+00` | `0.00e+00` | PASS (wasm-gc & js) |
| `A03_text_labels_transforms` | 1 | `0.00e+00` | `0.00e+00` | `0.00e+00` | PASS (wasm-gc & js) |
| `A04_properties_fidelity` | 2 | `0.00e+00` | `0.00e+00` | `0.00e+00` | PASS (wasm-gc & js) |
| `A05_sref_reflect_rotate_mag` | 2 | `0.00e+00` | `0.00e+00` | `3.55e-15` | PASS (wasm-gc & js) |
| `A06_aref_rot_reflect_scale` | 2 | `0.00e+00` | `0.00e+00` | `7.11e-15` | PASS (wasm-gc & js) |
| `A07_3level_hierarchy` | 3 | `0.00e+00` | `0.00e+00` | `1.07e-14` | PASS (wasm-gc & js) |
| `A08_nonstandard_units` | 1 | `0.00e+00` | `0.00e+00` | `0.00e+00` | PASS (wasm-gc & js) |
| `A09_stress_250_polys` | 1 | `0.00e+00` | `0.00e+00` | `8.53e-14` | PASS (wasm-gc & js) |
| `A10_nonmanhattan_octagons` | 1 | `0.00e+00` | `0.00e+00` | `0.00e+00` | PASS (wasm-gc & js) |
| `A11_multiple_top_cells` | 3 | `0.00e+00` | `0.00e+00` | `0.00e+00` | PASS (wasm-gc & js) |
| `A12_empty_and_label_only` | 2 | `0.00e+00` | `0.00e+00` | `0.00e+00` | PASS (wasm-gc & js) |

## Suite B: MoonBit Encode -> `gdstk.read_gds` Readback Verification

| Case | Cells Loaded by `gdstk` | Max Layer Area Delta | Status |
| --- | ---: | ---: | --- |
| `B01_mbt_cmos_nand2` | 1 | `1.78e-15` | PASS (`gdstk.read_gds` + roundtrip) |
| `B02_mbt_sram_4x4` | 4 | `4.44e-15` | PASS (`gdstk.read_gds` + roundtrip) |
| `B03_custom_json_to_gds` | 2 | `6.66e-16` | PASS (`gdstk.read_gds` + roundtrip) |
| `B04_flat_filtered_export` | 1 | `4.44e-15` | PASS (`gdstk.read_gds` + roundtrip) |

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

## Reproduction Command

```powershell
tools/oracle/venv/Scripts/python tools/oracle/oracle_runner.py
```
