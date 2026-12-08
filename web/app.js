const LAYER_PALETTE = {
  1: { name: "N-Well", fill: "rgba(163, 230, 53, 0.22)", stroke: "#84cc16", hatch: "diag" },
  2: { name: "Active / OD", fill: "rgba(34, 197, 94, 0.30)", stroke: "#22c55e", hatch: "none" },
  3: { name: "Polysilicon", fill: "rgba(239, 68, 68, 0.38)", stroke: "#ef4444", hatch: "diag2" },
  4: { name: "N-Implant", fill: "rgba(250, 204, 21, 0.18)", stroke: "#eab308", hatch: "dot" },
  5: { name: "P-Implant", fill: "rgba(249, 115, 22, 0.20)", stroke: "#f97316", hatch: "dot" },
  6: { name: "Contact", fill: "rgba(226, 232, 240, 0.55)", stroke: "#f8fafc", hatch: "cross" },
  7: { name: "Metal 1", fill: "rgba(56, 189, 248, 0.42)", stroke: "#38bdf8", hatch: "diag" },
  8: { name: "Via 1", fill: "rgba(244, 114, 182, 0.55)", stroke: "#f472b6", hatch: "cross" },
  9: { name: "Metal 2", fill: "rgba(168, 85, 247, 0.42)", stroke: "#a855f7", hatch: "diag2" },
};

const FALLBACK_COLORS = [
  "#06b6d4", "#ec4899", "#14b8a6", "#f59e0b", "#6366f1", "#10b981", "#fb7185",
];

function layerStyle(layer, datatype) {
  if (LAYER_PALETTE[layer]) {
    const base = LAYER_PALETTE[layer];
    return {
      ...base,
      label: datatype === 0 ? `${layer}:${datatype} ${base.name}` : `${layer}:${datatype} ${base.name} Pin/Tag`,
    };
  }
  const color = FALLBACK_COLORS[Math.abs(layer) % FALLBACK_COLORS.length];
  return {
    name: `Layer ${layer}`,
    fill: color + "44",
    stroke: color,
    hatch: "diag",
    label: `${layer}:${datatype} Layer ${layer}`,
  };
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
      const probe = eng.call(4, new Uint8Array(0), 0, -1, 0);
      if (probe.status !== 0) throw new Error("Wasm-GC smoke probe failed");
      return eng;
    } catch (wasmErr) {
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
  rawGds: new Uint8Array(0),
  lib: null,
  selectedCellIdx: 0,
  viewMode: "flat", // "flat" | "hier"
  flatData: null,
  density: null,
  hiddenLayers: new Set(),
  showGrid: true,
  cam: { x: 0, y: 0, scale: 1 }, // screenX = (worldX - cam.x) * scale + w/2, screenY = h/2 - (worldY - cam.y) * scale
  dragging: false,
  dragLast: { x: 0, y: 0 },
  hatchCache: new Map(),
};

const els = {
  badge: document.getElementById("engine-badge"),
  canvas: document.getElementById("layout-canvas"),
  dropZone: document.getElementById("drop-zone"),
  dropOverlay: document.getElementById("drop-overlay"),
  layerList: document.getElementById("layer-list"),
  cellList: document.getElementById("cell-list"),
  cellCount: document.getElementById("cell-count-badge"),
  densitySummary: document.getElementById("density-summary"),
  densityBars: document.getElementById("density-bars"),
  chipAreaPill: document.getElementById("chip-area-pill"),
  auditBanner: document.getElementById("audit-banner"),
  auditList: document.getElementById("audit-list"),
  auditPill: document.getElementById("audit-pill"),
  viewportMeta: document.getElementById("viewport-meta"),
  cursorCoords: document.getElementById("cursor-coords"),
  scaleBar: document.getElementById("scale-bar"),
  scaleLabel: document.getElementById("scale-label"),
  btnModeFlat: document.getElementById("btn-mode-flat"),
  btnModeHier: document.getElementById("btn-mode-hier"),
  btnGrid: document.getElementById("btn-grid"),
  fileInput: document.getElementById("file-input"),
};

