import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import {
  applyDirectionalDrc, formatLvsIssueMembers, makeFramedPayload, MoonGdsEngine,
  pexSpefMapByNet, pexTraceIds, RING_LVS_CELL, RING_LVS_FAULT_OPEN,
  RING_LVS_FAULT_WIDTH, RING_LVS_SCHEMATIC, sortPexNets,
} from "./app.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const wasmPath = path.join(__dirname, "engine", "gdsii_bridge.wasm");
const jsPath = path.join(__dirname, "engine", "gdsii_bridge.js");

function invoke(exp, cmd, inBytes = new Uint8Array(0), arg0 = 0, arg1 = -1, arg2 = 0) {
  exp.reset_in();
  for (let i = 0; i < inBytes.length; i++) exp.push_in(inBytes[i]);
  const status = exp.run_cmd(cmd | 0, arg0 | 0, arg1 | 0, arg2 | 0);
  const n = exp.out_len();
  const out = new Uint8Array(n);
  for (let i = 0; i < n; i++) out[i] = exp.out_byte(i) & 0xff;
  return { status, out };
}

function framePayload(optsObj, gdsBytes) {
  const opts = new TextEncoder().encode(JSON.stringify(optsObj));
  const payload = new Uint8Array(4 + opts.length + gdsBytes.length);
  payload[0] = (opts.length >>> 24) & 0xff;
  payload[1] = (opts.length >>> 16) & 0xff;
  payload[2] = (opts.length >>> 8) & 0xff;
  payload[3] = opts.length & 0xff;
  payload.set(opts, 4);
  payload.set(gdsBytes, 4 + opts.length);
  return payload;
}

