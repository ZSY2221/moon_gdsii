# Bidirectional Cross-Validation Report (`ZSY2221/gdsii` vs Python `gdstk`)

- **Date**: `2026-12-11 11:22:41 UTC+08:00`
- **Module version**: `0.4.0`
- **External Oracle**: `gdstk 1.0.2` (Python 3.12.12)
- **MoonBit Targets Verified**: `wasm-gc` (`web/engine/gdsii_bridge.wasm`) & `js` (`web/engine/gdsii_bridge.js`)
- **Result**: **ALL PASSED** (Suite A: 13/13, Suite B: 5/5, Suite C: 16/16, Suite D: 8/8, Suite E: 8/8, Suite F: 1231/1231, Suite G: 3/3)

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
| `A05_sref_reflect_rotate_mag` | 2 | `0.00e+00` | `0.00e+00` | `6.49e-12` | PASS (wasm-gc & js) |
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

The matched run keeps the 84 original layout pairs and 504 operations from 0.2.0 at 1e-6 DBU. Its 0.2.0 area maximum was 8.40342e-05 DBU² (island/17deg/offset/1.25), and its symmetric-difference maximum was 1.18067e-04 DBU² (island/45deg/offset/-1.25). The 1e-7 DBU runs separately measure the effect of a finer requested grid.

| Group | Grid (DBU) | Operations per engine | Max absolute area delta (DBU²) | Max symmetric-difference area (DBU²) |
| --- | ---: | ---: | ---: | ---: |
| Original layouts | 1e-06 | 504 | 3.09784e-05 (`hole/17deg/offset/2`) | 3.52127e-05 (`hole/17deg/offset/2`) |
| Original layouts | 1e-07 | 504 | 1.61253e-06 (`hole/scaled_mirror/offset/2`) | 1.61253e-06 (`hole/scaled_mirror/offset/2`) |
| Stress layouts and chains | 1e-06 | 108 | 5.65199e-05 (`mask_chain/scaled_mirror/6/offset`) | 6.37695e-05 (`mask_chain/scaled_mirror/6/offset`) |
| Stress layouts and chains | 1e-07 | 108 | 2.24263e-06 (`acute_bevel/scaled_mirror/offset/0.4`) | 2.8958e-06 (`mask_chain/scaled_mirror/5/offset`) |
| INT4-adjacent translation | 2.384186e-07 | 7 | 0 (`translated_single/or/0`) | 0 (`translated_single/or/0`) |

For the 45° long trace grown by 0.0207 DBU, normalizing the input with the standalone Boolean lattice before translating the offset computation removed a one-grid-step displacement of one corner. At 1e-6 DBU the area delta fell from 0.00144799 to 3.11e-10 DBU² and symmetric difference is 0 DBU². At 1e-7 DBU the corresponding results are 6.2e-10 and 0 DBU². The comparison is to gdstk on the requested grid.

Stress layouts cover an acute bevel, faceted circular contours, 20 regularly spaced holes, a 65,536:1 strip and a narrow neck. The subtractive and additive mask chains run each stage on the preceding result in both implementations.

MoonBit targets return identical contour data. For standard and stress layouts, symmetric difference is the sum of the two directed difference areas at the stated grid, and topology compares components and holes after a 32-step inset to remove point contacts and rounding slivers. The translation fixture uses one representable Double step at 2e9 DBU and checks topology without insetting. gdstk receives the corresponding local coordinates for that fixture.

## Suite G — SKY130 stream interoperability

| Fixture | Cells | Maximum relative flattened area delta |
| --- | ---: | ---: |
| `sky130_fd_sc_hd__inv_1` | 1 | 7.324e-16 |
| `sky130_fd_sc_hd__nand2_1` | 1 | 1.208e-15 |
| `pdk_style` | 3 | 1.679e-04 |

The two [pinned SKY130 fixtures](../tools/oracle/fixtures/sky130/SOURCE.md) are byte-verified before testing. The generated layout adds a mirrored, 17° AREF beneath SREFs, PATH cap types 0/1/2/4, GDS properties and coordinates near the signed INT4 limits. The stream comparison retains the original hierarchy through MoonBit re-encoding and checks gdstk's expanded AREF placements to within 0.501 DBU per axis.

The generated fixture's area residual occurs on round-cap layer (69, 20). Per instance, MoonBit uses 16 chords per semicircle and yields 7.938953224536 µm². gdstk uses 22 chords and yields 7.940286530908 µm². Both match the polygonal formula body area + n r² sin(π/n) with r = 0.375 µm. The maximum relative delta across the other layers was 7.285e-15 after both round trips.

## Three-backend stream safety

The core tests in stream_safety_test.mbt check split positions around the batched BOUNDARY decoder, 50 explicit error cases, and every strict prefix of the encoded INV fixture. They feed input one byte at a time and cover truncated headers and bodies, invalid record lengths and data types, misaligned REAL8, invalid UNITS and a 1,200-cell cycle. They also verify record offsets across queued split chunks and trailing tape padding. The stream decoder returns typed GdsError variants, and strict flattening detects CyclicReference.

## Reproduction

```bash
python -m pip install -r tools/oracle/requirements.txt
python -W error::RuntimeWarning tools/oracle/oracle_runner.py --write-report
for target in wasm-gc js native; do
  moon test --deny-warn --target "$target" --package ZSY2221/gdsii --file stream_safety_test.mbt
done
```


## Hierarchical DRC and LVS regression

The Native, Wasm-GC and JS suites compare full ordered flat and hierarchical DRC reports for Ring Osc, 4×4 SRAM and Defects. The paired array runs also compare the 16,992- and 57,112-polygon clean arrays and the 57,115-polygon defect variant, including cross-instance spacing and all original polygon indices. Each report matches its flat reference. [Array measurements](https://github.com/ZSY2221/moon_gdsii/blob/v0.4.0/docs/BENCHMARK.md)

Three-target CLI regressions exercise five instantiated inverter stages, 16 independently scoped SRAM bitcells, and a routed inverter with two parallel NMOS fingers sized 400 nm and 600 nm. They also verify cycle rejection, model and W/L mismatches with hierarchical device paths, and open and short diagnoses. The routed inverter matches one 1 µm reference NMOS with parallel folding enabled and reports a device-count mismatch when folding is disabled.

## SPEF interoperability

OpenSTA 2.0.17 loaded the inverter SPEF with a matching linked Verilog design. OpenTimer Parser-SPEF expanded the name map and recovered all four inverter nets, the PS/FF/OHM units, and the same R and C as the JSON summary to within 1 ppm. It also parsed a two-net fixture without top-level ports. These checks verify text exchange and values for the exported lumped networks. [OpenSTA SPEF support](https://github.com/The-OpenROAD-Project/OpenSTA/blob/master/doc/Examples.md) · [Parser-SPEF revision](https://github.com/OpenTimer/Parser-SPEF/tree/ae991525d6a98aad2369fb13ad94d8c9eea6801f)

| INV net | Series plus via resistance (Ω) | Ground capacitance (fF) | Lumped time constant (ps) |
| --- | ---: | ---: | ---: |
| OUT | 129.9375 | 1.003760 | 0.130426 |
| IN | 182.2276 | 0.622096 | 0.113363 |
| VDD | 68.8469 | 0.742560 | 0.051123 |
| GND | 58.8100 | 0.678160 | 0.039883 |

Run the analytic PEX cases with `moon test --deny-warn --target wasm-gc --package ZSY2221/gdsii --file pex_test.mbt`. The cases check area after unioning overlaps, hole perimeter, configured sheet and via resistance, capacitance and the lumped time constant from a known geometry.