function getHatchPattern(ctx, style) {
  if (style.hatch === "none") return null;
  const key = `${style.stroke}_${style.hatch}`;
  if (state.hatchCache.has(key)) return state.hatchCache.get(key);
  const pCanvas = document.createElement("canvas");
  pCanvas.width = 12;
  pCanvas.height = 12;
  const pctx = pCanvas.getContext("2d");
  pctx.fillStyle = style.fill;
  pctx.fillRect(0, 0, 12, 12);
  pctx.strokeStyle = style.stroke + "88";
  pctx.lineWidth = 1;
  pctx.beginPath();
  if (style.hatch === "diag") {
    pctx.moveTo(0, 12);
    pctx.lineTo(12, 0);
  } else if (style.hatch === "diag2") {
    pctx.moveTo(0, 0);
    pctx.lineTo(12, 12);
  } else if (style.hatch === "cross") {
    pctx.moveTo(0, 0);
    pctx.lineTo(12, 12);
    pctx.moveTo(0, 12);
    pctx.lineTo(12, 0);
  } else if (style.hatch === "dot") {
    pctx.fillStyle = style.stroke + "99";
    pctx.fillRect(3, 3, 2, 2);
    pctx.fillRect(9, 9, 2, 2);
  }
  pctx.stroke();
  const pat = ctx.createPattern(pCanvas, "repeat");
  state.hatchCache.set(key, pat);
  return pat;
}

function collectKnownLayers() {
  const counts = new Map();
  const add = (l, d) => {
    const k = `${l}:${d}`;
    counts.set(k, (counts.get(k) || 0) + 1);
  };
  if (state.flatData && state.flatData.polygons) {
    for (const p of state.flatData.polygons) add(p.layer, p.datatype);
  }
  if (state.lib && state.lib.cells) {
    const cell = state.lib.cells[state.selectedCellIdx];
    if (cell) {
      for (const el of cell.elements) {
        if (el.kind === "boundary" || el.kind === "path") add(el.layer, el.datatype);
        else if (el.kind === "box") add(el.layer, el.boxtype);
        else if (el.kind === "node") add(el.layer, el.nodetype);
        else if (el.kind === "text") add(el.layer, el.texttype);
      }
    }
  }
  return Array.from(counts.entries())
    .map(([k, cnt]) => {
      const [l, d] = k.split(":").map(Number);
      return { key: k, layer: l, datatype: d, count: cnt };
    })
    .sort((a, b) => (a.layer !== b.layer ? a.layer - b.layer : a.datatype - b.datatype));
}

function loadRawGds(bytes, label) {
  state.rawGds = bytes;
  state.hiddenLayers.clear();
  const decoded = state.engine.callJson(1, bytes, 5, -1, 0);
  if (!decoded.ok) {
    // Fallback to pure audit when stream is severely malformed
    const auditOnly = state.engine.callJson(6, bytes, 5, -1, 0);
    state.lib = {
      ok: false,
      name: label,
      user_unit_per_dbu: 0.001,
      meters_per_dbu: 1e-9,
      top_cells: [],
      dag: { edges: [], dangling_refs: [], cycles: [] },
      cells: [],
      audit: auditOnly.audit,
    };
    state.flatData = { bbox: null, polygons: [], texts: [] };
    state.density = { chip_bbox: null, chip_area_um2: 0, layers: [], max_tile_density: 0, min_tile_density: 0, tiles: [] };
    renderAll();
    return;
  }
  state.lib = decoded;
  const topName = decoded.top_cells.length > 0 ? decoded.top_cells[0] : (decoded.cells[0]?.name ?? "");
  const idx = Math.max(0, decoded.cells.findIndex((c) => c.name === topName));
  selectCell(idx, true);
}

