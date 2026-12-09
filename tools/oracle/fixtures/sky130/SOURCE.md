# SKY130 HD regression layouts

These two unmodified GDSII files come from the FOSSi Foundation mirror of the SkyWater SKY130 high-density standard-cell library, commit [9cb2d7cb8ed4619094263614039a61b6b2d22a88](https://github.com/fossi-foundation/skywater-pdk-libs-sky130_fd_sc_hd/tree/9cb2d7cb8ed4619094263614039a61b6b2d22a88). The upstream [Apache-2.0 license](LICENSE) is included with the fixtures.

| Fixture | Origin | SHA-256 |
| --- | --- | --- |
| sky130_fd_sc_hd__inv_1.gds | [cells/inv](https://github.com/fossi-foundation/skywater-pdk-libs-sky130_fd_sc_hd/blob/9cb2d7cb8ed4619094263614039a61b6b2d22a88/cells/inv/sky130_fd_sc_hd__inv_1.gds) | 18a9cfa399957c7c7b5fc75175e03fc921d56ecc6b8de8fae34ba301bb7914c4 |
| sky130_fd_sc_hd__nand2_1.gds | [cells/nand2](https://github.com/fossi-foundation/skywater-pdk-libs-sky130_fd_sc_hd/blob/9cb2d7cb8ed4619094263614039a61b6b2d22a88/cells/nand2/sky130_fd_sc_hd__nand2_1.gds) | 4e7fa6255df901f59151791d6e8ff4c421b63c1ea3822d6d5d25b48221782a3a |

The oracle checks the SHA-256 digests before using the files. Both fixtures are used for codec and geometry comparisons.
