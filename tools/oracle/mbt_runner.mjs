import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "../..");
const wasmPath = path.join(repoRoot, "web", "engine", "gdsii_bridge.wasm");
const jsPath = path.join(repoRoot, "web", "engine", "gdsii_bridge.js");

let cachedWasm = null;
let cachedJs = null;

async function getEngine(name) {
  if (name === "wasm-gc") {
    if (!cachedWasm) {
      const bytes = fs.readFileSync(wasmPath);
      const { instance } = await WebAssembly.instantiate(bytes, {});
      cachedWasm = instance.exports;
    }
    return cachedWasm;
  }
  if (name === "js") {
    if (!cachedJs) {
      cachedJs = await import(pathToFileURL(jsPath).href);
    }
    return cachedJs;
  }
  throw new Error(`Unknown engine: ${name}`);
}

function invokeEngine(eng, cmd, arg0, arg1, arg2, inBytes) {
  eng.reset_in();
  for (let i = 0; i < inBytes.length; i++) {
    eng.push_in(inBytes[i]);
  }
  const status = eng.run_cmd(cmd | 0, arg0 | 0, arg1 | 0, arg2 | 0);
  const n = eng.out_len();
  const out = Buffer.allocUnsafe(n);
  for (let i = 0; i < n; i++) {
    out[i] = eng.out_byte(i) & 0xff;
  }
  return { status, out };
}

function parseArgs(argv) {
  const args = {
    engine: "wasm-gc",
    cmd: 1,
    arg0: 0,
    arg1: -1,
    arg2: 0,
    inFile: null,
    outFile: null,
    batch: false,
  };
  for (let i = 2; i < argv.length; i++) {
    const k = argv[i];
    if (k === "--batch") args.batch = true;
    else if (k === "--engine") args.engine = argv[++i];
    else if (k === "--cmd") args.cmd = Number(argv[++i]);
    else if (k === "--arg0") args.arg0 = Number(argv[++i]);
    else if (k === "--arg1") args.arg1 = Number(argv[++i]);
    else if (k === "--arg2") args.arg2 = Number(argv[++i]);
    else if (k === "--in") args.inFile = argv[++i];
    else if (k === "--out") args.outFile = argv[++i];
  }
  return args;
}

const args = parseArgs(process.argv);
if (args.batch) {
  const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
  for await (const line of rl) {
    if (!line.trim()) continue;
    const req = JSON.parse(line);
    const eng = await getEngine(req.engine || "wasm-gc");
    const inBuf = req.in_b64 ? Buffer.from(req.in_b64, "base64") : Buffer.alloc(0);
    const res = invokeEngine(
      eng,
      req.cmd ?? 1,
      req.arg0 ?? 0,
      req.arg1 ?? -1,
      req.arg2 ?? 0,
      inBuf,
    );
    process.stdout.write(
      JSON.stringify({ status: res.status, out_b64: res.out.toString("base64") }) + "\n",
    );
  }
} else {
  const eng = await getEngine(args.engine);
  const inBuf = args.inFile ? fs.readFileSync(args.inFile) : Buffer.alloc(0);
  const res = invokeEngine(eng, args.cmd, args.arg0, args.arg1, args.arg2, inBuf);
  if (args.outFile) {
    fs.writeFileSync(args.outFile, res.out);
  } else {
    process.stdout.write(res.out);
  }
  process.exit(res.status);
}