function selectCell(idx, refit = true) {
  if (!state.lib || !state.lib.cells[idx]) return;
  state.selectedCellIdx = idx;
  const flatRes = state.engine.callJson(2, state.rawGds, idx, -1, 1);
  if (flatRes.ok) {
    state.flatData = flatRes;
  } else {
    // Cyclic reference fallback: flatten depth 0 so user can still inspect the cell safely
    const d0 = state.engine.callJson(2, state.rawGds, idx, 0, 1);
    state.flatData = d0.ok ? d0 : { bbox: null, polygons: [], texts: [] };
  }
  const denRes = state.engine.callJson(7, state.rawGds, idx, 4, 4);
  if (denRes.ok) {
    state.density = denRes.density;
  } else {
    state.density = { chip_bbox: state.flatData.bbox, chip_area_um2: 0, layers: [], max_tile_density: 0, min_tile_density: 0, tiles: [] };
  }
  renderAll();
  if (refit) fitToView();
}

function fitToView() {
  const bb = computeActiveBBox();
  const rect = els.canvas.getBoundingClientRect();
  const w = Math.max(200, rect.width);
  const h = Math.max(200, rect.height);
  if (!bb) {
    state.cam = { x: 0, y: 0, scale: 0.1 };
    drawCanvas();
    return;
  }
  const bw = Math.max(10, bb.max_x - bb.min_x);
  const bh = Math.max(10, bb.max_y - bb.min_y);
  const scale = Math.min((w * 0.82) / bw, (h * 0.82) / bh);
  state.cam = {
    x: (bb.min_x + bb.max_x) * 0.5,
    y: (bb.min_y + bb.max_y) * 0.5,
    scale: Math.max(0.0001, scale),
  };
  drawCanvas();
}

function computeActiveBBox() {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  const includePts = (pts) => {
    for (const p of pts) {
      if (p[0] < minX) minX = p[0];
      if (p[1] < minY) minY = p[1];
      if (p[0] > maxX) maxX = p[0];
      if (p[1] > maxY) maxY = p[1];
    }
  };
  if (state.viewMode === "flat" && state.flatData) {
    for (const poly of state.flatData.polygons) {
      if (!state.hiddenLayers.has(`${poly.layer}:${poly.datatype}`)) {
        includePts(poly.points);
      }
    }
    if (minX === Infinity && state.flatData.bbox) return state.flatData.bbox;
  } else if (state.lib && state.lib.cells[state.selectedCellIdx]) {
    const cell = state.lib.cells[state.selectedCellIdx];
    for (const el of cell.elements) {
      if (el.kind === "boundary" || el.kind === "box") includePts(el.points);
      else if (el.kind === "path") includePts(el.polygon.length ? el.polygon : el.points);
      else if (el.kind === "sref") includePts([el.origin]);
      else if (el.kind === "aref") includePts([el.origin, el.col_end, el.row_end]);
      else if (el.kind === "text") includePts([el.origin]);
    }
  }
  return minX === Infinity ? null : { min_x: minX, min_y: minY, max_x: maxX, max_y: maxY };
}

function renderLayers() {
  const layers = collectKnownLayers();
  els.layerList.innerHTML = "";
  if (layers.length === 0) {
    els.layerList.innerHTML = `<div class="layer-meta" style="padding:8px">无可见工艺图层</div>`;
    return;
  }
  for (const l of layers) {
    const st = layerStyle(l.layer, l.datatype);
    const row = document.createElement("label");
    row.className = "layer-row";
    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.checked = !state.hiddenLayers.has(l.key);
    cb.addEventListener("change", () => {
      if (cb.checked) state.hiddenLayers.delete(l.key);
      else state.hiddenLayers.add(l.key);
      drawCanvas();
    });
    const sw = document.createElement("span");
    sw.className = "layer-swatch";
    sw.style.background = st.fill;
    sw.style.borderColor = st.stroke;
    const nm = document.createElement("span");
    nm.className = "layer-name";
    nm.textContent = st.label;
    const meta = document.createElement("span");
    meta.className = "layer-meta";
    meta.textContent = String(l.count);
    row.append(cb, sw, nm, meta);
    els.layerList.appendChild(row);
  }
}