async function testEngine(label, exp) {
  const dec = new TextDecoder();
  const frontend = new MoonGdsEngine(exp, label);

  // Sample 0: CMOS NAND2 (audit-clean, DRC-clean = 0, 5 nets, 4 MOS)
  const s0 = invoke(exp, 4, new Uint8Array(0), 0);
  assert.equal(s0.status, 0);
  const lib0 = JSON.parse(dec.decode(invoke(exp, 1, s0.out, 5).out));
  assert.equal(lib0.ok, true);
  assert.equal(lib0.name, "CMOS_NAND2_LIB");
  assert.equal(lib0.audit.error_count, 0);
  assert.equal(lib0.audit.warning_count, 0);
  const den0 = JSON.parse(dec.decode(invoke(exp, 7, s0.out, 0, 4, 4).out));
  assert.equal(den0.density.layers.length, 9);
  for (const t of den0.density.tiles) {
    assert.ok(t.density_ratio >= 0 && t.density_ratio <= 1.0);
  }
  const drc0 = JSON.parse(dec.decode(invoke(exp, 8, s0.out, 0).out));
  assert.equal(drc0.drc.violation_count, 0);
  const conn0 = JSON.parse(dec.decode(invoke(exp, 12, s0.out, 0).out));
  assert.equal(conn0.netlist.net_count, 5);
  assert.equal(conn0.mos.gate_count, 4);

  // Sample 1: 4x4 SRAM Hierarchy (189 flat polys, 0 DRC, 68 MOS, single-layer CMP 0..1)
  const s1 = invoke(exp, 4, new Uint8Array(0), 1);
  assert.equal(s1.status, 0);
  const lib1 = JSON.parse(dec.decode(invoke(exp, 1, s1.out, 5).out));
  assert.equal(lib1.ok, true);
  assert.equal(lib1.audit.error_count, 0);
  assert.equal(lib1.audit.warning_count, 0);
  assert.deepEqual(lib1.top_cells, ["SRAM_4X4_TOP"]);
  const sramIdx = lib1.cells.findIndex((c) => c.name === "SRAM_4X4_TOP");
  const flat1 = JSON.parse(dec.decode(invoke(exp, 2, s1.out, sramIdx, -1, 0).out));
  assert.equal(flat1.polygons.length, 189);
  const drc1 = JSON.parse(dec.decode(invoke(exp, 8, s1.out, sramIdx).out));
  assert.equal(drc1.drc.violation_count, 0);
  const den1m2 = JSON.parse(dec.decode(invoke(exp, 11, s1.out, sramIdx, 9, 0).out));
  assert.deepEqual(den1m2.density.cmp_layer, [9, 0]);
  for (const t of den1m2.density.tiles) {
    assert.ok(t.density_ratio >= 0 && t.density_ratio <= 1.0);
  }
  const conn1 = JSON.parse(dec.decode(invoke(exp, 12, s1.out, sramIdx).out));
  assert.equal(conn1.mos.gate_count, 68);

  // Sample 2: Defect sample audit & 6 Manhattan DRC violations
  const s2 = invoke(exp, 4, new Uint8Array(0), 2);
  assert.equal(s2.status, 0);
  const aud2 = JSON.parse(dec.decode(invoke(exp, 6, s2.out, 5).out));
  assert.ok(aud2.audit.error_count >= 5);
  assert.ok(aud2.audit.warning_count >= 3);
  const lib2 = JSON.parse(dec.decode(invoke(exp, 1, s2.out, 5).out));
  const defIdx = lib2.cells.findIndex((c) => c.name === "DEFECTIVE_TOP");
  const drc2 = JSON.parse(dec.decode(invoke(exp, 8, s2.out, defIdx).out));
  assert.equal(drc2.drc.violation_count, 6);

  // Sample 3: 5-Stage CMOS Ring Oscillator (9 layers, audit-clean, 0 DRC, 7 nets, 10 MOS)
  const s3 = invoke(exp, 4, new Uint8Array(0), 3);
  assert.equal(s3.status, 0);
  const lib3 = JSON.parse(dec.decode(invoke(exp, 1, s3.out, 5).out));
  assert.equal(lib3.name, "RING_OSC_5_LIB");
  assert.deepEqual(lib3.top_cells, ["RING_OSC_5_TOP"]);
  const oscIdx = lib3.cells.findIndex((c) => c.name === "RING_OSC_5_TOP");
  const drc3 = JSON.parse(dec.decode(invoke(exp, 8, s3.out, oscIdx).out));
  assert.equal(drc3.drc.rules_checked, 13);
  assert.equal(drc3.drc.violation_count, 0);
  const den3 = JSON.parse(dec.decode(invoke(exp, 7, s3.out, oscIdx, 4, 4).out));
  assert.equal(den3.density.layers.length, 9);
  assert.deepEqual(den3.density.cmp_layer, [7, 0]);
  for (const t of den3.density.tiles) {
    assert.ok(t.density_ratio >= 0 && t.density_ratio <= 1.0);
  }
  const conn3 = JSON.parse(dec.decode(invoke(exp, 12, s3.out, oscIdx).out));
  assert.equal(conn3.netlist.net_count, 7);
  assert.equal(conn3.mos.gate_count, 10);
  const netNames3 = conn3.netlist.nets.map((n) => n.name);
  assert.ok(netNames3.includes("VDD"));
  assert.ok(netNames3.includes("GND"));
  assert.ok(netNames3.includes("OSC_OUT"));

  // cmd 13: Orthogonal boolean engine RPC
  const enc = new TextEncoder();
  const boolReq = enc.encode(JSON.stringify({
    op: "sub",
    a: [[[0, 0], [100, 0], [100, 100], [0, 100], [0, 0]]],
    b: [[[20, 20], [80, 20], [80, 80], [20, 80], [20, 20]]],
  }));
  const boolRes = JSON.parse(dec.decode(invoke(exp, 13, boolReq).out));
  assert.equal(boolRes.ok, true);
  assert.equal(boolRes.polygons.length, 1);
  assert.equal(boolRes.total_area_dbu2, 6400);

  // cmd 9: Binary stream & IBM REAL8 UNITS inspection
  const rec3 = JSON.parse(dec.decode(invoke(exp, 9, s3.out, 0, 32).out));
  assert.equal(rec3.ok, true);
  assert.ok(rec3.total_records >= 15);
  assert.equal(rec3.records[0].record_type, "Header");
  assert.equal(rec3.units_real8.user_unit.hex.length, 16);
  assert.ok(Math.abs(rec3.units_real8.user_unit.value - 0.001) < 1e-18);
  assert.ok(Math.abs(rec3.units_real8.meters_per_dbu.value - 1e-9) < 1e-24);

  // cmd 10: Vector SVG mask export
  const svgRes = invoke(exp, 10, framePayload({ cell: "RING_OSC_5_TOP", layers: [[7, 0], [9, 0]], theme: "dark" }, s3.out));
  assert.equal(svgRes.status, 0);
  const svgTxt = dec.decode(svgRes.out);
  assert.ok(svgTxt.startsWith("<svg "));
  assert.ok(svgTxt.includes("<polygon "));

  // cmd 5: Filtered + flattened GDS export
  const expRes = invoke(exp, 5, framePayload({ cell: "SRAM_4X4_TOP", flatten: true, layers: [[7, 0]] }, s1.out));
  assert.equal(expRes.status, 0);
  const expLib = JSON.parse(dec.decode(invoke(exp, 1, expRes.out, 5).out));
  assert.equal(expLib.cells.length, 1);
  assert.equal(expLib.cells[0].name, "SRAM_4X4_TOP");

  // A retained layout only receives its bytes once. Cached analysis and exports
  // use empty input (or just export options) and match the original commands.
  const opened = invoke(exp, 14, s1.out, 5);
  assert.equal(opened.status, 0);
  assert.equal(JSON.parse(dec.decode(opened.out)).name, lib1.name);
  const cachedFlat = invoke(exp, 102, new Uint8Array(0), sramIdx);
  assert.equal(cachedFlat.status, 0);
  assert.deepEqual(JSON.parse(dec.decode(cachedFlat.out)), flat1);
  const otherIdx = lib1.cells.findIndex((_, idx) => idx !== sramIdx);
  assert.deepEqual(
    invoke(exp, 102, new Uint8Array(0), otherIdx).out,
    invoke(exp, 2, s1.out, otherIdx).out,
  );
  const options = { cell: "SRAM_4X4_TOP", flatten: true, layers: [[7, 0], [9, 0]], theme: "dark" };
  for (const command of [5, 10]) {
    const retained = invoke(exp, 100 + command, framePayload(options, new Uint8Array(0)));
    const direct = invoke(exp, command, framePayload(options, s1.out));
    assert.equal(retained.status, 0);
    assert.deepEqual(retained.out, direct.out);
  }
  const invalid = invoke(exp, 14, new Uint8Array([1]));
  assert.notEqual(invalid.status, 0);
  assert.notEqual(invoke(exp, 102).status, 0, "failed load clears stale decoded layout");
  assert.ok(JSON.parse(dec.decode(invoke(exp, 106).out)).audit.error_count > 0);
  assert.equal(invoke(exp, 15).status, 0);
  assert.notEqual(invoke(exp, 102).status, 0);

  // Commands 17–21 use the same framing for direct and retained input.
  const empty = new Uint8Array(0);
  const rpc = (command, opts, bytes = empty, status = 0) => {
    const reply = invoke(exp, command, framePayload(opts, bytes));
    const parsed = JSON.parse(dec.decode(reply.out));
    assert.equal(reply.status, status, JSON.stringify(parsed));
    assert.equal(parsed.ok, status === 0);
    return parsed;
  };

  const spice = rpc(17, {}, s0.out);
  assert.match(spice.spice, /^\.SUBCKT NAND2_X1 /);
  assert.match(spice.spice, /\.ENDS NAND2_X1\n$/);
  assert.deepEqual([...spice.ports].sort(), ["A", "B", "GND", "VDD", "Y"]);
  assert.equal(spice.mosfets.length, 4);
  for (const mos of spice.mosfets) {
    assert.ok(["PMOS", "NMOS"].includes(mos.model));
    assert.ok(Math.abs(mos.width_m - (mos.model === "PMOS" ? 1.2e-6 : 1e-6)) < 1e-18);
    assert.ok(Math.abs(mos.length_m - 3.5e-7) < 1e-18);
    assert.ok(mos.gate === "A" || mos.gate === "B");
    assert.equal(mos.bulk, mos.model === "PMOS" ? "VDD" : "GND");
    assert.ok(mos.drain && mos.source);
  }
  assert.equal(frontend.openLayout(s0.out).ok, true);
  assert.deepEqual(frontend.analyze(117, "NAND2_X1"), spice);
  const clean = frontend.compareLvs("NAND2_X1", { golden: "nand2" }, {
    relativeTolerance: 0.01, schematicCell: "unrelated editor entry",
  });
  assert.equal(clean.status, "Clean");
  assert.equal(clean.layout_devices, 4);
  assert.deepEqual(clean.issues, []);

  // The browser netlist drops the floating Active island from this sample.
  const nandPex = frontend.extractPex("NAND2_X1").result.report;
  assert.equal(nandPex.net_count, 6);
  const nandTraces = pexTraceIds(nandPex, conn0.netlist);
  for (const net of nandPex.nets) {
    const trace = conn0.netlist.nets[nandTraces.get(net.id)];
    if (net.ports.length) assert.ok(trace.labels.includes(net.ports[0]));
    else assert.equal(trace, undefined);
  }

  const inv = frontend.sample(4);
  const golden = [
    ".SUBCKT inv_ref OUT IN VDD GND",
    "MP VDD IN OUT VDD PMOS W=1.2e-6 L=200n",
    "MN OUT IN GND GND NMOS W=1u L=0.2u",
    ".ENDS inv_ref",
  ].join("\n");
  assert.equal(frontend.openLayout(inv).ok, true);
  assert.equal(frontend.analyze(118, "INV", { golden: "inv" }).status, "Clean");
  assert.equal(rpc(18, { schematic: golden }, inv).status, "Clean");
  const hier = `.SUBCKT INV OUT IN VDD GND
.SUBCKT PAIR OUT IN VDD GND
MP VDD IN OUT VDD PMOS W=1.2u L=200n
MN1 OUT IN GND GND NMOS W=400n L=200n
MN2 GND IN OUT GND NMOS W=600n L=200n
.ENDS PAIR
X1 OUT IN VDD GND PAIR
.ENDS INV`;
  const folded = frontend.compareLvs("INV", { schematic: hier });
  assert.equal(folded.status, "Clean");
  assert.equal(folded.schematic_devices, 2);
  const hierFault = rpc(18, { schematic: hier.replace("600n", "800n") }, inv);
  assert.equal(hierFault.status, "Mismatch");
  assert.equal(hierFault.issues[0].schematic_device, "X1/MN1");
  const pex = rpc(21, { cell: "INV" }, inv);
  const retainedPex = frontend.extractPex("INV");
  assert.deepEqual(pex, retainedPex.result);
  assert.ok(Number.isFinite(retainedPex.elapsedMs) && retainedPex.elapsedMs >= 0);
  assert.equal(pex.report.cell_name, "INV");
  assert.equal(pex.report.net_count, pex.report.nets.length);
  assert.deepEqual(pex.report.nets.flatMap((net) => net.ports).sort(), ["GND", "IN", "OUT", "VDD"]);
  assert.ok(pex.report.nets[0].delay_ps > 0);
  assert.deepEqual(pex.report.nets.map((net) => net.delay_ps),
    pex.report.nets.map((net) => net.delay_ps).sort((a, b) => b - a));
  for (const net of pex.report.nets) {
    assert.ok(Math.abs(net.delay_ps - (net.series_ohm + net.via_ohm) * net.ground_cap_ff / 1000) < 1e-12);
  }
  assert.deepEqual(pex.report.unmodeled_layers, []);
  assert.deepEqual(pex.report.ambiguous_ports, []);
  assert.equal(pex.report.incomplete_diffusion, false);
  assert.ok(pex.spef.startsWith('*SPEF "IEEE 1481-1998"\n*DESIGN "INV"\n'));
  assert.equal(pex.spef.match(/^\*D_NET /gm).length, pex.report.net_count);
  assert.equal(pex.spef.match(/^\*END$/gm).length, pex.report.net_count);
  assert.match(pex.spef, /^\*T_UNIT 1 PS\n\*C_UNIT 1 FF\n\*R_UNIT 1 OHM$/m);
  assert.match(rpc(21, { cell: "ABSENT" }, inv, 1).error, /DanglingReference/);
  const mismatch = rpc(18, { schematic: golden.replace("200n", "300n") }, inv);
  assert.equal(mismatch.status, "Mismatch");
  const changed = mismatch.issues.find((issue) => issue.kind === "Dimension");
  assert.equal(changed.parameter, "L");
  assert.ok(Math.abs(changed.measured - 2e-7) < 1e-18);
  assert.ok(Math.abs(changed.expected - 3e-7) < 1e-18);
  assert.match(rpc(18, { golden: "inv", schematic: golden }, inv, 1).error, /exactly one/);
  assert.match(rpc(18, { schematic: ".SUBCKT" }, inv, 1).error, /SPICE/);

  // Exercise the exact editable hierarchy and option names used in the UI.
  assert.deepEqual(frontend.openLayout(s3.out).top_cells, [RING_LVS_CELL]);
  assert.match(frontend.compareLvs(RING_LVS_CELL, { schematic: RING_LVS_SCHEMATIC }).error, /explicit cell/);
  const ringLvs = (schematic, absoluteToleranceM = 1e-12) =>
    frontend.compareLvs(RING_LVS_CELL, { schematic }, {
      schematicCell: ` ${RING_LVS_CELL} `, relativeTolerance: 0, absoluteToleranceM,
    });
  const ringClean = ringLvs(RING_LVS_SCHEMATIC);
  assert.equal(ringClean.schematic_cell, RING_LVS_CELL);
  assert.equal(ringClean.status, "Clean");
  assert.equal(ringClean.schematic_devices, 10);
  const badWidth = RING_LVS_SCHEMATIC.replace("W=1u", "W=1.8u");
  const ringFault = ringLvs(badWidth);
  assert.equal(ringFault.status, "Mismatch");
  assert.deepEqual(ringFault.issues.map(({ kind, parameter, schematic_device }) =>
    [kind, parameter, schematic_device]), [["Dimension", "W", "X1/M1"]]);
  assert.equal(ringLvs(badWidth, 1e-6).status, "Clean");
  const badConnection = ringLvs(RING_LVS_SCHEMATIC.replace("X1 OSC_OUT N1", "X1 OSC_OUT BREAK"));
  assert.equal(badConnection.status, "Mismatch");
  assert.ok(badConnection.issues.some((issue) => issue.kind === "Topology"));
  const ringPex = frontend.extractPex(RING_LVS_CELL).result.report;
  assert.equal(ringPex.net_count, 7);
  assert.equal(pexTraceIds(ringPex, conn3.netlist).size, 7);
  assert.equal(frontend.extractPex("INV_STAGE").result.report.cell_name, "INV_STAGE");

  // The UI uses the electrically routed fixture for SRAM LVS, and keeps the
  // original 189-polygon hierarchy demo as its own sample.
  for (const [bytes, cell, devices] of [
    [s3.out, "RING_OSC_5_TOP", 10],
    [frontend.sample(5), "SRAM_4X4_6T", 96],
  ]) {
    assert.deepEqual(frontend.openLayout(bytes).top_cells, [cell]);
    const extracted = frontend.analyze(117, cell);
    assert.equal(extracted.ok, true, extracted.error);
    assert.equal(extracted.mosfets.length, devices);
    const check = (schematic, relative_tolerance = 0.01) =>
      frontend.analyze(118, cell, { schematic, relative_tolerance });
    assert.equal(check(extracted.spice).status, "Clean");
    const damaged = extracted.spice.replace(/W=[^ ]+/, "W=99u");
    const badWidth = check(damaged);
    assert.equal(badWidth.status, "Mismatch");
    assert.ok(badWidth.issues.some(({ kind, parameter, measured, expected }) =>
      kind === "Dimension" && parameter === "W" && measured < expected));
    assert.equal(check(damaged, 1).status, "Clean");
    const badNode = extracted.spice.replace(/^(M\d+ \S+) \S+/m, "$1 BREAK");
    assert.equal(check(badNode).status, "Mismatch");
  }

  function rect(layer, x0, y0, x1, y1) {
    return { kind: "boundary", layer, points: [[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]] };
  }
  const reviewLayout = invoke(exp, 3, enc.encode(JSON.stringify({
    name: "RPC",
    meters_per_dbu: 2e-9,
    cells: [{ name: "TOP", elements: [
      rect(40, 0, 0, 100, 100),
      rect(41, 20, 20, 80, 80),
      rect(6, 210, 100, 310, 200),
      rect(7, 160, 99, 360, 201),
      rect(7, 600, 30, 650, 130),
    ] }],
  })));
  assert.equal(reviewLayout.status, 0);
  assert.equal(frontend.openLayout(reviewLayout.out).ok, true);
  for (const [op, area] of [["OR", 10000], ["AND", 3600], ["SUB", 6400], ["XOR", 6400]]) {
    const opts = { op, a_layer: [40, 0], b_layer: [41, 0] };
    const mask = frontend.analyze(119, "TOP", opts);
    assert.deepEqual(mask, rpc(19, { ...opts, cell: "TOP" }, reviewLayout.out));
    assert.equal(mask.regions.length, 1);
    assert.equal(mask.regions[0].holes.length, ["SUB", "XOR"].includes(op) ? 1 : 0);
    assert.ok(Math.abs(mask.total_area_dbu2 - area) < 1e-8);
    assert.ok(Math.abs(mask.total_area_um2 - area * 4e-6) < 1e-12);
  }
  for (const [distance, area] of [[10, 14400], [-10, 6400], [-51, 0]]) {
    const mask = frontend.analyze(119, "TOP", { op: "OFFSET", a_layer: [40, 0], distance, miter_limit: 2 });
    assert.ok(Math.abs(mask.total_area_dbu2 - area) < 1e-8);
    if (area === 0) {
      assert.deepEqual(mask.regions, []);
      assert.equal(mask.bbox, null);
    }
  }
  assert.match(rpc(119, { op: "or", a_layer: [40.5, 0] }, empty, 1).error, /a_layer/);
  assert.match(rpc(119, { op: "offset", a_layer: [40, 0] }, empty, 1).error, /distance/);

  const x = frontend.analyze(120, "TOP", { axis: "x" });
  assert.equal(x.drc.violation_count, 0);
  assert.equal(x.incomplete_diffusion, false);
  assert.equal(x.isolated_nets.length, 1);
  assert.deepEqual(x.isolated_nets[0].poly_indices, [4]);
  assert.deepEqual(x.isolated_nets[0].bbox, { min_x: 600, min_y: 30, max_x: 650, max_y: 130 });
  const y = frontend.analyze(120, "TOP", { axis: "y" });
  assert.deepEqual(y, rpc(20, { cell: "TOP", axis: "y" }, reviewLayout.out));
  assert.equal(y.drc.violation_count, 1);
  assert.equal(y.drc.violations[0].rule_name, "CO.E.M1");
  assert.match(y.drc.violations[0].message, /Y extension/);
  const both = frontend.analyze(120, "TOP", { axis: "both" });
  const full = frontend.callJson(108, empty).drc;
  assert.deepEqual(applyDirectionalDrc(full, both), full);
  assert.deepEqual(applyDirectionalDrc(full, x).violations.map((v) => v.kind), ["min_width"]);
  assert.deepEqual(applyDirectionalDrc(full, y).violations.map((v) => v.kind), ["min_width", "enclosure"]);

  assert.match(rpc(120, { axis: "z" }, empty, 1).error, /axis/);
  assert.equal(frontend.openLayout(s2.out).ok, true);
  const unsupported = frontend.analyze(120, "DEFECTIVE_TOP", { axis: "x" });
  assert.match(unsupported.error, /DanglingReference/);
  assert.deepEqual(applyDirectionalDrc(drc2.drc, unsupported), drc2.drc);
  assert.match(frontend.extractPex("DEFECTIVE_TOP").result.error, /DanglingReference/);

  const rotated = frontend.call(3, enc.encode(JSON.stringify({
    name: "ROTATED_DIFFUSION",
    cells: [
      { name: "UNIT", elements: [rect(2, 0, 0, 100, 60), rect(3, 45, -40, 55, 100)] },
      { name: "TOP", elements: [{ kind: "sref", sname: "UNIT", origin: [0, 0], angle: 45 }] },
    ],
  })));
  assert.equal(rotated.status, 0);
  assert.equal(frontend.openLayout(rotated.out).ok, true);
  assert.equal(frontend.analyze(120, "TOP", { axis: "both" }).incomplete_diffusion, true);

  assert.equal(invoke(exp, 15).status, 0);
  assert.match(rpc(117, {}, empty, 1).error, /session/);
  assert.match(rpc(121, {}, empty, 1).error, /session/);

  const sky130 = frontend.sample(6);
  assert.deepEqual(Buffer.from(sky130), fs.readFileSync(path.join(
    __dirname, "../tools/oracle/fixtures/sky130/sky130_fd_sc_hd__nand2_1.gds",
  )));
  const skyLib = frontend.openLayout(sky130);
  assert.deepEqual(skyLib.top_cells, ["sky130_fd_sc_hd__nand2_1"]);
  const skyIndex = skyLib.cells.findIndex((cell) => cell.name === skyLib.top_cells[0]);
  const skyFlat = frontend.callJson(102, empty, skyIndex);
  assert.ok(skyFlat.ok && skyFlat.polygons.length > 0);
  assert.equal(frontend.analyze(117, skyLib.top_cells[0]).ok, false);
  assert.equal(frontend.analyze(119, skyLib.top_cells[0], { op: "OR", a_layer: [67, 20], b_layer: [68, 20] }).ok, true);
  const skyPex = frontend.extractPex(skyLib.top_cells[0]).result;
  assert.equal(skyPex.ok, true);
  assert.equal(skyPex.report.net_count, 0);
  assert.equal(skyPex.spef, null);

  // Hierarchical LVS Clean / parallel-member Width fault / Open fault closed loop
  assert.equal(frontend.openLayout(s3.out).ok, true);
  const ringCleanLoop = frontend.compareLvs(RING_LVS_CELL, { schematic: RING_LVS_SCHEMATIC }, {
    schematicCell: RING_LVS_CELL,
  });
  assert.equal(ringCleanLoop.status, "Clean");
  assert.equal(ringCleanLoop.layout_devices, 10);
  assert.equal(ringCleanLoop.schematic_devices, 10);

  const ringWidthFault = frontend.compareLvs(RING_LVS_CELL, { schematic: RING_LVS_FAULT_WIDTH }, {
    schematicCell: RING_LVS_CELL,
  });
  assert.equal(ringWidthFault.status, "Mismatch");
  assert.equal(ringWidthFault.issues.length, 1);
  const widthIssue = ringWidthFault.issues[0];
  assert.equal(widthIssue.kind, "Dimension");
  assert.equal(widthIssue.parameter, "W");
  assert.equal(widthIssue.schematic_device, "X1/M1A");
  assert.deepEqual(widthIssue.schematic_members, ["X1/M1A", "X1/M1B"]);
  assert.deepEqual(formatLvsIssueMembers(widthIssue), [
    { key: "schematic_members", label: "参考归并成员", members: ["X1/M1A", "X1/M1B"] },
  ]);
  assert.deepEqual(
    formatLvsIssueMembers({ ...widthIssue, layout_members: undefined, schematic_members: undefined }),
    [],
  );

  const ringOpenFault = frontend.compareLvs(RING_LVS_CELL, { schematic: RING_LVS_FAULT_OPEN }, {
    schematicCell: RING_LVS_CELL,
  });
  assert.equal(ringOpenFault.status, "Mismatch");
  const openIssue = ringOpenFault.issues.find((i) => i.kind === "Open");
  assert.ok(openIssue, JSON.stringify(ringOpenFault));
  assert.equal(openIssue.measured, 7);
  assert.equal(openIssue.expected, 6);
  assert.ok(ringOpenFault.issues.some((i) => i.kind === "Topology"));

  // cmd 121 PEX sorting, SPEF name map, and sanitized bus-label roundtrip
  const byResAsc = sortPexNets(ringPex.nets, "res", "asc");
  for (let i = 1; i < byResAsc.length; i++) {
    assert.ok((byResAsc[i - 1].series_ohm + byResAsc[i - 1].via_ohm) <= (byResAsc[i].series_ohm + byResAsc[i].via_ohm));
  }
  const byCapDesc = sortPexNets(ringPex.nets, "cap", "desc");
  for (let i = 1; i < byCapDesc.length; i++) {
    assert.ok(byCapDesc[i - 1].ground_cap_ff >= byCapDesc[i].ground_cap_ff);
  }
  const byNameAsc = sortPexNets(ringPex.nets, "name", "asc");
  for (let i = 1; i < byNameAsc.length; i++) {
    assert.ok(byNameAsc[i - 1].name.localeCompare(byNameAsc[i].name) <= 0);
  }
  const ringMap = pexSpefMapByNet(ringPex);
  assert.equal([...ringMap.values()].flat().length, ringPex.spef_names.length);

  const busGds = invoke(exp, 3, enc.encode(JSON.stringify({
    name: "BUS_MAP",
    cells: [{
      name: "BUS",
      elements: [
        rect(7, 0, 0, 3000, 1000),
        { kind: "text", layer: 7, texttype: 0, origin: [100, 500], text: "DATA[0]" },
        { kind: "text", layer: 7, texttype: 0, origin: [200, 500], text: "DATA_0_" },
        rect(7, 0, 3000, 1000, 4000),
      ],
    }],
  })));
  assert.equal(busGds.status, 0);
  assert.equal(frontend.openLayout(busGds.out).ok, true);
  const busPex = frontend.extractPex("BUS").result;
  assert.equal(busPex.ok, true);
  assert.equal(busPex.report.spef_names.length, 3);
  const busMap = pexSpefMapByNet(busPex.report);
  const busEntries = [...busMap.values()].flat();
  const bracketEntry = busEntries.find((e) => e.rawName === "DATA[0]");
  const collisionEntry = busEntries.find((e) => e.rawName === "DATA_0_");
  const portlessEntry = busEntries.find((e) => e.port === null);
  assert.ok(bracketEntry && bracketEntry.identifier === "DATA_0_" && bracketEntry.sanitized === true);
  assert.ok(collisionEntry && collisionEntry.identifier === "DATA_0__2" && collisionEntry.sanitized === true);
  assert.ok(portlessEntry);
  for (const entry of busPex.report.spef_names) {
    assert.ok(busPex.spef.includes(`${entry.spef_id} ${entry.identifier}\n`));
  }

  console.log(
    `[smoke_test] ${label}: ALL PASS (presets, exports, SPICE, hierarchical LVS, Boolean/Sizing, directional DRC, PEX/SPEF)`
  );
}

