// Pure offline Wasm-GC / JS GDSII CAD Workbench Controller

const LAYER_META = {
  1: { name: "N-Well", dark: "#4ADE80", light: "#15803D", hatch: "diag", z: 0.08, h: 0.05 },
  2: { name: "Active / OD", dark: "#22C55E", light: "#16A34A", hatch: "solid", z: 0.20, h: 0.06 },
  4: { name: "N-Implant", dark: "#2DD4BF", light: "#0D9488", hatch: "dot", z: 0.31, h: 0.03 },
  5: { name: "P-Implant", dark: "#FB923C", light: "#EA580C", hatch: "dot", z: 0.35, h: 0.03 },
  3: { name: "Polysilicon", dark: "#F87171", light: "#DC2626", hatch: "diag2", z: 0.48, h: 0.12 },
  6: { name: "Contact", dark: "#FACC15", light: "#CA8A04", hatch: "cross", z: 0.60, h: 0.34, via: true },
  7: { name: "Metal 1", dark: "#38BDF8", light: "#0284C7", hatch: "diag", z: 0.94, h: 0.16 },
  8: { name: "Via 1", dark: "#A3E635", light: "#65A30D", hatch: "cross", z: 1.10, h: 0.34, via: true },
  9: { name: "Metal 2", dark: "#F59E0B", light: "#B45309", hatch: "diag2", z: 1.44, h: 0.20 },
};

const FALLBACK_COLORS = [
  "#38BDF8", "#34D399", "#F87171", "#FBBF24", "#2DD4BF", "#E879F9",
];

const CMP_LAYER_PRIORITY = [
  [7, 0],
  [9, 0],
  [3, 0],
  [2, 0],
  [1, 0],
];

const PRESETS_25D = {
  iso: { yaw: -0.64, pitch: 0.62 },
  side: { yaw: -0.18, pitch: 0.22 },
  top: { yaw: 0.0, pitch: 1.42 },
};

function getLayerMeta(layer, datatype) {
  const theme = state.theme;
  const known = LAYER_META[layer];
  if (known) {
    const color = theme === "light" ? known.light : known.dark;
    return {
      name: datatype === 0 ? known.name : `${known.name} Tag`,
      color,
      hatch: known.hatch,
      z: known.z,
      h: known.h,
      via: Boolean(known.via),
    };
  }
  const color = FALLBACK_COLORS[Math.abs(layer) % FALLBACK_COLORS.length];
  return {
    name: `Layer ${layer}:${datatype}`,
    color,
    hatch: "diag",
    z: 0.4 + ((Math.abs(layer) % 10) * 0.1),
    h: 0.1,
    via: false,
  };
}

function hexToRgba(hex, alpha) {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
}

class MoonGdsEngine {
  constructor(exportsObj, kind) {
    this.exp = exportsObj;
    this.kind = kind;
    this.decoder = new TextDecoder();
    this.encoder = new TextEncoder();
  }

  static async load() {
    try {
      const resp = await fetch("./engine/gdsii_bridge.wasm");
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const bytes = await resp.arrayBuffer();
      const { instance } = await WebAssembly.instantiate(bytes, {});
      const eng = new MoonGdsEngine(instance.exports, "wasm-gc");
      const probe = eng.call(4, new Uint8Array(0), 3, -1, 0);
      if (probe.status !== 0) throw new Error("Wasm-GC smoke probe failed");
      return eng;
    } catch {
      const jsMod = await import("./engine/gdsii_bridge.js");
      return new MoonGdsEngine(jsMod, "js");
    }
  }

  call(cmd, inBytes, arg0 = 0, arg1 = -1, arg2 = 0) {
    this.exp.reset_in();
    for (let i = 0; i < inBytes.length; i++) {
      this.exp.push_in(inBytes[i]);
    }
    const status = this.exp.run_cmd(cmd | 0, arg0 | 0, arg1 | 0, arg2 | 0);
    const n = this.exp.out_len();
    const out = new Uint8Array(n);
    for (let i = 0; i < n; i++) {
      out[i] = this.exp.out_byte(i) & 0xff;
    }
    return { status, out };
  }

  callJson(cmd, inBytes, arg0 = 0, arg1 = -1, arg2 = 0) {
    const res = this.call(cmd, inBytes, arg0, arg1, arg2);
    return JSON.parse(this.decoder.decode(res.out));
  }
}

const NO_INPUT = new Uint8Array(0);

const state = {
  engine: null,
  theme: "dark",
  inputSize: 0,
  busy: false,
  lib: null,
  selectedCellIdx: -1,
  loadError: "",
  analysisErrors: [],
  flattenOn: true,
  viewMode: "2d", // "2d" | "25d" | "cmp"
  tool: "select", // "select" | "ruler"
  fillAlpha: 0.38,
  zExplode: 1.25,
  flatData: null,
  density: null,
  cmpLayer: null, // [layer, datatype]
  netlist: null,
  mos: null,
  tracedNetId: -1,
  tracedPolySet: new Set(),
  showMosOverlay: false,
  drc: null,
  drcFocus: null, // { bbox, ruleName, loc, msg }
  recordsPage: { offset: 0, limit: 64, total_records: 0, byte_length: 0, units_real8: null, records: [] },
  hiddenLayers: new Set(),
  activeLayerKey: null,
  selectedPolyIdx: -1,
  highlightBBox: null, // { bbox, label, untilMs, persistent }
  hoveredCmpTile: null,
  issueFilter: "all",
  selectedIssueKey: null,
  rulers: [], // [{ x1, y1, x2, y2 }]
  rulerDraft: null,
  snapPoint: null,
  cam: { x: 0, y: 0, scale: 1 },
  cam3d: { yaw: -0.64, pitch: 0.62, scale: 1, panX: 0, panY: 0 },
  anim: null,
  stackProgress: 0,
  dragging: false,
  dragPan3d: false,
  dragMoved: false,
  dragStart: { x: 0, y: 0 },
  dragLast: { x: 0, y: 0 },
  lastWorld: { x: 0, y: 0 },
  patternCache: new Map(),
  lastTimingMs: 0,
};

const els = {
  root: document.documentElement,
  badge: document.getElementById("engine-badge"),
  canvas: document.getElementById("layout-canvas"),
  dropZone: document.getElementById("drop-zone"),
  dropOverlay: document.getElementById("drop-overlay"),
  dockLeft: document.getElementById("dock-left"),
  dockRight: document.getElementById("dock-right"),
  layerList: document.getElementById("layer-list"),
  mosLayerToggle: document.getElementById("mos-layer-toggle"),
  cbMosOverlay: document.getElementById("cb-mos-overlay"),
  mosOverlayCnt: document.getElementById("mos-overlay-cnt"),
  cellList: document.getElementById("cell-list"),
  cellCount: document.getElementById("cell-count-badge"),
  kpiStrip: document.getElementById("kpi-strip"),
  chipAreaPill: document.getElementById("chip-area-pill"),
  densityBars: document.getElementById("density-bars"),
  cmpLayerSelect: document.getElementById("cmp-layer-select"),
  cmpLayerSelectFloat: document.getElementById("cmp-layer-select-float"),
  cmpControls: document.getElementById("cmp-controls"),
  cmpWindowBadgeFloat: document.getElementById("cmp-window-badge-float"),
  cmpWindowBar: document.getElementById("cmp-window-bar"),
  cmpRange: document.getElementById("cmp-window-range"),
  cmpMinimap: document.getElementById("cmp-minimap"),
  tabNetsBadge: document.getElementById("tab-nets-badge"),
  netsKpiStrip: document.getElementById("nets-kpi-strip"),
  netList: document.getElementById("net-list"),
  mosList: document.getElementById("mos-list"),
  btnToggleMosPanel: document.getElementById("btn-toggle-mos-panel"),
  drcBanner: document.getElementById("drc-banner"),
  issuesList: document.getElementById("issues-list"),
  tabDrcBadge: document.getElementById("tab-drc-badge"),
  drcFloatBar: document.getElementById("drc-float-bar"),
  drcFloatTag: document.getElementById("drc-float-tag"),
  drcFloatMsg: document.getElementById("drc-float-msg"),
  real8Offset: document.getElementById("real8-offset"),
  real8Card: document.getElementById("real8-card"),
  recPageLabel: document.getElementById("rec-page-label"),
  recTbody: document.getElementById("rec-tbody"),
  stackControls: document.getElementById("stack-controls"),
  zExplodeSlider: document.getElementById("z-explode-slider"),
  zExplodeVal: document.getElementById("z-explode-val"),
  tracePill: document.getElementById("trace-pill"),
  tracePillTxt: document.getElementById("trace-pill-txt"),
  rulerPill: document.getElementById("ruler-pill"),
  rulerCountTxt: document.getElementById("ruler-count-txt"),
  polyCard: document.getElementById("poly-card"),
  icTitle: document.getElementById("ic-title"),
  icBody: document.getElementById("ic-body"),
  icActions: document.getElementById("ic-actions"),
  icNetName: document.getElementById("ic-net-name"),
  scaleBar: document.getElementById("scale-bar"),
  scaleLabel: document.getElementById("scale-label"),
  cursorCoords: document.getElementById("cursor-coords"),
  viewportMeta: document.getElementById("viewport-meta"),
  operationStatus: document.getElementById("operation-status"),
  busyStatus: document.getElementById("busy-status"),
  perfTiming: document.getElementById("perf-timing"),
  fillOpacity: document.getElementById("fill-opacity"),
  fillOpacityVal: document.getElementById("fill-opacity-val"),
  btnTheme: document.getElementById("btn-theme"),
  btnHierToggle: document.getElementById("btn-hier-toggle"),
  btnToolSelect: document.getElementById("btn-tool-select"),
  btnToolRuler: document.getElementById("btn-tool-ruler"),
  fileInput: document.getElementById("file-input"),
};

function layerKey(layer, dt) {
  return `${layer}:${dt}`;
}

function getStippleCanvas(color, hatch, alpha) {
  const c = document.createElement("canvas");
  c.width = 8;
  c.height = 8;
  const g = c.getContext("2d");
  g.fillStyle = hexToRgba(color, alpha * 0.65);
  g.fillRect(0, 0, 8, 8);
  if (hatch === "solid") return c;

  g.strokeStyle = hexToRgba(color, Math.min(0.95, alpha + 0.35));
  g.lineWidth = 1;
  g.beginPath();
  if (hatch === "diag") {
    g.moveTo(0, 8);
    g.lineTo(8, 0);
  } else if (hatch === "diag2") {
    g.moveTo(0, 0);
    g.lineTo(8, 8);
  } else if (hatch === "cross") {
    g.moveTo(0, 8);
    g.lineTo(8, 0);
    g.moveTo(0, 0);
    g.lineTo(8, 8);
  } else if (hatch === "dot") {
    g.fillStyle = hexToRgba(color, Math.min(0.95, alpha + 0.38));
    g.fillRect(2, 2, 1.5, 1.5);
    g.fillRect(6, 6, 1.5, 1.5);
    return c;
  }
  g.stroke();
  return c;
}

function getCanvasPattern(ctx, layer, datatype) {
  const meta = getLayerMeta(layer, datatype);
  const cacheKey = `${state.theme}|${layer}|${meta.hatch}|${state.fillAlpha.toFixed(2)}`;
  if (!state.patternCache.has(cacheKey)) {
    const sc = getStippleCanvas(meta.color, meta.hatch, state.fillAlpha);
    state.patternCache.set(cacheKey, ctx.createPattern(sc, "repeat"));
  }
  return { pat: state.patternCache.get(cacheKey), meta };
}

function worldToScreen(wx, wy, w, h) {
  return [
    (wx - state.cam.x) * state.cam.scale + w * 0.5,
    h * 0.5 - (wy - state.cam.y) * state.cam.scale,
  ];
}

function screenToWorld(sx, sy, w, h) {
  return {
    x: (sx - w * 0.5) / state.cam.scale + state.cam.x,
    y: (h * 0.5 - sy) / state.cam.scale + state.cam.y,
  };
}

function micronsPerDbu() {
  return (state.lib?.meters_per_dbu ?? 1e-9) * 1e6;
}

function textElement(tag, className, value) {
  const el = document.createElement(tag);
  el.className = className;
  el.textContent = value;
  return el;
}

function showOperationStatus(message = "") {
  els.operationStatus.textContent = message;
  els.operationStatus.classList.toggle("hidden", !message);
}

async function runBusy(label, work) {
  if (state.busy) return;
  state.busy = true;
  els.dropZone.setAttribute("aria-busy", "true");
  els.busyStatus.textContent = label;
  els.busyStatus.classList.remove("hidden");
  try {
    // Let the status paint before calling the synchronous analysis engine.
    await new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve, 0)));
    await work();
  } catch (error) {
    showOperationStatus(label + "失败 · " + (error.message || String(error)));
  } finally {
    state.busy = false;
    els.dropZone.setAttribute("aria-busy", "false");
    els.busyStatus.classList.add("hidden");
  }
}

