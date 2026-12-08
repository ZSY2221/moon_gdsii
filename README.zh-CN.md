# `moon_gdsii` (`ZSY2221/gdsii`)

> **纯 MoonBit、零外部依赖、零 FFI 实现的 Calma GDSII v6.0 集成电路物理版图流式编解码、层次展平、流片合规审计与图形密度分析引擎**，一套源码同时编译至 **Wasm-GC**、**JS** 与 **Native**。

[English README](https://github.com/ZSY2221/moon_gdsii/blob/main/README.md) · [查重与生态审计](https://github.com/ZSY2221/moon_gdsii/blob/main/docs/DEDUP_AUDIT.md) · [gdstk 双向互操作实测报告](https://github.com/ZSY2221/moon_gdsii/blob/main/docs/ORACLE_REPORT.md) · [在线 CAD 演示](https://zsy2221.github.io/moon_gdsii/)

---

## 补齐 MoonBit EDA 工具链的芯片流片环节

根据 `2026-12-08` 对 Mooncakes 注册表的实时检索，现有 MoonBit EDA 包已覆盖晶体管电路仿真、单元时序库、静态时序分析、寄生 RC 提取、布线与 PCB Gerber 预检，**芯片硅光刻掩模 GDSII v6.0 版图环节完全空白**：

| 已有包 (`mooncakes.io`) | EDA 流程阶段 | 数据域 |
| --- | --- | --- |
| `hsy-bit/moonbit-circuit-solver` | 模拟电路仿真 | SPICE MNA 网表 |
| `SongYZZZ/moon-liberty` | 标准单元库 | Liberty (`.lib`) NLDM 时序表 |
| `yesuifengliu/sta` | 门级时序 | 静态时序分析 (STA) |
| `alicedhaha/moonrcinspect` | 寄生参数审计 | SPEF RC 网络与 Elmore 延迟 |
| `zhuguiyuan/eda-router` | 布局布线 | 拥塞感知布线 |
| `001-Elsa/gerberguard` | PCB 制板 | RS-274X Gerber 印刷电路板预检 |
| **`ZSY2221/gdsii`（本项目）** | **IC 物理版图与流片** | **Calma GDSII v6.0 二进制流、单元层次展平、CMP 密度与流片合规审计** |

---

## 核心架构

| 文件 | 核心职责 |
| --- | --- |
| `real8.mbt` | 纯位运算实现 IBM System/360 64-bit Excess-64 十六进制浮点（`REAL8`、`REAL4` 及位域拆解 `Real8Inspect`）↔ IEEE-754 `Double` 双向编解码 |
| `types.mbt` | 完整 GDSII v6.0 抽象语法树（`GdsLibrary`、`GdsCell`、`Boundary`、`Path`、`Sref`、`Aref`、`Text`、`Box`、`Node`、`Strans`、`TextPresentation`、`Property`、`Timestamp`、`BBox`） |
| `record.mbt` | 大端 4 字节记录头编解码（`encode_record`）、有界内存分块扫描器（`StreamScanner`、`scan_chunks`）与分页十六进制记录透视（`inspect_records`） |
| `decode.mbt` | 状态机流式解码器（`decode_bytes`、`decode_chunks`）与恒定内存统计扫描（`scan_stream_stats`） |
| `encode.mbt` | 标准 Calma GDSII v6.0 二进制写出（`encode_library`），支持超 8191 顶点 `XY` 分片与奇数长度 ASCII 自动补 `\0` |
| `geometry.mbt` | `Transform2D`、`CellDag` 三色 DFS 环检测（`build_cell_dag`、`top_cells`、`find_cycles`）、`path_to_polygon`（`PATHTYPE` 0/1/2/4 端头与斜接/倒角限制）、`flatten_cell`、鞋带面积（`polygon_area`）、单层去重并集 CMP 局部窗口密度（`analyze_density`，严格 `0%–100%`）、图层裁剪过滤导出 |
| `boolean.mbt` | 纯整数 DBU 正交多边形布尔引擎（`boolean_op`、`boolean_or`、`boolean_and`、`boolean_sub`、`boolean_xor`、`union_layer`、`union_layer_f`、`boolean_and_f`、`boolean_sub_f`），基于垂直扫描条带分解、最左转环追踪与 GDSII 锁孔桥接 |
| `drc.mbt` | 先同层并集再检查的曼哈顿 DRC 规则引擎（`check_drc`、`default_cmos_drc_rules`）：锁孔不变扫描线 `MinWidth`、分离与边间距 `MinSpacing` 及精确多边形 `Enclosure` 包容度检查 |
| `connectivity.mbt` | 物理电气网络提取与 MOS 沟道识别引擎（`extract_nets`、`extract_mos_gates`、`default_cmos_connect_rules`）：`Active \ Poly` 源漏隔离、空间网格 + 并查集、`TEXT` 端口绑定与 `Active ∩ Poly` 晶体管宽长比提取 |
| `audit.mbt` | 流片完整性与基础几何合规审计器（`audit_bytes`、`audit_library`，规则 `GDS-E001..E006`、`GDS-E101..E107`、`GDS-W001`、`GDS-W101..W106`），畸形/截断输入零 panic |
| `samples.mbt` | 4 个内置工程级芯片算例（`sample_ring_oscillator`、`sample_sram_4x4`、`sample_cmos_nand2` 全部 0 审计/0 DRC，以及包含流片错误与 6 项 DRC 违规的 `sample_audit_defects`） |

---

## 快速上手

```moonbit
test "解码、层次展平、流片审计与 CMP 密度统计" {
  let sram = @gdsii.sample_sram_4x4()
  let raw = @gdsii.encode_library(sram)

  // 1. 流片合规审计
  let audit = @gdsii.audit_bytes(raw)
  assert_eq(audit.error_count, 0)

  // 2. 单元层次与仿射展平
  assert_eq(@gdsii.top_cells(sram), ["SRAM_4X4_TOP"])
  let flat = @gdsii.flatten_cell(sram, "SRAM_4X4_TOP")
  assert_eq(flat.polygons.length(), 189)

  // 3. 单层去重并集 CMP 密度、电气网络与 MOS 提取及曼哈顿 DRC
  let density = @gdsii.analyze_density(sram, "SRAM_4X4_TOP", tile_cols=4, tile_rows=4)
  assert_eq(density.layers.length(), 6)

  let osc = @gdsii.sample_ring_oscillator()
  let drc = @gdsii.check_drc(osc, "RING_OSC_5_TOP")
  assert_eq(drc.violation_count, 0)
  let mos = @gdsii.extract_mos_gates(osc, "RING_OSC_5_TOP")
  assert_eq(mos.gate_count, 10)
}
```

运行独立 CLI 示例：

```bash
moon -C examples/gds_cli run . --target wasm-gc
```

---

## 工程验证与 `gdstk 1.0.2` 双向互操作实测

### MoonBit 多后端门禁

- `moon fmt --check`、`moon info`、`moon doc -q`：**全部通过**
- `moon check --deny-warn`：`--target wasm-gc`、`--target js`、`--target native` **零警告通过**
- `moon test --deny-warn`：**187 / 187** 通过（`--target wasm-gc` 与 `--target js`；本机 Windows 未安装 `gcc`/`clang` 时 `native` 仅执行静态检查，完整 `native` 测试由 Linux CI 执行）
- 核心覆盖率（`moon coverage report -f summary`）：**98.61% (`3188 / 3233`)**（`geometry.mbt` `454/457`、`connectivity.mbt` `367/371`、`drc.mbt` `425/433`、`boolean.mbt` `443/459`、`decode.mbt` `297/299`、`record.mbt` `402/405`）
- 发布包纯净度（`moon package --list`）：零 `tools/`、`web/`、`examples/`、`deliverables/`、`docs/` 污染

### 外部权威裁判：Python `gdstk 1.0.2` 双向对拍

同时针对编译产物 `web/engine/gdsii_bridge.wasm`（零宿主导入）与 `web/engine/gdsii_bridge.js` 执行自动化对拍：

| 验证套件 | 样本数 | `UNITS` 最大偏差 | 精确 BBox 最大偏差 (DBU) | 面积 / CMP 瓦片最大偏差 | 结论 |
| --- | ---: | ---: | ---: | ---: | --- |
| **Suite A**：`gdstk.write_gds` → MoonBit (`wasm-gc` & `js`) | 13 / 13 | `0.000e+00` | `0.000e+00` *(圆端头 `PATHTYPE=1` 因弦拟合差 1.025 DBU)* | `1.137e-13` `user^2` | **PASS** |
| **Suite B**：MoonBit 编码 → `gdstk.read_gds` 回读 | 5 / 5 | `0.000e+00` | `0.000e+00` | `5.329e-15` `user^2` | **PASS** |
| **Suite C**：畸形/截断/违规二进制流对抗 | 16 / 16 | — | — | — | **PASS (0 panic)** |
| **Suite D**：Union-First 曼哈顿 DRC 与二进制 `REAL8` 透视 | 8 / 8 | — | — | — | **PASS (`wasm-gc == js`)** |
| **Suite E**：正交多边形布尔、单层 CMP 并集与网络提取 | 7 / 7 | — | `0.000e+00` | `5.55e-16` 瓦片 / `0.00e+00` 布尔 | **PASS (`wasm-gc == js`)** |

本地复现命令：

```bash
tools/oracle/venv/Scripts/python tools/oracle/oracle_runner.py
```

---

## 离线 Wasm-GC 交互式芯片 CAD 工作台（`web/`）

GitHub Pages 在线演示：[https://zsy2221.github.io/moon_gdsii/](https://zsy2221.github.io/moon_gdsii/)

提供零外部 CDN、100% 离线与 `/moon_gdsii/` 子路径兼容的工业级半导体版图工作台，直接由 `web/engine/gdsii_bridge.wasm`（332,456 字节，零宿主导入）驱动并支持 JS 自动回退，内置 **Photomask Obsidian（暗色光刻）** 与 **Cleanroom Paper（净室纸白）** 双主题：

- 内置 **5 级 CMOS 环形振荡器**、**4×4 SRAM 层次阵列**、**CMOS NAND2 标准单元**（全部 0 审计错/0 DRC），以及 **流片与 DRC 违规样本** 一键切换，并支持本地 `.gds` 拖拽解析
- **2D 版图 / 2.5D 爆炸工艺层叠 / 单层 CMP 4×4 局部热力图** 三模态视口（底部 `Si Substrate` 网格、`等轴测 / 侧剖面 / 俯视` 视角预设、目标工艺层切换，严格保证 `0%–100%` 并标注 `20%–75%` 工艺窗）
- **2D & 2.5D 联动电气网络追踪（Net Trace）与衍生 MOS 沟道叠加**：点击网络或按 `N` 键同步点亮 3D 多层金属与垂直过孔柱，左侧 LSW 支持独立开关 `[DERIVED] MOS 沟道 (Active ∩ Poly)`
- 工艺图层选框、可点击单元层次树、顶点吸附微米标尺（`R`）、单图形拾取属性卡，以及 **带上下文视野与十字准星的 DRC 飞掠定位（`max(跨度×5.5, 1.8 µm)`）**
- **二进制记录流与 IBM `REAL8` 位域透视**（`UNITS` 符号位 / Excess-64 阶码 / 56 位尾数拆解与分页原字节），支持筛选 `.gds`、矢量 `.svg` 掩模及 `.json` 报告导出
- 已通过 `node web/smoke_test.mjs` 与 Chrome Headless DevTools 9 视角实测（`/moon_gdsii/` 子路径、桌面 `1440×900` 与窄屏 `420×844`），控制台 `0` 报错、网络 `0` 个 404、`scrollWidth === 420` 且顶栏文字零裁切

本地预览：

```bash
python -m http.server 4173 --directory web
```

---

## 许可证

Apache-2.0
