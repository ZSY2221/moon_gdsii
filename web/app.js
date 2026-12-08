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

const state = {
  engine: null,
  theme: "dark",
  rawGds: new Uint8Array(0),
  lib: null,
  selectedCellIdx: 0,
  flattenOn: true,
  viewMode: "2d", // "2d" | "25d" | "cmp"
  tool: "select", // "select" | "ruler"
  fillAlpha: 0.38,
  zExplode: 1.25,
  flatData: null,
  density: null,
  drc: null,
  recordsPage: { offset: 0, limit: 64, total_records: 0, byte_length: 0, units_real8: null, records: [] },
  hiddenLayers: new Set(),
  activeLayerKey: null,
  selectedPolyIdx: -1,
  highlightBBox: null, // { bbox, label, untilMs }
  hoveredCmpTile: null,
  issueFilter: "all",
  selectedIssueKey: null,
  rulers: [], // [{ x1, y1, x2, y2 }]
  rulerDraft: null, // { x1, y1, x2, y2, snapped }
  snapPoint: null, // { x, y }
  cam: { x: 0, y: 0, scale: 1 },
  cam3d: { yaw: -0.64, pitch: 0.62, scale: 1, panX: 0, panY: 0 },
  anim: null, // { type: "fly", t0, dur, cam0, cam1 } | { type: "25d", t0, dur, from, to }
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
  cellList: document.getElementById("cell-list"),
  cellCount: document.getElementById("cell-count-badge"),
  kpiStrip: document.getElementById("kpi-strip"),
  chipAreaPill: document.getElementById("chip-area-pill"),
  densityBars: document.getElementById("density-bars"),
  cmpRange: document.getElementById("cmp-window-range"),
  cmpMinimap: document.getElementById("cmp-minimap"),
  drcBanner: document.getElementById("drc-banner"),
  issuesList: document.getElementById("issues-list"),
  tabDrcBadge: document.getElementById("tab-drc-badge"),
  real8Offset: document.getElementById("real8-offset"),
  real8Card: document.getElementById("real8-card"),
  recPageLabel: document.getElementById("rec-page-label"),
  recTbody: document.getElementById("rec-tbody"),
  stackControls: document.getElementById("stack-controls"),
  zExplodeSlider: document.getElementById("z-explode-slider"),
  zExplodeVal: document.getElementById("z-explode-val"),
  rulerPill: document.getElementById("ruler-pill"),
  rulerCountTxt: document.getElementById("ruler-count-txt"),
  polyCard: document.getElementById("poly-card"),
  icTitle: document.getElementById("ic-title"),
  icBody: document.getElementById("ic-body"),
  scaleBar: document.getElementById("scale-bar"),
  scaleLabel: document.getElementById("scale-label"),
  cursorCoords: document.getElementById("cursor-coords"),
  viewportMeta: document.getElementById("viewport-meta"),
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

function formatPhysical(dbuVal) {
  const uu = state.lib ? state.lib.user_unit_per_dbu : 0.001;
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
  state.cam3d.scale = Math.min(w, h) * 0.64 / isoSpan;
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
  if (!state.lib || !state.lib.cells.length) return null;
  const cell = state.lib.cells[state.selectedCellIdx];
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

function flyToBBox(bb, label) {
  if (!bb) return;
  if (state.viewMode === "25d") {
    setViewMode("2d");
  }
  const rect = els.canvas.getBoundingClientRect();
  const w = Math.max(120, rect.width);
  const h = Math.max(120, rect.height);
  const spanX = Math.max(220, (bb.max_x - bb.min_x) * 4.2);
  const spanY = Math.max(220, (bb.max_y - bb.min_y) * 4.2);
  const target = {
    x: 0.5 * (bb.min_x + bb.max_x),
    y: 0.5 * (bb.min_y + bb.max_y),
    scale: Math.min((w * 0.65) / spanX, (h * 0.65) / spanY),
  };
  state.highlightBBox = { bbox: bb, label, untilMs: performance.now() + 2600 };
  state.anim = { type: "fly", t0: performance.now(), dur: 300, cam0: { ...state.cam }, cam1: target };
  scheduleRender();
}

function polygonAreaDbu2(pts) {
  if (!pts || pts.length < 3) return 0;
  let sum = 0;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % pts.length];
    sum += a[0] * b[1] - b[0] * a[1];
  }
  return Math.abs(sum) * 0.5;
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
  const uu = state.lib ? state.lib.user_unit_per_dbu : 0.001;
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
  els.icBody.innerHTML = `
    <span class="ic-k">来源单元</span><span class="ic-v">${p.source_cell}</span>
    <span class="ic-k">顶点数</span><span class="ic-v">${p.points.length}</span>
    <span class="ic-k">面积</span><span class="ic-v">${areaUm.toFixed(4)} µm²</span>
    <span class="ic-k">宽度 × 高度</span><span class="ic-v">${formatPhysical(maxX - minX)} × ${formatPhysical(maxY - minY)}</span>
    <span class="ic-k">DBU 包围盒</span><span class="ic-v">[${Math.round(minX)},${Math.round(minY)}]–[${Math.round(maxX)},${Math.round(maxY)}]</span>
  `;
  els.polyCard.classList.remove("hidden");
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
  if (state.highlightBBox && now < state.highlightBBox.untilMs) {
    keepGoing = true;
  } else if (state.highlightBBox && now >= state.highlightBBox.untilMs) {
    state.highlightBBox = null;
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

function cmpTileHeat(ratio, dMin, dMax) {
  const norm = dMax > dMin + 1e-9 ? (ratio - dMin) / (dMax - dMin) : 0.5;
  if (norm < 0.35) {
    return {
      isHot: false,
      fill: `rgba(34, 211, 238, ${(0.14 + norm * 0.28).toFixed(3)})`,
      border: "#22D3EE",
    };
  }
  if (norm < 0.72) {
    return {
      isHot: false,
      fill: `rgba(34, 197, 94, ${(0.18 + (norm - 0.35) * 0.35).toFixed(3)})`,
      border: "#22C55E",
    };
  }
  return {
    isHot: true,
    fill: `rgba(249, 115, 22, ${(0.24 + (norm - 0.72) * 0.55).toFixed(3)})`,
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
  if (isCmp) ctx.save(), (ctx.globalAlpha = 0.42);

  for (const idx of sortedIndices) {
    const p = polys[idx];
    if (state.hiddenLayers.has(layerKey(p.layer, p.datatype)) || p.points.length < 3) continue;
    const { pat, meta } = getCanvasPattern(ctx, p.layer, p.datatype);
    drawPolygonPath2D(ctx, p.points, w, h);
    ctx.fillStyle = pat || hexToRgba(meta.color, state.fillAlpha);
    ctx.fill();
    ctx.strokeStyle = meta.color;
    ctx.lineWidth = idx === state.selectedPolyIdx ? 2.2 : 1.1;
    ctx.stroke();
    if (idx === state.selectedPolyIdx) {
      ctx.fillStyle = hexToRgba("#F59E0B", 0.25);
      ctx.fill();
    }
  }

  // Hierarchy instance bounding boxes when Flattened overlay is toggled off
  if (!state.flattenOn && state.lib) {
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

  if (isCmp) ctx.restore();

  // Text Labels
  if (state.flatData && state.flatData.texts.length) {
    ctx.save();
    ctx.font = "600 9.5px ui-monospace, Consolas, monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (const tx of state.flatData.texts) {
      const [sx, sy] = worldToScreen(tx.x, tx.y, w, h);
      const tw = ctx.measureText(tx.text).width + 6;
      ctx.fillStyle = state.theme === "light" ? "rgba(255,255,255,0.9)" : "rgba(11,15,20,0.88)";
      ctx.fillRect(sx - tw * 0.5, sy - 7, tw, 14);
      ctx.strokeStyle = getLayerMeta(tx.layer, tx.texttype).color;
      ctx.lineWidth = 0.9;
      ctx.strokeRect(sx - tw * 0.5, sy - 7, tw, 14);
      ctx.fillStyle = state.theme === "light" ? "#111827" : "#F9FAFB";
      ctx.fillText(tx.text, sx, sy);
    }
    ctx.restore();
  }

  // CMP 4x4 Tile Heatmap Overlay (relative cool-to-hot gradient)
  if (isCmp && state.density && state.density.tiles) {
    ctx.save();
    ctx.font = "700 11.5px ui-monospace, Consolas, monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const dMin = state.density.min_tile_density || 0;
    const dMax = Math.max(dMin + 1e-6, state.density.max_tile_density || 1);
    for (const tile of state.density.tiles) {
      const bb = tile.bbox;
      const [x0, y0] = worldToScreen(bb.min_x, bb.max_y, w, h);
      const [x1, y1] = worldToScreen(bb.max_x, bb.min_y, w, h);
      const rx = Math.min(x0, x1);
      const ry = Math.min(y0, y1);
      const rw = Math.abs(x1 - x0);
      const rh = Math.abs(y1 - y0);
      const pct = tile.density_ratio * 100;
      const heat = cmpTileHeat(tile.density_ratio, dMin, dMax);
      const isHovered = state.hoveredCmpTile && state.hoveredCmpTile.col === tile.col && state.hoveredCmpTile.row === tile.row;
      ctx.fillStyle = heat.fill;
      ctx.fillRect(rx, ry, rw, rh);
      ctx.setLineDash(heat.isHot ? [5, 3] : []);
      ctx.strokeStyle = isHovered ? "#22D3EE" : heat.isHot ? heat.border : "rgba(148,163,184,0.5)";
      ctx.lineWidth = isHovered ? 2.2 : heat.isHot ? 1.6 : 1;
      ctx.strokeRect(rx, ry, rw, rh);
      ctx.setLineDash([]);

      const label = `${pct.toFixed(1)}%`;
      const lx = rx + rw * 0.5;
      const ly = ry + rh * 0.5;
      ctx.fillStyle = state.theme === "light" ? "rgba(255,255,255,0.9)" : "rgba(11,15,20,0.88)";
      ctx.fillRect(lx - 26, ly - 10, 52, 20);
      ctx.strokeStyle = heat.border;
      ctx.lineWidth = 1;
      ctx.strokeRect(lx - 26, ly - 10, 52, 20);
      ctx.fillStyle = heat.isHot ? "#FB923C" : state.theme === "light" ? "#030712" : "#F9FAFB";
      ctx.fillText(label, lx, ly);
    }
    ctx.restore();
  }

  // Rulers
  drawRulers(ctx, w, h);

  // Fly-to violation highlight pulse
  if (state.highlightBBox) {
    const { bbox, label, untilMs } = state.highlightBBox;
    const now = performance.now();
    const pulse = 0.5 + 0.5 * Math.sin((untilMs - now) * 0.014);
    const [x0, y0] = worldToScreen(bbox.min_x, bbox.max_y, w, h);
    const [x1, y1] = worldToScreen(bbox.max_x, bbox.min_y, w, h);
    const rx = Math.min(x0, x1) - 4;
    const ry = Math.min(y0, y1) - 4;
    const rw = Math.max(12, Math.abs(x1 - x0) + 8);
    const rh = Math.max(12, Math.abs(y1 - y0) + 8);
    ctx.save();
    ctx.fillStyle = `rgba(239, 68, 68, ${(0.14 + pulse * 0.16).toFixed(3)})`;
    ctx.fillRect(rx, ry, rw, rh);
    ctx.strokeStyle = "#EF4444";
    ctx.lineWidth = 2.2;
    ctx.strokeRect(rx, ry, rw, rh);
    if (label) {
      ctx.font = "700 11px ui-monospace, Consolas, monospace";
      const lw = ctx.measureText(label).width + 10;
      const ly = ry - 20 < 4 ? ry + rh + 2 : ry - 20;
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
    // Orthogonal ΔX / ΔY guide legs
    ctx.setLineDash([4, 3]);
    ctx.strokeStyle = "rgba(34, 211, 238, 0.5)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(cx, cy);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.setLineDash([]);
    // Direct ruler line
    ctx.strokeStyle = "#22D3EE";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    // Endpoints
    ctx.fillStyle = "#22D3EE";
    ctx.beginPath();
    ctx.arc(x1, y1, 3.5, 0, Math.PI * 2);
    ctx.arc(x2, y2, 3.5, 0, Math.PI * 2);
    ctx.fill();
    // Label capsule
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

  // Build renderable prism items: Substrate + visible polygons
  const padSub = span * 0.05;
  const subPts = [
    [bb.min_x - padSub, bb.min_y - padSub],
    [bb.max_x + padSub, bb.min_y - padSub],
    [bb.max_x + padSub, bb.max_y + padSub],
    [bb.min_x - padSub, bb.max_y + padSub],
  ];

  const items = [{
    pts: subPts,
    z0: -span * 0.04 * state.stackProgress,
    z1: 0,
    color: subStroke,
    topFill: subTop,
    sideFill: subSide,
    isVia: false,
    layer: 0,
    zOrder: -1,
  }];

  for (const p of polys) {
    if (state.hiddenLayers.has(layerKey(p.layer, p.datatype)) || p.points.length < 3) continue;
    const meta = getLayerMeta(p.layer, p.datatype);
    const z0 = meta.z * zUnit;
    const z1 = z0 + Math.max(span * 0.012, meta.h * zUnit);
    items.push({
      pts: p.points,
      z0,
      z1,
      color: meta.color,
      topFill: hexToRgba(meta.color, meta.via ? 0.82 : Math.min(0.85, state.fillAlpha + 0.18)),
      sideFill: hexToRgba(meta.color, meta.via ? 0.52 : Math.min(0.65, state.fillAlpha + 0.06)),
      isVia: meta.via,
      layer: p.layer,
      zOrder: meta.z,
    });
  }

  // Sort back-to-front by Z layer first, then centroid depth for clean layered explosion
  for (const it of items) {
    let sx = 0, sy = 0;
    for (const pt of it.pts) sx += pt[0], sy += pt[1];
    sx /= it.pts.length;
    sy /= it.pts.length;
    const pr = project3D(sx, sy, 0.5 * (it.z0 + it.z1), cx, cy, w, h);
    it.depth = pr.depth;
  }
  items.sort((a, b) => (a.zOrder !== b.zOrder ? a.zOrder - b.zOrder : b.depth - a.depth));

  for (const it of items) {
    const pts = it.pts;
    const bot = pts.map((pt) => project3D(pt[0], pt[1], it.z0, cx, cy, w, h));
    const top = pts.map((pt) => project3D(pt[0], pt[1], it.z1, cx, cy, w, h));

    // Side walls (only when prism thickness > 1.5px in screen space)
    if (Math.abs(top[0].y - bot[0].y) > 1.2) {
      const walls = [];
      for (let i = 0; i + 1 < pts.length; i++) {
        const wd = 0.5 * (top[i].depth + top[i + 1].depth);
        walls.push({ i, wd });
      }
      if (pts[0][0] !== pts[pts.length - 1][0] || pts[0][1] !== pts[pts.length - 1][1]) {
        walls.push({ i: pts.length - 1, wd: 0.5 * (top[pts.length - 1].depth + top[0].depth) });
      }
      walls.sort((a, b) => b.wd - a.wd);
      ctx.fillStyle = it.sideFill;
      ctx.strokeStyle = hexToRgba(it.color, 0.72);
      ctx.lineWidth = 0.7;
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
    ctx.lineWidth = 1.05;
    ctx.stroke();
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
  const uu = state.lib ? state.lib.user_unit_per_dbu : 0.001;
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
  const refCounts = new Map();
  for (const c of state.lib.cells) {
    const counts = { sref: 0, aref: 0 };
    for (const el of c.elements) {
      if (el.kind === "sref") counts.sref++;
      if (el.kind === "aref") counts.aref++;
    }
    refCounts.set(c.name, counts);
  }

  const rows = [];
  const visitedPath = new Set();
  const placed = new Set();

  function walk(name, depth, missing = false) {
    const key = `${name}:${depth}`;
    if (missing) {
      rows.push({ name, idx: -1, depth, top: false, defect: "MISSING", refs: { sref: 0, aref: 0 } });
      return;
    }
    const entry = byName.get(name);
    if (!entry) return;
    placed.add(name);
    const inCyc = cycleSet.has(name);
    rows.push({
      name,
      idx: entry.idx,
      depth,
      top: state.lib.top_cells.includes(name),
      defect: inCyc ? "CYCLE" : "",
      refs: refCounts.get(name),
    });
    if (visitedPath.has(name) || depth > 5) return;
    visitedPath.add(name);
    const children = [];
    for (const el of entry.cell.elements) {
      if ((el.kind === "sref" || el.kind === "aref") && !children.includes(el.sname)) {
        children.push(el.sname);
      }
    }
    for (const ch of children) {
      walk(ch, depth + 1, !byName.has(ch));
    }
    visitedPath.delete(name);
  }

  const roots = state.lib.top_cells.length ? state.lib.top_cells : state.lib.cells.map((c) => c.name);
  for (const r of roots) walk(r, 0, false);
  for (const c of state.lib.cells) {
    if (!placed.has(c.name)) walk(c.name, 0, false);
  }
  return rows;
}

function renderCells() {
  els.cellList.innerHTML = "";
  if (!state.lib) return;
  els.cellCount.textContent = `${state.lib.cells.length}`;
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

function renderStatsAndCmp() {
  if (!state.density || !state.flatData) return;
  const d = state.density;
  const totalPolys = state.flatData.polygons.length;
  els.chipAreaPill.textContent = `${d.chip_area_um2.toFixed(2)} µm²`;
  els.kpiStrip.innerHTML = `
    <div class="kpi-cell">
      <div class="kpi-label">芯片面积</div>
      <div class="kpi-val mono">${d.chip_area_um2.toFixed(2)} µm²</div>
    </div>
    <div class="kpi-cell">
      <div class="kpi-label">图层 / 图形</div>
      <div class="kpi-val mono">${d.layers.length} / ${totalPolys}</div>
    </div>
    <div class="kpi-cell">
      <div class="kpi-label">CMP 最大 / 最小</div>
      <div class="kpi-val mono">${(d.max_tile_density * 100).toFixed(1)}% / ${(d.min_tile_density * 100).toFixed(1)}%</div>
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

  els.cmpRange.textContent = `${(d.min_tile_density * 100).toFixed(1)}% – ${(d.max_tile_density * 100).toFixed(1)}%`;
  els.cmpMinimap.innerHTML = "";
  const sortedTiles = [...(d.tiles || [])].sort((a, b) => (b.row !== a.row ? b.row - a.row : a.col - b.col));
  for (const t of sortedTiles) {
    const pct = t.density_ratio * 100;
    const heat = cmpTileHeat(t.density_ratio, d.min_tile_density, d.max_tile_density);
    const tileEl = document.createElement("div");
    tileEl.className = "cmp-tile mono" + (heat.isHot ? " warn" : "");
    tileEl.style.background = heat.fill;
    tileEl.style.borderColor = heat.border;
    tileEl.textContent = `${pct.toFixed(0)}%`;
    tileEl.title = `Tile (${t.col},${t.row}): ${pct.toFixed(1)}%`;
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
      flyToBBox(t.bbox, `CMP Tile (${t.col},${t.row}) ${pct.toFixed(1)}%`);
    });
    els.cmpMinimap.appendChild(tileEl);
  }
}

function renderAuditAndDrc() {
  const aud = state.lib ? state.lib.audit : { error_count: 0, warning_count: 0, issues: [] };
  const drc = state.drc || { rules_checked: 0, violation_count: 0, violations: [] };
  const totalIssues = aud.error_count + aud.warning_count + drc.violation_count;

  els.tabDrcBadge.textContent = `${totalIssues}`;
  els.tabDrcBadge.className = "tab-badge mono" + (totalIssues > 0 ? " has-issues" : "");

  if (totalIssues === 0) {
    els.drcBanner.className = "status-banner pass";
    els.drcBanner.textContent = `PASS · 流片审计 0 异常 · DRC ${drc.rules_checked} 条规则 0 违规`;
  } else if (aud.error_count > 0 || drc.violation_count > 0) {
    els.drcBanner.className = "status-banner fail";
    els.drcBanner.textContent = `DRC ${drc.violation_count} 项违规 · 审计 ${aud.error_count} 错误 / ${aud.warning_count} 警告`;
  } else {
    els.drcBanner.className = "status-banner warn";
    els.drcBanner.textContent = `审计 ${aud.warning_count} 警告 · DRC ${drc.rules_checked} 规则通过`;
  }

  const unified = [];
  drc.violations.forEach((v, i) => {
    unified.push({
      key: `drc:${i}`,
      cat: "drc",
      tag: `DRC · ${v.rule_name}`,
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
      loc: `${iss.cell_name || "STREAM"} · rec#${iss.record_index} @0x${iss.byte_offset.toString(16).toUpperCase()}`,
      msg: iss.message,
      bbox: null,
      cellName: iss.cell_name,
    });
  });

  const filtered = unified.filter((u) => state.issueFilter === "all" || u.cat === state.issueFilter);
  els.issuesList.innerHTML = "";
  if (!filtered.length) {
    const empty = document.createElement("div");
    empty.className = "status-banner pass";
    empty.textContent = "当前筛选条件下无违规记录";
    els.issuesList.appendChild(empty);
    return;
  }

  for (const item of filtered) {
    const card = document.createElement("div");
    card.className = `issue-card kind-${item.cat}` + (item.bbox || item.cellName ? " clickable" : "") + (state.selectedIssueKey === item.key ? " selected" : "");
    card.innerHTML = `
      <div class="issue-top">
        <span class="issue-tag mono">${item.tag}</span>
        <span class="issue-loc mono">${item.loc}</span>
      </div>
      <div class="issue-msg">${item.msg}</div>
      ${item.bbox ? `<div class="issue-fly mono">点击定位到违规定位框 ↗</div>` : ""}
    `;
    if (item.bbox || item.cellName) {
      card.addEventListener("click", () => {
        state.selectedIssueKey = item.key;
        renderAuditAndDrc();
        if (item.bbox) {
          flyToBBox(item.bbox, item.label);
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
  els.recTbody.innerHTML = "";
  for (const r of recs) {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${r.index}</td>
      <td>0x${r.byte_offset.toString(16).toUpperCase()}</td>
      <td>${r.byte_len}B</td>
      <td class="rec-type">${r.record_type}</td>
      <td>${r.summary}<span class="rec-hex">${r.raw_hex}</span></td>
    `;
    els.recTbody.appendChild(tr);
  }
}

// Engine Operations
function loadRecordsPage(offset) {
  const safeOff = Math.max(0, offset);
  const res = state.engine.callJson(9, state.rawGds, safeOff, state.recordsPage.limit, 0);
  if (res.ok) {
    state.recordsPage = {
      offset: safeOff,
      limit: state.recordsPage.limit,
      total_records: res.total_records,
      byte_length: res.byte_length,
      units_real8: res.units_real8,
      records: res.records,
    };
    renderBinaryInspector();
  }
}

function selectCell(idx) {
  state.selectedCellIdx = idx;
  state.selectedPolyIdx = -1;
  state.highlightBBox = null;
  els.polyCard.classList.add("hidden");

  const t0 = performance.now();
  state.flatData = state.engine.callJson(2, state.rawGds, idx, -1, 1);
  state.density = state.engine.callJson(7, state.rawGds, idx, 4, 4).density;
  const drcRes = state.engine.callJson(8, state.rawGds, idx, -1, 0);
  state.drc = drcRes.ok ? drcRes.drc : { cell_name: "", rules_checked: 0, violation_count: 0, violations: [] };
  const dt = performance.now() - t0;
  state.lastTimingMs = dt;

  const cellName = state.lib.cells[idx] ? state.lib.cells[idx].name : "";
  els.viewportMeta.textContent = `${state.lib.name} · ${cellName} · ${(state.rawGds.length / 1024).toFixed(1)} KB`;
  els.perfTiming.textContent = `${dt.toFixed(1)} ms`;
  updateEngineBadge();

  renderLayers();
  renderCells();
  renderStatsAndCmp();
  renderAuditAndDrc();
  fitToView(false);
}

function loadGdsBytes(bytes) {
  const t0 = performance.now();
  state.rawGds = bytes;
  state.hiddenLayers.clear();
  state.activeLayerKey = null;
  state.rulers = [];
  state.rulerDraft = null;
  state.selectedIssueKey = null;
  updateRulerPill();

  const decoded = state.engine.callJson(1, bytes, 5, -1, 0);
  if (!decoded.ok) {
    // Malformed stream fallback: run audit + binary inspector safely
    const aud = state.engine.callJson(6, bytes, 5, -1, 0).audit;
    state.lib = { name: "CORRUPT_STREAM", user_unit_per_dbu: 0.001, meters_per_dbu: 1e-9, top_cells: [], dag: { edges: [], cycles: [], dangling_refs: [] }, cells: [], audit: aud };
    state.flatData = { bbox: null, polygons: [], texts: [] };
    state.density = { chip_area_um2: 0, max_tile_density: 0, min_tile_density: 0, layers: [], tiles: [] };
    state.drc = { rules_checked: 0, violation_count: 0, violations: [] };
    renderLayers();
    renderCells();
    renderStatsAndCmp();
    renderAuditAndDrc();
    loadRecordsPage(0);
    setRightTab("drc");
    fitToView(false);
    return;
  }

  state.lib = decoded;
  const topName = decoded.top_cells.length ? decoded.top_cells[0] : (decoded.cells[0] ? decoded.cells[0].name : "");
  const topIdx = Math.max(0, decoded.cells.findIndex((c) => c.name === topName));
  loadRecordsPage(0);
  selectCell(topIdx);
  state.lastTimingMs = performance.now() - t0;
  els.perfTiming.textContent = `${state.lastTimingMs.toFixed(1)} ms`;
  updateEngineBadge();
  // Surface issues tab automatically if Defects sample or stream errors exist
  if (decoded.audit.error_count > 0 || decoded.audit.warning_count > 0) {
    setRightTab("drc");
  }
}

function loadBuiltInSample(sampleIdx) {
  document.querySelectorAll("#sample-switch .seg-btn").forEach((b) => {
    b.classList.toggle("active", Number(b.dataset.sample) === sampleIdx);
  });
  const res = state.engine.call(4, new Uint8Array(0), sampleIdx, -1, 0);
  if (res.status === 0) {
    loadGdsBytes(res.out);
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
  const payload = new Uint8Array(4 + optsBytes.length + state.rawGds.length);
  payload[0] = (optsBytes.length >>> 24) & 0xff;
  payload[1] = (optsBytes.length >>> 16) & 0xff;
  payload[2] = (optsBytes.length >>> 8) & 0xff;
  payload[3] = optsBytes.length & 0xff;
  payload.set(optsBytes, 4);
  payload.set(state.rawGds, 4 + optsBytes.length);
  return payload;
}

// Event Wiring
function wireEvents() {
  // Samples
  document.querySelectorAll("#sample-switch .seg-btn").forEach((b) => {
    b.addEventListener("click", () => loadBuiltInSample(Number(b.dataset.sample)));
  });

  // View modes & tools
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

  // Theme switch
  els.btnTheme.addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    els.root.dataset.theme = state.theme;
    els.btnTheme.textContent = state.theme === "dark" ? "纸白" : "暗刻";
    state.patternCache.clear();
    renderLayers();
    scheduleRender();
  });

  // Layer actions & opacity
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
    if (!state.density) return;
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

  // 2.5D controls
  els.zExplodeSlider.addEventListener("input", () => {
    state.zExplode = Number(els.zExplodeSlider.value) / 100;
    els.zExplodeVal.textContent = `${state.zExplode.toFixed(2)}×`;
    scheduleRender();
  });
  document.getElementById("btn-reset-25d").addEventListener("click", () => {
    state.cam3d.yaw = -0.64;
    state.cam3d.pitch = 0.62;
    state.cam3d.panX = 0;
    state.cam3d.panY = 0;
    scheduleRender();
  });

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

  // Polygon card & rulers clear
  document.getElementById("btn-close-poly").addEventListener("click", () => showPolygonCard(-1));
  document.getElementById("btn-clear-rulers").addEventListener("click", () => {
    state.rulers = [];
    state.rulerDraft = null;
    updateRulerPill();
    scheduleRender();
  });

  // Exports (.gds via cmd=5, .svg via cmd=10, JSON)
  document.getElementById("btn-export-gds").addEventListener("click", () => {
    if (!state.lib || !state.lib.cells.length) return;
    const cellName = state.lib.cells[state.selectedCellIdx].name;
    const payload = makeFramedPayload({ cell: cellName, flatten: state.flattenOn, layers: getVisibleLayerPairs() });
    const res = state.engine.call(5, payload);
    if (res.status === 0) triggerDownload(new Blob([res.out], { type: "application/octet-stream" }), `${cellName}.gds`);
  });
  document.getElementById("btn-export-svg").addEventListener("click", () => {
    if (!state.lib || !state.lib.cells.length) return;
    const cellName = state.lib.cells[state.selectedCellIdx].name;
    const payload = makeFramedPayload({ cell: cellName, layers: getVisibleLayerPairs(), theme: state.theme });
    const res = state.engine.call(10, payload);
    if (res.status === 0) triggerDownload(new Blob([res.out], { type: "image/svg+xml" }), `${cellName}.svg`);
  });
  document.getElementById("btn-export-json").addEventListener("click", () => {
    const report = { library: state.lib ? state.lib.name : "", audit: state.lib ? state.lib.audit : null, drc: state.drc, density: state.density };
    triggerDownload(new Blob([JSON.stringify(report, null, 2)], { type: "application/json" }), `${state.lib ? state.lib.name : "report"}_audit_drc.json`);
  });

  // File load + Drag-and-drop
  els.fileInput.addEventListener("change", async (e) => {
    const f = e.target.files[0];
    if (f) loadGdsBytes(new Uint8Array(await f.arrayBuffer()));
    e.target.value = "";
  });
  els.dropZone.addEventListener("dragover", (e) => {
    e.preventDefault();
    els.dropOverlay.classList.remove("hidden");
  });
  els.dropZone.addEventListener("dragleave", () => els.dropOverlay.classList.add("hidden"));
  els.dropZone.addEventListener("drop", async (e) => {
    e.preventDefault();
    els.dropOverlay.classList.add("hidden");
    const f = e.dataTransfer.files[0];
    if (f) loadGdsBytes(new Uint8Array(await f.arrayBuffer()));
  });

  // Canvas interactions (Pan, Zoom, Rotate 2.5D, Ruler snap, Click polygon)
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
      const uu = state.lib ? state.lib.user_unit_per_dbu : 0.001;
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

  // Keyboard shortcuts
  window.addEventListener("keydown", (e) => {
    if (e.target.tagName === "INPUT") return;
    const k = e.key.toLowerCase();
    if (k === "v") setTool("select");
    else if (k === "r") setTool("ruler");
    else if (k === "f") fitToView(true);
    else if (k === "escape") {
      state.rulerDraft = null;
      state.rulers = [];
      updateRulerPill();
      showPolygonCard(-1);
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

// Bootstrap
async function main() {
  wireEvents();
  state.engine = await MoonGdsEngine.load();
  loadBuiltInSample(3); // 5-Stage CMOS Ring Oscillator by default
}

main();