function formatPhysical(dbuVal) {
  const uu = micronsPerDbu();
  const um = dbuVal * uu;
  if (Math.abs(um) > 0 && Math.abs(um) < 0.05) {
    return `${(um * 1000).toFixed(1)} nm`;
  }
  return `${um.toFixed(3)} µm`;
}

function fitToView(animate = false) {
  const bb = computeVisibleBBox();
  const rect = els.canvas.getBoundingClientRect();
  const w = Math.max(100, rect.width);
  const h = Math.max(100, rect.height);
  if (!bb) {
    state.cam = { x: 0, y: 0, scale: 0.1 };
    state.cam3d = { ...state.cam3d, panX: 0, panY: 0, scale: 0.1 };
    scheduleRender();
    return;
  }
  const dx = Math.max(100, bb.max_x - bb.min_x);
  const dy = Math.max(100, bb.max_y - bb.min_y);
  const target = {
    x: 0.5 * (bb.min_x + bb.max_x),
    y: 0.5 * (bb.min_y + bb.max_y),
    scale: Math.min((w * 0.78) / dx, (h * 0.76) / dy),
  };
  const isoSpan = Math.max(dx, dy) * 1.45;
  state.cam3d.scale = Math.min(w, h) * 0.62 / isoSpan;
  state.cam3d.panX = 0;
  state.cam3d.panY = 0;
  if (animate) {
    state.anim = { type: "fly", t0: performance.now(), dur: 260, cam0: { ...state.cam }, cam1: target };
  } else {
    state.cam = target;
  }
  scheduleRender();
}

function computeVisibleBBox() {
  if (state.flatData && state.flatData.bbox) return state.flatData.bbox;
  const cell = state.lib?.cells[state.selectedCellIdx];
  if (!cell) return null;
  let bb = null;
  for (const el of cell.elements) {
    const pts = el.points || (el.origin ? [el.origin] : []);
    for (const pt of pts) {
      if (!bb) bb = { min_x: pt[0], min_y: pt[1], max_x: pt[0], max_y: pt[1] };
      else {
        bb.min_x = Math.min(bb.min_x, pt[0]);
        bb.min_y = Math.min(bb.min_y, pt[1]);
        bb.max_x = Math.max(bb.max_x, pt[0]);
        bb.max_y = Math.max(bb.max_y, pt[1]);
      }
    }
  }
  return bb;
}

function clearDrcHighlight() {
  state.highlightBBox = null;
  state.drcFocus = null;
  state.selectedIssueKey = null;
  els.drcFloatBar.classList.add("hidden");
  renderAuditAndDrc();
  scheduleRender();
}

function flyToBBox(bb, label, drcDetails = null) {
  if (!bb) return;
  if (state.viewMode === "25d") {
    setViewMode("2d");
  }
  const rect = els.canvas.getBoundingClientRect();
  const w = Math.max(120, rect.width);
  const h = Math.max(120, rect.height);
  const uu = micronsPerDbu();
  const minContextDbu = 1.8 / Math.max(1e-6, uu);
  const boxSpan = Math.max(bb.max_x - bb.min_x, bb.max_y - bb.min_y);
  const span = Math.max(boxSpan * 5.5, minContextDbu);
  const target = {
    x: 0.5 * (bb.min_x + bb.max_x),
    y: 0.5 * (bb.min_y + bb.max_y),
    scale: Math.min((w * 0.70) / span, (h * 0.70) / span),
  };
  if (drcDetails) {
    state.drcFocus = drcDetails;
    els.drcFloatTag.textContent = drcDetails.ruleName;
    els.drcFloatMsg.textContent = `${drcDetails.loc} · ${drcDetails.msg}`;
    els.drcFloatBar.classList.remove("hidden");
    state.highlightBBox = { bbox: bb, label, untilMs: Infinity, persistent: true };
  } else {
    state.drcFocus = null;
    els.drcFloatBar.classList.add("hidden");
    state.highlightBBox = { bbox: bb, label, untilMs: performance.now() + 2600, persistent: false };
  }
  state.anim = { type: "fly", t0: performance.now(), dur: 280, cam0: { ...state.cam }, cam1: target };
  scheduleRender();
}

function polygonAreaDbu2(pts) {
  if (pts.length < 3) return 0;
  const [x0, y0] = pts[0];
  let sum = 0;
  for (let i = 1; i + 1 < pts.length; i++) {
    const [ax, ay] = pts[i];
    const [bx, by] = pts[i + 1];
    sum += (ax - x0) * (by - y0) - (bx - x0) * (ay - y0);
  }
  return Math.abs(sum) / 2;
}