function renderCells() {
  els.cellList.innerHTML = "";
  const cells = state.lib?.cells || [];
  els.cellCount.textContent = String(cells.length);
  const tops = new Set(state.lib?.top_cells || []);
  const cycNodes = new Set((state.lib?.dag?.cycles || []).flat());
  cells.forEach((cell, idx) => {
    const btn = document.createElement("button");
    btn.className = "cell-item" + (idx === state.selectedCellIdx ? " active" : "");
    const left = document.createElement("span");
    left.textContent = cell.name;
    const tags = document.createElement("span");
    tags.className = "cell-tags";
    if (tops.has(cell.name)) {
      const t = document.createElement("span");
      t.className = "tag tag-top";
      t.textContent = "TOP";
      tags.appendChild(t);
    }
    if (cycNodes.has(cell.name)) {
      const c = document.createElement("span");
      c.className = "tag tag-cyc";
      c.textContent = "CYCLE";
      tags.appendChild(c);
    }
    const ec = document.createElement("span");
    ec.className = "tag tag-elem";
    ec.textContent = String(cell.elements.length);
    tags.appendChild(ec);
    btn.append(left, tags);
    btn.addEventListener("click", () => selectCell(idx, true));
    els.cellList.appendChild(btn);
  });
}

function renderDensity() {
  const den = state.density;
  if (!den || !den.chip_bbox) {
    els.chipAreaPill.textContent = "0 µm²";
    els.densitySummary.innerHTML = `<div class="stat-box"><span class="stat-label">状态</span><span class="stat-val">无几何图形</span></div>`;
    els.densityBars.innerHTML = "";
    return;
  }
  const umPerDbu = (state.lib?.meters_per_dbu || 1e-9) * 1e6;
  const wUm = (den.chip_bbox.max_x - den.chip_bbox.min_x) * umPerDbu;
  const hUm = (den.chip_bbox.max_y - den.chip_bbox.min_y) * umPerDbu;
  els.chipAreaPill.textContent = `${den.chip_area_um2.toFixed(2)} µm²`;
  els.densitySummary.innerHTML = `
    <div class="stat-box"><span class="stat-label">包围盒尺寸</span><span class="stat-val">${wUm.toFixed(2)} × ${hUm.toFixed(2)} µm</span></div>
    <div class="stat-box"><span class="stat-label">CMP 4×4 窗密度</span><span class="stat-val">${(den.min_tile_density * 100).toFixed(1)}%–${(den.max_tile_density * 100).toFixed(1)}%</span></div>
  `;
  els.densityBars.innerHTML = "";
  for (const l of den.layers) {
    const st = layerStyle(l.layer, l.datatype);
    const row = document.createElement("div");
    row.className = "density-row";
    const pct = Math.min(100, Math.max(0, l.density_ratio * 100));
    row.innerHTML = `
      <div class="density-head">
        <span>${st.label} (${l.polygon_count})</span>
        <span style="font-family:var(--font-mono)">${l.area_um2.toFixed(3)} µm² · ${pct.toFixed(1)}%</span>
      </div>
      <div class="density-track">
        <div class="density-fill" style="width:${pct.toFixed(2)}%;background:${st.stroke}"></div>
      </div>
    `;
    els.densityBars.appendChild(row);
  }
}