function collectPresetSnapshots(exp) {
  const dec = new TextDecoder();
  const frontend = new MoonGdsEngine(exp, "parity");
  const snapshots = {};
  for (const sampleIdx of [3, 1, 0, 6, 2]) {
    const bytes = frontend.sample(sampleIdx);
    const lib = frontend.openLayout(bytes);
    assert.equal(lib.ok, true);
    const topName = lib.top_cells[0] ?? lib.cells[0].name;
    const topIdx = lib.cells.findIndex((c) => c.name === topName);
    const flat = frontend.callJson(102, new Uint8Array(0), topIdx, -1, 1);
    const density = frontend.callJson(107, new Uint8Array(0), topIdx, 4, 4);
    const drc = frontend.callJson(108, new Uint8Array(0), topIdx);
    const conn = frontend.callJson(112, new Uint8Array(0), topIdx);
    const directional = frontend.analyze(120, topName, { axis: "both" });
    const spice = frontend.analyze(117, topName);
    const pex = frontend.analyze(121, topName);
    snapshots[sampleIdx] = {
      byteLength: bytes.length,
      libName: lib.name,
      topCells: lib.top_cells,
      cellCount: lib.cells.length,
      auditErrors: lib.audit.error_count,
      auditWarnings: lib.audit.warning_count,
      flatPolys: flat.ok ? flat.polygons.length : null,
      densityLayers: density.density?.layers.length ?? 0,
      drcViolations: drc.drc?.violation_count ?? null,
      directionalOk: directional.ok,
      isolatedCount: directional.isolated_nets?.length ?? null,
      netCount: conn.netlist?.net_count ?? null,
      mosCount: conn.mos?.gate_count ?? null,
      spiceOk: spice.ok,
      spiceMosfets: spice.mosfets?.length ?? null,
      pexOk: pex.ok,
      pexNets: pex.report?.net_count ?? null,
      pexSpefNames: pex.report?.spef_names ?? null,
      spefHead: pex.spef ? pex.spef.slice(0, 80) : null,
      spefBytes: pex.spef ? pex.spef.length : 0,
      summary: dec.decode(invoke(exp, 106).out).length > 0,
    };
  }
  return snapshots;
}

