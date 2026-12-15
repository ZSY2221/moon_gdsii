# `moon_gdsii` (`ZSY2221/gdsii`) 0.4.1

纯 MoonBit GDSII 流式编解码与 IC 版图验证库，提供层次化 DRC、MOS LVS、SPICE 子电路导出和互连 PEX/SPEF，支持 Native、Wasm-GC 和 JS。

[English README](https://github.com/ZSY2221/moon_gdsii/blob/v0.4.1/README.md) · [性能基准](https://github.com/ZSY2221/moon_gdsii/blob/v0.4.1/docs/BENCHMARK.md) · [gdstk 对拍](https://github.com/ZSY2221/moon_gdsii/blob/v0.4.1/docs/ORACLE_REPORT.md) · [生态查重](https://github.com/ZSY2221/moon_gdsii/blob/v0.4.1/docs/DEDUP_AUDIT.md) · [Bridge 协议](https://github.com/ZSY2221/moon_gdsii/blob/v0.4.1/docs/BRIDGE.md) · [在线查看器](https://zsy2221.github.io/moon_gdsii/)

## 最小可运行示例

以下 12 行纯 MoonBit 示例演示构图（两块重叠 Metal1 矩形）、布尔并集、严格层次化 DRC 与二进制 GDSII 编码导出（按[快速上手](#快速上手)建好工程后可直接贴入 `cmd/main/main.mbt` 运行）：

```moonbit
fn main {
  let a = @gdsii.Boundary::rect(7, 0, 0, 0, 200, 100)
  let b = @gdsii.Boundary::rect(7, 0, 100, 0, 300, 100)
  let merged = try! @gdsii.boolean_or([a.points], [b.points])
  let cell = @gdsii.GdsCell::new("TOP", elements=[Boundary(a), Boundary(b)])
  let lib = @gdsii.GdsLibrary::new("DEMO", cells=[cell])
  let drc = try! @gdsii.check_drc(lib, "TOP", strict_hierarchy=true)
  let gds = try! @gdsii.encode_library(lib)
  println(
    "merged=\{merged.length()} drc=\{drc.violation_count} bytes=\{gds.length()}",
  )
}
```

预期输出：`merged=1 drc=0 bytes=234`。

## 核心架构

| 文件 | 核心职责 |
| --- | --- |
| `real8.mbt` | IBM `REAL8` 与 IEEE-754 `Double` 转换、旧式 `REAL4` 解码及 `Real8Inspect` 位域查看 |
| `types.mbt` | 常用 GDSII v6.0 元素和元数据（`GdsLibrary`、`GdsCell`、`Boundary`、`Path`、`Sref`、`Aref`、`Text`、`Box`、`Node`、`Strans`、`TextPresentation`、`Property`、`Timestamp`、`BBox`） |
| `record.mbt` | 大端 4 字节记录头编解码（`encode_record`）、分块记录扫描器（`StreamScanner`、`scan_chunks`）与分页十六进制记录透视（`inspect_records`） |
| `decode.mbt` | 状态机流式解码器（`decode_bytes`、`decode_chunks`）与无需构建 AST 的统计扫描（`scan_stream_stats`） |
| `encode.mbt` | Calma GDSII v6.0 常用记录写出（`encode_library`），支持超 8191 顶点 `XY` 分片与奇数长度 ASCII 自动补 `\0` |
| `geometry.mbt` | `Transform2D`、`CellDag` 三色 DFS 环检测（`build_cell_dag`、`top_cells`、`find_cycles`）、`path_to_polygon`（`PATHTYPE` 0/1/2/4 端头与斜接/倒角限制）、`flatten_cell`、鞋带面积（`polygon_area`）、单层去重并集 CMP 局部窗口密度（`analyze_density`，严格 `0%–100%`）、图层裁剪过滤导出 |
| `boolean.mbt` | 纯整数 DBU 正交多边形布尔引擎（`boolean_op`、`boolean_or`、`boolean_and`、`boolean_sub`、`boolean_xor`、`union_layer`、`union_layer_f`、`boolean_and_f`、`boolean_sub_f`），基于垂直扫描条带分解、最左转环追踪与 GDSII 锁孔桥接 |
| `region.mbt` | 任意直边轮廓的布尔与正负 Sizing，保留独立孔洞，支持 45° 走线 |
| `spatial.mbt` | 打包二维 R-tree，为扫描线、边距、包围和连通性检索候选 |
| `drc.mbt`、`hier_drc.mbt` | 层次化单元缓存和交互光环检查。 先合并可吸附到整数 DBU 的正交多边形，再用空间索引筛选 DRC 候选（`check_drc`、`default_cmos_drc_rules`）：锁孔不变扫描线 `MinWidth`、分离与边间距 `MinSpacing` 及支持指定方向的 `Enclosure` 包围与延伸检查 |
| `connectivity.mbt` | 物理电气网络提取与 MOS 沟道识别引擎（`extract_nets`、`extract_mos_gates`、`default_cmos_connect_rules`）：`Active \ Poly` 源漏隔离、R-tree 筛选候选 + 并查集、`TEXT` 端口绑定、`Active ∩ Poly` 晶体管宽长比提取和孤立网络筛查 |
| `spice.mbt` | CMOS 网表组装、端口和模型映射、四端 SPICE 子电路输出 |
| `spice_parse.mbt`、`lvs.mbt` | 四端 MOS SPICE 解析、端口锚定的拓扑匹配和尺寸诊断 |
| `pex.mbt` | 可配置的 2.5D 互连 RC 估算与 IEEE 1481-1998 SPEF 导出 |
| `audit.mbt` | 流片完整性与基础几何合规审计器（`audit_bytes`、`audit_library`，规则 `GDS-E001..E006`、`GDS-E101..E107`、`GDS-W001`、`GDS-W101..W106`），报告畸形或截断输入 |
| `samples.mbt` | 内置演示算例（`sample_ring_oscillator`、`sample_sram_4x4`、`sample_cmos_nand2` 全部 0 审计/0 DRC，以及包含流片错误与 6 项 DRC 违规的 `sample_audit_defects`） |

---

## 快速上手

在 0.4.1 发布到 Mooncakes 后，可在独立项目中按以下命令安装。验证当前候选版可直接运行本仓库的 CLI 和测试。

```sh
moon new --user example gds-hello
cd gds-hello
moon add ZSY2221/gdsii@0.4.1
```

将 `cmd/main/moon.pkg` 替换为以下内容。

```moonbit
import {
  "ZSY2221/gdsii" @gdsii,
}

pkgtype(kind: "executable")
```

将 `cmd/main/main.mbt` 替换为以下内容。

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

下面的 API 示例展示编解码、审计和密度统计。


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

### 分析本地 GDS 文件

在仓库根目录运行，替换 `layout.gds` 为现有文件名。`"$PWD/layout.gds"` 可用于 Bash、zsh 和 PowerShell。无参时保留内置演示。

```sh
moon -C examples/gds_cli run --target wasm-gc .
moon -C examples/gds_cli run --target wasm-gc . -- "$PWD/layout.gds"
moon -C examples/gds_cli run --target wasm-gc . -- --json "$PWD/layout.gds"
```

JSON 输出包含所有顶层单元的图层并集面积、包围盒、CMP、网表、MOS、DRC，以及整个库的层次和审计诊断。输入读取或解码失败时返回 1，参数错误返回 2。处理成功时返回 0，具体违规数和未完成的分析在报告中查看。

### 检查方向延伸与孤立网络

```sh
moon -C examples/gds_cli run --target wasm-gc . -- --json --enclosure-axis x "$PWD/layout.gds"
```

JSON 模式下可用 `x`、`y` 或 `both` 指定内置包围规则的检查方向。默认 `both` 要求两个方向都满足包围余量。指定单一方向时，沿该方向检查延伸余量，垂直方向仍要求完整覆盖被包围图形。库调用方可用 `DrcRule::with_enclosure_axis` 为每条规则指定方向。

每个单元的 `netlist.isolated_net_ids` 列出单层、无绑定标签且无通孔的连通分量 ID，供后续复核。候选项可能包含有意不加标签的图形，或需要父单元接通的端点。库接口为 `NetlistReport::isolated_nets`。

### 导出 SPICE 子电路

在仓库根目录运行。`--cell` 选择子电路的来源单元，省略时要求文件只有一个顶层单元。

```sh
node tools/oracle/mbt_runner.mjs --cmd 4 --arg0 4 --out inv.gds
moon -C examples/gds_cli run --deny-warn --target wasm-gc . -- --spice --cell INV "$PWD/inv.gds"
```

内置反相器导出如下。

```spice
.SUBCKT INV IN OUT VDD GND
M1 OUT IN GND GND NMOS W=1u L=0.2u
M2 OUT IN VDD VDD PMOS W=1.2u L=0.2u
.ENDS INV
```

API `to_spice_subckt` 支持指定端口顺序、衬底偏置的网络标签和模型名称。D/G/S 由展平后的默认 CMOS 图层栈追踪，PMOS 和 NMOS 的 B 默认分别绑定 `VDD` 和 `GND`，W/L 以微米输出。导出要求轴对齐矩形沟道及可确定的连接。仿真时需提供对应的 NMOS/PMOS 模型卡。

在 WSL 中使用 ngspice 36 和通用的 1.8 V Level 1 模型卡完成互操作检查。四份导出网表分别得到预期的反相器直流翻转、NAND2 真值表、环振波形，以及在字线打开且互补位线驱动下的 SRAM 存储节点电压。

可把子电路交给支持四端 MOS 和 `.SUBCKT` 的 SPICE 仿真器。已查阅的 `hsy-bit/moonbit-circuit-solver` 版本将 MOS 表示为 D/G/S 与模型名。无损接入需要下游保留 B 和 W/L。 [下游解析器](https://github.com/hsy-bit/moonbit-circuit-solver/blob/249fad4b2863a4a81cb13a6c7a4924b2e13fa2b0/src/spice/parser.mbt#L228)

### 版图与原理图比对

命令使用独立编写的黄金 SPICE 作为参考。下例复用上一步生成的 `inv.gds`。

```sh
cat > inv-golden.spice <<'EOF'
.SUBCKT INV IN OUT VDD GND
MP OUT IN VDD VDD PMOS W=1.2u L=200n
MN OUT IN GND GND NMOS W=1u L=0.2u
.ENDS INV
EOF
moon -C examples/gds_cli run --deny-warn --target wasm-gc . -- lvs --json "$PWD/inv.gds" "$PWD/inv-golden.spice"
```

CLI 返回 `Clean`、`Mismatch` 或 `Inconclusive`，JSON 附带端口、拓扑、极性、模型和 W/L 差异。退出码为 0（匹配）、3（不匹配）、1（读取、提取失败或结论不确定）或 2（用法错误）。可用 `--cell` 和 `--schematic-cell` 指定名称。

库提供 `parse_spice_subckt`、`extract_spice_subckt` 和 `lvs_compare`。解析器展开顶层与嵌套 `.SUBCKT` 定义中的 `X` 调用，按顺序绑定端口，保留 `X1/M1` 实例路径，并检测循环调用。比较以四端 MOS、数值 W/L 和具名端口为基础。Gate、Bulk、Model、Length 和无序 D/S 节点对相同的并联指默认合并，总宽相加。可用 `--no-merge-parallel` 或 `LvsOptions::new(merge_parallel_mos=false)` 逐管比较。默认尺寸容差为 1 pm 加参考值的 1%。

### 提取寄生 RC 并导出 SPEF

```sh
moon -C examples/gds_cli run --deny-warn --target wasm-gc . -- pex --json --spef "$PWD/inv.spef" "$PWD/inv.gds"
```

省略 `--json` 和 `--spef` 时，命令把 SPEF 写入标准输出。`extract_pex` 接受由 `PexLayerRule` 定义的方块电阻、面积电容、边缘电容和通孔电阻，默认采用示例 CMOS 工艺表。网络摘要包含各层几何量、串联与通孔电阻、对地电容，按 `R×C` 降序排列。内置反相器的 OUT 网络估算为 129.9375 Ω 和 1.00376 fF，集总时间常数为 0.130426 ps。实际精度取决于工艺表的标定。该模型采用集总串联路径和独立对地电容，端口取自顶层 GDSII 标签。分布式布线分支和网间耦合超出此模型范围。

## 支持范围

- 支持常用 GDSII v6.0 元素及选定元数据。超过单条记录容量的多 `XY` 写出属于兼容扩展。`REAL8` 转换受有效位数和数值范围约束，`REAL4` 只读。
- 扫描器保留不可变输入块的视图，直接读取位于同一块中的记录，跨块记录则复制后再读取。字节偏移受 32 位有符号整数范围限制。统计扫描另存不同图层键，完整解码保留 AST。
- 展平上限为 8192 层、100,000 个实例、1,000,000 次元素访问和 2,000,000 个顶点。CMP 最多 4096 个瓦片。几何工作量超限返回有说明的错误。`clip_flattened_to_library` 会拒绝超出 GDSII 坐标范围的导出。
- CMP 对可吸附到整数 DBU 的正交几何使用整数并集，其余简单轮廓使用浮点扫描积分。DRC 使用示例 CMOS 规则，并列出近似规则。MOS 对同向旋转矩形提供沟道估算，并报告未检查的候选。非正交扩散区的网络结果可能不完整。
- `region_boolean` 支持并、交、异或和差集。`region_offset` 和 `size_layer` 以 DBU 为单位扩展或回缩直边轮廓。区域运算将输入和输出顶点吸附到指定网格，当全局网格索引超出可精确表示的整数范围时采用局部网格原点。小于指定精度的间隙、短边和孔洞可能合并或消失。

## MoonBit EDA 生态联动与适用边界

`ZSY2221/gdsii` 定位为底层的 GDSII、版图几何与网表基础层，通过三类标准文件边界对接上游 EDA 工具及 MoonBit 社区生态包：二进制 Calma GDSII v6.0（`.gds`）、四端 MOS SPICE 子电路（`.cir` / `.spice`）以及集中参数 IEEE 1481-1998 `.spef`。

| 目标工具 / 生态包 | 交换格式 | 已验证联动能力 | 适用与兼容边界 |
| --- | --- | --- | --- |
| **KLayout / `gdstk` (1.0.2)** | `.gds`（Calma GDSII v6.0） | 与 `gdstk 1.0.2` 完成双向往返对拍（总计 1,284 项检查，含 SKY130 `inv_1` / `nand2_1` 及工艺特征夹具）；标准 `.gds` 可直接导入 KLayout 等版图工具查看。 | 仅覆盖常用 GDSII v6.0 元素及选定元数据（`REAL4` 只读；超 8191 顶点采用多 `XY` 扩展；`PATHTYPE=1` 半圆端帽使用 16 弦段近似，与 `gdstk` 22 弦段存在已知弦差；不支持 OASIS 或 LEF/DEF）。 |
| **`ngspice` (36)** | `.cir` / `.spice`（四端 MOS `.SUBCKT`） | 导出的 INV、NAND2、五级环振和 4×4 6T SRAM 网表已使用 `ngspice 36` 与通用 1.8 V Level 1 模型卡完成仿真验证。 | 要求轴对齐矩形 CMOS 沟道、显式衬底偏置（默认 `VDD`/`GND`）及微米级数值 W/L；不包含 PDK `.MODEL` 模型卡、阻容寄生反标、FinFET 参数或其他无源/有源器件。 |
| **OpenSTA (2.0.17) / OpenTimer (`Parser-SPEF`)** | `.spef`（IEEE 1481-1998 集中参数 RC） | OpenSTA 配合同名 Verilog 设计成功载入反相器 `.spef`；OpenTimer `Parser-SPEF` 成功解析带端口与无端口样本，单位（`PS`/`FF`/`OHM`）及 R/C 与 JSON 报告偏差在 1 ppm 以内。 | 基于用户传入 `PexLayerRule` 工艺系数（默认示例 CMOS 表）输出单段集总串联 R 与远端对地 C；不含分布式 RC 分支、网间耦合电容及电感；顶层标签导出为双向端口（`B`），清洗后的标识符映射记录于 `spef_names`。 |
| **社区电路仿真包（如 `hsy-bit/moonbit-circuit-solver`）** | `.cir` / SPICE 子电路 | 在晶体管/模拟仿真环节共享 SPICE 网表文本交换边界。 | 已审阅版本将 MOS 建模为三端 `D/G/S` 与模型名；无损接入 `ZSY2221/gdsii` 导出网表需下游补充四端衬底 `B`、`W`/`L` 参数及 `.SUBCKT` 展开支持。 |
| **社区寄生 / 时序检查包（如 `alicedhaha/moonrcinspect`、`yesuifengliu/sta`、`SongYZZZ/moon-liberty`）** | `.spef`（及邻接 `.lib`/STA 流程） | `*D_NET` 可向寄生检查工具传递集总 R 与对地 C；与 `.lib` 表征及门级静态时序分析互补。 | GDSII 标签不含驱动方向信息，导出端口均为双向 `B`，而 `moonrcinspect` 的 Elmore 分析要求单一驱动源与连通 RC 树（且其已审阅版本在当前 `moonc v1.0.0-rc2` 下存在旧语法/依赖构建报错）；本库不解析 Verilog、SDC 或 `.lib`。 |
| **社区布线 / PCB 包（如 `zhuguiyuan/eda-router`、`001-Elsa/gerberguard`）** | `.gds` 流片输出 / 邻接板级领域 | 布线结果可通过 `GdsLibrary` / `Path` / `Boundary` API 序列化为 `.gds`；`gerberguard` 负责板级 RS-274X Gerber 检查。 | 不内置布线结果自动转 GDS 适配器，也不支持 Gerber 读写；芯片掩模 GDSII 与印制板 Gerber 分属不同制造工艺域。 |

详细对拍数据与互操作记录见 [生态查重审计](https://github.com/ZSY2221/moon_gdsii/blob/v0.4.1/docs/DEDUP_AUDIT.md) 与 [对拍及 SPEF 报告](https://github.com/ZSY2221/moon_gdsii/blob/v0.4.1/docs/ORACLE_REPORT.md)。

## 0.4.0 实测

层次化 DRC 按方向缓存引用单元的局部检查结果，并将违规映射到顶层坐标。最大规则距离内的跨实例几何做合并检查，覆盖多边形传递合并所需的邻接轮廓。非正交变换、缩放、分数坐标和密集交互可触发平铺回退。也可直接用 `check_drc_flat` 对照。

同机三端配对测试覆盖 16,992 与 57,112 多边形的干净阵列，以及含宽度、间距、包围和跨实例缺陷的 57,115 多边形阵列。按顺序比较完整报告，实测值、包围盒和原始多边形索引均一致。加速倍数和适用条件见性能基准。 [性能基准](https://github.com/ZSY2221/moon_gdsii/blob/v0.4.1/docs/BENCHMARK.md)

### 布尔、Sizing、PDK 与 SPICE 回归

- 原有 504 项布尔与正负 Sizing 操作在 `1e-6 DBU` 网格上与 `gdstk` 1.0.2 对拍，最大绝对面积差从 `8.40342e-05` 降至 `3.09784e-05 DBU²`，最大几何对称差面积从 `1.18067e-04` 降至 `3.52127e-05 DBU²`。每种 Web 引擎通过 1,231 项几何操作和总计 1,284 项对拍检查。新增用例覆盖更细网格、极端轮廓、链式操作和靠近 INT4 边界的平移。 在 0.3.0 中，45° 长条扩展用例在 `1e-6 DBU` 网格上的对称差降为零。工艺特征夹具的圆帽残差与两端采用 16、22 个弦段逼近半圆的面积差一致。
- 两份真实 SKY130 标准单元与一份工艺特征夹具通过双向往返。特征夹具覆盖嵌套 AREF/SREF、镜像与任意角度旋转、PATH 端帽 0/1/2/4、元素属性和接近 INT4 边界的坐标。 [对拍报告](https://github.com/ZSY2221/moon_gdsii/blob/v0.4.1/docs/ORACLE_REPORT.md) · [SKY130 样本来源](https://github.com/ZSY2221/moon_gdsii/blob/v0.4.1/tools/oracle/fixtures/sky130/SOURCE.md)
- CLI 的三端测试共核验 112 个 MOS。覆盖 INV（2）、NAND2（4）、五级环振（10）和已布线的 4×4 六管 SRAM（96），逐项验证器件极性、W/L、网络拓扑和电源连接。
- 三端回归通过五级 `X1..X5` 环振、16 个层次化位单元的 SRAM 和物理多指反相器夹具，并逐类核对拓扑、器件模型及 W/L 注入缺陷。Web 双引擎验证 SPICE、LVS、布尔与 Sizing、方向延伸、孤立网络及 PEX/SPEF。

### 复现发布检查

发布验证使用 WSL 中的 `moon 0.1.20261207`、`moonc v1.0.0-rc2` 与 Linux Node.js 24。外部对拍使用 Python 3.12 和独立虚拟环境。

三端各通过 262 项核心测试。50 个畸形输入用例覆盖记录长度、截断、循环引用和非法实数编码。流式回归还遍历反相器夹具的所有截断前缀。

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

## 离线 Wasm-GC 交互式芯片 CAD 工作台（`web/`）

GitHub Pages 在线演示：[https://zsy2221.github.io/moon_gdsii/](https://zsy2221.github.io/moon_gdsii/)

工作台通过本地 HTTP 或 GitHub Pages 提供，分析在浏览器内完成，支持 32 MiB 以内的本地文件。Wasm-GC 零宿主导入，引擎加载失败时自动回退到 JS。

- 内置 **5 级 CMOS 环形振荡器**、**4×4 SRAM 层次阵列**、**CMOS NAND2 标准单元**（全部 0 审计错/0 DRC），以及 **流片与 DRC 违规样本** 一键切换，并支持本地 `.gds` 拖拽解析
- **2D 版图 / 2.5D 爆炸工艺层叠 / 单层 CMP 4×4 局部热力图** 三模态视口（底部 `Si Substrate` 网格、`等轴测 / 侧剖面 / 俯视` 视角预设、目标工艺层切换，严格保证 `0%–100%` 并标注 `20%–75%` 参考窗）
- **2D & 2.5D 联动电气网络追踪（Net Trace）与衍生 MOS 沟道叠加**：点击已提取网络或在已绑定网络的图形上按 `N` 键同步点亮 3D 多层金属与垂直过孔柱，左侧 LSW 支持独立开关 `[DERIVED] MOS 沟道 (Active ∩ Poly)`
- 工艺图层选框、可点击单元层次树、顶点吸附微米标尺（`R`）、单图形拾取属性卡，以及 **带上下文视野与十字准星的 DRC 飞掠定位（`max(跨度×5.5, 1.8 µm)`）**
- **二进制记录流与 IBM `REAL8` 位域透视**（`UNITS` 符号位 / Excess-64 阶码 / 56 位尾数拆解与分页原字节），支持筛选 `.gds`、矢量 `.svg` 掩模及 `.json` 报告导出
- `node web/smoke_test.mjs` 检查两种引擎。Chrome 另验证了 `/moon_gdsii/` 子路径下的桌面 Wasm、420px 窄屏 JS 回退、空库与损坏文件提示。

设置 **Settings → Pages → Source → GitHub Actions** 可启用部署。流水线发布查看器、两个引擎及引擎的第三方声明，并探测各资源的公开 URL。

用 Node.js 24 在任意支持的开发平台生成本机预览。预览产物写到 Git 忽略的目录，Windows 与 Linux 生成 JS 时的浮点字面量差异不会影响预览。

```sh
node tools/build_web.mjs --preview
python -m http.server 4173 --directory _build/web-preview
```

发布产物使用 Linux 编译。Linux 或装有 MoonBit 和 Node.js 24 的 WSL 可运行 `node tools/build_web.mjs --refresh` 更新 `web/engine/`，CI 使用 `--check` 逐字节比较。使用已提交的引擎时，也可直接以 `web/` 目录启动本地 HTTP 服务。


---

## 许可证

核心库采用 Apache-2.0。随仓分发的 JS 与 Wasm-GC 引擎包含适用 Apache-2.0 的 MoonBit core 和适用 BSD-3-Clause 的 Go `strconv` Eisel-Lemire 浮点解析与数值表。JS 文件头附有完整 Go BSD-3-Clause 声明与 SKY130 Apache-2.0 归属声明，Web 部署同时分发纯文本许可副本。引擎附带的 SKY130 HD NAND2 样本适用 Apache-2.0，出处与摘要列在第三方许可声明中。 [项目许可证](https://github.com/ZSY2221/moon_gdsii/blob/v0.4.1/LICENSE) · [第三方许可声明](https://github.com/ZSY2221/moon_gdsii/blob/v0.4.1/THIRD_PARTY_NOTICES.md) · [引擎随附声明](https://github.com/ZSY2221/moon_gdsii/blob/v0.4.1/web/engine/THIRD_PARTY_NOTICES.txt)
