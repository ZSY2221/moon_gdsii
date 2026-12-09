# Deduplication & Ecosystem Audit (`ZSY2221/gdsii` / `moon_gdsii`)

- **Audit Date**: `2026-12-08`
- **Toolchain**: `moon 0.1.20261119` (`moonc v0.10.22+124d61d05`)
- **Result**: **0 collisions** — No Calma GDSII (`GDSII` / `GDS2`) or SEMI `OASIS` IC physical layout library exists on Mooncakes or GitHub in pure MoonBit.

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

`moon search eda` on `2026-12-08` returned 7 modules across transistor simulation, cell timing, RC parasitics, routing, and PCB fabrication. None read, write, flatten, or audit **Calma GDSII v6.0** binary IC photomask layouts:

| Package (`mooncakes.io`) | EDA Flow Stage | Data Domain | Relationship to `ZSY2221/gdsii` |
| --- | --- | --- | --- |
| `hsy-bit/moonbit-circuit-solver@0.1.1` | Analog / Transistor Simulation | SPICE MNA netlists | Upstream circuit verification |
| `SongYZZZ/moon-liberty@0.5.0` | Cell Library Timing | Liberty (`.lib`) NLDM tables | Upstream standard-cell characterization |
| `yesuifengliu/sta@0.1.0` | Gate-Level Timing | Static Timing Analysis | Upstream timing signoff |
| `alicedhaha/moonrcinspect@0.2.1` | Parasitic Extraction | SPEF RC networks | Post-layout RC vs physical layout geometry |
| `zhuguiyuan/eda-router@0.1.3` | Place & Route | Congestion-aware routing | Routing topology before GDSII stream-out |
| `001-Elsa/gerberguard@0.1.0` | PCB Manufacturing | RS-274X Gerber (board level) | Adjacent board preflight, distinct from IC silicon mask GDSII |
| `IvanAXu/BioSeqs@0.1.16` | Bioinformatics (`edaseq_demo`) | Sequence analysis | Unrelated |
| **`ZSY2221/gdsii@0.1.2`** | **IC Physical Layout & Tapeout** | **Calma GDSII v6.0 binary stream** | **Fills the IC silicon mask layout, hierarchy flattening, CMP density & tapeout audit stage** |

## 3. Earlier Candidate Note (`moon_comtrade`)
Initial audit on `2026-12-08` for COMTRADE power fault recording detected `dongxuan2012/oscbridge@0.2.0` (`https://github.com/dongxuan2012/moonbit-oscbridge`, published `2026-09-30`, COMTRADE-1999 ASCII parser + Arrow export). Per zero-collision policy, `moon_comtrade` was aborted cleanly before writing any file and switched to `ZSY2221/gdsii`.
