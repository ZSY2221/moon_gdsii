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

async function testEngine(label, exp) {
  const dec = new TextDecoder();
  // Sample 0: CMOS NAND2
  const s0 = invoke(exp, 4, new Uint8Array(0), 0);
  assert.equal(s0.status, 0);
  const lib0 = JSON.parse(dec.decode(s0.out.length ? invoke(exp, 1, s0.out, 5).out : new Uint8Array(0)));
  assert.equal(lib0.ok, true);
  assert.equal(lib0.name, "CMOS_NAND2_LIB");
  assert.equal(lib0.audit.error_count, 0);
  assert.equal(lib0.audit.warning_count, 0);
  const den0 = JSON.parse(dec.decode(invoke(exp, 7, s0.out, 0, 4, 4).out));
  assert.equal(den0.density.layers.length, 9);

  // Sample 1: 4x4 SRAM Hierarchy
  const s1 = invoke(exp, 4, new Uint8Array(0), 1);
  assert.equal(s1.status, 0);
  const lib1 = JSON.parse(dec.decode(invoke(exp, 1, s1.out, 5).out));
  assert.equal(lib1.ok, true);
  assert.deepEqual(lib1.top_cells, ["SRAM_4X4_TOP"]);
  const topIdx = lib1.cells.findIndex((c) => c.name === "SRAM_4X4_TOP");
  const flat1 = JSON.parse(dec.decode(invoke(exp, 2, s1.out, topIdx, -1, 0).out));
  assert.equal(flat1.polygons.length, 189);

  // Sample 2: Defect sample audit
  const s2 = invoke(exp, 4, new Uint8Array(0), 2);
  assert.equal(s2.status, 0);
  const aud2 = JSON.parse(dec.decode(invoke(exp, 6, s2.out, 5).out));
  assert.ok(aud2.audit.error_count >= 5);
  assert.ok(aud2.audit.warning_count >= 3);

  // Filtered + flattened GDS export
  const opts = new TextEncoder().encode(JSON.stringify({ cell: "SRAM_4X4_TOP", flatten: true, layers: [[7, 0]] }));
  const payload = new Uint8Array(4 + opts.length + s1.out.length);
  payload[0] = (opts.length >>> 24) & 0xff;
  payload[1] = (opts.length >>> 16) & 0xff;
  payload[2] = (opts.length >>> 8) & 0xff;
  payload[3] = opts.length & 0xff;
  payload.set(opts, 4);
  payload.set(s1.out, 4 + opts.length);
  const expRes = invoke(exp, 5, payload);
  assert.equal(expRes.status, 0);
  const expLib = JSON.parse(dec.decode(invoke(exp, 1, expRes.out, 5).out));
  assert.equal(expLib.cells.length, 1);
  assert.equal(expLib.cells[0].name, "SRAM_4X4_TOP");

  console.log(`[smoke_test] ${label}: ALL PASS (NAND2=9 layers, SRAM=189 flat polys, Defects=${aud2.audit.error_count}E/${aud2.audit.warning_count}W, Export=${expRes.out.length}B)`);
}

const wasmMod = new WebAssembly.Module(fs.readFileSync(wasmPath));
assert.deepEqual(WebAssembly.Module.imports(wasmMod), []);
const instance = await WebAssembly.instantiate(wasmMod, {});
await testEngine("wasm-gc", instance.exports);

const jsMod = await import(pathToFileURL(jsPath).href);
await testEngine("js", jsMod);