function renderAudit() {
  const rep = state.lib?.audit;
  els.auditList.innerHTML = "";
  if (!rep) {
    els.auditPill.textContent = "0";
    els.auditBanner.className = "audit-banner audit-ok";
    els.auditBanner.textContent = "等待版图数据";
    return;
  }
  const total = rep.error_count + rep.warning_count;
  els.auditPill.textContent = `${rep.error_count}E / ${rep.warning_count}W`;
  if (total === 0) {
    els.auditBanner.className = "audit-banner audit-ok";
    els.auditBanner.textContent = `流片体检通过 · ${rep.record_count} 条记录 / ${rep.cell_count} 单元 · 0 错误`;
  } else {
    els.auditBanner.className = "audit-banner audit-fail";
    els.auditBanner.textContent = `发现 ${rep.error_count} 项严重错误 · ${rep.warning_count} 项警告`;
  }
  for (const iss of rep.issues) {
    const card = document.createElement("div");
    card.className = "issue-card" + (iss.severity === "warning" ? " warn" : "");
    const loc = iss.record_index >= 0 ? `rec#${iss.record_index} @${iss.byte_offset}B` : "AST";
    card.innerHTML = `
      <div class="issue-top">
        <span>${iss.code} · ${iss.severity.toUpperCase()}</span>
        <span class="issue-meta">${iss.cell_name || "<lib>"} (${loc})</span>
      </div>
      <div class="issue-msg"></div>
    `;
    card.querySelector(".issue-msg").textContent = iss.message;
    els.auditList.appendChild(card);
  }
}

function renderAll() {
  renderLayers();
  renderCells();
  renderDensity();
  renderAudit();
  const cname = state.lib?.cells?.[state.selectedCellIdx]?.name || state.lib?.name || "-";
  const modeLabel = state.viewMode === "flat" ? "展平视图" : "层次视图";
  const polyCnt = state.viewMode === "flat"
    ? (state.flatData?.polygons?.length ?? 0)
    : (state.lib?.cells?.[state.selectedCellIdx]?.elements?.length ?? 0);
  els.viewportMeta.textContent = `${state.lib?.name || ""} · ${cname} · ${modeLabel} (${polyCnt})`;
  drawCanvas();
}

function worldToScreen(wx, wy, w, h) {
  return [
    (wx - state.cam.x) * state.cam.scale + w * 0.5,
    h * 0.5 - (wy - state.cam.y) * state.cam.scale,
  ];
}

function screenToWorld(sx, sy, w, h) {
  return [
    (sx - w * 0.5) / state.cam.scale + state.cam.x,
    state.cam.y - (sy - h * 0.5) / state.cam.scale,
  ];
}

function drawGrid(ctx, w, h) {
  const targetPx = 70;
  const rawStep = targetPx / state.cam.scale;
  const pow10 = Math.pow(10, Math.floor(Math.log10(rawStep)));
  let step = pow10;
  if (rawStep / pow10 > 5) step = 10 * pow10;
  else if (rawStep / pow10 > 2) step = 5 * pow10;
  else if (rawStep / pow10 > 1) step = 2 * pow10;
  step = Math.max(1, step);

  const [wx0, wy1] = screenToWorld(0, 0, w, h);
  const [wx1, wy0] = screenToWorld(w, h, w, h);

  ctx.strokeStyle = "rgba(148, 163, 184, 0.12)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = Math.floor(wx0 / step) * step; x <= wx1; x += step) {
    const [sx] = worldToScreen(x, 0, w, h);
    ctx.moveTo(sx, 0);
    ctx.lineTo(sx, h);
  }
  for (let y = Math.floor(wy0 / step) * step; y <= wy1; y += step) {
    const [, sy] = worldToScreen(0, y, w, h);
    ctx.moveTo(0, sy);
    ctx.lineTo(w, sy);
  }
  ctx.stroke();

  // Origin axes
  const [ox, oy] = worldToScreen(0, 0, w, h);
  ctx.strokeStyle = "rgba(56, 189, 248, 0.35)";
  ctx.beginPath();
  ctx.moveTo(ox, 0);
  ctx.lineTo(ox, h);
  ctx.moveTo(0, oy);
  ctx.lineTo(w, oy);
  ctx.stroke();

  // Physical scale bar
  const umPerDbu = (state.lib?.meters_per_dbu || 1e-9) * 1e6;
  const barPx = step * state.cam.scale;
  els.scaleBar.style.width = `${Math.round(Math.min(140, Math.max(30, barPx)))}px`;
  const barUm = (Math.round(Math.min(140, Math.max(30, barPx))) / state.cam.scale) * umPerDbu;
  els.scaleLabel.textContent = barUm >= 0.1 ? `${barUm.toFixed(2)} µm` : `${(barUm * 1000).toFixed(0)} nm`;
}