function assertOfflineAndResponsiveStructure() {
  const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
  const css = fs.readFileSync(path.join(__dirname, "styles.css"), "utf8");
  const js = fs.readFileSync(path.join(__dirname, "app.js"), "utf8");
  for (const [name, src] of [["index.html", html], ["styles.css", css], ["app.js", js]]) {
    const cleaned = src.replaceAll("http://www.w3.org/2000/svg", "");
    assert.equal(/https?:\/\//i.test(cleaned), false, `Unexpected external URL in ${name}`);
  }
  for (const sampleId of [3, 1, 0, 6, 2]) {
    assert.ok(html.includes(`data-sample="${sampleId}"`), `Missing preset ${sampleId}`);
  }
  for (const id of [
    "lvs-ring-example", "lvs-fault-width", "lvs-fault-open",
    "pex-name-map-box", "pex-net-detail", "hud-zoom", "hud-engine", "layer-vis-pill",
  ]) {
    assert.ok(html.includes(`id="${id}"`), `Missing element #${id}`);
  }
  assert.ok(css.includes("@media (max-width: 960px)"), "Missing tablet/mobile breakpoint");
  assert.ok(css.includes("@media (max-width: 560px)"), "Missing narrow 420px breakpoint");
  console.log("[smoke_test] offline self-containment & 5-preset parity structure: PASS");
}

// Retained requests use a four-byte big-endian UTF-8 length with no GDS suffix.
const options = { cell: "TOP", schematic: `* ${"参考".repeat(80)}\n.SUBCKT TOP\n.ENDS TOP` };
const frame = makeFramedPayload(options);
assert.deepEqual(frame, framePayload(options, new Uint8Array(0)));
assert.equal(new DataView(frame.buffer).getUint32(0), frame.length - 4);
assert.deepEqual(JSON.parse(new TextDecoder().decode(frame.subarray(4))), options);

const wasmMod = new WebAssembly.Module(fs.readFileSync(wasmPath));
assert.deepEqual(WebAssembly.Module.imports(wasmMod), []);
const instance = await WebAssembly.instantiate(wasmMod, {});
await testEngine("wasm-gc", instance.exports);

const jsMod = await import(pathToFileURL(jsPath).href);
await testEngine("js", jsMod);

assert.deepEqual(
  collectPresetSnapshots(instance.exports),
  collectPresetSnapshots(jsMod),
);
console.log("[smoke_test] dual-engine 5-preset parity: ALL PASS");
assertOfflineAndResponsiveStructure();
