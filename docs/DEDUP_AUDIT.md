# Deduplication & Ecosystem Audit (`ZSY2221/gdsii` / `moon_gdsii`)

- **Audit Date**: `2026-12-08`
- **Toolchain**: `moon 0.1.20261119` (`moonc v0.10.22+124d61d05`)
- The pre-release queries below returned no overlapping pure-MoonBit GDSII or OASIS library as of the audit date.

## 1. Local Registry (`moon search`) Verification Log

All queries executed on `2026-12-08`:

| Command | Result Summary | Relevance to Calma GDSII v6.0 |
| --- | --- | --- |
| `moon search gdsii` | `No modules found.` | 0 overlap |
| `moon search gds2` | `No modules found.` | 0 overlap |
| `moon search vlsi` | `No modules found.` | 0 overlap |
| `moon search photomask` | `No modules found.` | 0 overlap |
| `moon search gds` | 1 module: `IvanAXu/BioSeqs@0.1.16` (`examples/gds_demo`) | Bioinformatics toolkit (unrelated) |
| `moon search calma` | 20 fuzzy substring hits (`moon-ical`, `montecarlo`, etc.) | Matches `cal` substring; 0 IC layout |
| `moon search oasis` | 2 modules: `mizchi/terrain/desert_oasis`, `2200732518gjy/moonstix` | Terrain generation / STIX threat intel; 0 SEMI P39 OASIS |
| `moon search eda` | 7 modules (see Section 2 below) | Complementary upstream/PCB tools; 0 physical IC GDSII |

### Web / GitHub Verification
- Query `"moonbit" "gdsii" OR "gds2" OR "calma" github` on `2026-12-08`: **0 MoonBit GDSII repositories**.

## 2. Complementarity with Existing MoonBit EDA Ecosystem

`moon search eda` on `2026-12-08` returned 7 modules across transistor simulation, cell timing, RC parasitics, routing, and PCB fabrication. The recorded matches serve adjacent stages of the EDA flow:

| Package (`mooncakes.io`) | EDA Flow Stage | Data Domain | Relationship to `ZSY2221/gdsii` |
| --- | --- | --- | --- |
| `hsy-bit/moonbit-circuit-solver@0.1.1` | Analog / Transistor Simulation | SPICE MNA netlists | Upstream circuit verification |
| `SongYZZZ/moon-liberty@0.5.0` | Cell Library Timing | Liberty (`.lib`) NLDM tables | Upstream standard-cell characterization |
| `yesuifengliu/sta@0.1.0` | Gate-Level Timing | Static Timing Analysis | Upstream timing signoff |
| `alicedhaha/moonrcinspect@0.2.1` | RC Network Inspection | SPEF RC networks | Reads parasitics produced by a layout extractor |
| `zhuguiyuan/eda-router@0.1.3` | Place & Route | Congestion-aware routing | Routing topology before GDSII stream-out |
| `001-Elsa/gerberguard@0.1.0` | PCB Manufacturing | RS-274X Gerber (board level) | Adjacent board preflight, distinct from IC silicon mask GDSII |
| `IvanAXu/BioSeqs@0.1.16` | Bioinformatics (`edaseq_demo`) | Sequence analysis | Unrelated |
| **`ZSY2221/gdsii@0.3.0`** | **IC Physical Layout & Tapeout** | **Calma GDSII v6.0 binary stream** | **Adds layout hierarchy, polygon sizing, DRC, MOS extraction, four-terminal SPICE export, and MOS LVS** |

The 0.2.0 export provides a SPICE subcircuit boundary for simulators that accept four-terminal MOS devices. The checked `hsy-bit/moonbit-circuit-solver` parser models MOS with D/G/S and a model name. Its representation needs B and W/L support to preserve the deck in full. [Downstream parser](https://github.com/hsy-bit/moonbit-circuit-solver/blob/249fad4b2863a4a81cb13a6c7a4924b2e13fa2b0/src/spice/parser.mbt#L228)

Version 0.3.0 adds a layout-to-schematic comparison path within the same IC layout stage. It reads flat four-terminal MOS subcircuits, checks named terminals, D/S symmetry, and device dimensions, and returns differences. The registry and repository queries above record the pre-release audit on December 8, 2026.


## 0.4.0 update

On December 11, 2026, `moon search gdsii`, `drc`, and `lvs` each matched the released `ZSY2221/gdsii@0.3.0`. `moon search spef` matched `alicedhaha/moonrcinspect@0.2.1`. `moon search pex` returned no matches. These searches reflect registry metadata and keyword matching.

The 0.4.0 candidate adds hierarchical DRC and MOS schematic expansion with parallel-finger folding. Its PEX starts from GDSII polygons and via connectivity and estimates lumped parasitics from explicit layer coefficients. MoonRCInspect starts from SPEF and builds a normalized RC graph for analysis, auditing, and visualization. The IEEE 1481-1998 `*D_NET` exchange path carries our lumped R and ground C. MoonRCInspect's Elmore analysis requires an identified single driver and a connected tree. The GDSII-derived SPEF declares ports as bidirectional because the labels carry no driver direction. [MoonRCInspect source and support matrix](https://github.com/alicedhaha/RCInspect/tree/20d1af2ac97a702b7bc16a8d9a0ee205ef038df2)

A separate build of that upstream CLI on the current MoonBit toolchain hit deprecated syntax and API errors in its sources and its pinned async dependency. Executed SPEF compatibility checks used OpenSTA and OpenTimer Parser-SPEF. [SPEF interoperability results](https://github.com/ZSY2221/moon_gdsii/blob/v0.4.0/docs/ORACLE_REPORT.md#spef-interoperability)