function pointInPoly(x, y, pts) {
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const xi = pts[i][0], yi = pts[i][1];
    const xj = pts[j][0], yj = pts[j][1];
    const intersect = (yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function pickPolygonAt(wx, wy) {
  const polys = state.flatData ? state.flatData.polygons : [];
  let bestIdx = -1;
  let bestZ = -Infinity;
  for (let i = 0; i < polys.length; i++) {
    const p = polys[i];
    if (state.hiddenLayers.has(layerKey(p.layer, p.datatype))) continue;
    if (pointInPoly(wx, wy, p.points)) {
      const z = getLayerMeta(p.layer, p.datatype).z;
      if (z >= bestZ) {
        bestZ = z;
        bestIdx = i;
      }
    }
  }
  return bestIdx;
}

function showPolygonCard(idx) {
  state.selectedPolyIdx = idx;
  if (idx < 0 || !state.flatData || !state.flatData.polygons[idx]) {
    els.polyCard.classList.add("hidden");
    return;
  }
  const p = state.flatData.polygons[idx];
  const meta = getLayerMeta(p.layer, p.datatype);
  const uu = micronsPerDbu();
  const areaDbu = polygonAreaDbu2(p.points);
  const areaUm = areaDbu * uu * uu;
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const pt of p.points) {
    if (pt[0] < minX) minX = pt[0];
    if (pt[1] < minY) minY = pt[1];
    if (pt[0] > maxX) maxX = pt[0];
    if (pt[1] > maxY) maxY = pt[1];
  }
  els.icTitle.textContent = `${meta.name} (${p.layer}:${p.datatype})`;
  const fields = [
    ["来源单元", p.source_cell],
    ["顶点数", p.points.length],
    ["面积", `${areaUm.toFixed(4)} µm²`],
    ["宽 × 高", `${formatPhysical(maxX - minX)} × ${formatPhysical(maxY - minY)}`],
    ["包围盒", `[${Math.round(minX)},${Math.round(minY)}]–[${Math.round(maxX)},${Math.round(maxY)}]`],
  ];
  els.icBody.replaceChildren(...fields.flatMap(([label, value]) => [
    textElement("span", "ic-k", label),
    textElement("span", "ic-v", value),
  ]));
  const netId = state.netlist && state.netlist.poly_to_net ? state.netlist.poly_to_net[idx] : -1;
  if (netId >= 0 && state.netlist.nets[netId]) {
    const net = state.netlist.nets[netId];
    els.icNetName.textContent = `Net: ${net.name}`;
    els.icActions.classList.remove("hidden");
  } else {
    els.icActions.classList.add("hidden");
  }
  els.polyCard.classList.remove("hidden");
}

function setTracedNet(netId) {
  if (netId < 0 || !state.netlist || !state.netlist.nets[netId]) {
    state.tracedNetId = -1;
    state.tracedPolySet = new Set();
    els.tracePill.classList.add("hidden");
  } else {
    const net = state.netlist.nets[netId];
    state.tracedNetId = netId;
    state.tracedPolySet = new Set(net.poly_indices);
    els.tracePillTxt.textContent = `Net Trace: ${net.name} · ${net.layers.length} 层 · ${net.via_count} 过孔`;
    els.tracePill.classList.remove("hidden");
  }
  renderNetsAndMos();
  scheduleRender();
}

function setMosOverlay(on) {
  state.showMosOverlay = Boolean(on);
  els.cbMosOverlay.checked = state.showMosOverlay;
  els.mosLayerToggle.classList.toggle("selected", state.showMosOverlay);
  els.btnToggleMosPanel.classList.toggle("active", state.showMosOverlay);
  scheduleRender();
}

function findSnapVertex(sx, sy, w, h) {
  if (!state.flatData) return null;
  const maxR2 = 12 * 12;
  let best = null;
  let bestD2 = maxR2;
  for (const p of state.flatData.polygons) {
    if (state.hiddenLayers.has(layerKey(p.layer, p.datatype))) continue;
    for (const pt of p.points) {
      const [vx, vy] = worldToScreen(pt[0], pt[1], w, h);
      const d2 = (vx - sx) * (vx - sx) + (vy - sy) * (vy - sy);
      if (d2 < bestD2) {
        bestD2 = d2;
        best = { x: pt[0], y: pt[1] };
      }
    }
  }
  return best;
}

// Rendering scheduler
let rafId = 0;
function scheduleRender() {
  if (rafId) return;
  rafId = requestAnimationFrame(() => {
    rafId = 0;
    renderFrame();
  });
}

function updateAnimations() {
  const now = performance.now();
  let keepGoing = false;
  if (state.anim) {
    const t = Math.min(1, (now - state.anim.t0) / state.anim.dur);
    const ease = 1 - Math.pow(1 - t, 3);
    if (state.anim.type === "fly") {
      const { cam0, cam1 } = state.anim;
      state.cam.x = cam0.x + (cam1.x - cam0.x) * ease;
      state.cam.y = cam0.y + (cam1.y - cam0.y) * ease;
      state.cam.scale = cam0.scale + (cam1.scale - cam0.scale) * ease;
    } else if (state.anim.type === "25d") {
      state.stackProgress = state.anim.from + (state.anim.to - state.anim.from) * ease;
    }
    if (t >= 1) state.anim = null;
    else keepGoing = true;
  }
  if (state.highlightBBox) {
    if (state.highlightBBox.persistent || now < state.highlightBBox.untilMs) {
      keepGoing = true;
    } else {
      state.highlightBBox = null;
    }
  }
  if (keepGoing) scheduleRender();
}

function drawGrid2D(ctx, w, h) {
  const cs = getComputedStyle(els.root);
  const cMinor = cs.getPropertyValue("--grid-minor").trim();
  const cMajor = cs.getPropertyValue("--grid-major").trim();
  const cAxis = cs.getPropertyValue("--grid-axis").trim();
  const minWorldPx = 28;
  const rawStep = minWorldPx / state.cam.scale;
  const pow = Math.pow(10, Math.floor(Math.log10(Math.max(1e-6, rawStep))));
  let step = pow;
  if (rawStep / pow > 5) step = pow * 10;
  else if (rawStep / pow > 2) step = pow * 5;
  else if (rawStep / pow > 1) step = pow * 2;

  const tl = screenToWorld(0, 0, w, h);
  const br = screenToWorld(w, h, w, h);
  const x0 = Math.floor(tl.x / step) * step;
  const x1 = Math.ceil(br.x / step) * step;
  const y0 = Math.floor(br.y / step) * step;
  const y1 = Math.ceil(tl.y / step) * step;

  ctx.lineWidth = 1;
  let k = 0;
  for (let x = x0; x <= x1 && k < 220; x += step, k++) {
    const [sx] = worldToScreen(x, 0, w, h);
    const rx = Math.round(sx) + 0.5;
    const idx = Math.round(x / step);
    ctx.strokeStyle = idx === 0 ? cAxis : idx % 5 === 0 ? cMajor : cMinor;
    ctx.beginPath();
    ctx.moveTo(rx, 0);
    ctx.lineTo(rx, h);
    ctx.stroke();
  }
  k = 0;
  for (let y = y0; y <= y1 && k < 220; y += step, k++) {
    const [, sy] = worldToScreen(0, y, w, h);
    const ry = Math.round(sy) + 0.5;
    const idx = Math.round(y / step);
    ctx.strokeStyle = idx === 0 ? cAxis : idx % 5 === 0 ? cMajor : cMinor;
    ctx.beginPath();
    ctx.moveTo(0, ry);
    ctx.lineTo(w, ry);
    ctx.stroke();
  }
}

function drawPolygonPath2D(ctx, pts, w, h) {
  ctx.beginPath();
  for (let i = 0; i < pts.length; i++) {
    const [sx, sy] = worldToScreen(pts[i][0], pts[i][1], w, h);
    if (i === 0) ctx.moveTo(sx, sy);
    else ctx.lineTo(sx, sy);
  }
  ctx.closePath();
}

function cmpTileHeat(ratio) {
  if (ratio < 0.20) {
    return {
      zone: "low",
      fill: `rgba(6, 182, 212, ${(0.14 + ratio * 0.45).toFixed(3)})`,
      border: "#06B6D4",
    };
  }
  if (ratio <= 0.75) {
    const norm = (ratio - 0.20) / 0.55;
    return {
      zone: "ok",
      fill: `rgba(34, 197, 94, ${(0.18 + norm * 0.24).toFixed(3)})`,
      border: "#22C55E",
    };
  }
  const over = Math.min(1, (ratio - 0.75) / 0.25);
  return {
    zone: "high",
    fill: `rgba(249, 115, 22, ${(0.28 + over * 0.34).toFixed(3)})`,
    border: "#F97316",
  };
}

function draw2DOrCmp(ctx, w, h) {
  drawGrid2D(ctx, w, h);
  const polys = state.flatData ? state.flatData.polygons : [];
  const sortedIndices = polys.map((_, i) => i).sort((a, b) => {
    const za = getLayerMeta(polys[a].layer, polys[a].datatype).z;
    const zb = getLayerMeta(polys[b].layer, polys[b].datatype).z;
    return za - zb;
  });

  const isCmp = state.viewMode === "cmp";
  const tracing = state.tracedNetId >= 0;
  const cmpKey = state.cmpLayer ? layerKey(state.cmpLayer[0], state.cmpLayer[1]) : "";
  const traceStroke = state.theme === "light" ? "#0284C7" : "#22D3EE";

  for (const idx of sortedIndices) {
    const p = polys[idx];
    const lkey = layerKey(p.layer, p.datatype);
    if (state.hiddenLayers.has(lkey) || p.points.length < 3) continue;
    const inTrace = tracing && state.tracedPolySet.has(idx);
    if (tracing && inTrace) continue; // draw traced polygons crisply on top after dimmed pass

    ctx.save();
    if (tracing) {
      ctx.globalAlpha = 0.18;
    } else if (isCmp) {
      ctx.globalAlpha = lkey === cmpKey ? 0.78 : 0.16;
    }
    const { pat, meta } = getCanvasPattern(ctx, p.layer, p.datatype);
    drawPolygonPath2D(ctx, p.points, w, h);
    ctx.fillStyle = pat || hexToRgba(meta.color, state.fillAlpha);
    ctx.fill();
    ctx.strokeStyle = meta.color;
    ctx.lineWidth = idx === state.selectedPolyIdx ? 2.2 : 1.05;
    ctx.stroke();
    if (idx === state.selectedPolyIdx) {
      ctx.fillStyle = hexToRgba("#F59E0B", 0.25);
      ctx.fill();
    }
    ctx.restore();
  }

  // Traced net overlay pass in 2D
  if (tracing) {
    for (const idx of sortedIndices) {
      if (!state.tracedPolySet.has(idx)) continue;
      const p = polys[idx];
      if (state.hiddenLayers.has(layerKey(p.layer, p.datatype)) || p.points.length < 3) continue;
      const meta = getLayerMeta(p.layer, p.datatype);
      ctx.save();
      drawPolygonPath2D(ctx, p.points, w, h);
      ctx.fillStyle = hexToRgba(meta.color, 0.56);
      ctx.fill();
      ctx.strokeStyle = traceStroke;
      ctx.lineWidth = 2.4;
      ctx.stroke();
      ctx.restore();
    }
  }

  // Derived MOS channel overlay (Active ∩ Poly)
  if (state.showMosOverlay && state.mos && state.mos.gates) {
    ctx.save();
    const mosColor = state.theme === "light" ? "#DB2777" : "#EC4899";
    ctx.font = "700 10px ui-monospace, Consolas, monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (const g of state.mos.gates) {
      if (g.points.length < 3) continue;
      drawPolygonPath2D(ctx, g.points, w, h);
      ctx.fillStyle = "rgba(236, 72, 153, 0.36)";
      ctx.fill();
      ctx.strokeStyle = mosColor;
      ctx.lineWidth = 2.0;
      ctx.stroke();
      const [gx0, gy0] = worldToScreen(g.bbox.min_x, g.bbox.max_y, w, h);
      const [gx1, gy1] = worldToScreen(g.bbox.max_x, g.bbox.min_y, w, h);
      if (Math.abs(gx1 - gx0) >= 24 && Math.abs(gy1 - gy0) >= 16) {
        const tag = `${g.kind[0]} ${g.w_over_l.toFixed(1)}`;
        const mx = 0.5 * (gx0 + gx1);
        const my = 0.5 * (gy0 + gy1);
        ctx.fillStyle = state.theme === "light" ? "rgba(255,255,255,0.9)" : "rgba(11,15,20,0.88)";
        ctx.fillRect(mx - 18, my - 7, 36, 14);
        ctx.fillStyle = mosColor;
        ctx.fillText(tag, mx, my);
      }
    }
    ctx.restore();
  }

  // Hierarchy instance bounding boxes when Flattened overlay is toggled off
  if (!state.flattenOn && state.lib?.cells[state.selectedCellIdx]) {
    const cell = state.lib.cells[state.selectedCellIdx];
    ctx.save();
    ctx.setLineDash([5, 4]);
    ctx.strokeStyle = "#F59E0B";
    ctx.lineWidth = 1.2;
    ctx.font = "600 11px ui-monospace, Consolas, monospace";
    for (const el of cell.elements) {
      if (el.kind === "sref" || el.kind === "aref") {
        const [sx, sy] = worldToScreen(el.origin[0], el.origin[1], w, h);
        ctx.beginPath();
        ctx.moveTo(sx - 6, sy);
        ctx.lineTo(sx + 6, sy);
        ctx.moveTo(sx, sy - 6);
        ctx.lineTo(sx, sy + 6);
        ctx.stroke();
        ctx.fillStyle = "#F59E0B";
        const tag = el.kind === "aref" ? `${el.sname}[${el.cols}×${el.rows}]` : el.sname;
        ctx.fillText(tag, sx + 8, sy - 6);
      }
    }
    ctx.restore();
  }

  // Text Labels (sorted priority so top-level ports stay visible and overlapping micro-labels skip cleanly on narrow zoom)
  if (state.flatData && state.flatData.texts.length) {
    ctx.save();
    ctx.font = "600 9.5px ui-monospace, Consolas, monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const tracedLabels = tracing && state.netlist.nets[state.tracedNetId]
      ? new Set(state.netlist.nets[state.tracedNetId].labels)
      : null;
    const orderedTexts = [...state.flatData.texts].sort((a, b) => {
      const pa = a.text === "IN" || a.text === "OUT" ? 1 : 0;
      const pb = b.text === "IN" || b.text === "OUT" ? 1 : 0;
      return pa - pb;
    });
    const placedBoxes = [];
    for (const tx of orderedTexts) {
      const isTracedLbl = tracedLabels ? tracedLabels.has(tx.text) : false;
      const [sx, sy] = worldToScreen(tx.x, tx.y, w, h);
      const tw = ctx.measureText(tx.text).width + 6;
      const bx0 = sx - tw * 0.5;
      const by0 = sy - 7;
      const bx1 = sx + tw * 0.5;
      const by1 = sy + 7;
      if (!isTracedLbl && (tx.text === "IN" || tx.text === "OUT")) {
        const collides = placedBoxes.some(
          (pb) => bx0 < pb[2] + 2 && bx1 + 2 > pb[0] && by0 < pb[3] + 2 && by1 + 2 > pb[1]
        );
        if (collides) continue;
      }
      placedBoxes.push([bx0, by0, bx1, by1]);
      ctx.globalAlpha = tracing && !isTracedLbl ? 0.28 : 1.0;
      ctx.fillStyle = state.theme === "light" ? "rgba(255,255,255,0.92)" : "rgba(11,15,20,0.9)";
      ctx.fillRect(bx0, by0, tw, 14);
      ctx.strokeStyle = isTracedLbl ? traceStroke : getLayerMeta(tx.layer, tx.texttype).color;
      ctx.lineWidth = isTracedLbl ? 1.5 : 0.9;
      ctx.strokeRect(bx0, by0, tw, 14);
      ctx.fillStyle = isTracedLbl ? traceStroke : state.theme === "light" ? "#111827" : "#F9FAFB";
      ctx.fillText(tx.text, sx, sy);
    }
    ctx.restore();
  }

  // Single-layer CMP 4x4 Tile Heatmap Overlay (strict 0.0% - 100.0%)
  if (isCmp && state.density && state.density.tiles) {
    ctx.save();
    ctx.font = "700 11.5px ui-monospace, Consolas, monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (const tile of state.density.tiles) {
      const bb = tile.bbox;
      const [x0, y0] = worldToScreen(bb.min_x, bb.max_y, w, h);
      const [x1, y1] = worldToScreen(bb.max_x, bb.min_y, w, h);
      const rx = Math.min(x0, x1);
      const ry = Math.min(y0, y1);
      const rw = Math.abs(x1 - x0);
      const rh = Math.abs(y1 - y0);
      const pct = Math.min(100, Math.max(0, tile.density_ratio * 100));
      const heat = cmpTileHeat(tile.density_ratio);
      const isHovered = state.hoveredCmpTile && state.hoveredCmpTile.col === tile.col && state.hoveredCmpTile.row === tile.row;
      ctx.fillStyle = heat.fill;
      ctx.fillRect(rx, ry, rw, rh);
      ctx.setLineDash(heat.zone === "high" ? [5, 3] : []);
      ctx.strokeStyle = isHovered ? "#22D3EE" : heat.border;
      ctx.lineWidth = isHovered ? 2.4 : 1.1;
      ctx.strokeRect(rx, ry, rw, rh);
      ctx.setLineDash([]);

      const label = `${pct.toFixed(1)}%`;
      const lx = rx + rw * 0.5;
      const ly = ry + rh * 0.5;
      ctx.fillStyle = state.theme === "light" ? "rgba(255,255,255,0.92)" : "rgba(11,15,20,0.90)";
      ctx.fillRect(lx - 26, ly - 10, 52, 20);
      ctx.strokeStyle = heat.border;
      ctx.lineWidth = 1.1;
      ctx.strokeRect(lx - 26, ly - 10, 52, 20);
      ctx.fillStyle = state.theme === "light" ? "#030712" : "#F9FAFB";
      ctx.fillText(label, lx, ly);
    }
    ctx.restore();
  }

  // Rulers
  drawRulers(ctx, w, h);

  // Fly-to violation highlight + industrial crosshair guide lines
  if (state.highlightBBox) {
    const { bbox, label, untilMs, persistent } = state.highlightBBox;
    const now = performance.now();
    const pulse = persistent ? 0.65 + 0.35 * Math.sin(now * 0.008) : 0.5 + 0.5 * Math.sin((untilMs - now) * 0.014);
    const [x0, y0] = worldToScreen(bbox.min_x, bbox.max_y, w, h);
    const [x1, y1] = worldToScreen(bbox.max_x, bbox.min_y, w, h);
    const rx = Math.min(x0, x1) - 4;
    const ry = Math.min(y0, y1) - 4;
    const rw = Math.max(12, Math.abs(x1 - x0) + 8);
    const rh = Math.max(12, Math.abs(y1 - y0) + 8);
    const cx = rx + rw * 0.5;
    const cy = ry + rh * 0.5;

    ctx.save();
    if (persistent) {
      // Restrained dashed crosshair guide lines pointing to the violation box
      ctx.setLineDash([6, 4]);
      ctx.strokeStyle = "rgba(239, 68, 68, 0.55)";
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(0, cy);
      ctx.lineTo(rx - 4, cy);
      ctx.moveTo(rx + rw + 4, cy);
      ctx.lineTo(w, cy);
      ctx.moveTo(cx, 0);
      ctx.lineTo(cx, ry - 4);
      ctx.moveTo(cx, ry + rh + 4);
      ctx.lineTo(cx, h);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.fillStyle = `rgba(239, 68, 68, ${(0.12 + pulse * 0.14).toFixed(3)})`;
    ctx.fillRect(rx, ry, rw, rh);
    ctx.strokeStyle = "#EF4444";
    ctx.lineWidth = 2.2;
    ctx.strokeRect(rx, ry, rw, rh);
    if (label) {
      ctx.font = "700 11px ui-monospace, Consolas, monospace";
      const lw = ctx.measureText(label).width + 10;
      const ly = ry - 22 < 46 ? ry + rh + 4 : ry - 22;
      ctx.fillStyle = "#EF4444";
      ctx.fillRect(rx, ly, lw, 18);
      ctx.fillStyle = "#FFFFFF";
      ctx.fillText(label, rx + 5, ly + 13);
    }
    ctx.restore();
  }
}

