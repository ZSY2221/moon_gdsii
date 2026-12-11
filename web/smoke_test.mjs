import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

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

  // Commands 17–20 use the same framing for direct and retained input.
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
  assert.equal(invoke(exp, 14, s0.out).status, 0);
  assert.deepEqual(rpc(117, { cell: "NAND2_X1" }), spice);
  const clean = rpc(118, { golden: "nand2" });
  assert.equal(clean.status, "Clean");
  assert.equal(clean.layout_devices, 4);
  assert.deepEqual(clean.issues, []);

  const inv = invoke(exp, 4, empty, 4);
  assert.equal(inv.status, 0);
  const golden = [
    ".SUBCKT inv_ref OUT IN VDD GND",
    "MP VDD IN OUT VDD PMOS W=1.2e-6 L=200n",
    "MN OUT IN GND GND NMOS W=1u L=0.2u",
    ".ENDS inv_ref",
  ].join("\n");
  assert.equal(rpc(18, { golden: "inv" }, inv.out).status, "Clean");
  assert.equal(rpc(18, { schematic: golden }, inv.out).status, "Clean");
  const mismatch = rpc(18, { schematic: golden.replace("200n", "300n") }, inv.out);
  assert.equal(mismatch.status, "Mismatch");
  const changed = mismatch.issues.find((issue) => issue.kind === "Dimension");
  assert.equal(changed.parameter, "L");
  assert.ok(Math.abs(changed.measured - 2e-7) < 1e-18);
  assert.ok(Math.abs(changed.expected - 3e-7) < 1e-18);
  assert.match(rpc(18, { golden: "inv", schematic: golden }, inv.out, 1).error, /exactly one/);
  assert.match(rpc(18, { schematic: ".SUBCKT" }, inv.out, 1).error, /SPICE/);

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
      rect(7, 600, 30, 700, 130),
    ] }],
  })));
  assert.equal(reviewLayout.status, 0);
  assert.equal(invoke(exp, 14, reviewLayout.out).status, 0);
  for (const [op, area] of [["OR", 10000], ["AND", 3600], ["SUB", 6400], ["XOR", 6400]]) {
    const opts = { op, a_layer: [40, 0], b_layer: [41, 0] };
    const mask = rpc(119, opts);
    assert.deepEqual(mask, rpc(19, opts, reviewLayout.out));
    assert.equal(mask.regions.length, 1);
    assert.equal(mask.regions[0].holes.length, ["SUB", "XOR"].includes(op) ? 1 : 0);
    assert.ok(Math.abs(mask.total_area_dbu2 - area) < 1e-8);
    assert.ok(Math.abs(mask.total_area_um2 - area * 4e-6) < 1e-12);
  }
  for (const [distance, area] of [[10, 14400], [-10, 6400], [-51, 0]]) {
    const mask = rpc(119, { op: "offset", a_layer: [40, 0], distance });
    assert.ok(Math.abs(mask.total_area_dbu2 - area) < 1e-8);
    if (area === 0) {
      assert.deepEqual(mask.regions, []);
      assert.equal(mask.bbox, null);
    }
  }
  assert.match(rpc(119, { op: "or", a_layer: [40.5, 0] }, empty, 1).error, /a_layer/);
  assert.match(rpc(119, { op: "offset", a_layer: [40, 0] }, empty, 1).error, /distance/);

  const x = rpc(120, { axis: "x" });
  assert.equal(x.drc.violation_count, 0);
  assert.equal(x.incomplete_diffusion, false);
  assert.equal(x.isolated_nets.length, 1);
  assert.deepEqual(x.isolated_nets[0].poly_indices, [4]);
  const y = rpc(20, { axis: "y" }, reviewLayout.out);
  assert.equal(y.drc.violation_count, 1);
  assert.equal(y.drc.violations[0].rule_name, "CO.E.M1");
  assert.match(y.drc.violations[0].message, /Y extension/);
  assert.match(rpc(120, { axis: "z" }, empty, 1).error, /axis/);
  assert.equal(invoke(exp, 15).status, 0);
  assert.match(rpc(117, {}, empty, 1).error, /session/);

  const sky130 = invoke(exp, 4, empty, 6);
  assert.equal(sky130.status, 0);
  assert.deepEqual(Buffer.from(sky130.out), fs.readFileSync(path.join(
    __dirname, "../tools/oracle/fixtures/sky130/sky130_fd_sc_hd__nand2_1.gds",
  )));
  const skyLib = JSON.parse(dec.decode(invoke(exp, 1, sky130.out).out));
  assert.deepEqual(skyLib.top_cells, ["sky130_fd_sc_hd__nand2_1"]);
  const skyIndex = skyLib.cells.findIndex((cell) => cell.name === skyLib.top_cells[0]);
  const skyFlat = JSON.parse(dec.decode(invoke(exp, 2, sky130.out, skyIndex).out));
  assert.ok(skyFlat.ok && skyFlat.polygons.length > 0);

  console.log(
    `[smoke_test] ${label}: ALL PASS (RingOsc=0 DRC/7 nets/10 MOS, SRAM=189 polys/0 DRC/68 MOS, NAND2=0 DRC/5 nets/4 MOS, Defects=6 DRC, REAL8=${rec3.units_real8.user_unit.hex}, SVG=${svgRes.out.length}B)`
  );
}

const wasmMod = new WebAssembly.Module(fs.readFileSync(wasmPath));
assert.deepEqual(WebAssembly.Module.imports(wasmMod), []);
const instance = await WebAssembly.instantiate(wasmMod, {});
await testEngine("wasm-gc", instance.exports);

const jsMod = await import(pathToFileURL(jsPath).href);
await testEngine("js", jsMod);