function drawPolygon(ctx, pts, layer, datatype, w, h) {
  if (!pts || pts.length < 2) return;
  const k = `${layer}:${datatype}`;
  if (state.hiddenLayers.has(k)) return;
  const st = layerStyle(layer, datatype);
  ctx.beginPath();
  for (let i = 0; i < pts.length; i++) {
    const [sx, sy] = worldToScreen(pts[i][0], pts[i][1], w, h);
    if (i === 0) ctx.moveTo(sx, sy);
    else ctx.lineTo(sx, sy);
  }
  ctx.closePath();
  const pat = getHatchPattern(ctx, st);
  ctx.fillStyle = pat || st.fill;
  ctx.fill();
  ctx.strokeStyle = st.stroke;
  ctx.lineWidth = 1.25;
  ctx.stroke();
}

function drawTextLabel(ctx, x, y, text, layer, datatype, w, h) {
  if (state.hiddenLayers.has(`${layer}:${datatype}`)) return;
  const st = layerStyle(layer, datatype);
  const [sx, sy] = worldToScreen(x, y, w, h);
  ctx.fillStyle = st.stroke;
  ctx.beginPath();
  ctx.arc(sx, sy, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.font = "600 11px ui-monospace, monospace";
  ctx.fillStyle = "#f8fafc";
  ctx.fillText(text, sx + 5, sy - 4);
}

function drawCanvas() {
  const rect = els.canvas.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  const w = Math.max(1, Math.floor(rect.width));
  const h = Math.max(1, Math.floor(rect.height));
  if (els.canvas.width !== Math.floor(w * dpr) || els.canvas.height !== Math.floor(h * dpr)) {
    els.canvas.width = Math.floor(w * dpr);
    els.canvas.height = Math.floor(h * dpr);
  }
  const ctx = els.canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.fillStyle = "#060911";
  ctx.fillRect(0, 0, w, h);

  if (state.showGrid) drawGrid(ctx, w, h);

  if (state.viewMode === "flat" && state.flatData) {
    for (const poly of state.flatData.polygons) {
      drawPolygon(ctx, poly.points, poly.layer, poly.datatype, w, h);
    }
    for (const tx of state.flatData.texts) {
      drawTextLabel(ctx, tx.x, tx.y, tx.text, tx.layer, tx.texttype, w, h);
    }
  } else if (state.lib && state.lib.cells[state.selectedCellIdx]) {
    const cell = state.lib.cells[state.selectedCellIdx];
    for (const el of cell.elements) {
      if (el.kind === "boundary") drawPolygon(ctx, el.points, el.layer, el.datatype, w, h);
      else if (el.kind === "box") drawPolygon(ctx, el.points, el.layer, el.boxtype, w, h);
      else if (el.kind === "path") drawPolygon(ctx, el.polygon, el.layer, el.datatype, w, h);
      else if (el.kind === "text") drawTextLabel(ctx, el.origin[0], el.origin[1], el.text, el.layer, el.texttype, w, h);
      else if (el.kind === "sref") {
        const [sx, sy] = worldToScreen(el.origin[0], el.origin[1], w, h);
        ctx.strokeStyle = "#f59e0b";
        ctx.lineWidth = 1.5;
        ctx.strokeRect(sx - 6, sy - 6, 12, 12);
        ctx.font = "11px ui-monospace, monospace";
        ctx.fillStyle = "#fbbf24";
        ctx.fillText(`SREF ${el.sname}`, sx + 8, sy + 4);
      } else if (el.kind === "aref") {
        const [ox, oy] = worldToScreen(el.origin[0], el.origin[1], w, h);
        const [cx, cy] = worldToScreen(el.col_end[0], el.col_end[1], w, h);
        const [rx, ry] = worldToScreen(el.row_end[0], el.row_end[1], w, h);
        const px4 = cx + (rx - ox);
        const py4 = cy + (ry - oy);
        ctx.save();
        ctx.setLineDash([5, 4]);
        ctx.strokeStyle = "#38bdf8";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(ox, oy);
        ctx.lineTo(cx, cy);
        ctx.lineTo(px4, py4);
        ctx.lineTo(rx, ry);
        ctx.closePath();
        ctx.stroke();
        ctx.restore();
        ctx.font = "700 11px ui-monospace, monospace";
        ctx.fillStyle = "#7dd3fc";
        ctx.fillText(`AREF ${el.sname} [${el.cols}×${el.rows}]`, ox + 6, oy - 6);
      }
    }
  }
}

function loadSample(idx) {
  document.querySelectorAll(".btn-sample").forEach((b) => {
    b.classList.toggle("active", Number(b.dataset.sample) === idx);
  });
  const res = state.engine.call(4, new Uint8Array(0), idx, -1, 0);
  if (res.status === 0) {
    loadRawGds(res.out, `sample_${idx}.gds`);
  }
}

function exportCurrentGds() {
  if (!state.engine || state.rawGds.length === 0) return;
  const visibleLayers = collectKnownLayers()
    .filter((l) => !state.hiddenLayers.has(l.key))
    .map((l) => [l.layer, l.datatype]);
  const cname = state.lib?.cells?.[state.selectedCellIdx]?.name || "";
  const opts = {
    cell: cname,
    flatten: state.viewMode === "flat",
    layers: visibleLayers,
  };
  const optBytes = state.engine.encoder.encode(JSON.stringify(opts));
  const payload = new Uint8Array(4 + optBytes.length + state.rawGds.length);
  const len = optBytes.length;
  payload[0] = (len >>> 24) & 0xff;
  payload[1] = (len >>> 16) & 0xff;
  payload[2] = (len >>> 8) & 0xff;
  payload[3] = len & 0xff;
  payload.set(optBytes, 4);
  payload.set(state.rawGds, 4 + optBytes.length);

  const res = state.engine.call(5, payload);
  if (res.status !== 0) return;
  const blob = new Blob([res.out], { type: "application/octet-stream" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `${cname || "export"}_${state.viewMode}.gds`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function wireEvents() {
  document.querySelectorAll(".btn-sample").forEach((btn) => {
    btn.addEventListener("click", () => loadSample(Number(btn.dataset.sample)));
  });

  els.btnModeFlat.addEventListener("click", () => {
    state.viewMode = "flat";
    els.btnModeFlat.classList.add("active");
    els.btnModeHier.classList.remove("active");
    renderAll();
    fitToView();
  });

  els.btnModeHier.addEventListener("click", () => {
    state.viewMode = "hier";
    els.btnModeHier.classList.add("active");
    els.btnModeFlat.classList.remove("active");
    renderAll();
    fitToView();
  });

  document.getElementById("btn-fit").addEventListener("click", fitToView);
  document.getElementById("btn-zoom-in").addEventListener("click", () => {
    state.cam.scale *= 1.35;
    drawCanvas();
  });
  document.getElementById("btn-zoom-out").addEventListener("click", () => {
    state.cam.scale = Math.max(0.0001, state.cam.scale / 1.35);
    drawCanvas();
  });
  els.btnGrid.addEventListener("click", () => {
    state.showGrid = !state.showGrid;
    els.btnGrid.classList.toggle("active", state.showGrid);
    drawCanvas();
  });
  document.getElementById("btn-export").addEventListener("click", exportCurrentGds);

  document.getElementById("btn-layers-all").addEventListener("click", () => {
    state.hiddenLayers.clear();
    renderLayers();
    drawCanvas();
  });
  document.getElementById("btn-layers-none").addEventListener("click", () => {
    for (const l of collectKnownLayers()) state.hiddenLayers.add(l.key);
    renderLayers();
    drawCanvas();
  });

  els.fileInput.addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const buf = new Uint8Array(await file.arrayBuffer());
    document.querySelectorAll(".btn-sample").forEach((b) => b.classList.remove("active"));
    loadRawGds(buf, file.name);
  });

  els.dropZone.addEventListener("dragover", (e) => {
    e.preventDefault();
    els.dropOverlay.classList.remove("hidden");
  });
  els.dropZone.addEventListener("dragleave", () => {
    els.dropOverlay.classList.add("hidden");
  });
  els.dropZone.addEventListener("drop", async (e) => {
    e.preventDefault();
    els.dropOverlay.classList.add("hidden");
    const file = e.dataTransfer?.files?.[0];
    if (!file) return;
    const buf = new Uint8Array(await file.arrayBuffer());
    document.querySelectorAll(".btn-sample").forEach((b) => b.classList.remove("active"));
    loadRawGds(buf, file.name);
  });

  els.canvas.addEventListener("wheel", (e) => {
    e.preventDefault();
    const rect = els.canvas.getBoundingClientRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;
    const [wx, wy] = screenToWorld(sx, sy, rect.width, rect.height);
    const factor = e.deltaY < 0 ? 1.18 : 1 / 1.18;
    state.cam.scale = Math.max(0.0001, Math.min(500, state.cam.scale * factor));
    const [nx, ny] = screenToWorld(sx, sy, rect.width, rect.height);
    state.cam.x += wx - nx;
    state.cam.y += wy - ny;
    drawCanvas();
  }, { passive: false });

  els.canvas.addEventListener("mousedown", (e) => {
    state.dragging = true;
    state.dragLast = { x: e.clientX, y: e.clientY };
  });
  window.addEventListener("mouseup", () => { state.dragging = false; });
  window.addEventListener("mousemove", (e) => {
    const rect = els.canvas.getBoundingClientRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;
    if (sx >= 0 && sx <= rect.width && sy >= 0 && sy <= rect.height) {
      const [wx, wy] = screenToWorld(sx, sy, rect.width, rect.height);
      const umPerDbu = (state.lib?.meters_per_dbu || 1e-9) * 1e6;
      els.cursorCoords.textContent =
        `X: ${(wx * umPerDbu).toFixed(3)} µm · Y: ${(wy * umPerDbu).toFixed(3)} µm (${Math.round(wx)}, ${Math.round(wy)} DBU)`;
    }
    if (!state.dragging) return;
    const dx = e.clientX - state.dragLast.x;
    const dy = e.clientY - state.dragLast.y;
    state.dragLast = { x: e.clientX, y: e.clientY };
    state.cam.x -= dx / state.cam.scale;
    state.cam.y += dy / state.cam.scale;
    drawCanvas();
  });

  new ResizeObserver(() => drawCanvas()).observe(els.canvas);
}

async function boot() {
  wireEvents();
  try {
    state.engine = await MoonGdsEngine.load();
    if (state.engine.kind === "wasm-gc") {
      els.badge.className = "badge badge-wasm";
      els.badge.textContent = "MoonBit Wasm-GC";
    } else {
      els.badge.className = "badge badge-js";
      els.badge.textContent = "MoonBit JS Fallback";
    }
    loadSample(0);
  } catch (err) {
    els.badge.className = "badge badge-err";
    els.badge.textContent = "Engine Error";
    els.viewportMeta.textContent = String(err);
  }
}

boot();
