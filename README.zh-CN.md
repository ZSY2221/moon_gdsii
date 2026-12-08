# `moon_gdsii` (`ZSY2221/gdsii`)

> **纯 MoonBit、零外部依赖、零 FFI 实现的 Calma GDSII v6.0 集成电路物理版图流式编解码、层次展平、流片合规审计与图形密度分析引擎**，一套源码同时编译至 **Wasm-GC**、**JS** 与 **Native**。

[English README](./README.md) · [查重与生态审计](./docs/DEDUP_AUDIT.md) · [gdstk 双向互操作实测报告](./docs/ORACLE_REPORT.md)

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
| `real8.mbt` | 纯位运算实现 IBM System/360 64-bit Excess-64 十六进制浮点（`REAL8` 与兼容 `REAL4`）↔ IEEE-754 `Double` 双向编解码 |
| `types.mbt` | 完整 GDSII v6.0 抽象语法树（`GdsLibrary`、`GdsCell`、`Boundary`、`Path`、`Sref`、`Aref`、`Text`、`Box`、`Node`、`Strans`、`TextPresentation`、`Property`、`Timestamp`、`BBox`） |
| `record.mbt` | 大端 4 字节记录头编解码（`encode_record`）与有界内存分块扫描器（`StreamScanner`、`scan_chunks`） |
| `decode.mbt` | 状态机流式解码器（`decode_bytes`、`decode_chunks`）与恒定内存统计扫描（`scan_stream_stats`） |
| `encode.mbt` | 标准 Calma GDSII v6.0 二进制写出（`encode_library`），支持超 8191 顶点 `XY` 分片与奇数长度 ASCII 自动补 `\0` |
| `geometry.mbt` | `Transform2D`、`CellDag` 三色 DFS 环检测（`build_cell_dag`、`top_cells`、`find_cycles`）、`path_to_polygon`（`PATHTYPE` 0/1/2/4 端头与斜接/倒角限制）、`flatten_cell`、鞋带面积（`polygon_area`）、Sutherland-Hodgman 局部窗口 CMP 密度（`analyze_density`）、图层裁剪过滤导出 |
| `audit.mbt` | 流片完整性与基础几何合规审计器（`audit_bytes`、`audit_library`，规则 `GDS-E001..E006`、`GDS-E101..E107`、`GDS-W001`、`GDS-W101..W106`），畸形/截断输入零 panic |
| `samples.mbt` | 3 个内置工程级芯片算例（`sample_cmos_nand2`、`sample_sram_4x4`、`sample_audit_defects`） |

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

  // 3. 分层面积与 4x4 CMP 局部窗口密度
  let density = @gdsii.analyze_density(sram, "SRAM_4X4_TOP", tile_cols=4, tile_rows=4)
  assert_eq(density.layers.length(), 6)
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
- `moon test --deny-warn`：**157 / 157** 通过（`--target wasm-gc` 与 `--target js`；本机 Windows 未安装 `gcc`/`clang` 时 `native` 仅执行静态检查，完整 `native` 测试由 Linux CI 执行）
- 核心覆盖率（`moon coverage report -f summary`）：**98.00% (`1716 / 1751`)**
- 发布包纯净度（`moon package --list`）：零 `tools/`、`web/`、`examples/`、`deliverables/`、`docs/` 污染

### 外部权威裁判：Python `gdstk 1.0.2` 双向对拍

同时针对编译产物 `web/engine/gdsii_bridge.wasm`（零宿主导入）与 `web/engine/gdsii_bridge.js` 执行自动化对拍：

| 验证套件 | 样本数 | `UNITS` 最大偏差 | 精确 BBox 最大偏差 (DBU) | 分层面积最大偏差 (`user^2`) | 结论 |
| --- | ---: | ---: | ---: | ---: | --- |
| **Suite A**：`gdstk.write_gds` → MoonBit (`wasm-gc` & `js`) | 13 / 13 | `0.000e+00` | `0.000e+00` *(圆端头 `PATHTYPE=1` 因弦拟合差 1.025 DBU)* | `8.527e-14` | **PASS** |
| **Suite B**：MoonBit 编码 → `gdstk.read_gds` 回读 | 4 / 4 | `0.000e+00` | `0.000e+00` | `4.441e-15` | **PASS** |
| **Suite C**：畸形/截断/违规二进制流对抗 | 16 / 16 | — | — | — | **PASS (0 panic)** |

本地复现命令：

```bash
tools/oracle/venv/Scripts/python tools/oracle/oracle_runner.py
```

---

## 离线 Wasm-GC 交互式芯片版图查看器（`web/`）

提供零外部 CDN、100% 离线与 GitHub Pages `/moon_gdsii/` 子路径兼容的轻量化版图查看器，直接由 `web/engine/gdsii_bridge.wasm`（228,932 字节，零宿主导入）驱动并支持 JS 自动回退：

- 内置 **CMOS NAND2 标准单元**、**4×4 SRAM 层次阵列**、**流片异常审计样本** 一键切换，并支持拖拽本地 `.gds` 文件
- 支持滚轮缩放、拖拽平移、工艺图层独立显隐与条纹纹理渲染、可点击单元层次树、层次/展平视图切换、4×4 CMP 局部密度柱状图、条款级流片诊断列表以及筛选/展平后 `.gds` 导出下载
- 已通过 `node web/smoke_test.mjs` 与 Chrome Headless DevTools（`/moon_gdsii/` 子路径、桌面 `1440×900` 与窄屏 `420×844`），控制台 `0` 报错、网络 `0` 个 404

本地预览：

```bash
python -m http.server 4173 --directory web
```

---

## 许可证

Apache-2.0
