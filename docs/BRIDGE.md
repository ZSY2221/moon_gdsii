# Web engine analysis protocol

Both offline engines expose `reset_in()`, `push_in(byte)`, `run_cmd(command, arg0, arg1, arg2)`, `out_len()`, and `out_byte(index)`. Reset the input before each call, push the request bytes, invoke the command, then read the returned bytes. Each engine instance holds its own retained layout.

## Layout and request framing

Commands 17–21 accept a four-byte big-endian unsigned length, a UTF-8 JSON options object of that length, and GDSII bytes. To reuse a layout, open it once with command 14 and raw GDSII bytes. Use commands 117–121 with the same framing and omit the trailing GDSII bytes. Close the session with command 15. A failed open clears the previous decoded library.

Use the string `cell` to select a cell by name. When omitted, `arg0` selects a zero-based index into the cells returned by command 1 or 14. `arg1` and `arg2` are unused for these commands.

## Commands

| Direct / retained | Request options in addition to `cell` | Response fields |
| --- | --- | --- |
| 17 / 117 | None | `spice` is a four-terminal MOS SPICE deck. `ports` and `mosfets` give the corresponding named terminals and devices. The device table uses `name`, `drain`, `gate`, `source`, `bulk`, `model`, `width_m`, and `length_m`. |
| 18 / 118 | Exactly one of `schematic` (SPICE text) or `golden` (`"inv"` or `"nand2"`). Optional `schematic_cell`, `relative_tolerance`, and `absolute_tolerance_m`. | `status` is `Clean`, `Mismatch`, or `Inconclusive`. Counts `layout_devices` and `schematic_devices` reflect default parallel-finger folding. Nested schematics use instance paths in diagnostics. Each element of `issues` has `kind`, `message`, and nullable device names, `parameter`, `measured`, and `expected`. W/L values are in metres. |
| 19 / 119 | `op` is `OR`, `AND`, `SUB`, `XOR`, or `OFFSET` (case-insensitive). `a_layer` and, for binary operations, `b_layer` are `[layer, datatype]` pairs of signed INT2 values. `OFFSET` requires signed `distance` in DBU and accepts `miter_limit` (default 2). `precision` is in DBU (default 1e-6). | `regions` is an array of `{outer, holes}` rings with `[x, y]` points in DBU. `bbox` is null for an empty result. `total_area_dbu2` and `total_area_um2` report filled area. |
| 20 / 120 | `axis` selects `x`, `y`, or `both` (default `both`) on the default CMOS enclosure rules. | `drc` lists violations and `approximate_rules`. `isolated_nets` lists unlabelled via-free single-layer components for review. `incomplete_diffusion` flags incomplete connectivity extraction. |
| 21 / 121 | None. Uses the default example CMOS stack and PEX coefficients. | `report` contains the selected cell, descending-RC per-net summaries, layer metrics, and completeness flags. `spef` is IEEE 1481-1998 text, or null for an empty netlist. |

A successful request returns code 0 and `"ok": true`, including comparisons that report `Mismatch` or `Inconclusive`. A malformed or unsupported request returns code 1 and `{"ok": false, "error": "…"}`. Format errors, absent sessions, and bounded geometry failures are surfaced in that field.

The LVS export and verification commands use the demo CMOS stack. The included SKY130 layout is a stream and geometry example. To generate its original bytes, call command 4 with `arg0 = 6` and empty input. The fixture name is `sky130_fd_sc_hd__nand2_1`. Its source, Apache-2.0 terms, and SHA-256 are recorded in [Third-party notices](https://github.com/ZSY2221/moon_gdsii/blob/v0.4.0/THIRD_PARTY_NOTICES.md).


## RC summary schema

`report` contains `cell_name`, `net_count`, `nets`, `unmodeled_layers` as layer/datatype pairs, `ambiguous_ports`, `incomplete_diffusion`, and `approximate_geometry`. Each net has `id`, `name`, `ports`, `layers`, `length_um`, `area_um2`, `perimeter_um`, `ground_cap_ff`, `series_ohm` for sheet resistance, `via_ohm`, and `delay_ps`. A layer additionally has `layer`, `datatype`, and `via_count`. The delay estimate is `(series_ohm + via_ohm) × ground_cap_ff / 1000`.

SPEF exports a grounded capacitor and a series resistance per net. Unambiguous top-cell text labels become bidirectional ports. Identifier characters outside ASCII letters, digits and underscore are replaced with underscores and collisions receive suffixes. Net sections without ports omit `*CONN`, and a design without ports omits `*PORTS`. The MoonBit API supports custom process coefficients and layer stacks through `extract_pex`.