function drawRulers(ctx, w, h) {
  const all = [...state.rulers];
  if (state.rulerDraft) all.push(state.rulerDraft);
  if (state.snapPoint && state.tool === "ruler") {
    const [sx, sy] = worldToScreen(state.snapPoint.x, state.snapPoint.y, w, h);
    ctx.save();
    ctx.strokeStyle = "#22D3EE";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(sx - 5, sy - 5, 10, 10);
    ctx.restore();
  }
  if (!all.length) return;
  ctx.save();
  ctx.font = "600 11px ui-monospace, Consolas, monospace";
  for (const r of all) {
    const [x1, y1] = worldToScreen(r.x1, r.y1, w, h);
    const [x2, y2] = worldToScreen(r.x2, r.y2, w, h);
    const [cx, cy] = worldToScreen(r.x2, r.y1, w, h);
    ctx.setLineDash([4, 3]);
    ctx.strokeStyle = "rgba(34, 211, 238, 0.5)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(cx, cy);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = "#22D3EE";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.fillStyle = "#22D3EE";
    ctx.beginPath();
    ctx.arc(x1, y1, 3.5, 0, Math.PI * 2);
    ctx.arc(x2, y2, 3.5, 0, Math.PI * 2);
    ctx.fill();
    const dx = Math.abs(r.x2 - r.x1);
    const dy = Math.abs(r.y2 - r.y1);
    const dist = Math.hypot(dx, dy);
    const txt = `ΔX ${formatPhysical(dx)} | ΔY ${formatPhysical(dy)} | D ${formatPhysical(dist)} (${Math.round(dist)} DBU)`;
    const tw = ctx.measureText(txt).width + 12;
    const mx = 0.5 * (x1 + x2);
    const my = 0.5 * (y1 + y2) - 16;
    ctx.fillStyle = state.theme === "light" ? "#111827" : "#080B0F";
    ctx.fillRect(mx - tw * 0.5, my - 10, tw, 20);
    ctx.strokeStyle = "#22D3EE";
    ctx.lineWidth = 1;
    ctx.strokeRect(mx - tw * 0.5, my - 10, tw, 20);
    ctx.fillStyle = "#22D3EE";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(txt, mx, my);
  }
  ctx.restore();
}

// 2.5D Isometric Exploded Process Stack (pure Canvas 2D)
function project3D(x, y, z, cx, cy, w, h) {
  const dx = x - cx;
  const dy = y - cy;
  const cosY = Math.cos(state.cam3d.yaw);
  const sinY = Math.sin(state.cam3d.yaw);
  const cosP = Math.cos(state.cam3d.pitch);
  const sinP = Math.sin(state.cam3d.pitch);
  const rx = dx * cosY - dy * sinY;
  const ry = dx * sinY + dy * cosY;
  const sx = w * 0.5 + state.cam3d.panX + rx * state.cam3d.scale;
  const sy = h * 0.54 + state.cam3d.panY - (ry * sinP + z * cosP) * state.cam3d.scale;
  const depth = ry * cosP - z * sinP;
  return { x: sx, y: sy, depth };
}

function draw25DStack(ctx, w, h) {
  const polys = state.flatData ? state.flatData.polygons : [];
  const bb = computeVisibleBBox() || { min_x: 0, min_y: 0, max_x: 1000, max_y: 1000 };
  const cx = 0.5 * (bb.min_x + bb.max_x);
  const cy = 0.5 * (bb.min_y + bb.max_y);
  const span = Math.max(600, bb.max_x - bb.min_x, bb.max_y - bb.min_y);
  const zUnit = span * 0.34 * state.zExplode * state.stackProgress;

  const cs = getComputedStyle(els.root);
  const subTop = cs.getPropertyValue("--substrate-top").trim();
  const subSide = cs.getPropertyValue("--substrate-side").trim();
  const subStroke = cs.getPropertyValue("--substrate-stroke").trim();
  const tracing = state.tracedNetId >= 0;
  const traceGlow = state.theme === "light" ? "#0284C7" : "#22D3EE";

  const padSub = span * 0.06;
  const sx0 = bb.min_x - padSub;
  const sy0 = bb.min_y - padSub;
  const sx1 = bb.max_x + padSub;
  const sy1 = bb.max_y + padSub;
  const subPts = [[sx0, sy0], [sx1, sy0], [sx1, sy1], [sx0, sy1]];

  const items = [{
    pts: subPts,
    z0: -span * 0.04 * state.stackProgress,
    z1: 0,
    color: subStroke,
    topFill: subTop,
    sideFill: subSide,
    isVia: false,
    isSubstrate: true,
    inTrace: false,
    layer: 0,
    zOrder: -1,
    alpha: 1.0,
  }];

  for (let idx = 0; idx < polys.length; idx++) {
    const p = polys[idx];
    if (state.hiddenLayers.has(layerKey(p.layer, p.datatype)) || p.points.length < 3) continue;
    const meta = getLayerMeta(p.layer, p.datatype);
    const inTrace = tracing && state.tracedPolySet.has(idx);
    const z0 = meta.z * zUnit;
    const z1 = z0 + Math.max(span * 0.012, meta.h * zUnit);
    items.push({
      pts: p.points,
      z0,
      z1,
      color: inTrace ? traceGlow : meta.color,
      topFill: hexToRgba(meta.color, inTrace ? 0.92 : meta.via ? 0.82 : Math.min(0.85, state.fillAlpha + 0.18)),
      sideFill: hexToRgba(inTrace && meta.via ? traceGlow : meta.color, inTrace ? 0.72 : meta.via ? 0.52 : Math.min(0.65, state.fillAlpha + 0.06)),
      isVia: meta.via,
      isSubstrate: false,
      inTrace,
      layer: p.layer,
      zOrder: meta.z + (inTrace ? 0.002 : 0),
      alpha: tracing ? (inTrace ? 1.0 : 0.14) : 1.0,
    });
  }

  if (state.showMosOverlay && state.mos && state.mos.gates) {
    for (const g of state.mos.gates) {
      if (g.points.length < 3) continue;
      const z0 = 0.44 * zUnit;
      const z1 = z0 + Math.max(span * 0.01, 0.04 * zUnit);
      items.push({
        pts: g.points,
        z0,
        z1,
        color: "#EC4899",
        topFill: "rgba(236, 72, 153, 0.82)",
        sideFill: "rgba(236, 72, 153, 0.55)",
        isVia: false,
        isSubstrate: false,
        inTrace: false,
        layer: 0,
        zOrder: 0.44,
        alpha: 1.0,
      });
    }
  }

  for (const it of items) {
    let px = 0, py = 0;
    for (const pt of it.pts) px += pt[0], py += pt[1];
    px /= it.pts.length;
    py /= it.pts.length;
    it.depth = project3D(px, py, 0.5 * (it.z0 + it.z1), cx, cy, w, h).depth;
  }
  items.sort((a, b) => (a.zOrder !== b.zOrder ? a.zOrder - b.zOrder : b.depth - a.depth));

  for (const it of items) {
    const pts = it.pts;
    const bot = pts.map((pt) => project3D(pt[0], pt[1], it.z0, cx, cy, w, h));
    const top = pts.map((pt) => project3D(pt[0], pt[1], it.z1, cx, cy, w, h));

    ctx.save();
    ctx.globalAlpha = it.alpha;

    if (Math.abs(top[0].y - bot[0].y) > 1.2) {
      const walls = [];
      for (let i = 0; i + 1 < pts.length; i++) {
        walls.push({ i, wd: 0.5 * (top[i].depth + top[i + 1].depth) });
      }
      if (pts[0][0] !== pts[pts.length - 1][0] || pts[0][1] !== pts[pts.length - 1][1]) {
        walls.push({ i: pts.length - 1, wd: 0.5 * (top[pts.length - 1].depth + top[0].depth) });
      }
      walls.sort((a, b) => b.wd - a.wd);
      ctx.fillStyle = it.sideFill;
      ctx.strokeStyle = it.inTrace ? traceGlow : hexToRgba(it.color, 0.72);
      ctx.lineWidth = it.inTrace && it.isVia ? 1.5 : 0.7;
      for (const wall of walls) {
        const i0 = wall.i;
        const i1 = (i0 + 1) % pts.length;
        ctx.beginPath();
        ctx.moveTo(bot[i0].x, bot[i0].y);
        ctx.lineTo(bot[i1].x, bot[i1].y);
        ctx.lineTo(top[i1].x, top[i1].y);
        ctx.lineTo(top[i0].x, top[i0].y);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
    }

    // Top face
    ctx.beginPath();
    for (let i = 0; i < top.length; i++) {
      if (i === 0) ctx.moveTo(top[i].x, top[i].y);
      else ctx.lineTo(top[i].x, top[i].y);
    }
    ctx.closePath();
    ctx.fillStyle = it.topFill;
    ctx.fill();
    ctx.strokeStyle = it.color;
    ctx.lineWidth = it.inTrace ? 2.0 : 1.05;
    ctx.stroke();

    // Restrained Si Substrate isometric grid + label on z = 0 surface
    if (it.isSubstrate) {
      ctx.strokeStyle = state.theme === "light" ? "rgba(2, 132, 199, 0.16)" : "rgba(56, 189, 248, 0.14)";
      ctx.lineWidth = 0.75;
      const steps = 8;
      for (let g = 1; g < steps; g++) {
        const gx = sx0 + ((sx1 - sx0) * g) / steps;
        const gy = sy0 + ((sy1 - sy0) * g) / steps;
        const a0 = project3D(gx, sy0, 0, cx, cy, w, h);
        const a1 = project3D(gx, sy1, 0, cx, cy, w, h);
        ctx.beginPath();
        ctx.moveTo(a0.x, a0.y);
        ctx.lineTo(a1.x, a1.y);
        ctx.stroke();
        const b0 = project3D(sx0, gy, 0, cx, cy, w, h);
        const b1 = project3D(sx1, gy, 0, cx, cy, w, h);
        ctx.beginPath();
        ctx.moveTo(b0.x, b0.y);
        ctx.lineTo(b1.x, b1.y);
        ctx.stroke();
      }
      const lblP = project3D(sx0 + (sx1 - sx0) * 0.08, sy0 + (sy1 - sy0) * 0.06, 0, cx, cy, w, h);
      ctx.font = "600 10.5px ui-monospace, Consolas, monospace";
      ctx.fillStyle = state.theme === "light" ? "rgba(15, 23, 42, 0.55)" : "rgba(148, 163, 184, 0.65)";
      ctx.fillText("Si Substrate", lblP.x, lblP.y + 12);
    }

    ctx.restore();
  }

  // Right-edge compact Z-Layer stack legend in 2.5D mode
  const presentLayers = [...new Set(items.filter((i) => i.layer > 0).map((i) => i.layer))].sort(
    (a, b) => getLayerMeta(b, 0).z - getLayerMeta(a, 0).z
  );
  if (presentLayers.length) {
    ctx.save();
    ctx.font = "600 10.5px ui-monospace, Consolas, monospace";
    const x0 = w - 134;
    let y0 = 54;
    for (const l of presentLayers) {
      const m = getLayerMeta(l, 0);
      ctx.fillStyle = state.theme === "light" ? "rgba(255,255,255,0.88)" : "rgba(17,22,29,0.86)";
      ctx.fillRect(x0, y0, 122, 20);
      ctx.strokeStyle = m.color;
      ctx.lineWidth = 1;
      ctx.strokeRect(x0, y0, 122, 20);
      ctx.fillStyle = m.color;
      ctx.fillRect(x0 + 5, y0 + 5, 10, 10);
      ctx.fillStyle = state.theme === "light" ? "#111827" : "#E5E7EB";
      ctx.textBaseline = "middle";
      ctx.fillText(`L${l} ${m.name}`, x0 + 20, y0 + 10);
      y0 += 23;
    }
    ctx.restore();
  }
}

function updateScaleBar() {
  const targetPx = 76;
  const uu = micronsPerDbu();
  const activeScale = state.viewMode === "25d" ? state.cam3d.scale : state.cam.scale;
  const rawUm = (targetPx / Math.max(1e-6, activeScale)) * uu;
  const pow = Math.pow(10, Math.floor(Math.log10(Math.max(1e-6, rawUm))));
  let nice = pow;
  if (rawUm / pow > 5) nice = pow * 5;
  else if (rawUm / pow > 2) nice = pow * 2;
  const barPx = Math.max(24, Math.min(130, (nice / uu) * activeScale));
  els.scaleBar.style.width = `${Math.round(barPx)}px`;
  els.scaleLabel.textContent = nice < 0.05 ? `${Math.round(nice * 1000)} nm` : `${nice} µm`;
}

function renderFrame() {
  updateAnimations();
  const rect = els.canvas.getBoundingClientRect();
  const w = Math.max(1, Math.floor(rect.width));
  const h = Math.max(1, Math.floor(rect.height));
  const dpr = window.devicePixelRatio || 1;
  if (els.canvas.width !== Math.floor(w * dpr) || els.canvas.height !== Math.floor(h * dpr)) {
    els.canvas.width = Math.floor(w * dpr);
    els.canvas.height = Math.floor(h * dpr);
  }
  const ctx = els.canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  if (state.viewMode === "25d" || (state.anim && state.anim.type === "25d")) {
    draw25DStack(ctx, w, h);
  } else {
    draw2DOrCmp(ctx, w, h);
  }
  updateScaleBar();
}

// UI Population
function renderLayers() {
  els.layerList.innerHTML = "";
  if (!state.density) return;
  for (const l of state.density.layers) {
    const key = layerKey(l.layer, l.datatype);
    const meta = getLayerMeta(l.layer, l.datatype);
    const row = document.createElement("div");
    row.className = "layer-row";
    if (state.hiddenLayers.has(key)) row.classList.add("dimmed");
    if (state.activeLayerKey === key) row.classList.add("selected");

    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.checked = !state.hiddenLayers.has(key);
    cb.addEventListener("click", (e) => e.stopPropagation());
    cb.addEventListener("change", () => {
      if (cb.checked) state.hiddenLayers.delete(key);
      else state.hiddenLayers.add(key);
      renderLayers();
      scheduleRender();
    });

    const sw = document.createElement("canvas");
    sw.className = "layer-swatch";
    sw.width = 22;
    sw.height = 14;
    const sg = sw.getContext("2d");
    const pat = sg.createPattern(getStippleCanvas(meta.color, meta.hatch, state.fillAlpha), "repeat");
    sg.fillStyle = pat;
    sg.fillRect(0, 0, 22, 14);
    sg.strokeStyle = meta.color;
    sg.lineWidth = 1.5;
    sg.strokeRect(0.5, 0.5, 21, 13);

    const textBox = document.createElement("div");
    textBox.className = "layer-meta";
    textBox.innerHTML = `
      <span class="layer-name">${meta.name}</span>
      <span class="layer-ld mono">L${l.layer}:D${l.datatype} · ${l.area_um2.toFixed(2)} µm²</span>
    `;

    const cnt = document.createElement("span");
    cnt.className = "layer-cnt mono";
    cnt.textContent = `${l.polygon_count}`;

    row.append(cb, sw, textBox, cnt);
    row.addEventListener("click", () => {
      state.activeLayerKey = state.activeLayerKey === key ? null : key;
      renderLayers();
    });
    els.layerList.appendChild(row);
  }
}

function buildHierarchyNodes() {
  if (!state.lib) return [];
  const byName = new Map();
  state.lib.cells.forEach((c, idx) => byName.set(c.name, { cell: c, idx }));
  const cycleSet = new Set();
  for (const cyc of state.lib.dag.cycles || []) {
    for (const n of cyc) cycleSet.add(n);
  }

  const rows = [];
  const placed = new Set();
  const top = new Set(state.lib.top_cells);
  const roots = [...state.lib.top_cells, ...byName.keys()];
  for (const root of roots) {
    const pending = [{ name: root, depth: 0 }];
    while (pending.length) {
      const { name, depth } = pending.pop();
      const entry = byName.get(name);
      if (!entry) {
        rows.push({ name, idx: -1, depth, top: false, defect: "MISSING" });
        continue;
      }
      if (placed.has(name)) continue;
      placed.add(name);
      rows.push({ name, idx: entry.idx, depth, top: top.has(name), defect: cycleSet.has(name) ? "CYCLE" : "" });
      if (depth >= 6) continue;
      const children = new Set();
      for (const el of entry.cell.elements) {
        if (el.kind === "sref" || el.kind === "aref") children.add(el.sname);
      }
      for (const child of [...children].reverse()) pending.push({ name: child, depth: depth + 1 });
    }
  }
  return rows;
}

function renderCells() {
  els.cellList.innerHTML = "";
  els.cellCount.textContent = `${state.lib?.cells.length ?? 0}`;
  if (!state.lib) return;
  const nodes = buildHierarchyNodes();
  for (const nd of nodes) {
    const row = document.createElement("div");
    row.className = "tree-row" + (nd.idx === state.selectedCellIdx ? " active" : "");

    const left = document.createElement("div");
    left.className = "tree-label mono";
    for (let i = 0; i < nd.depth; i++) {
      const ind = document.createElement("span");
      ind.className = "tree-indent";
      ind.style.marginLeft = "8px";
      left.appendChild(ind);
    }
    const nameSpan = document.createElement("span");
    nameSpan.textContent = nd.depth > 0 ? `└ ${nd.name}` : nd.name;
    left.appendChild(nameSpan);

    const badge = document.createElement("span");
    if (nd.defect) {
      badge.className = "tree-badge defect mono";
      badge.textContent = nd.defect;
    } else if (nd.top) {
      badge.className = "tree-badge top mono";
      badge.textContent = "TOP";
    } else {
      badge.className = "tree-badge mono";
      const cell = state.lib.cells[nd.idx];
      badge.textContent = `${cell.elements.length} el`;
    }

    row.append(left, badge);
    if (nd.idx >= 0) {
      row.addEventListener("click", () => selectCell(nd.idx));
    }
    els.cellList.appendChild(row);
  }
}

function populateCmpSelectors() {
  const layers = state.density ? state.density.layers : [];
  const ordered = [];
  const seen = new Set();
  for (const [pl, pd] of CMP_LAYER_PRIORITY) {
    const hit = layers.find((l) => l.layer === pl && l.datatype === pd);
    if (hit) {
      ordered.push(hit);
      seen.add(layerKey(hit.layer, hit.datatype));
    }
  }
  for (const l of layers) {
    const k = layerKey(l.layer, l.datatype);
    if (!seen.has(k)) ordered.push(l);
  }

  const activeVal = state.cmpLayer ? `${state.cmpLayer[0]}:${state.cmpLayer[1]}` : "";
  for (const sel of [els.cmpLayerSelect, els.cmpLayerSelectFloat]) {
    sel.innerHTML = "";
    for (const l of ordered) {
      const meta = getLayerMeta(l.layer, l.datatype);
      const opt = document.createElement("option");
      opt.value = `${l.layer}:${l.datatype}`;
      opt.textContent = `${meta.name} (${l.layer}:${l.datatype})`;
      if (opt.value === activeVal) opt.selected = true;
      sel.appendChild(opt);
    }
    if (!ordered.length) {
      const opt = document.createElement("option");
      opt.value = "";
      opt.textContent = "无工艺层";
      sel.appendChild(opt);
    }
  }
}

function switchCmpLayer(layerNum, datatype) {
  void runBusy("正在计算 CMP", () => analyzeCmpLayer(layerNum, datatype));
}

function analyzeCmpLayer(layerNum, datatype) {
  if (!state.lib || !state.lib.cells.length) return;
  const res = engineJson(111, NO_INPUT, state.selectedCellIdx, layerNum, datatype);
  if (res.ok && res.density) {
    showOperationStatus();
    state.hoveredCmpTile = null;
    state.density = res.density;
    state.cmpLayer = [layerNum, datatype];
    renderStatsAndCmp();
    scheduleRender();
  } else {
    populateCmpSelectors();
    showOperationStatus(`CMP 分析失败 · ${res.error}`);
  }
}

function renderStatsAndCmp() {
  if (!state.density || !state.flatData) {
    els.chipAreaPill.textContent = "—";
    els.kpiStrip.replaceChildren();
    els.densityBars.replaceChildren();
    els.cmpMinimap.replaceChildren();
    els.cmpWindowBar.className = "cmp-window-bar mono";
    els.cmpWindowBar.textContent = "CMP 未分析";
    els.cmpRange.textContent = "—";
    els.cmpWindowBadgeFloat.textContent = "CMP 未分析";
    populateCmpSelectors();
    return;
  }
  const d = state.density;
  if (d.cmp_layer) state.cmpLayer = d.cmp_layer;
  const totalPolys = state.flatData.polygons.length;
  els.chipAreaPill.textContent = `${d.chip_area_um2.toFixed(2)} µm²`;

  const cmpLayerLabel = d.cmp_layer
    ? `${getLayerMeta(d.cmp_layer[0], d.cmp_layer[1]).name}`
    : "—";
  els.kpiStrip.innerHTML = `
    <div class="kpi-cell">
      <div class="kpi-label">芯片包围盒面积</div>
      <div class="kpi-val mono">${d.chip_area_um2.toFixed(2)} µm²</div>
    </div>
    <div class="kpi-cell">
      <div class="kpi-label">工艺层 / 图形数</div>
      <div class="kpi-val mono">${d.layers.length} / ${totalPolys}</div>
    </div>
    <div class="kpi-cell">
      <div class="kpi-label">${cmpLayerLabel} CMP</div>
      <div class="kpi-val mono">${(d.min_tile_density * 100).toFixed(1)}%–${(d.max_tile_density * 100).toFixed(1)}%</div>
    </div>
    <div class="kpi-cell">
      <div class="kpi-label">DBU 网格精度</div>
      <div class="kpi-val mono">${(state.lib.meters_per_dbu * 1e9).toFixed(2)} nm</div>
    </div>
  `;

  els.densityBars.innerHTML = "";
  for (const l of d.layers) {
    const meta = getLayerMeta(l.layer, l.datatype);
    const pct = Math.min(100, l.density_ratio * 100);
    const row = document.createElement("div");
    row.className = "d-row";
    row.innerHTML = `
      <div class="d-head">
        <span>${meta.name} <span class="muted-val mono">(${l.layer}:${l.datatype})</span></span>
        <span class="mono">${l.area_um2.toFixed(2)} µm² (${pct.toFixed(1)}%)</span>
      </div>
      <div class="d-track">
        <div class="d-fill" style="width:${pct.toFixed(1)}%;background:${meta.color}"></div>
      </div>
    `;
    els.densityBars.appendChild(row);
  }

  populateCmpSelectors();
  const minPct = (d.min_tile_density * 100).toFixed(1);
  const maxPct = (d.max_tile_density * 100).toFixed(1);
  els.cmpRange.textContent = `${minPct}%–${maxPct}%`;
  els.cmpWindowBadgeFloat.textContent = `${minPct}%–${maxPct}% · ${d.cmp_window_pass ? "20–75% PASS" : "单层去重"}`;
  els.cmpWindowBar.className = "cmp-window-bar mono " + (d.cmp_window_pass ? "pass" : "warn");
  els.cmpWindowBar.innerHTML = `
    <span>${cmpLayerLabel} 单层并集口径 (0–100%)</span>
    <span>${d.cmp_window_pass ? "✓ 满足 20%–75% 工艺窗" : "参考工艺窗 20%–75%"}</span>
  `;

  els.cmpMinimap.innerHTML = "";
  const sortedTiles = [...(d.tiles || [])].sort((a, b) => (b.row !== a.row ? b.row - a.row : a.col - b.col));
  for (const t of sortedTiles) {
    const pct = Math.min(100, Math.max(0, t.density_ratio * 100));
    const heat = cmpTileHeat(t.density_ratio);
    const tileEl = document.createElement("div");
    tileEl.className = "cmp-tile mono" + (heat.zone === "high" ? " warn" : "");
    tileEl.style.background = heat.fill;
    tileEl.style.borderColor = heat.border;
    tileEl.textContent = `${pct.toFixed(1)}%`;
    tileEl.title = `${cmpLayerLabel} Tile (${t.col},${t.row}): ${pct.toFixed(1)}%`;
    tileEl.addEventListener("mouseenter", () => {
      state.hoveredCmpTile = t;
      scheduleRender();
    });
    tileEl.addEventListener("mouseleave", () => {
      state.hoveredCmpTile = null;
      scheduleRender();
    });
    tileEl.addEventListener("click", () => {
      setViewMode("cmp");
      flyToBBox(t.bbox, `${cmpLayerLabel} (${t.col},${t.row}) ${pct.toFixed(1)}%`);
    });
    els.cmpMinimap.appendChild(tileEl);
  }
}

function renderNetsAndMos() {
  const nl = state.netlist || { net_count: 0, nets: [] };
  const mos = state.mos || { gate_count: 0, pmos_count: 0, nmos_count: 0, gates: [] };

  els.tabNetsBadge.textContent = `${nl.net_count}`;
  els.mosOverlayCnt.textContent = `${mos.gate_count}`;
  els.netsKpiStrip.innerHTML = `
    <div class="kpi-cell">
      <div class="kpi-label">提取电气网络</div>
      <div class="kpi-val mono">${nl.net_count}</div>
    </div>
    <div class="kpi-cell">
      <div class="kpi-label">MOS 沟道 (P / N)</div>
      <div class="kpi-val mono">${mos.gate_count} (${mos.pmos_count}P / ${mos.nmos_count}N)</div>
    </div>
  `;

  els.netList.innerHTML = "";
  if (!nl.nets.length) {
    els.netList.innerHTML = `<div class="muted-val" style="padding:8px">当前单元无提取导电网络</div>`;
  } else {
    for (const net of nl.nets) {
      const row = document.createElement("div");
      row.className = "net-row" + (state.tracedNetId === net.id ? " active" : "");
      const head = textElement("div", "net-head", "");
      head.append(
        textElement("span", "net-name mono", net.name),
        textElement("span", "net-vias mono", `${net.poly_indices.length} 图形 · ${net.via_count} 过孔`),
      );
      const meta = textElement("div", "net-meta", "");
      const dots = textElement("span", "net-dots", "");
      for (const [layer, subtype] of net.layers) {
        const dot = textElement("span", "net-dot", "");
        dot.title = `L${layer}:${subtype}`;
        dot.style.background = getLayerMeta(layer, subtype).color;
        dots.appendChild(dot);
      }
      meta.append(dots, textElement("span", "net-layers-txt mono", net.layers.map(([layer]) => `L${layer}`).join("·")));
      row.append(head, meta);
      row.addEventListener("click", () => {
        setTracedNet(state.tracedNetId === net.id ? -1 : net.id);
      });
      els.netList.appendChild(row);
    }
  }

  els.mosList.innerHTML = "";
  if (!mos.gates.length) {
    els.mosList.innerHTML = `<div class="muted-val" style="padding:8px">当前单元无 Active ∩ Poly 沟道</div>`;
  } else {
    const uu = micronsPerDbu();
    for (const g of mos.gates) {
      const row = document.createElement("div");
      row.className = "mos-row";
      const kindCls = g.kind.toLowerCase();
      row.innerHTML = `
        <div class="mos-head">
          <span class="mos-kind ${kindCls} mono">${g.kind} #${g.id + 1}</span>
          <span class="mos-wl mono">W/L = ${g.w_over_l.toFixed(2)} (${Math.round(g.width_dbu)}/${Math.round(g.length_dbu)} DBU)</span>
        </div>
        <div class="net-meta">
          <span class="muted-val mono">W=${formatPhysical(g.width_dbu)} · L=${formatPhysical(g.length_dbu)}</span>
          <span class="muted-val mono">${(g.area_dbu2 * uu * uu).toFixed(3)} µm²</span>
        </div>
      `;
      row.addEventListener("click", () => {
        setMosOverlay(true);
        flyToBBox(g.bbox, `${g.kind} #${g.id + 1} W/L=${g.w_over_l.toFixed(2)}`);
      });
      els.mosList.appendChild(row);
    }
  }
  if (nl.incomplete_diffusion) {
    els.netList.prepend(textElement("div", "status-banner warn", "部分扩散区未提取，网络结果不完整。"));
  }
  if (mos.rotated_channel_estimates || mos.unchecked_pairs) {
    const notes = [];
    if (mos.rotated_channel_estimates) notes.push("旋转矩形沟道为估算");
    if (mos.unchecked_pairs) notes.push(`${mos.unchecked_pairs} 组候选未检查`);
    els.mosList.prepend(textElement("div", "status-banner warn", notes.join(" · ")));
  }
  if (state.loadError || state.analysisErrors.some((message) => message.startsWith("网络与 MOS"))) {
    els.netList.textContent = "网络分析未完成";
    els.mosList.textContent = "MOS 分析未完成";
  }

}

function renderAuditAndDrc() {
  const aud = state.lib ? state.lib.audit : { error_count: 0, warning_count: 0, issues: [] };
  const drc = state.drc || { rules_checked: 0, violation_count: 0, violations: [] };
  const totalIssues = aud.error_count + aud.warning_count + drc.violation_count;
  const errors = [state.loadError, ...state.analysisErrors].filter(Boolean);
  const approximate = drc.approximate_rules ?? [];
  const empty = state.lib && !state.flatData?.polygons.length && !errors.length;
  const clean = state.lib && !empty && drc.rules_applied > 0 && !totalIssues && !errors.length && !approximate.length;

  els.tabDrcBadge.textContent = `${totalIssues + errors.length + approximate.length}`;
  els.tabDrcBadge.className = "tab-badge mono" + (totalIssues || errors.length || approximate.length ? " has-issues" : "");
  els.drcBanner.className = "status-banner " + (clean ? "pass" : errors.length || aud.error_count || drc.violation_count ? "fail" : "warn");
  if (errors.length) {
    els.drcBanner.textContent = `分析未完成 · ${errors[0]}`;
  } else if (empty) {
    els.drcBanner.textContent = state.lib.cells.length ? "当前单元无可检查图形" : "空库 · 未执行版图分析";
  } else if (state.drc && drc.rules_applied === 0) {
    els.drcBanner.textContent = "未应用内置 DRC 规则 · 当前图层无匹配规则";
  } else if (clean) {
    els.drcBanner.textContent = `PASS · 审计 0 异常 · DRC ${drc.rules_applied}/${drc.rules_checked} 条规则已应用 · 0 违规`;
  } else if (state.lib) {
    els.drcBanner.textContent = `DRC ${drc.violation_count} 项违规 · 审计 ${aud.error_count} 错误 / ${aud.warning_count} 警告`;
  } else {
    els.drcBanner.textContent = "等待打开版图";
  }

  const unified = [];
  drc.violations.forEach((v, i) => {
    unified.push({
      key: `drc:${i}`,
      cat: "drc",
      tag: `DRC · ${v.rule_name}`,
      ruleName: v.rule_name,
      loc: `L${v.layer}:D${v.datatype} · ${Math.round(v.measured_dbu)}/${v.threshold_dbu} DBU`,
      msg: v.message,
      bbox: v.bbox,
      label: `${v.rule_name} (${Math.round(v.measured_dbu)}/${v.threshold_dbu})`,
    });
  });
  aud.issues.forEach((iss, i) => {
    unified.push({
      key: `aud:${i}`,
      cat: iss.severity === "error" ? "error" : "warning",
      tag: `${iss.code}`,
      ruleName: iss.code,
      loc: `${iss.cell_name || "STREAM"} · rec#${iss.record_index} @0x${iss.byte_offset.toString(16).toUpperCase()}`,
      msg: iss.message,
      bbox: null,
      cellName: iss.cell_name,
    });
  });

  const filtered = unified.filter((u) => state.issueFilter === "all" || u.cat === state.issueFilter);
  els.issuesList.replaceChildren();
  for (const message of errors.slice(1)) {
    els.issuesList.appendChild(textElement("div", "status-banner fail", message));
  }
  if (approximate.length) {
    els.issuesList.appendChild(textElement("div", "status-banner warn", `近似 DRC 规则 · ${approximate.join(", ")}`));
  }
  if (clean) {
    const card = textElement("div", "clean-tapeout-card", "");
    card.append(
      textElement("div", "clean-tapeout-title", "✓ 内置 DRC / 审计通过"),
      textElement("div", "clean-tapeout-sub mono", `${drc.rules_applied}/${drc.rules_checked} 条内置规则已应用 · 0 违规`),
    );
    els.issuesList.appendChild(card);
    return;
  }
  if (!filtered.length && totalIssues > 0) {
    els.issuesList.appendChild(textElement("div", "status-banner", "当前筛选条件下无违规记录"));
  }

  for (const item of filtered) {
    const card = textElement("div", `issue-card kind-${item.cat}`, "");
    card.classList.toggle("clickable", Boolean(item.bbox || item.cellName));
    card.classList.toggle("selected", state.selectedIssueKey === item.key);
    const head = textElement("div", "issue-top", "");
    head.append(
      textElement("span", "issue-tag mono", item.tag),
      textElement("span", "issue-loc mono", item.loc),
    );
    card.append(head, textElement("div", "issue-msg", item.msg));
    if (item.bbox) {
      card.appendChild(textElement("div", "issue-fly mono", "点击定位到上下文视野 ↗"));
    }
    if (item.bbox || item.cellName) {
      card.addEventListener("click", () => {
        state.selectedIssueKey = item.key;
        renderAuditAndDrc();
        if (item.bbox) {
          flyToBBox(item.bbox, item.label, {
            bbox: item.bbox,
            ruleName: item.ruleName,
            loc: item.loc,
            msg: item.msg,
          });
        } else if (item.cellName && state.lib) {
          const ci = state.lib.cells.findIndex((c) => c.name === item.cellName);
          if (ci >= 0) selectCell(ci);
        }
      });
    }
    els.issuesList.appendChild(card);
  }
}

function renderBinaryInspector() {
  const rp = state.recordsPage;
  const ur = rp.units_real8;
  if (ur) {
    els.real8Offset.textContent = `@0x${ur.byte_offset.toString(16).toUpperCase().padStart(4, "0")}`;
    const renderWord = (title, w) => `
      <div class="r8-word">
        <div class="r8-head"><span>${title}</span><span>${w.value}</span></div>
        <div class="r8-hex">${w.hex.match(/.{1,2}/g).join(" ")}</div>
        <div class="r8-fields">
          <span>S:<strong>${w.sign}</strong></span>
          <span>Exp64:<strong>${w.exp_ibm}</strong></span>
          <span>16^<strong>${w.exp_unbiased}</strong></span>
          <span>M:<strong>0x${w.mantissa_hex}</strong></span>
        </div>
      </div>
    `;
    els.real8Card.innerHTML = renderWord("User Unit / DBU", ur.user_unit) + renderWord("Meters / DBU", ur.meters_per_dbu);
  } else {
    els.real8Offset.textContent = "N/A";
    els.real8Card.textContent = "未定位到完整 20 字节 UNITS 记录。";
  }

  const recs = rp.records || [];
  const start = rp.total_records ? rp.offset + 1 : 0;
  const end = rp.offset + recs.length;
  els.recPageLabel.textContent = `${start}–${end} / ${rp.total_records}`;
  document.getElementById("btn-rec-prev").disabled = rp.offset === 0;
  document.getElementById("btn-rec-next").disabled = end >= rp.total_records;
  els.recTbody.innerHTML = "";
  for (const r of recs) {
    const tr = document.createElement("tr");
    const summary = textElement("td", "", r.summary);
    summary.appendChild(textElement("span", "rec-hex", r.raw_hex));
    tr.append(
      textElement("td", "", r.index),
      textElement("td", "", `0x${r.byte_offset.toString(16).toUpperCase()}`),
      textElement("td", "", `${r.byte_len}B`),
      textElement("td", "rec-type", r.record_type),
      summary,
    );
    els.recTbody.appendChild(tr);
  }
}

// Engine Operations
function engineJson(cmd, bytes, arg0, arg1, arg2) {
  try {
    return state.engine.callJson(cmd, bytes, arg0, arg1, arg2);
  } catch (error) {
    return { ok: false, error: error.message || String(error) };
  }
}

function loadRecordsPage(offset) {
  const safeOff = Math.max(0, offset);
  const limit = state.recordsPage.limit;
  const res = engineJson(109, NO_INPUT, safeOff, limit, 0);
  if (res.ok) {
    state.recordsPage = {
      offset: safeOff, limit, total_records: res.total_records,
      byte_length: res.byte_length, units_real8: res.units_real8, records: res.records,
    };
  } else {
    showOperationStatus(`记录读取失败 · ${res.error}`);
  }
  renderBinaryInspector();
}

function resetViewport() {
  state.selectedPolyIdx = -1;
  state.selectedIssueKey = null;
  state.highlightBBox = null;
  state.drcFocus = null;
  state.tracedNetId = -1;
  state.tracedPolySet.clear();
  state.hoveredCmpTile = null;
  state.rulers = [];
  state.rulerDraft = null;
  state.snapPoint = null;
  state.anim = null;
  state.dragging = false;
  state.lastWorld = { x: 0, y: 0 };
  state.flatData = null;
  state.density = null;
  state.cmpLayer = null;
  state.drc = null;
  state.netlist = null;
  state.mos = null;
  state.analysisErrors = [];
  els.polyCard.classList.add("hidden");
  els.drcFloatBar.classList.add("hidden");
  els.tracePill.classList.add("hidden");
  els.cursorCoords.textContent = "X: 0.000 µm  Y: 0.000 µm  (0, 0 DBU)";
  updateRulerPill();
}

function renderCurrentLayout() {
  const hasSelection = Boolean(state.lib?.cells[state.selectedCellIdx] && state.flatData && state.density);
  document.getElementById("btn-export-gds").disabled = !hasSelection;
  document.getElementById("btn-export-svg").disabled = !hasSelection;
  renderLayers();
  renderCells();
  renderStatsAndCmp();
  renderNetsAndMos();
  renderAuditAndDrc();
  fitToView(false);
}

function selectCell(idx) {
  void runBusy("正在分析单元", () => analyzeCell(idx));
}

function analyzeCell(idx) {
  const cell = state.lib?.cells[idx];
  if (!cell) return;
  state.selectedCellIdx = idx;
  resetViewport();
  showOperationStatus();
  const t0 = performance.now();
  const get = (label, cmd, args, key) => {
    const res = engineJson(100 + cmd, NO_INPUT, idx, ...args);
    if (res.ok) return key ? res[key] : res;
    state.analysisErrors.push(`${label} · ${res.error || "引擎未返回结果"}`);
    return null;
  };
  state.flatData = get("展平失败", 2, [-1, 1]);
  if (state.flatData?.polygons.length) {
    state.density = get("CMP 分析失败", 7, [4, 4], "density");
    state.cmpLayer = state.density?.cmp_layer ?? null;
    state.drc = get("DRC 分析失败", 8, [-1, 0], "drc");
    const conn = get("网络与 MOS 分析失败", 12, [-1, 0]);
    state.netlist = conn?.netlist ?? null;
    state.mos = conn?.mos ?? null;
  }
  els.viewportMeta.textContent = `${state.lib.name} · ${cell.name} · ${(state.inputSize / 1024).toFixed(1)} KB`;
  renderCurrentLayout();
  if (state.analysisErrors.length) setRightTab("drc");
  updateTiming(t0);
}

function clearCurrentLibrary(inputSize = 0) {
  state.inputSize = inputSize;
  state.lib = null;
  state.selectedCellIdx = -1;
  state.loadError = "";
  state.hiddenLayers.clear();
  state.activeLayerKey = null;
  resetViewport();
  showOperationStatus();
  state.recordsPage = { offset: 0, limit: 64, total_records: 0, byte_length: inputSize, units_real8: null, records: [] };

}

function loadGdsBytes(bytes, fileName = "") {
  const t0 = performance.now();
  clearCurrentLibrary(bytes.length);
  const decoded = engineJson(14, bytes, 5, -1, 0);
  if (!decoded.ok) {
    state.loadError = `解码失败 · ${decoded.error}`;
    const result = engineJson(106, NO_INPUT, 5, -1, 0);
    state.lib = {
      name: fileName || "CORRUPT_STREAM", meters_per_dbu: 1e-9,
      top_cells: [], dag: { cycles: [] }, cells: [],
      audit: result.audit ?? { error_count: 0, warning_count: 0, issues: [] },
    };
    els.viewportMeta.textContent = `${state.lib.name} · 解码失败`;
    renderCurrentLayout();
    setRightTab("drc");
  } else {
    state.lib = decoded;
    if (decoded.cells.length) {
      const topIdx = decoded.cells.findIndex((cell) => cell.name === decoded.top_cells[0]);
      analyzeCell(Math.max(0, topIdx));
    } else {
      els.viewportMeta.textContent = `${decoded.name} · 空库`;
      renderCurrentLayout();
      setRightTab("drc");
    }
    if (decoded.audit.error_count || decoded.audit.warning_count) setRightTab("drc");
  }
  loadRecordsPage(0);
  updateTiming(t0);
}

function updateTiming(start) {
  state.lastTimingMs = performance.now() - start;
  els.perfTiming.textContent = `${state.lastTimingMs.toFixed(1)} ms`;
  updateEngineBadge();
}

function loadBuiltInSample(sampleIdx) {
  void runBusy("正在打开样例", () => openBuiltInSample(sampleIdx));
}

function openBuiltInSample(sampleIdx) {
  try {
    const res = state.engine.call(4, new Uint8Array(0), sampleIdx, -1, 0);
    if (res.status !== 0) throw new Error(state.engine.decoder.decode(res.out));
    document.querySelectorAll("#sample-switch .seg-btn").forEach((b) => {
      b.classList.toggle("active", Number(b.dataset.sample) === sampleIdx);
    });
    loadGdsBytes(res.out);
  } catch (error) {
    showOperationStatus(`样例打开失败 · ${error.message}`);
  }
}

function showFileLoadError(fileName, message) {
  state.engine.call(15, NO_INPUT);
  clearCurrentLibrary();
  state.loadError = message;
  document.querySelectorAll("#sample-switch .seg-btn.active").forEach((button) => button.classList.remove("active"));
  els.perfTiming.textContent = "—";
  els.viewportMeta.textContent = fileName + " · 打开失败";
  renderCurrentLayout();
  renderBinaryInspector();
  setRightTab("drc");
  showOperationStatus(message);
}

function loadFile(file) {
  if (file) void runBusy("正在读取和分析版图", () => openFile(file));
}

async function openFile(file) {
  if (!file) return;
  if (file.size > 32 * 1024 * 1024) {
    showFileLoadError(file.name, "文件超过浏览器分析上限（32 MiB）");
    return;
  }
  try {
    const bytes = new Uint8Array(await file.arrayBuffer());
    document.querySelectorAll("#sample-switch .seg-btn.active").forEach((button) => button.classList.remove("active"));
    loadGdsBytes(bytes, file.name);
  } catch (error) {
    showFileLoadError(file.name, "打开失败 · " + error.message);
  }
}

function updateEngineBadge() {
  if (!state.engine) return;
  const prefix = state.engine.kind === "wasm-gc" ? "Wasm-GC · 0 imports" : "JS Fallback";
  els.badge.className = "engine-badge mono " + (state.engine.kind === "wasm-gc" ? "wasm" : "js");
  els.badge.textContent = `${prefix} · ${state.lastTimingMs.toFixed(1)} ms`;
}

function setViewMode(mode) {
  const prev = state.viewMode;
  state.viewMode = mode;
  document.querySelectorAll("[data-vmode]").forEach((b) => b.classList.toggle("active", b.dataset.vmode === mode));
  els.stackControls.classList.toggle("hidden", mode !== "25d");
  els.cmpControls.classList.toggle("hidden", mode !== "cmp");
  if (mode === "25d" && prev !== "25d") {
    state.anim = { type: "25d", t0: performance.now(), dur: 360, from: 0, to: 1 };
    els.polyCard.classList.add("hidden");
  } else if (mode !== "25d" && prev === "25d") {
    state.anim = { type: "25d", t0: performance.now(), dur: 240, from: 1, to: 0 };
  }
  scheduleRender();
}

function setTool(tool) {
  state.tool = tool;
  if (tool !== "ruler") {
    state.rulerDraft = null;
    state.snapPoint = null;
  }
  els.btnToolSelect.classList.toggle("active", tool === "select");
  els.btnToolRuler.classList.toggle("active", tool === "ruler");
  scheduleRender();
}

function setRightTab(tab) {
  document.querySelectorAll(".tab-btn").forEach((b) => b.classList.toggle("active", b.dataset.tab === tab));
  document.querySelectorAll(".tab-panel").forEach((p) => p.classList.toggle("active", p.id === `tab-${tab}`));
}

function updateRulerPill() {
  const n = state.rulers.length;
  els.rulerPill.classList.toggle("hidden", n === 0);
  els.rulerCountTxt.textContent = `标尺 ×${n}`;
}

function triggerDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function getVisibleLayerPairs() {
  if (!state.density) return [];
  return state.density.layers
    .filter((l) => !state.hiddenLayers.has(layerKey(l.layer, l.datatype)))
    .map((l) => [l.layer, l.datatype]);
}

function makeFramedPayload(optsObj) {
  const optsBytes = new TextEncoder().encode(JSON.stringify(optsObj));
  const payload = new Uint8Array(4 + optsBytes.length);
  payload[0] = (optsBytes.length >>> 24) & 0xff;
  payload[1] = (optsBytes.length >>> 16) & 0xff;
  payload[2] = (optsBytes.length >>> 8) & 0xff;
  payload[3] = optsBytes.length & 0xff;
  payload.set(optsBytes, 4);
  return payload;
}

// Event Wiring
function wireEvents() {
  document.querySelectorAll("#sample-switch .seg-btn").forEach((b) => {
    b.addEventListener("click", () => loadBuiltInSample(Number(b.dataset.sample)));
  });

  document.querySelectorAll("[data-vmode]").forEach((b) => {
    b.addEventListener("click", () => setViewMode(b.dataset.vmode));
  });
  els.btnToolSelect.addEventListener("click", () => setTool("select"));
  els.btnToolRuler.addEventListener("click", () => setTool("ruler"));
  document.getElementById("btn-fit").addEventListener("click", () => fitToView(true));
  els.btnHierToggle.addEventListener("click", () => {
    state.flattenOn = !state.flattenOn;
    els.btnHierToggle.textContent = state.flattenOn ? "展平" : "层次";
    els.btnHierToggle.classList.toggle("active", !state.flattenOn);
    scheduleRender();
  });

  els.btnTheme.addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    els.root.dataset.theme = state.theme;
    els.btnTheme.textContent = state.theme === "dark" ? "纸白" : "暗刻";
    state.patternCache.clear();
    renderLayers();
    scheduleRender();
  });

  document.getElementById("btn-layers-all").addEventListener("click", () => {
    state.hiddenLayers.clear();
    renderLayers();
    scheduleRender();
  });
  document.getElementById("btn-layers-none").addEventListener("click", () => {
    if (state.density) {
      for (const l of state.density.layers) state.hiddenLayers.add(layerKey(l.layer, l.datatype));
    }
    renderLayers();
    scheduleRender();
  });
  document.getElementById("btn-layers-solo").addEventListener("click", () => {
    if (!state.density || !state.density.layers.length) return;
    let target = state.activeLayerKey;
    if (!target) {
      const visible = state.density.layers.find((l) => !state.hiddenLayers.has(layerKey(l.layer, l.datatype)));
      target = visible ? layerKey(visible.layer, visible.datatype) : layerKey(state.density.layers[0].layer, state.density.layers[0].datatype);
    }
    state.hiddenLayers.clear();
    for (const l of state.density.layers) {
      const k = layerKey(l.layer, l.datatype);
      if (k !== target) state.hiddenLayers.add(k);
    }
    state.activeLayerKey = target;
    renderLayers();
    scheduleRender();
  });
  els.fillOpacity.addEventListener("input", () => {
    state.fillAlpha = Number(els.fillOpacity.value) / 100;
    els.fillOpacityVal.textContent = `${els.fillOpacity.value}%`;
    state.patternCache.clear();
    renderLayers();
    scheduleRender();
  });

  // Derived MOS Channel toggle
  els.cbMosOverlay.addEventListener("click", (e) => e.stopPropagation());
  els.cbMosOverlay.addEventListener("change", () => setMosOverlay(els.cbMosOverlay.checked));
  els.mosLayerToggle.addEventListener("click", () => setMosOverlay(!state.showMosOverlay));
  els.btnToggleMosPanel.addEventListener("click", () => setMosOverlay(!state.showMosOverlay));

  // Single-layer CMP target selectors
  for (const sel of [els.cmpLayerSelect, els.cmpLayerSelectFloat]) {
    sel.addEventListener("change", () => {
      if (!sel.value) return;
      const [lStr, dStr] = sel.value.split(":");
      switchCmpLayer(Number(lStr), Number(dStr));
    });
  }

  // 2.5D controls & presets
  els.zExplodeSlider.addEventListener("input", () => {
    state.zExplode = Number(els.zExplodeSlider.value) / 100;
    els.zExplodeVal.textContent = `${state.zExplode.toFixed(2)}×`;
    scheduleRender();
  });
  document.querySelectorAll(".preset-25d").forEach((b) => {
    b.addEventListener("click", () => {
      const p = PRESETS_25D[b.dataset.preset] || PRESETS_25D.iso;
      state.cam3d.yaw = p.yaw;
      state.cam3d.pitch = p.pitch;
      state.cam3d.panX = 0;
      state.cam3d.panY = 0;
      document.querySelectorAll(".preset-25d").forEach((x) => x.classList.toggle("active", x === b));
      scheduleRender();
    });
  });

  // Net trace clear & poly card trace button
  document.getElementById("btn-clear-trace").addEventListener("click", () => setTracedNet(-1));
  document.getElementById("btn-clear-trace-panel").addEventListener("click", () => setTracedNet(-1));
  document.getElementById("btn-trace-poly-net").addEventListener("click", () => {
    if (state.selectedPolyIdx >= 0 && state.netlist && state.netlist.poly_to_net) {
      const nid = state.netlist.poly_to_net[state.selectedPolyIdx];
      if (nid >= 0) setTracedNet(state.tracedNetId === nid ? -1 : nid);
    }
  });
  document.getElementById("btn-close-drc-bar").addEventListener("click", clearDrcHighlight);

  // Tabs & Issue filters & Record pagination
  document.querySelectorAll(".tab-btn").forEach((b) => {
    b.addEventListener("click", () => setRightTab(b.dataset.tab));
  });
  document.querySelectorAll("[data-filter]").forEach((b) => {
    b.addEventListener("click", () => {
      state.issueFilter = b.dataset.filter;
      document.querySelectorAll("[data-filter]").forEach((x) => x.classList.toggle("active", x === b));
      renderAuditAndDrc();
    });
  });
  document.getElementById("btn-rec-prev").addEventListener("click", () => {
    loadRecordsPage(Math.max(0, state.recordsPage.offset - state.recordsPage.limit));
  });
  document.getElementById("btn-rec-next").addEventListener("click", () => {
    const next = state.recordsPage.offset + state.recordsPage.limit;
    if (next < state.recordsPage.total_records) loadRecordsPage(next);
  });

  document.getElementById("btn-close-poly").addEventListener("click", () => showPolygonCard(-1));
  document.getElementById("btn-clear-rulers").addEventListener("click", () => {
    state.rulers = [];
    state.rulerDraft = null;
    updateRulerPill();
    scheduleRender();
  });

  // Exports (.gds via cmd=5, .svg via cmd=10, JSON)
  const exports = [
    ["gds", 5, "application/octet-stream"],
    ["svg", 10, "image/svg+xml"],
  ];
  for (const [ext, cmd, mime] of exports) {
    document.getElementById(`btn-export-${ext}`).addEventListener("click", () => void runBusy("正在导出 ." + ext, () => {
      const cell = state.lib?.cells[state.selectedCellIdx];
      if (!cell) return;
      try {
        const payload = makeFramedPayload({
          cell: cell.name, flatten: state.flattenOn, layers: getVisibleLayerPairs(), theme: state.theme,
        });
        const result = state.engine.call(100 + cmd, payload);
        if (result.status !== 0) {
          const message = JSON.parse(state.engine.decoder.decode(result.out)).error;
          throw new Error(message || "引擎拒绝导出");
        }
        showOperationStatus();
        triggerDownload(new Blob([result.out], { type: mime }), `${cell.name}.${ext}`);
      } catch (error) {
        showOperationStatus(`导出 .${ext} 失败 · ${error.message}`);
      }
    }));
  }
  document.getElementById("btn-export-json").addEventListener("click", () => void runBusy("正在导出 JSON", () => {
    const report = {
      library: state.lib?.name ?? "", audit: state.lib?.audit ?? null,
      drc: state.drc, density: state.density, netlist: state.netlist, mos: state.mos,
      errors: [state.loadError, ...state.analysisErrors].filter(Boolean),
    };
    try {
      const data = new Blob([JSON.stringify(report, null, 2)], { type: "application/json" });
      triggerDownload(data, `${state.lib?.name || "report"}_audit_drc.json`);
      showOperationStatus();
    } catch (error) {
      showOperationStatus(`导出 JSON 失败 · ${error.message}`);
    }
  }));

  // File load + Drag-and-drop
  els.fileInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    e.target.value = "";
    void loadFile(file);
  });
  els.dropZone.addEventListener("dragover", (e) => {
    e.preventDefault();
    els.dropOverlay.classList.remove("hidden");
  });
  els.dropZone.addEventListener("dragleave", () => els.dropOverlay.classList.add("hidden"));
  els.dropZone.addEventListener("drop", (e) => {
    e.preventDefault();
    els.dropOverlay.classList.add("hidden");
    void loadFile(e.dataTransfer.files[0]);
  });

  // Canvas interactions
  els.canvas.addEventListener("contextmenu", (e) => e.preventDefault());
  els.canvas.addEventListener("mousedown", (e) => {
    const rect = els.canvas.getBoundingClientRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;
    if (state.viewMode === "2d" && state.tool === "ruler" && e.button === 0) {
      const snapped = findSnapVertex(sx, sy, rect.width, rect.height);
      const pt = snapped || screenToWorld(sx, sy, rect.width, rect.height);
      if (!state.rulerDraft) {
        state.rulerDraft = { x1: pt.x, y1: pt.y, x2: pt.x, y2: pt.y };
      } else {
        state.rulers.push({ x1: state.rulerDraft.x1, y1: state.rulerDraft.y1, x2: pt.x, y2: pt.y });
        state.rulerDraft = null;
        updateRulerPill();
      }
      scheduleRender();
      return;
    }
    state.dragging = true;
    state.dragPan3d = e.button === 2 || e.shiftKey;
    state.dragMoved = false;
    state.dragStart = { x: e.clientX, y: e.clientY };
    state.dragLast = { x: e.clientX, y: e.clientY };
  });

  window.addEventListener("mousemove", (e) => {
    const rect = els.canvas.getBoundingClientRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;
    if (sx >= 0 && sy >= 0 && sx <= rect.width && sy <= rect.height) {
      const wpt = screenToWorld(sx, sy, rect.width, rect.height);
      state.lastWorld = wpt;
      const uu = micronsPerDbu();
      els.cursorCoords.textContent = `X: ${(wpt.x * uu).toFixed(3)} µm  Y: ${(wpt.y * uu).toFixed(3)} µm  (${Math.round(wpt.x)}, ${Math.round(wpt.y)} DBU)`;
      if (state.viewMode === "2d" && state.tool === "ruler") {
        const snap = findSnapVertex(sx, sy, rect.width, rect.height);
        state.snapPoint = snap;
        if (state.rulerDraft) {
          const end = snap || wpt;
          state.rulerDraft.x2 = end.x;
          state.rulerDraft.y2 = end.y;
        }
        scheduleRender();
      }
    }
    if (!state.dragging) return;
    const dx = e.clientX - state.dragLast.x;
    const dy = e.clientY - state.dragLast.y;
    if (Math.hypot(e.clientX - state.dragStart.x, e.clientY - state.dragStart.y) > 4) state.dragMoved = true;
    state.dragLast = { x: e.clientX, y: e.clientY };

    if (state.viewMode === "25d") {
      if (state.dragPan3d) {
        state.cam3d.panX += dx;
        state.cam3d.panY += dy;
      } else {
        state.cam3d.yaw += dx * 0.008;
        state.cam3d.pitch = Math.max(0.18, Math.min(1.45, state.cam3d.pitch + dy * 0.007));
      }
    } else {
      state.cam.x -= dx / state.cam.scale;
      state.cam.y += dy / state.cam.scale;
    }
    scheduleRender();
  });

  window.addEventListener("mouseup", (e) => {
    if (!state.dragging) return;
    const wasClick = !state.dragMoved && e.button === 0;
    state.dragging = false;
    if (wasClick && (state.viewMode === "2d" || state.viewMode === "cmp") && state.tool === "select") {
      const rect = els.canvas.getBoundingClientRect();
      const sx = e.clientX - rect.left;
      const sy = e.clientY - rect.top;
      if (sx >= 0 && sy >= 0 && sx <= rect.width && sy <= rect.height) {
        const wpt = screenToWorld(sx, sy, rect.width, rect.height);
        const hit = pickPolygonAt(wpt.x, wpt.y);
        showPolygonCard(hit);
        scheduleRender();
      }
    }
  });

  els.canvas.addEventListener("wheel", (e) => {
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.15 : 1 / 1.15;
    if (state.viewMode === "25d") {
      state.cam3d.scale = Math.max(0.002, Math.min(50, state.cam3d.scale * factor));
      scheduleRender();
      return;
    }
    const rect = els.canvas.getBoundingClientRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;
    const before = screenToWorld(sx, sy, rect.width, rect.height);
    state.cam.scale = Math.max(0.002, Math.min(50, state.cam.scale * factor));
    const after = screenToWorld(sx, sy, rect.width, rect.height);
    state.cam.x += before.x - after.x;
    state.cam.y += before.y - after.y;
    scheduleRender();
  }, { passive: false });

  wireTouchCanvas();

  // Keyboard shortcuts
  window.addEventListener("keydown", (e) => {
    if (e.target.tagName === "INPUT" || e.target.tagName === "SELECT") return;
    const k = e.key.toLowerCase();
    if (k === "v") setTool("select");
    else if (k === "r") setTool("ruler");
    else if (k === "f") fitToView(true);
    else if (k === "n") {
      if (state.selectedPolyIdx >= 0 && state.netlist && state.netlist.poly_to_net) {
        const nid = state.netlist.poly_to_net[state.selectedPolyIdx];
        if (nid >= 0) setTracedNet(state.tracedNetId === nid ? -1 : nid);
      }
    } else if (k === "escape") {
      state.rulerDraft = null;
      state.rulers = [];
      updateRulerPill();
      showPolygonCard(-1);
      setTracedNet(-1);
      clearDrcHighlight();
      scheduleRender();
    }
  });

  // Mobile Drawers
  document.getElementById("btn-drawer-left").addEventListener("click", () => {
    els.dockRight.classList.remove("open");
    els.dockLeft.classList.toggle("open");
  });
  document.getElementById("btn-drawer-right").addEventListener("click", () => {
    els.dockLeft.classList.remove("open");
    els.dockRight.classList.toggle("open");
  });

  window.addEventListener("resize", scheduleRender);
}

function wireTouchCanvas() {
  let previous = null;
  let start = null;
  let moved = false;

  const center = (touches) => {
    const first = touches[0];
    const second = touches[1];
    if (!second) return { x: first.clientX, y: first.clientY, distance: 0 };
    return {
      x: (first.clientX + second.clientX) / 2,
      y: (first.clientY + second.clientY) / 2,
      distance: Math.hypot(first.clientX - second.clientX, first.clientY - second.clientY),
    };
  };

  els.canvas.addEventListener("touchstart", (event) => {
    event.preventDefault();
    previous = center(event.touches);
    if (event.touches.length === 1) {
      start = previous;
      moved = false;
    } else {
      moved = true;
    }
  }, { passive: false });

  els.canvas.addEventListener("touchmove", (event) => {
    event.preventDefault();
    if (!previous || !event.touches.length || state.busy) return;
    const position = center(event.touches);
    const dx = position.x - previous.x;
    const dy = position.y - previous.y;
    moved ||= Boolean(start && Math.hypot(position.x - start.x, position.y - start.y) > 4);
    if (!moved) return;
    const zoom = previous.distance && position.distance ? position.distance / previous.distance : 1;
    if (state.viewMode === "25d") {
      state.cam3d.panX += dx;
      state.cam3d.panY += dy;
      state.cam3d.scale = Math.max(0.002, Math.min(50, state.cam3d.scale * zoom));
    } else {
      const rect = els.canvas.getBoundingClientRect();
      const before = screenToWorld(previous.x - rect.left, previous.y - rect.top, rect.width, rect.height);
      state.cam.scale = Math.max(0.002, Math.min(50, state.cam.scale * zoom));
      const after = screenToWorld(position.x - rect.left, position.y - rect.top, rect.width, rect.height);
      state.cam.x += before.x - after.x;
      state.cam.y += before.y - after.y;
    }
    previous = position;
    scheduleRender();
  }, { passive: false });

  els.canvas.addEventListener("touchend", (event) => {
    event.preventDefault();
    if (event.touches.length) {
      previous = center(event.touches);
      return;
    }
    if (!moved && start && !state.busy && state.viewMode !== "25d") {
      const rect = els.canvas.getBoundingClientRect();
      const x = start.x - rect.left;
      const y = start.y - rect.top;
      const point = screenToWorld(x, y, rect.width, rect.height);
      if (state.tool === "ruler" && state.viewMode === "2d") {
        const p = findSnapVertex(x, y, rect.width, rect.height) || point;
        if (state.rulerDraft) {
          state.rulers.push({ ...state.rulerDraft, x2: p.x, y2: p.y });
          state.rulerDraft = null;
          updateRulerPill();
        } else {
          state.rulerDraft = { x1: p.x, y1: p.y, x2: p.x, y2: p.y };
        }
      } else {
        showPolygonCard(pickPolygonAt(point.x, point.y));
      }
      scheduleRender();
    }
    previous = null;
    start = null;
  }, { passive: false });

  els.canvas.addEventListener("touchcancel", () => {
    previous = null;
    start = null;
  });
}

// Bootstrap
async function main() {
  document.getElementById("btn-export-gds").disabled = true;
  document.getElementById("btn-export-svg").disabled = true;
  try {
    state.engine = await MoonGdsEngine.load();
  } catch (error) {
    els.badge.textContent = "引擎加载失败";
    showOperationStatus(`无法加载 Wasm-GC 或 JS 引擎 · ${error.message}`);
    return;
  }
  wireEvents();
  loadBuiltInSample(3); // 5-Stage CMOS Ring Oscillator by default
}

main();
