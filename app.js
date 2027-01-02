const BORDER_COLORS_LIGHT = {
  red: '#ef4444',
  blue: '#2563eb',
  green: '#16a34a',
  amber: '#d97706',
  purple: '#9333ea',
  cyan: '#0891b2',
  bold: '#111113'
};

const BORDER_COLORS_DARK = {
  red: '#f87171',
  blue: '#60a5fa',
  green: '#4ade80',
  amber: '#fbbf24',
  purple: '#c084fc',
  cyan: '#22d3ee',
  bold: '#f4f4f6'
};

const DRAW_COLORS_LIGHT = {
  ink: '#111113',
  red: '#ef4444',
  blue: '#2563eb',
  green: '#16a34a',
  amber: '#d97706',
  purple: '#9333ea'
};

const DRAW_COLORS_DARK = {
  ink: '#f4f4f6',
  red: '#f87171',
  blue: '#60a5fa',
  green: '#4ade80',
  amber: '#fbbf24',
  purple: '#c084fc'
};

const state = {
  cols: 8,
  rows: 8,
  zoom: 1.0,
  axisMode: 'normal',
  customXLabels: {},
  customYLabels: {},
  toolMode: 'cross',
  activePen: 'ink',
  activeCellBorder: 'red',
  activeDrawColor: 'ink',
  penWidth: 2.5,
  grid: [],
  borderGrid: [],
  bgGrid: [],
  xThreadColors: [],
  yThreadColors: [],
  strokes: [],
  history: [],
  historyIndex: -1,
  isDrawing: false,
  drawMode: 'paint',
  checklistMode: false,
  checkedSteps: {},
  currentPlanModal: null,
  draftType: 'auto',
  planZoom: 1.0,
  planBaseW: 0,
  planBaseH: 0
};

const repeatInput = document.getElementById('repeatInput');
const applySizeBtn = document.getElementById('applySizeBtn');
const weaveGrid = document.getElementById('weaveGrid');
const gridScrollArea = document.getElementById('gridScrollArea');
const gridStage = document.getElementById('gridStage');
const drawOverlay = document.getElementById('drawOverlay');
const yAxis = document.getElementById('yAxis');
const xAxis = document.getElementById('xAxis');
const cornerHash = document.getElementById('cornerHash');
const themeBtn = document.getElementById('themeBtn');
const undoBtn = document.getElementById('undoBtn');
const redoBtn = document.getElementById('redoBtn');
const clearBtn = document.getElementById('clearBtn');
const saveHistoryBtn = document.getElementById('saveHistoryBtn');
const exportBtn = document.getElementById('exportBtn');
const designTitle = document.getElementById('designTitle');
const footerHint = document.getElementById('footerHint');

const axisModeSelect = document.getElementById('axisModeSelect');
const autoDiamondBtn = document.getElementById('autoDiamondBtn');
const autoDiaperBtn = document.getElementById('autoDiaperBtn');
const autoFillBtn = document.getElementById('autoFillBtn');

const AUTO_FILL_RULES = {
  'regular-matt': { mode: 'copy-invert', label: 'কপি+উল্টো (৪-ভাগ)', tip: 'নিচে-বামের ভাগ থেকে বাকি ৩ ভাগ কপি ও উল্টো (Up↔Down) করুন' },
  'stitch-matt': { mode: 'copy-invert', label: 'কপি+উল্টো (৪-ভাগ)', tip: 'নিচে-বামের ভাগ থেকে বাকি ৩ ভাগ কপি ও উল্টো (Up↔Down) করুন' },
  'fancy-matt': { mode: 'copy-invert', label: 'কপি+উল্টো (৪-ভাগ)', tip: 'নিচে-বামের ভাগ থেকে বাকি ৩ ভাগ কপি ও উল্টো (Up↔Down) করুন' },
  'mock-leno': { mode: 'copy-invert', label: 'কপি+উল্টো (৪-ভাগ)', tip: 'নিচে-বামের ভাগ থেকে বাকি ৩ ভাগ কপি ও উল্টো (Up↔Down) করুন' },
  'cw-birds-eye': { mode: 'copy-invert', label: 'কপি+উল্টো (৪-ভাগ)', tip: 'নিচে-বামের Motif থেকে বাকি ৩ ভাগ কপি ও উল্টো (Up↔Down) করুন' },
  'horizontal-zigzag': { mode: 'zigzag-h', label: 'মিরর (Horizontal)', tip: 'বামের অর্ধেক থেকে ডানপাশে Zig-zag মিরর করুন' },
  'vertical-zigzag': { mode: 'zigzag-v', label: 'মিরর (Vertical)', tip: 'নিচের অর্ধেক থেকে ওপরে Zig-zag মিরর করুন' },
  'horizontal-herringbone': { mode: 'herringbone-h', label: 'মিরর+উল্টো (H)', tip: 'বামের অর্ধেক থেকে ডানপাশে উল্টে (Herringbone) বসান' },
  'vertical-herringbone': { mode: 'herringbone-v', label: 'মিরর+উল্টো (V)', tip: 'নিচের অর্ধেক থেকে ওপরে উল্টে (Herringbone) বসান' },
  'crepe-reversing': { mode: 'crepe-reverse', label: 'রিভার্স (৪-ভাগ)', tip: 'আঁকা মোটিফ থেকে বাকি ৩ ভাগ ডানে-বামে ও Up↔Down উল্টে বসান' }
};

function syncAutoFillBtn(designId) {
  if (!autoFillBtn) return;
  const rule = AUTO_FILL_RULES[designId || ''];
  if (!rule) {
    autoFillBtn.style.display = 'none';
    autoFillBtn.dataset.fillMode = '';
    return;
  }
  autoFillBtn.textContent = rule.label;
  autoFillBtn.title = rule.tip;
  autoFillBtn.dataset.fillMode = rule.mode;
  autoFillBtn.style.display = 'inline-flex';
}

const crossBar = document.getElementById('crossBar');
const cellBorderBar = document.getElementById('cellBorderBar');
const drawBar = document.getElementById('drawBar');
const clearCellBdBtn = document.getElementById('clearCellBdBtn');
const clearDrawBtn = document.getElementById('clearDrawBtn');
const drawUndoBtn = document.getElementById('drawUndoBtn');
const penSizeRange = document.getElementById('penSizeRange');
const penSizeVal = document.getElementById('penSizeVal');

const zoomOutBtn = document.getElementById('zoomOutBtn');
const zoomInBtn = document.getElementById('zoomInBtn');
const zoomResetBtn = document.getElementById('zoomResetBtn');

const stepsToggleBtn = document.getElementById('stepsToggleBtn');
const historyToggleBtn = document.getElementById('historyToggleBtn');
const stepsDrawer = document.getElementById('stepsDrawer');
const historyDrawer = document.getElementById('historyDrawer');
const closeStepsBtn = document.getElementById('closeStepsBtn');
const closeHistoryBtn = document.getElementById('closeHistoryBtn');
const modeToggleBtn = document.getElementById('modeToggleBtn');
const stepsTextarea = document.getElementById('stepsTextarea');
const stepsChecklist = document.getElementById('stepsChecklist');
const historyList = document.getElementById('historyList');
const toastEl = document.getElementById('toast');

const openDraftBtn = document.getElementById('openDraftBtn');
const openLiftBtn = document.getElementById('openLiftBtn');
const openFullPlanBtn = document.getElementById('openFullPlanBtn');
const planModalBackdrop = document.getElementById('planModalBackdrop');
const planModalTitle = document.getElementById('planModalTitle');
const planModalBody = document.getElementById('planModalBody');
const draftTypeSelect = document.getElementById('draftTypeSelect');
const exportPlanPngBtn = document.getElementById('exportPlanPngBtn');
const closePlanModalBtn = document.getElementById('closePlanModalBtn');
const planZoomOutBtn = document.getElementById('planZoomOutBtn');
const planZoomResetBtn = document.getElementById('planZoomResetBtn');
const planZoomInBtn = document.getElementById('planZoomInBtn');

let toastTimer = null;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
}

function bnToEnDigits(str) {
  const bn = '০১২৩৪৫৬৭৮৯';
  return str.replace(/[০-৯]/g, d => String(bn.indexOf(d)));
}

function parseRepeatSize(raw) {
  const normalized = bnToEnDigits(String(raw || '').trim());
  const nums = normalized.match(/\d+/g);
  if (!nums || nums.length === 0) return null;
  const w = parseInt(nums[0], 10);
  const h = nums.length >= 2 ? parseInt(nums[1], 10) : w;
  if (isNaN(w) || isNaN(h)) return null;
  return {
    cols: Math.max(2, Math.min(40, w)),
    rows: Math.max(2, Math.min(40, h))
  };
}

function createEmptyGrid(rows, cols) {
  return Array.from({ length: rows }, () => Array(cols).fill(null));
}

function cloneGrid(g) {
  return g.map(row => [...row]);
}

function cloneStrokes(s) {
  return s.map(st => ({
    colorKey: st.colorKey,
    width: st.width || 2.5,
    points: st.points.map(p => ({ cx: p.cx, cy: p.cy }))
  }));
}

function pushHistory() {
  state.history = state.history.slice(0, state.historyIndex + 1);
  state.history.push({
    grid: cloneGrid(state.grid),
    borderGrid: cloneGrid(state.borderGrid),
    strokes: cloneStrokes(state.strokes)
  });
  if (state.history.length > 60) state.history.shift();
  state.historyIndex = state.history.length - 1;
}

function getBaseCellSize() {
  const maxWidth = Math.min(window.innerWidth - 84, 680);
  const maxHeight = Math.min(window.innerHeight - 340, 520);
  const byWidth = Math.floor(maxWidth / state.cols);
  const byHeight = Math.floor(maxHeight / state.rows);
  return Math.max(22, Math.min(42, Math.min(byWidth, byHeight)));
}

function getCellSize() {
  const base = getBaseCellSize();
  return Math.max(14, Math.min(84, Math.round(base * state.zoom)));
}

function updateZoomLabel() {
  zoomResetBtn.textContent = `${Math.round(state.zoom * 100)}%`;
}

function setZoom(nextZoom) {
  state.zoom = Math.max(0.5, Math.min(2.5, Math.round(nextZoom * 10) / 10));
  updateZoomLabel();
  renderGrid();
}

zoomInBtn.addEventListener('click', () => setZoom(state.zoom + 0.15));
zoomOutBtn.addEventListener('click', () => setZoom(state.zoom - 0.15));
zoomResetBtn.addEventListener('click', () => setZoom(1.0));

gridScrollArea.addEventListener('wheel', (e) => {
  if (e.ctrlKey) {
    e.preventDefault();
    setZoom(state.zoom + (e.deltaY < 0 ? 0.1 : -0.1));
  }
}, { passive: false });

// Two-finger Pinch-to-Zoom on mobile for Main Grid
let pinchStartDist = 0;
let pinchZoom = 1;
const spread = t => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);

gridScrollArea.addEventListener('touchstart', (e) => {
  if (e.touches.length !== 2) return;
  pinchStartDist = spread(e.touches);
  pinchZoom = state.zoom;
  touchTapCandidate = null;
  if (activeStroke) { state.strokes.splice(state.strokes.indexOf(activeStroke), 1); activeStroke = null; renderOverlayStrokes(); }
  const box = gridStage.getBoundingClientRect();
  gridStage.style.transformOrigin = `${(e.touches[0].clientX + e.touches[1].clientX) / 2 - box.left}px ${(e.touches[0].clientY + e.touches[1].clientY) / 2 - box.top}px`;
}, { passive: true });

gridScrollArea.addEventListener('touchmove', (e) => {
  if (e.touches.length !== 2 || !pinchStartDist) return;
  e.preventDefault();
  pinchZoom = Math.max(0.5, Math.min(2.5, state.zoom * spread(e.touches) / pinchStartDist));
  gridStage.style.transform = `scale(${pinchZoom / state.zoom})`;
}, { passive: false });

const endPinch = (e) => {
  if (e.touches.length >= 2 || !pinchStartDist) return;
  pinchStartDist = 0;
  gridStage.style.transform = '';
  state.zoom = pinchZoom;
  updateZoomLabel();
  renderGrid();
};
gridScrollArea.addEventListener('touchend', endPinch, { passive: true });
gridScrollArea.addEventListener('touchcancel', endPinch, { passive: true });

function updatePresetHighlight() {
  document.querySelectorAll('.preset-btn').forEach(btn => {
    const w = parseInt(btn.dataset.w, 10);
    const h = parseInt(btn.dataset.h, 10);
    btn.classList.toggle('is-active', w === state.cols && h === state.rows);
  });
}

// Helper: maps index i in [0..total-1] to base index [0..half-1] for Diamond (1,2,3,4, 3,2,1,4)
function getDiamondSourceIndex(idx, total) {
  const half = Math.ceil(total / 2);
  if (idx < half) return idx;
  if (total % 2 === 0 && idx === total - 1) return half - 1;
  const offset = idx - half; // 0, 1, 2...
  return Math.max(0, half - 2 - offset);
}

// Dynamic Axis Labels for Normal, Diamond, Diaper, Quarters (works for ANY N, even or odd!)
function getAxisLabel(idx, total, isX) {
  const customMap = isX ? state.customXLabels : state.customYLabels;
  if (customMap && Object.prototype.hasOwnProperty.call(customMap, idx)) {
    return customMap[idx];
  }
  if (state.axisMode === 'normal' || state.axisMode === 'quarters') {
    return String(idx + 1);
  }
  if (state.axisMode === 'diamond') {
    return String(getDiamondSourceIndex(idx, total) + 1);
  }
  const half = Math.ceil(total / 2);
  if (idx < half) {
    return String(idx + 1);
  }
  const mirrorIdx = total - 1 - idx;
  const num = mirrorIdx + 1;
  return `${num}'`;
}

function hasSplitLines() {
  return state.axisMode === 'diamond' || state.axisMode === 'diaper' || state.axisMode === 'quarters';
}

function getCellBorderColor(bdKey) {
  if (!bdKey || bdKey === 'none') return '';
  const isDark = document.body.classList.contains('dark');
  return (isDark ? BORDER_COLORS_DARK : BORDER_COLORS_LIGHT)[bdKey] || '';
}

const DC_SYM_SVG = {
  'dc-back': '<svg class="cell-sym-svg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2.1"/><path d="M6.8 6.8l10.4 10.4M17.2 6.8L6.8 17.2" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/></svg>',
  'dc-mutual': '<svg class="cell-sym-svg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7.5" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>',
  'dc-b2f': '<svg class="cell-sym-svg" viewBox="0 0 24 24" aria-hidden="true"><polygon points="12,4 20.5,19 3.5,19" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/></svg>',
  'dc-f2b': '<svg class="cell-sym-svg" viewBox="0 0 24 24" aria-hidden="true"><polygon points="12,4 20.5,19 3.5,19" fill="currentColor" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/></svg>',
  'dc-wadded': '<svg class="cell-sym-svg" viewBox="0 0 24 24" aria-hidden="true"><polygon points="12,3.5 20.5,12 12,20.5 3.5,12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/></svg>'
};
const DC_PEN_IDS = new Set(Object.keys(DC_SYM_SVG));

function syncDoubleClothPens(design) {
  const isDC = !!(design && design.family === 'double-cloth');
  document.body.classList.toggle('is-double-cloth', isDC);
  if (!isDC && DC_PEN_IDS.has(state.activePen)) {
    const inkBtn = document.querySelector('.pen-btn[data-pen="ink"]');
    document.querySelectorAll('.pen-btn').forEach(b => b.classList.toggle('is-active', b === inkBtn));
    state.activePen = 'ink';
  }
}

function applyCellVisuals(el, r, c) {
  const mark = state.grid[r][c];
  const bdKey = state.borderGrid[r][c];
  const bgKey = (state.bgGrid && state.bgGrid[r]) ? state.bgGrid[r][c] : null;

  el.classList.remove('mark-ink', 'mark-blue', 'mark-green', 'mark-amber', 'mark-red', 'mark-purple', 'mark-stitch', 'mark-dc-back', 'mark-dc-mutual', 'mark-dc-b2f', 'mark-dc-f2b', 'mark-dc-wadded', 'bg-orange', 'bg-blue', 'bg-green', 'bg-red');
  el.textContent = '';
  if (bgKey) el.classList.add(`bg-${bgKey}`);
  if (mark) {
    el.classList.add(`mark-${mark}`);
    if (DC_SYM_SVG[mark]) el.innerHTML = DC_SYM_SVG[mark];
    else el.textContent = mark === 'stitch' ? '' : '×';
  }

  const bdColor = getCellBorderColor(bdKey);
  el.style.boxShadow = bdColor ? `inset 0 0 0 2.5px ${bdColor}` : '';
}

function renderGrid() {
  const cellSize = getCellSize();
  const fontSize = Math.max(10, Math.floor(cellSize * 0.56));
  const labelFont = Math.max(10, Math.min(13.5, Math.floor(cellSize * 0.38)));

  const splitCol = hasSplitLines() ? Math.ceil(state.cols / 2) - 1 : -1;
  const splitRow = hasSplitLines() ? Math.floor(state.rows / 2) : -1;

  weaveGrid.style.gridTemplateColumns = `repeat(${state.cols}, ${cellSize}px)`;
  weaveGrid.style.gridTemplateRows = `repeat(${state.rows}, ${cellSize}px)`;

  const isCWGrid = Array.isArray(state.bgGrid) && state.bgGrid.some(row => Array.isArray(row) && row.some(Boolean));
  weaveGrid.classList.toggle('is-cw', isCWGrid);

  weaveGrid.innerHTML = '';
  yAxis.innerHTML = '';
  xAxis.innerHTML = '';

  const threadHex = { orange: '#f97316', blue: '#2563eb', green: '#16a34a', red: '#dc2626' };
  const threadLetter = { orange: 'O', blue: 'B', green: 'G', red: 'R' };

  for (let r = state.rows - 1; r >= 0; r--) {
    const yLab = document.createElement('div');
    yLab.className = 'y-label';
    yLab.dataset.row = r;
    yLab.style.height = `${cellSize}px`;
    yLab.style.fontSize = `${labelFont}px`;
    const baseYLbl = getAxisLabel(r, state.rows, false);
    const yt = state.yThreadColors && state.yThreadColors[r];
    if (yt && threadHex[yt]) {
      yLab.classList.add('has-cw-tag');
      yLab.style.boxShadow = `inset 4px 0 0 ${threadHex[yt]}`;
      yLab.innerHTML = `<span class="cw-tag cw-tag-${yt}">${threadLetter[yt]}</span><span>${baseYLbl}</span>`;
    } else {
      yLab.textContent = baseYLbl;
    }
    yLab.title = `রো ${r + 1} (ডাবল-ক্লিক: নাম্বার বদলান | সেল-বর্ডার মোডে ক্লিক: পুরো রো মার্ক)`;
    yAxis.appendChild(yLab);

    for (let c = 0; c < state.cols; c++) {
      const cell = document.createElement('div');
      cell.className = 'cell';
      if (c === state.cols - 1) cell.classList.add('last-col');
      if (r === 0) cell.classList.add('last-row');
      if (c === splitCol && c < state.cols - 1) cell.classList.add('split-right');
      if (r === splitRow && r > 0) cell.classList.add('split-bottom');

      cell.dataset.r = r;
      cell.dataset.c = c;
      cell.style.width = `${cellSize}px`;
      cell.style.height = `${cellSize}px`;
      cell.style.fontSize = `${fontSize}px`;

      applyCellVisuals(cell, r, c);
      weaveGrid.appendChild(cell);
    }
  }

  for (let c = 0; c < state.cols; c++) {
    const xLab = document.createElement('div');
    xLab.className = 'x-label';
    xLab.dataset.col = c;
    xLab.style.width = `${cellSize}px`;
    xLab.style.fontSize = `${labelFont}px`;
    const baseXLbl = getAxisLabel(c, state.cols, true);
    const xt = state.xThreadColors && state.xThreadColors[c];
    if (xt && threadHex[xt]) {
      xLab.classList.add('has-cw-tag');
      xLab.style.boxShadow = `inset 0 -4px 0 ${threadHex[xt]}`;
      xLab.innerHTML = `<span>${baseXLbl}</span><span class="cw-tag cw-tag-${xt}">${threadLetter[xt]}</span>`;
    } else {
      xLab.textContent = baseXLbl;
    }
    xLab.title = `কলাম ${c + 1} (ডাবল-ক্লিক: নাম্বার বদলান | সেল-বর্ডার মোডে ক্লিক: পুরো কলাম মার্ক)`;
    xAxis.appendChild(xLab);
  }

  cornerHash.style.fontSize = `${labelFont}px`;
  updatePresetHighlight();
  renderOverlayStrokes();
}

axisModeSelect.addEventListener('change', () => {
  const def = (window.FSD_DESIGNS || []).find(d => d.id === axisModeSelect.value);
  state.axisMode = def ? (def.axisMode || 'normal') : axisModeSelect.value;
  autoDiamondBtn.style.display = state.axisMode === 'diamond' ? 'inline-flex' : 'none';
  autoDiaperBtn.style.display = state.axisMode === 'diaper' ? 'inline-flex' : 'none';
  if (axisModeSelect.value && typeof window.FSD_LOG_EVENT === 'function') {
    window.FSD_LOG_EVENT('select_design', {
      design_id: axisModeSelect.value,
      design_name: def ? def.name : axisModeSelect.value
    });
  }
  renderGrid();
});

function fillQuadrants(invertReverse) {
  const baseCols = Math.ceil(state.cols / 2);
  const baseRows = Math.ceil(state.rows / 2);

  if (!invertReverse) {
    // Diamond:
    // Step 1: Bottom-right mirrors base columns using Diamond mapping (1..4 | 3,2,1,4)
    for (let r = 0; r < baseRows; r++) {
      for (let c = baseCols; c < state.cols; c++) {
        const srcC = getDiamondSourceIndex(c, state.cols);
        state.grid[r][c] = state.grid[r][srcC];
      }
    }
    // Step 2: Top half copies entire mapped base rows (3,2,1,4) across all columns
    for (let r = baseRows; r < state.rows; r++) {
      const srcR = getDiamondSourceIndex(r, state.rows);
      for (let c = 0; c < state.cols; c++) {
        state.grid[r][c] = state.grid[srcR][c];
      }
    }
  } else {
    // Diaper: Reverse (Up->Down, Down->Up)
    for (let r = 0; r < state.rows; r++) {
      for (let c = 0; c < state.cols; c++) {
        if (r < baseRows && c < baseCols) continue;
        const srcR = r < baseRows ? r : (state.rows - 1 - r);
        const srcC = c < baseCols ? c : (state.cols - 1 - c);
        const srcVal = state.grid[srcR][srcC];
        const flipH = c >= baseCols;
        const flipV = r >= baseRows;
        const shouldInvert = flipH !== flipV;
        state.grid[r][c] = shouldInvert ? (srcVal ? null : 'ink') : srcVal;
      }
    }
  }
  pushHistory();
  renderGrid();
  showToast(invertReverse ? 'ডায়াপার (Reverse) ৪-ভাগ তৈরি হয়েছে' : 'ডায়মন্ড (Mirror) ৪-ভাগ তৈরি হয়েছে');
}

autoDiamondBtn.addEventListener('click', () => fillQuadrants(false));
autoDiaperBtn.addEventListener('click', () => fillQuadrants(true));

if (autoFillBtn) {
  autoFillBtn.addEventListener('click', () => {
    const mode = autoFillBtn.dataset.fillMode;
    if (!mode) return;
    const hC = Math.ceil(state.cols / 2);
    const hR = Math.ceil(state.rows / 2);
    let msg = '';

    if (mode === 'copy-invert') {
      for (let r = 0; r < state.rows; r++) {
        for (let c = 0; c < state.cols; c++) {
          if (r < hR && c < hC) continue;
          const srcVal = state.grid[r % hR][c % hC];
          const sameDiag = r >= hR && c >= hC;
          state.grid[r][c] = sameDiag ? srcVal : (srcVal ? null : 'ink');
        }
      }
      msg = '৪-ভাগ (কপি+উল্টো) তৈরি হয়েছে';
    } else if (mode === 'zigzag-h') {
      for (let r = 0; r < state.rows; r++) {
        for (let c = hC; c < state.cols; c++) {
          const srcC = getDiamondSourceIndex(c, state.cols);
          state.grid[r][c] = state.grid[r][srcC];
        }
      }
      msg = 'Horizontal Zig-zag মিরর তৈরি হয়েছে';
    } else if (mode === 'zigzag-v') {
      for (let r = hR; r < state.rows; r++) {
        const srcR = getDiamondSourceIndex(r, state.rows);
        for (let c = 0; c < state.cols; c++) {
          state.grid[r][c] = state.grid[srcR][c];
        }
      }
      msg = 'Vertical Zig-zag মিরর তৈরি হয়েছে';
    } else if (mode === 'herringbone-h') {
      for (let r = 0; r < state.rows; r++) {
        for (let c = hC; c < state.cols; c++) {
          const srcC = Math.max(0, hC - 1 - (c - hC));
          state.grid[r][c] = state.grid[r][srcC] ? null : 'ink';
        }
      }
      msg = 'Horizontal Herringbone তৈরি হয়েছে';
    } else if (mode === 'herringbone-v') {
      for (let r = hR; r < state.rows; r++) {
        const srcR = Math.max(0, hR - 1 - (r - hR));
        for (let c = 0; c < state.cols; c++) {
          state.grid[r][c] = state.grid[srcR][c] ? null : 'ink';
        }
      }
      msg = 'Vertical Herringbone তৈরি হয়েছে';
    } else if (mode === 'crepe-reverse') {
      let tlHasMark = false;
      let blHasMark = false;
      for (let lr = 0; lr < hR; lr++) {
        for (let lc = 0; lc < hC; lc++) {
          if (state.grid[hR + lr] && state.grid[hR + lr][lc]) tlHasMark = true;
          if (state.grid[lr] && state.grid[lr][lc]) blHasMark = true;
        }
      }
      const useBL = !tlHasMark && blHasMark;
      const motif = Array.from({ length: hR }, (_, lr) =>
        Array.from({ length: hC }, (_, lc) => {
          const sr = useBL ? lr : (hR + lr);
          return (state.grid[sr] && state.grid[sr][lc]) || null;
        })
      );
      for (let r = 0; r < state.rows; r++) {
        for (let c = 0; c < state.cols; c++) {
          const inTL = r >= hR && c < hC;
          const inBR = r < hR && c >= hC;
          const lr = r % hR;
          const lc = c % hC;
          const keepSame = useBL ? !(inTL || inBR) : (inTL || inBR);
          if (keepSame) {
            state.grid[r][c] = motif[lr][lc];
          } else {
            const flipC = Math.max(0, hC - 1 - lc);
            state.grid[r][c] = motif[lr][flipC] ? null : 'ink';
          }
        }
      }
      msg = 'Crepe ৪-ভাগ (রিভার্স+উল্টো) তৈরি হয়েছে';
    }

    pushHistory();
    renderGrid();
    showToast(msg);
  });
}

let lastLabel = '', lastLabelAt = 0;
function editLabel(store, i, title) {
  const box = document.getElementById('labelEdit');
  const input = document.getElementById('labelInput');
  document.getElementById('labelTitle').textContent = `${title} ${i + 1}-এর লেবেল (খালি রাখলে আগের মতো)`;
  input.value = store[i] || '';
  box.hidden = false;
  input.focus();
  const close = (save) => {
    box.hidden = true;
    if (!save) return;
    if (input.value.trim() === '') delete store[i];
    else store[i] = input.value.trim();
    renderGrid();
  };
  document.getElementById('labelOk').onclick = () => close(true);
  document.getElementById('labelCancel').onclick = () => close(false);
  input.onkeydown = e => { if (e.key === 'Enter') close(true); if (e.key === 'Escape') close(false); };
}

[[yAxis, '.y-label', 'row', 'রো'], [xAxis, '.x-label', 'col', 'কলাম']].forEach(([axis, cls, key, title]) => {
  axis.addEventListener('click', (e) => {
    if (state.toolMode === 'cellborder') return;
    const lab = e.target.closest(cls);
    if (!lab) return;
    const id = key + lab.dataset[key];
    const twice = id === lastLabel && e.timeStamp - lastLabelAt < 450;
    lastLabel = twice ? '' : id;
    lastLabelAt = e.timeStamp;
    if (twice) editLabel(key === 'row' ? state.customYLabels : state.customXLabels, +lab.dataset[key], title);
  });
});

function drawPad() {
  return drawOverlay.classList.contains('active') || state.strokes.length ? 32 : 0;
}

function renderOverlayStrokes() {
  const cellSize = getCellSize();
  const baseSize = getBaseCellSize();
  const w = state.cols * cellSize;
  const h = state.rows * cellSize;
  const dpr = window.devicePixelRatio || 1;
  const zoomRatio = cellSize / baseSize;

  const PAD = drawPad();
  gridStage.classList.toggle('has-margin', PAD > 0);
  drawOverlay.width = (w + 2 * PAD) * dpr;
  drawOverlay.height = (h + 2 * PAD) * dpr;
  drawOverlay.style.width = `${w + 2 * PAD}px`;
  drawOverlay.style.height = `${h + 2 * PAD}px`;
  drawOverlay.style.left = drawOverlay.style.top = `${-PAD}px`;

  const ctx = drawOverlay.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w + 2 * PAD, h + 2 * PAD);
  ctx.translate(PAD, PAD);

  const isDark = document.body.classList.contains('dark');
  const palette = isDark ? DRAW_COLORS_DARK : DRAW_COLORS_LIGHT;

  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  state.strokes.forEach(stroke => {
    if (!stroke.points || stroke.points.length === 0) return;
    const strokePx = (stroke.width || 2.5) * zoomRatio;
    ctx.lineWidth = strokePx;
    ctx.strokeStyle = palette[stroke.colorKey] || palette.ink;
    ctx.fillStyle = ctx.strokeStyle;

    if (stroke.points.length === 1) {
      const p = stroke.points[0];
      ctx.beginPath();
      ctx.arc(p.cx * cellSize, p.cy * cellSize, strokePx / 2, 0, Math.PI * 2);
      ctx.fill();
      return;
    }

    ctx.beginPath();
    ctx.moveTo(stroke.points[0].cx * cellSize, stroke.points[0].cy * cellSize);
    for (let i = 1; i < stroke.points.length; i++) {
      ctx.lineTo(stroke.points[i].cx * cellSize, stroke.points[i].cy * cellSize);
    }
    ctx.stroke();
  });
}

function updateCellMark(r, c, newValue) {
  if (state.grid[r][c] === newValue) return false;
  state.grid[r][c] = newValue;
  const el = weaveGrid.querySelector(`.cell[data-r="${r}"][data-c="${c}"]`);
  if (el) applyCellVisuals(el, r, c);
  return true;
}

function updateCellBorder(r, c, newBd) {
  const normalized = newBd === 'none' ? null : newBd;
  if (state.borderGrid[r][c] === normalized) return false;
  state.borderGrid[r][c] = normalized;
  const el = weaveGrid.querySelector(`.cell[data-r="${r}"][data-c="${c}"]`);
  if (el) applyCellVisuals(el, r, c);
  return true;
}

function resizeGrid(newCols, newRows) {
  const c = Math.max(2, Math.min(40, newCols));
  const r = Math.max(2, Math.min(40, newRows));
  repeatInput.value = `${c}×${r}`;

  const nextGrid = createEmptyGrid(r, c);
  const nextBd = createEmptyGrid(r, c);
  for (let i = 0; i < Math.min(r, state.rows); i++) {
    for (let j = 0; j < Math.min(c, state.cols); j++) {
      nextGrid[i][j] = state.grid[i][j];
      nextBd[i][j] = state.borderGrid[i][j];
    }
  }
  state.cols = c;
  state.rows = r;
  state.grid = nextGrid;
  state.borderGrid = nextBd;
  state.bgGrid = [];
  state.xThreadColors = [];
  state.yThreadColors = [];
  state.customXLabels = {};
  state.customYLabels = {};
  pushHistory();
  renderGrid();
}

function applyRepeatInput() {
  const parsed = parseRepeatSize(repeatInput.value);
  if (parsed) {
    resizeGrid(parsed.cols, parsed.rows);
  } else {
    repeatInput.value = `${state.cols}×${state.rows}`;
  }
}

applySizeBtn.addEventListener('click', applyRepeatInput);
repeatInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    applyRepeatInput();
    repeatInput.blur();
  }
});

function setToolMode(mode) {
  state.toolMode = mode;
  document.querySelectorAll('.mode-btn').forEach(b => {
    b.classList.toggle('is-active', b.dataset.mode === mode);
  });
  crossBar.classList.toggle('visible', mode === 'cross');
  cellBorderBar.classList.toggle('visible', mode === 'cellborder');
  drawBar.classList.toggle('visible', mode === 'draw');
  drawOverlay.classList.toggle('active', mode === 'draw');
  document.body.classList.toggle('bd-mode', mode === 'cellborder');
  document.body.classList.toggle('draw-mode', mode === 'draw');
  renderOverlayStrokes();
  weaveGrid.classList.toggle('pan-mode', mode === 'pan');

  if (mode === 'cross') {
    footerHint.textContent = 'টিপস: মাউস/পেনে ক্লিক ও ড্র্যাগ করে × দিন। মোবাইলে আঙুল দিয়ে ট্যাপ করলে × বসবে, আর সোয়াইপ করলে স্ক্রল হবে।';
  } else if (mode === 'cellborder') {
    footerHint.textContent = 'টিপস: ঘরের বর্ডার মার্ক করতে ক্লিক করুন। বাম বা নিচের নম্বরে ক্লিক করলে পুরো রো বা কলামের বর্ডার মার্ক হবে।';
  } else if (mode === 'draw') {
    footerHint.textContent = 'টিপস: হুনিয়ন ট্যাবের পেন বা আঙুল দিয়ে ডিজাইনের ওপর আঁকুন। স্ক্রল করতে "স্ক্রল" মোডে যান।';
  } else {
    footerHint.textContent = 'টিপস: এখন গ্রিডের যেকোনো জায়গায় হাত বা মাউস দিয়ে ধরে অনায়াসে স্ক্রল/মুভ করতে পারবেন।';
  }
}

document.querySelectorAll('.mode-btn').forEach(btn => {
  btn.addEventListener('click', () => setToolMode(btn.dataset.mode));
});

document.querySelectorAll('.pen-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.pen-btn').forEach(b => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    state.activePen = btn.dataset.pen;
  });
});

document.querySelectorAll('.cell-bd-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.cell-bd-btn').forEach(b => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    state.activeCellBorder = btn.dataset.bd;
  });
});

clearCellBdBtn.addEventListener('click', () => {
  state.borderGrid = createEmptyGrid(state.rows, state.cols);
  if (typeof baseState === 'object' && baseState.A && baseState.B) {
    baseState.A.borderGrid = createEmptyGrid(baseState.A.rows, baseState.A.cols);
    baseState.B.borderGrid = createEmptyGrid(baseState.B.rows, baseState.B.cols);
    if (typeof renderBaseGrid === 'function') {
      renderBaseGrid('A');
      renderBaseGrid('B');
    }
  }
  pushHistory();
  renderGrid();
  showToast('সব সেলের বর্ডার মার্ক মুছে ফেলা হয়েছে');
});

document.querySelectorAll('.draw-pen-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.draw-pen-btn').forEach(b => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    state.activeDrawColor = btn.dataset.dcolor;
  });
});

penSizeRange.addEventListener('input', () => {
  state.penWidth = parseFloat(penSizeRange.value);
  penSizeVal.textContent = state.penWidth;
});

clearDrawBtn.addEventListener('click', () => {
  state.strokes = [];
  pushHistory();
  renderOverlayStrokes();
  showToast('পেনের সব দাগ মুছে ফেলা হয়েছে');
});

let changedInStroke = false;
let touchTapCandidate = null;
let panDrag = null;

weaveGrid.addEventListener('contextmenu', (e) => e.preventDefault());

function applySingleCellAction(r, c, button) {
  if (state.toolMode === 'cross') {
    const current = state.grid[r][c];
    if (button === 2 || button === 5) {
      if (current !== null) return updateCellMark(r, c, null);
      const pen = state.activePen === 'erase' ? 'ink' : state.activePen;
      return updateCellMark(r, c, pen);
    }
    if (state.activePen === 'erase' || current === state.activePen) {
      return updateCellMark(r, c, null);
    }
    return updateCellMark(r, c, state.activePen);
  } else if (state.toolMode === 'cellborder') {
    const currentBd = state.borderGrid[r][c];
    if (button === 2 || state.activeCellBorder === 'none' || currentBd === state.activeCellBorder) {
      return updateCellBorder(r, c, null);
    }
    return updateCellBorder(r, c, state.activeCellBorder);
  }
  return false;
}

weaveGrid.addEventListener('pointerdown', (e) => {
  if (state.toolMode === 'draw') return;

  if (state.toolMode === 'pan') {
    if (e.pointerType !== 'touch') {
      e.preventDefault();
      panDrag = {
        x: e.clientX,
        y: e.clientY,
        scrollLeft: gridScrollArea.scrollLeft,
        scrollTop: gridScrollArea.scrollTop
      };
      try { weaveGrid.setPointerCapture(e.pointerId); } catch (_) {}
    }
    return;
  }

  const cell = e.target.closest('.cell');
  if (!cell) return;

  const r = parseInt(cell.dataset.r, 10);
  const c = parseInt(cell.dataset.c, 10);

  if (e.pointerType === 'touch') {
    touchTapCell = e.target.closest('.cell');
    return;
  }
  touchTapCell = null;

  e.preventDefault();
  try { weaveGrid.setPointerCapture(e.pointerId); } catch (_) {}

  state.isDrawing = true;
  changedInStroke = false;

  if (state.toolMode === 'cross') {
    const current = state.grid[r][c];
    if (e.button === 2 || e.button === 5) {
      if (current !== null) {
        state.drawMode = 'erase';
        if (updateCellMark(r, c, null)) changedInStroke = true;
      } else {
        state.drawMode = 'paint';
        const pen = state.activePen === 'erase' ? 'ink' : state.activePen;
        if (updateCellMark(r, c, pen)) changedInStroke = true;
      }
      return;
    }
    if (state.activePen === 'erase' || current === state.activePen) {
      state.drawMode = 'erase';
      if (updateCellMark(r, c, null)) changedInStroke = true;
    } else {
      state.drawMode = 'paint';
      if (updateCellMark(r, c, state.activePen)) changedInStroke = true;
    }
  } else if (state.toolMode === 'cellborder') {
    const currentBd = state.borderGrid[r][c];
    if (e.button === 2 || state.activeCellBorder === 'none' || currentBd === state.activeCellBorder) {
      state.drawMode = 'erase';
      if (updateCellBorder(r, c, null)) changedInStroke = true;
    } else {
      state.drawMode = 'paint';
      if (updateCellBorder(r, c, state.activeCellBorder)) changedInStroke = true;
    }
  }
});

weaveGrid.addEventListener('pointermove', (e) => {
  if (state.toolMode === 'pan' && panDrag) {
    gridScrollArea.scrollLeft = panDrag.scrollLeft - (e.clientX - panDrag.x);
    gridScrollArea.scrollTop = panDrag.scrollTop - (e.clientY - panDrag.y);
    return;
  }

  if (touchTapCandidate && e.pointerId === touchTapCandidate.id) {
    const dx = e.clientX - touchTapCandidate.startX;
    const dy = e.clientY - touchTapCandidate.startY;
    if (Math.hypot(dx, dy) > 8) {
      touchTapCandidate.moved = true;
    }
    return;
  }

  if (!state.isDrawing || state.toolMode === 'draw') return;
  const el = document.elementFromPoint(e.clientX, e.clientY);
  const cell = el ? el.closest('.cell') : null;
  if (!cell) return;

  const r = parseInt(cell.dataset.r, 10);
  const c = parseInt(cell.dataset.c, 10);

  if (state.toolMode === 'cross') {
    const targetVal = state.drawMode === 'erase' ? null : (state.activePen === 'erase' ? 'ink' : state.activePen);
    if (updateCellMark(r, c, targetVal)) changedInStroke = true;
  } else if (state.toolMode === 'cellborder') {
    const targetBd = state.drawMode === 'erase' ? null : state.activeCellBorder;
    if (updateCellBorder(r, c, targetBd)) changedInStroke = true;
  }
});

function finishGridStroke(e) {
  if (panDrag) {
    panDrag = null;
    return;
  }
  if (touchTapCandidate && e && e.pointerId === touchTapCandidate.id) {
    if (!touchTapCandidate.moved) {
      if (applySingleCellAction(touchTapCandidate.r, touchTapCandidate.c, 0)) {
        pushHistory();
      }
    }
    touchTapCandidate = null;
    return;
  }
  if (state.isDrawing && changedInStroke) {
    pushHistory();
  }
  state.isDrawing = false;
  changedInStroke = false;
}

weaveGrid.addEventListener('pointerup', finishGridStroke);
let touchTapCell = null;
weaveGrid.addEventListener('click', (e) => {
  const cell = e.target.closest('.cell');
  if (!cell || cell !== touchTapCell) return;
  touchTapCell = null;
  if (state.toolMode === 'draw' || state.toolMode === 'pan') return;
  if (applySingleCellAction(+cell.dataset.r, +cell.dataset.c, 0)) pushHistory();
});
weaveGrid.addEventListener('pointercancel', () => {
  panDrag = null;
  touchTapCandidate = null;
  finishGridStroke();
});
window.addEventListener('pointerup', () => {
  if (state.isDrawing) finishGridStroke();
  touchTapCandidate = null;
  panDrag = null;
});
window.addEventListener('pointercancel', () => {
  state.isDrawing = false;
  touchTapCandidate = null;
  panDrag = null;
});

let axisDragMode = null;
let axisPaintColor = null;
let axisChanged = false;

function borderWholeRow(r, bdVal) {
  let changed = false;
  for (let c = 0; c < state.cols; c++) {
    if (updateCellBorder(r, c, bdVal)) changed = true;
  }
  return changed;
}

function borderWholeCol(c, bdVal) {
  let changed = false;
  for (let r = 0; r < state.rows; r++) {
    if (updateCellBorder(r, c, bdVal)) changed = true;
  }
  return changed;
}

yAxis.addEventListener('pointerdown', (e) => {
  if (state.toolMode !== 'cellborder') return;
  const lab = e.target.closest('.y-label');
  if (!lab) return;
  e.preventDefault();
  try { yAxis.setPointerCapture(e.pointerId); } catch (_) {}

  const r = parseInt(lab.dataset.row, 10);
  const chosen = state.activeCellBorder === 'none' ? null : state.activeCellBorder;
  const allAlreadySame = state.borderGrid[r].every(v => v === chosen);
  axisPaintColor = (e.button === 2 || allAlreadySame) ? null : chosen;
  axisDragMode = 'row';
  axisChanged = borderWholeRow(r, axisPaintColor);
});

yAxis.addEventListener('pointermove', (e) => {
  if (axisDragMode !== 'row') return;
  const el = document.elementFromPoint(e.clientX, e.clientY);
  const lab = el ? el.closest('.y-label') : null;
  if (!lab) return;
  const r = parseInt(lab.dataset.row, 10);
  if (borderWholeRow(r, axisPaintColor)) axisChanged = true;
});

function finishAxisDrag() {
  if (axisDragMode && axisChanged) pushHistory();
  axisDragMode = null;
  axisChanged = false;
}

yAxis.addEventListener('pointerup', finishAxisDrag);
yAxis.addEventListener('pointercancel', finishAxisDrag);
yAxis.addEventListener('contextmenu', e => e.preventDefault());

xAxis.addEventListener('pointerdown', (e) => {
  if (state.toolMode !== 'cellborder') return;
  const lab = e.target.closest('.x-label');
  if (!lab) return;
  e.preventDefault();
  try { xAxis.setPointerCapture(e.pointerId); } catch (_) {}

  const c = parseInt(lab.dataset.col, 10);
  const chosen = state.activeCellBorder === 'none' ? null : state.activeCellBorder;
  const allAlreadySame = state.borderGrid.every(row => row[c] === chosen);
  axisPaintColor = (e.button === 2 || allAlreadySame) ? null : chosen;
  axisDragMode = 'col';
  axisChanged = borderWholeCol(c, axisPaintColor);
});

xAxis.addEventListener('pointermove', (e) => {
  if (axisDragMode !== 'col') return;
  const el = document.elementFromPoint(e.clientX, e.clientY);
  const lab = el ? el.closest('.x-label') : null;
  if (!lab) return;
  const c = parseInt(lab.dataset.col, 10);
  if (borderWholeCol(c, axisPaintColor)) axisChanged = true;
});

xAxis.addEventListener('pointerup', finishAxisDrag);
xAxis.addEventListener('pointercancel', finishAxisDrag);
xAxis.addEventListener('contextmenu', e => e.preventDefault());

let activeStroke = null;
let scrollStripY = null;
let isErasingDraw = false;
let drawErasedAny = false;

function getCellCoords(e) {
  const rect = drawOverlay.getBoundingClientRect();
  const cellSize = getCellSize();
  return {
    cx: (e.clientX - rect.left - drawPad()) / cellSize,
    cy: (e.clientY - rect.top - drawPad()) / cellSize
  };
}

function eraseStrokesNear(pt) {
  const threshold = 0.35;
  const before = state.strokes.length;
  state.strokes = state.strokes.filter(st => {
    return !st.points.some(p => {
      const dx = p.cx - pt.cx;
      const dy = p.cy - pt.cy;
      return (dx * dx + dy * dy) <= threshold * threshold;
    });
  });
  return state.strokes.length !== before;
}

drawOverlay.addEventListener('contextmenu', e => e.preventDefault());

drawOverlay.addEventListener('pointerdown', (e) => {
  if (state.toolMode !== 'draw' || !e.isPrimary) return;
  e.preventDefault();
  try { drawOverlay.setPointerCapture(e.pointerId); } catch (_) {}

  const pt = getCellCoords(e);
  if (e.button === 2 || e.button === 5 || state.activeDrawColor === 'erase') {
    isErasingDraw = true;
    drawErasedAny = eraseStrokesNear(pt);
    if (drawErasedAny) renderOverlayStrokes();
  } else {
    isErasingDraw = false;
    activeStroke = {
      colorKey: state.activeDrawColor,
      width: state.penWidth,
      points: [pt]
    };
    state.strokes.push(activeStroke);
    renderOverlayStrokes();
  }
});

drawOverlay.addEventListener('pointermove', (e) => {
  if (state.toolMode !== 'draw' || !e.isPrimary) return;
  const pt = getCellCoords(e);

  if (isErasingDraw) {
    if (eraseStrokesNear(pt)) {
      drawErasedAny = true;
      renderOverlayStrokes();
    }
    return;
  }

  if (activeStroke) {
    activeStroke.points.push(pt);
    renderOverlayStrokes();
  }
});

function finishFreehandStroke() {
  if (isErasingDraw) {
    if (drawErasedAny) pushHistory();
    isErasingDraw = false;
    drawErasedAny = false;
  } else if (activeStroke) {
    activeStroke = null;
    pushHistory();
  }
}

drawOverlay.addEventListener('pointerup', finishFreehandStroke);
drawOverlay.addEventListener('pointercancel', finishFreehandStroke);

function computeDraftAndLift(draftType) {
  const cols = state.cols;
  const rows = state.rows;

  let hasAnyMark = false;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (state.grid[r][c] !== null) {
        hasAnyMark = true;
        break;
      }
    }
    if (hasAnyMark) break;
  }

  let draft = [];
  let shafts = 0;

  if (!hasAnyMark || draftType === 'straight') {
    shafts = cols;
    for (let c = 0; c < cols; c++) draft.push(c);
  } else if (draftType === 'skip') {
    const sigMap = new Map();
    const minDraft = [];
    for (let c = 0; c < cols; c++) {
      let sig = '';
      for (let r = 0; r < rows; r++) sig += state.grid[r][c] !== null ? '1' : '0';
      if (!sigMap.has(sig)) sigMap.set(sig, sigMap.size);
      minDraft.push(sigMap.get(sig));
    }
    if (sigMap.size <= 2) {
      shafts = 4;
      for (let c = 0; c < cols; c++) {
        const base = minDraft[c];
        const occ = Math.floor(c / 2) % 2;
        draft.push(base === 0 ? (occ === 0 ? 0 : 1) : (occ === 0 ? 2 : 3));
      }
    } else {
      shafts = sigMap.size;
      draft = minDraft;
    }
  } else {
    const sigMap = new Map();
    for (let c = 0; c < cols; c++) {
      let sig = '';
      for (let r = 0; r < rows; r++) sig += state.grid[r][c] !== null ? '1' : '0';
      if (!sigMap.has(sig)) sigMap.set(sig, sigMap.size);
      draft.push(sigMap.get(sig));
    }
    shafts = sigMap.size;
  }

  const lift = Array.from({ length: rows }, () => Array(shafts).fill(false));
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (state.grid[r][c] !== null) {
        lift[r][draft[c]] = true;
      }
    }
  }

  return { draft, shafts, lift, hasAnyMark };
}

function renderThreeBoxSVG(mode) {
  const { draft, shafts, lift, hasAnyMark } = computeDraftAndLift(state.draftType);
  const isDark = document.body.classList.contains('dark');
  const bg = isDark ? '#141417' : '#ffffff';
  const lineColor = isDark ? '#6e6e78' : '#64646e';
  const outerColor = isDark ? '#a1a1aa' : '#27272a';
  const textColor = isDark ? '#f4f4f6' : '#111113';
  const arrowColor = isDark ? '#a1a1aa' : '#3f3f46';

  const markPalette = {
    ink: isDark ? '#f4f4f6' : '#111113',
    blue: isDark ? '#60a5fa' : '#2563eb',
    green: isDark ? '#4ade80' : '#16a34a',
    amber: isDark ? '#fbbf24' : '#d97706',
    red: isDark ? '#f87171' : '#dc2626',
    purple: isDark ? '#c084fc' : '#9333ea',
    stitch: isDark ? '#ef4444' : '#dc2626',
    'dc-back': isDark ? '#4ade80' : '#16a34a',
    'dc-mutual': isDark ? '#fbbf24' : '#d97706',
    'dc-b2f': isDark ? '#f87171' : '#dc2626',
    'dc-f2b': isDark ? '#f4f4f6' : '#111113',
    'dc-wadded': isDark ? '#c084fc' : '#9333ea'
  };

  const maxDim = mode === 'full' ? (state.cols + shafts) : Math.max(state.cols, shafts, state.rows);
  const cell = maxDim > 22 ? 22 : (maxDim > 14 ? 26 : 30);

  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');

  function addEl(tag, attrs, textContent) {
    const el = document.createElementNS(svgNS, tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    if (textContent !== undefined) el.textContent = textContent;
    svg.appendChild(el);
    return el;
  }

  function drawGridBox(ox, oy, colsCount, rowsCount, getMark, getXLabel, getYLabel, titleBottom, titleTop) {
    const w = colsCount * cell;
    const h = rowsCount * cell;

    if (titleTop) {
      addEl('text', {
        x: ox + w / 2, y: oy - 10,
        'text-anchor': 'middle', 'font-size': 13, 'font-weight': 700, fill: textColor
      }, titleTop);
    }

    for (let r = 0; r < rowsCount; r++) {
      const y = oy + (rowsCount - 1 - r) * cell;
      if (getYLabel) {
        addEl('text', {
          x: ox - 7, y: y + cell / 2 + 4,
          'text-anchor': 'end', 'font-size': 11, 'font-weight': 600, fill: textColor
        }, getYLabel(r));
      }
      for (let c = 0; c < colsCount; c++) {
        const x = ox + c * cell;
        addEl('rect', {
          x, y, width: cell, height: cell,
          fill: 'none', stroke: lineColor, 'stroke-width': 1
        });
        const m = getMark(r, c);
        const colFill = typeof m === 'string' ? (markPalette[m] || textColor) : textColor;
        const cx = x + cell / 2;
        const cy = y + cell / 2;
        if (m === 'stitch') {
          addEl('rect', { x: x + 1, y: y + 1, width: cell - 2, height: cell - 2, fill: markPalette.stitch });
        } else if (m === 'dc-mutual') {
          addEl('circle', { cx, cy, r: cell * 0.28, fill: 'none', stroke: colFill, 'stroke-width': 1.8 });
        } else if (m === 'dc-back') {
          const rad = cell * 0.31;
          const d = rad * 0.62;
          addEl('circle', { cx, cy, r: rad, fill: 'none', stroke: colFill, 'stroke-width': 1.6 });
          addEl('path', { d: `M${cx - d} ${cy - d}L${cx + d} ${cy + d}M${cx + d} ${cy - d}L${cx - d} ${cy + d}`, stroke: colFill, 'stroke-width': 1.6, 'stroke-linecap': 'round' });
        } else if (m === 'dc-b2f' || m === 'dc-f2b') {
          const hw = cell * 0.3;
          const hh = cell * 0.28;
          addEl('polygon', {
            points: `${cx},${cy - hh} ${cx + hw},${cy + hh} ${cx - hw},${cy + hh}`,
            fill: m === 'dc-f2b' ? colFill : 'none',
            stroke: colFill, 'stroke-width': 1.8, 'stroke-linejoin': 'round'
          });
        } else if (m === 'dc-wadded') {
          const rad = cell * 0.3;
          addEl('polygon', {
            points: `${cx},${cy - rad} ${cx + rad},${cy} ${cx},${cy + rad} ${cx - rad},${cy}`,
            fill: 'none', stroke: colFill, 'stroke-width': 1.8, 'stroke-linejoin': 'round'
          });
        } else if (m) {
          addEl('text', {
            x: cx, y: cy + cell * 0.2,
            'text-anchor': 'middle', 'font-size': Math.round(cell * 0.62), 'font-weight': 700,
            fill: colFill
          }, '×');
        }
      }
    }

    addEl('rect', {
      x: ox, y: oy, width: w, height: h,
      fill: 'none', stroke: outerColor, 'stroke-width': 1.5
    });

    if (getXLabel) {
      for (let c = 0; c < colsCount; c++) {
        addEl('text', {
          x: ox + c * cell + cell / 2, y: oy + h + 15,
          'text-anchor': 'middle', 'font-size': 11, 'font-weight': 600, fill: textColor
        }, getXLabel(c));
      }
    }

    if (titleBottom) {
      addEl('text', {
        x: ox + w / 2, y: oy + h + (getXLabel ? 34 : 18),
        'text-anchor': 'middle', 'font-size': 13, 'font-weight': 700, fill: textColor
      }, titleBottom);
    }
  }

  if (mode === 'draft') {
    const ox = 42, oy = 32;
    const totalW = ox + state.cols * cell + 24;
    const totalH = oy + shafts * cell + 46;
    svg.setAttribute('width', totalW);
    svg.setAttribute('height', totalH);
    svg.setAttribute('viewBox', `0 0 ${totalW} ${totalH}`);
    addEl('rect', { x: 0, y: 0, width: totalW, height: totalH, fill: bg });

    drawGridBox(
      ox, oy, state.cols, shafts,
      (r, c) => draft[c] === r,
      (c) => getAxisLabel(c, state.cols, true),
      (r) => String(r + 1),
      `Drafting Plan (${shafts} Heald Shafts)`,
      null
    );
  } else if (mode === 'lift') {
    const ox = 42, oy = 32;
    const totalW = ox + shafts * cell + 24;
    const totalH = oy + state.rows * cell + 46;
    svg.setAttribute('width', totalW);
    svg.setAttribute('height', totalH);
    svg.setAttribute('viewBox', `0 0 ${totalW} ${totalH}`);
    addEl('rect', { x: 0, y: 0, width: totalW, height: totalH, fill: bg });

    drawGridBox(
      ox, oy, shafts, state.rows,
      (r, c) => lift[r][c],
      (c) => String(c + 1),
      (r) => getAxisLabel(r, state.rows, false),
      `Lifting / Peg Plan (${shafts}×${state.rows})`,
      null
    );
  } else {
    const arrowGapV = 36;
    const arrowGapH = 44;
    const oxWeave = 46;
    const oyDraft = 34;
    const draftH = shafts * cell;
    const weaveW = state.cols * cell;
    const weaveH = state.rows * cell;
    const liftW = shafts * cell;

    const oyWeave = oyDraft + draftH + arrowGapV;
    const oxLift = oxWeave + weaveW + arrowGapH;
    const oyLift = oyWeave;

    const totalW = oxLift + liftW + 34;
    const totalH = oyWeave + weaveH + 54;

    svg.setAttribute('width', totalW);
    svg.setAttribute('height', totalH);
    svg.setAttribute('viewBox', `0 0 ${totalW} ${totalH}`);
    addEl('rect', { x: 0, y: 0, width: totalW, height: totalH, fill: bg });

    const defs = document.createElementNS(svgNS, 'defs');
    const marker = document.createElementNS(svgNS, 'marker');
    marker.setAttribute('id', 'examArrow');
    marker.setAttribute('markerWidth', '7');
    marker.setAttribute('markerHeight', '7');
    marker.setAttribute('refX', '5');
    marker.setAttribute('refY', '3.5');
    marker.setAttribute('orient', 'auto');
    const path = document.createElementNS(svgNS, 'path');
    path.setAttribute('d', 'M0,0 L7,3.5 L0,7 Z');
    path.setAttribute('fill', arrowColor);
    marker.appendChild(path);
    defs.appendChild(marker);
    svg.appendChild(defs);

    drawGridBox(
      oxWeave, oyDraft, state.cols, shafts,
      (r, c) => draft[c] === r,
      null,
      (r) => String(r + 1),
      null,
      `Drafting Plan (${shafts} Shafts)`
    );

    drawGridBox(
      oxWeave, oyWeave, state.cols, state.rows,
      (r, c) => state.grid[r][c],
      (c) => getAxisLabel(c, state.cols, true),
      (r) => getAxisLabel(r, state.rows, false),
      `Weave Design (${state.cols}×${state.rows})`,
      null
    );

    drawGridBox(
      oxLift, oyLift, shafts, state.rows,
      (r, c) => lift[r][c],
      (c) => String(c + 1),
      null,
      `Lifting Plan (${shafts}×${state.rows})`,
      null
    );

    for (let c = 0; c < state.cols; c++) {
      const cx = oxWeave + c * cell + cell / 2;
      const yStart = oyWeave - 4;
      const yEnd = oyDraft + draftH + 6;
      addEl('line', {
        x1: cx, y1: yStart, x2: cx, y2: yEnd,
        stroke: arrowColor, 'stroke-width': 1.3, 'marker-end': 'url(#examArrow)'
      });
    }

    for (let s = 0; s < shafts; s++) {
      const sy = oyDraft + (shafts - 1 - s) * cell + cell / 2;
      const xStart = oxWeave + weaveW + 4;
      const xEnd = oxLift + s * cell + cell / 2;
      const yEnd = oyLift - 6;
      addEl('polyline', {
        points: `${xStart},${sy} ${xEnd},${sy} ${xEnd},${yEnd}`,
        fill: 'none', stroke: arrowColor, 'stroke-width': 1.3, 'marker-end': 'url(#examArrow)'
      });
    }
  }

  return { svg, shafts, hasAnyMark };
}

function openPlanModal(mode) {
  state.currentPlanModal = mode;
  planModalBody.innerHTML = '';
  if (typeof window.FSD_LOG_EVENT === 'function') {
    window.FSD_LOG_EVENT('open_plan', {
      plan_mode: mode,
      repeat_size: `${state.cols}x${state.rows}`
    });
  }

  if (mode === 'draft') {
    planModalTitle.textContent = 'Drafting Plan';
    exportPlanPngBtn.style.display = 'none';
  } else if (mode === 'lift') {
    planModalTitle.textContent = 'Lifting Plan';
    exportPlanPngBtn.style.display = 'none';
  } else {
    planModalTitle.textContent = '৩-বক্স পরীক্ষার প্ল্যান (তীরচিহ্নসহ)';
    exportPlanPngBtn.style.display = 'inline-flex';
  }

  const { svg, shafts, hasAnyMark } = renderThreeBoxSVG(mode);
  state.planBaseW = parseFloat(svg.getAttribute('width'));
  state.planBaseH = parseFloat(svg.getAttribute('height'));

  // Auto-fit nicely on initial open if wider than screen
  const availW = window.innerWidth - 56;
  state.planZoom = state.planBaseW > availW ? Math.max(0.45, Math.floor((availW / state.planBaseW) * 20) / 20) : 1.0;

  const scrollWrap = document.createElement('div');
  scrollWrap.className = 'modal-svg-scroll';
  scrollWrap.appendChild(svg);
  planModalBody.appendChild(scrollWrap);

  applyPlanZoom();

  const info = document.createElement('div');
  info.className = 'modal-info';
  if (!hasAnyMark) {
    info.textContent = 'আপনি এখনো ডিজাইনে কোনো × দেননি, তাই প্লেসহোল্ডার হিসেবে Straight দেখানো হচ্ছে। ডিজাইন আঁকলেই অটোমেটিক আপডেট হবে।';
  } else {
    info.textContent = `মোট হিল্ড ফ্রেম (Shafts) লাগবে: ${shafts}টি`;
  }
  planModalBody.appendChild(info);
  planModalBackdrop.classList.add('open');
}

function applyPlanZoom() {
  const svgEl = planModalBody.querySelector('svg');
  if (!svgEl || !state.planBaseW) return;
  svgEl.setAttribute('width', Math.round(state.planBaseW * state.planZoom));
  svgEl.setAttribute('height', Math.round(state.planBaseH * state.planZoom));
  planZoomResetBtn.textContent = `${Math.round(state.planZoom * 100)}%`;
}

planZoomInBtn.addEventListener('click', () => {
  state.planZoom = Math.min(2.5, Math.round((state.planZoom + 0.15) * 20) / 20);
  applyPlanZoom();
});

planZoomOutBtn.addEventListener('click', () => {
  state.planZoom = Math.max(0.35, Math.round((state.planZoom - 0.15) * 20) / 20);
  applyPlanZoom();
});

planZoomResetBtn.addEventListener('click', () => {
  state.planZoom = 1.0;
  applyPlanZoom();
});

// Two-finger Pinch-to-Zoom on mobile for Full-Page Plan View
let planPinchStartDist = 0;
let planPinchStartZoom = 1.0;

planModalBody.addEventListener('touchstart', (e) => {
  if (e.touches.length === 2) {
    planPinchStartDist = Math.hypot(
      e.touches[0].clientX - e.touches[1].clientX,
      e.touches[0].clientY - e.touches[1].clientY
    );
    planPinchStartZoom = state.planZoom;
  }
}, { passive: true });

planModalBody.addEventListener('touchmove', (e) => {
  if (e.touches.length === 2 && planPinchStartDist > 0) {
    e.preventDefault();
    const dist = Math.hypot(
      e.touches[0].clientX - e.touches[1].clientX,
      e.touches[0].clientY - e.touches[1].clientY
    );
    const nextZoom = Math.max(0.35, Math.min(2.5, Math.round((planPinchStartZoom * (dist / planPinchStartDist)) * 20) / 20));
    if (Math.abs(nextZoom - state.planZoom) >= 0.05) {
      state.planZoom = nextZoom;
      applyPlanZoom();
    }
  }
}, { passive: false });

planModalBody.addEventListener('touchend', (e) => {
  if (e.touches.length < 2) planPinchStartDist = 0;
}, { passive: true });

openDraftBtn.addEventListener('click', () => openPlanModal('draft'));
openLiftBtn.addEventListener('click', () => openPlanModal('lift'));
openFullPlanBtn.addEventListener('click', () => openPlanModal('full'));

draftTypeSelect.addEventListener('change', () => {
  state.draftType = draftTypeSelect.value;
  if (state.currentPlanModal) openPlanModal(state.currentPlanModal);
});

closePlanModalBtn.addEventListener('click', () => {
  planModalBackdrop.classList.remove('open');
  state.currentPlanModal = null;
});

planModalBackdrop.addEventListener('click', (e) => {
  if (e.target === planModalBackdrop) {
    planModalBackdrop.classList.remove('open');
    state.currentPlanModal = null;
  }
});

exportPlanPngBtn.addEventListener('click', () => {
  const svgEl = planModalBody.querySelector('svg');
  if (!svgEl) return;
  const w = state.planBaseW || parseInt(svgEl.getAttribute('width'), 10);
  const h = state.planBaseH || parseInt(svgEl.getAttribute('height'), 10);
  const clone = svgEl.cloneNode(true);
  clone.setAttribute('width', w);
  clone.setAttribute('height', h);
  const serializer = new XMLSerializer();
  const svgStr = serializer.serializeToString(clone);
  const blob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const img = new Image();
  img.onload = () => {
    const canvas = document.createElement('canvas');
    canvas.width = w * 2;
    canvas.height = h * 2;
    const ctx = canvas.getContext('2d');
    ctx.scale(2, 2);
    ctx.drawImage(img, 0, 0, w, h);
    URL.revokeObjectURL(url);
    const link = document.createElement('a');
    link.download = (designTitle.value.trim() || `fsd-3box-plan-${state.cols}x${state.rows}`) + '.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  };
  img.src = url;
});

document.querySelectorAll('.preset-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    resizeGrid(parseInt(btn.dataset.w, 10), parseInt(btn.dataset.h, 10));
  });
});

function undo() {
  if (state.historyIndex > 0) {
    state.historyIndex--;
    const snap = state.history[state.historyIndex];
    state.grid = cloneGrid(snap.grid);
    state.borderGrid = cloneGrid(snap.borderGrid);
    state.strokes = cloneStrokes(snap.strokes);
    renderGrid();
  }
}

function redo() {
  if (state.historyIndex < state.history.length - 1) {
    state.historyIndex++;
    const snap = state.history[state.historyIndex];
    state.grid = cloneGrid(snap.grid);
    state.borderGrid = cloneGrid(snap.borderGrid);
    state.strokes = cloneStrokes(snap.strokes);
    renderGrid();
  }
}

undoBtn.addEventListener('click', undo);
drawUndoBtn.addEventListener('click', undo);
redoBtn.addEventListener('click', redo);

clearBtn.addEventListener('click', () => {
  state.grid = createEmptyGrid(state.rows, state.cols);
  state.borderGrid = createEmptyGrid(state.rows, state.cols);
  state.bgGrid = [];
  state.xThreadColors = [];
  state.yThreadColors = [];
  state.strokes = [];
  pushHistory();
  renderGrid();
  showToast('সবকিছু মুছে ফেলা হয়েছে');
});

document.addEventListener('keydown', (e) => {
  if (document.activeElement && ['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
    e.preventDefault();
    if (e.shiftKey) redo();
    else undo();
  } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') {
    e.preventDefault();
    redo();
  }
});

themeBtn.addEventListener('click', () => {
  const isDark = document.body.classList.toggle('dark');
  themeBtn.classList.toggle('is-active', isDark);
  themeBtn.innerHTML = isDark
    ? '<svg class="icon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg> হোয়াইট'
    : '<svg class="icon" viewBox="0 0 24 24"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg> ডার্ক';
  renderGrid();
  if (typeof renderBaseGrid === 'function') {
    renderBaseGrid('A');
    renderBaseGrid('B');
  }
  if (state.currentPlanModal) openPlanModal(state.currentPlanModal);
});

function syncDrawerButtons() {
  stepsToggleBtn.classList.toggle('is-active', stepsDrawer.classList.contains('open'));
  historyToggleBtn.classList.toggle('is-active', historyDrawer.classList.contains('open'));
}

stepsToggleBtn.addEventListener('click', () => {
  historyDrawer.classList.remove('open');
  stepsDrawer.classList.toggle('open');
  syncDrawerButtons();
});

historyToggleBtn.addEventListener('click', () => {
  stepsDrawer.classList.remove('open');
  historyDrawer.classList.toggle('open');
  if (historyDrawer.classList.contains('open')) renderSavedHistory();
  syncDrawerButtons();
});

closeStepsBtn.addEventListener('click', () => {
  if (isEditingSteps && typeof saveCustomStepsNow === 'function') saveCustomStepsNow(false);
  stepsDrawer.classList.remove('open');
  syncDrawerButtons();
});

closeHistoryBtn.addEventListener('click', () => {
  historyDrawer.classList.remove('open');
  syncDrawerButtons();
});

function renderChecklist() {
  stepsChecklist.innerHTML = '';
  const text = stepsTextarea.value;
  const marker = /(?:ধাপ|স্টেপ|step)\s*[-–]?\s*[0-9০-৯]+/i;
  const parts = marker.test(text)
    ? text.split(new RegExp('(?=' + marker.source + ')', 'i'))
    : text.split(/\r?\n|(?<=[।?!])\s+/);
  const lines = parts.map(l => l.trim()).filter(Boolean);
  if (lines.length === 0) {
    const empty = document.createElement('div');
    empty.style.color = 'var(--muted)';
    empty.style.fontSize = '13px';
    empty.textContent = 'কোনো স্টেপ লেখা নেই। "এডিট" এ ক্লিক করে লিখুন বা পেস্ট করুন।';
    stepsChecklist.appendChild(empty);
    return;
  }

  lines.forEach((line, idx) => {
    const item = document.createElement('label');
    item.className = 'step-item' + (state.checkedSteps[idx] ? ' done' : '');

    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.checked = !!state.checkedSteps[idx];
    cb.addEventListener('change', () => {
      state.checkedSteps[idx] = cb.checked;
      item.classList.toggle('done', cb.checked);
    });

    const span = document.createElement('span');
    span.textContent = line;

    item.appendChild(cb);
    item.appendChild(span);
    stepsChecklist.appendChild(item);
  });
}

modeToggleBtn.addEventListener('click', () => {
  state.checklistMode = !state.checklistMode;
  modeToggleBtn.classList.toggle('is-active', state.checklistMode);
  if (state.checklistMode) {
    renderChecklist();
    stepsTextarea.classList.add('hidden');
    stepsChecklist.classList.add('active');
    modeToggleBtn.textContent = 'টেক্সট';
  } else {
    stepsChecklist.classList.remove('active');
    stepsTextarea.classList.remove('hidden');
    modeToggleBtn.textContent = 'চেকলিস্ট';
  }
});

const SAVED_STEPS_KEY = 'fsd_canvas_steps_v1';
const CUSTOM_STEPS_KEY = 'fsd_custom_steps_v1';
const editStepsBtn = document.getElementById('editStepsBtn');
const resetStepsBtn = document.getElementById('resetStepsBtn');
const stepsCustomNote = document.getElementById('stepsCustomNote');
let currentAutoSteps = '';
let currentStepsKey = '';
let isEditingSteps = false;
let stepsAutoSaveTimer = 0;

function saveCustomStepsNow(showMsg) {
  const key = getCurrentStepsDesignKey();
  const map = getCustomStepsMap();
  map[key] = stepsTextarea.value;
  setCustomStepsMap(map);
  try { localStorage.setItem(SAVED_STEPS_KEY, stepsTextarea.value); } catch (_) {}
  syncStepsMetaUI();
  if (state.checklistMode) renderChecklist();
  if (showMsg) showToast('আপনার কাস্টম স্টেপস এই ডিভাইসে সেভ হয়েছে');
}

function getCustomStepsMap() {
  try { return JSON.parse(localStorage.getItem(CUSTOM_STEPS_KEY) || '{}'); } catch (_) { return {}; }
}

function setCustomStepsMap(map) {
  try { localStorage.setItem(CUSTOM_STEPS_KEY, JSON.stringify(map)); } catch (_) {}
}

function getCurrentStepsDesignKey() {
  return document.getElementById('axisModeSelect').value || '__general__';
}

function syncStepsMetaUI() {
  const key = getCurrentStepsDesignKey();
  const map = getCustomStepsMap();
  const hasCustom = Object.prototype.hasOwnProperty.call(map, key);
  stepsCustomNote.hidden = !hasCustom;
  resetStepsBtn.hidden = !hasCustom;
}

function setStepsEditing(editing) {
  isEditingSteps = editing;
  stepsTextarea.readOnly = !editing;
  editStepsBtn.textContent = editing ? 'সেভ' : 'এডিট';
  editStepsBtn.classList.toggle('is-active', editing);
  if (editing) {
    if (state.checklistMode) {
      state.checklistMode = false;
      modeToggleBtn.classList.remove('is-active');
      stepsChecklist.classList.remove('active');
      stepsTextarea.classList.remove('hidden');
      modeToggleBtn.textContent = 'চেকলিস্ট';
    }
    stepsTextarea.focus();
  }
}

editStepsBtn.addEventListener('click', () => {
  if (!isEditingSteps) {
    setStepsEditing(true);
    return;
  }
  clearTimeout(stepsAutoSaveTimer);
  saveCustomStepsNow(true);
  setStepsEditing(false);
});

stepsTextarea.addEventListener('input', () => {
  if (!isEditingSteps) return;
  clearTimeout(stepsAutoSaveTimer);
  stepsAutoSaveTimer = setTimeout(() => saveCustomStepsNow(false), 250);
});

stepsTextarea.addEventListener('blur', () => {
  if (!isEditingSteps) return;
  clearTimeout(stepsAutoSaveTimer);
  saveCustomStepsNow(false);
});

resetStepsBtn.addEventListener('click', () => {
  const key = getCurrentStepsDesignKey();
  const map = getCustomStepsMap();
  delete map[key];
  setCustomStepsMap(map);
  if (currentAutoSteps) {
    stepsTextarea.value = currentAutoSteps;
    try { localStorage.setItem(SAVED_STEPS_KEY, currentAutoSteps); } catch (_) {}
  } else {
    stepsTextarea.value = '';
    try { localStorage.removeItem(SAVED_STEPS_KEY); } catch (_) {}
  }
  setStepsEditing(false);
  syncStepsMetaUI();
  if (state.checklistMode) renderChecklist();
  showToast('ডিফল্ট স্টেপসে ফিরে গেছে');
});

window.FSD_APPLY_DESIGN_STEPS = function (designId, autoText) {
  currentAutoSteps = autoText || '';
  const map = getCustomStepsMap();
  const key = designId || '__general__';
  if (key !== currentStepsKey) {
    state.checkedSteps = {};
    currentStepsKey = key;
  }
  const textToShow = Object.prototype.hasOwnProperty.call(map, key) ? map[key] : currentAutoSteps;
  stepsTextarea.value = textToShow;
  try { localStorage.setItem(SAVED_STEPS_KEY, textToShow); } catch (_) {}
  setStepsEditing(false);
  syncStepsMetaUI();
  if (state.checklistMode) renderChecklist();
};

stepsTextarea.value = localStorage.getItem(SAVED_STEPS_KEY) || '';
syncStepsMetaUI();

const SAVED_DESIGNS_KEY = 'fsd_saved_designs_v1';

function getSavedDesigns() {
  try {
    return JSON.parse(localStorage.getItem(SAVED_DESIGNS_KEY) || '[]');
  } catch (_) {
    return [];
  }
}

function setSavedDesigns(list) {
  localStorage.setItem(SAVED_DESIGNS_KEY, JSON.stringify(list));
}

saveHistoryBtn.addEventListener('click', () => {
  const list = getSavedDesigns();
  const now = new Date();
  const formattedTime = now.toLocaleString('bn-BD', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  const title = designTitle.value.trim() || `${state.cols}×${state.rows} উইভ ডিজাইন`;
  const item = {
    id: Date.now(),
    title,
    cols: state.cols,
    rows: state.rows,
    axisMode: state.axisMode,
    designId: axisModeSelect.value || '',
    customXLabels: { ...state.customXLabels },
    customYLabels: { ...state.customYLabels },
    grid: cloneGrid(state.grid),
    borderGrid: cloneGrid(state.borderGrid),
    strokes: cloneStrokes(state.strokes),
    steps: stepsTextarea.value,
    savedAt: formattedTime
  };

  list.unshift(item);
  setSavedDesigns(list);
  if (historyDrawer.classList.contains('open')) renderSavedHistory();
  showToast('ডিজাইন হিস্ট্রিতে সেভ হয়েছে');
});

function renderSavedHistory() {
  const list = getSavedDesigns();
  historyList.innerHTML = '';

  if (list.length === 0) {
    const empty = document.createElement('div');
    empty.style.color = 'var(--muted)';
    empty.style.fontSize = '13px';
    empty.style.textAlign = 'center';
    empty.style.marginTop = '24px';
    empty.textContent = 'এখনো কোনো ডিজাইন সেভ করা হয়নি। ওপরে "সেভ" বাটনে ক্লিক করে সেভ করুন।';
    historyList.appendChild(empty);
    return;
  }

  list.forEach(item => {
    const card = document.createElement('div');
    card.className = 'history-card';

    const top = document.createElement('div');
    top.className = 'history-card-top';

    const titleEl = document.createElement('div');
    titleEl.className = 'history-card-title';
    titleEl.textContent = item.title;

    const badge = document.createElement('span');
    badge.className = 'history-badge';
    badge.textContent = `${item.cols}×${item.rows}`;

    top.appendChild(titleEl);
    top.appendChild(badge);

    const timeEl = document.createElement('div');
    timeEl.className = 'history-time';
    timeEl.textContent = item.savedAt;

    const actions = document.createElement('div');
    actions.className = 'history-card-actions';

    function openHistoryItem() {
      state.cols = item.cols;
      state.rows = item.rows;
      state.axisMode = item.axisMode || 'normal';
      const targetId = item.designId || (Array.from(axisModeSelect.options).some(o => o.value === state.axisMode) ? state.axisMode : '');
      axisModeSelect.value = targetId;
      const targetDef = (window.FSD_DESIGNS || []).find(d => d.id === targetId) || null;
      syncDoubleClothPens(targetDef);
      const pickText = document.querySelector('.design-pick-text');
      if (pickText) {
        const opt = axisModeSelect.options[axisModeSelect.selectedIndex];
        pickText.textContent = (opt && opt.value) ? opt.text.trim() : 'Tap to select';
      }
      autoDiamondBtn.style.display = state.axisMode === 'diamond' ? 'inline-flex' : 'none';
      autoDiaperBtn.style.display = state.axisMode === 'diaper' ? 'inline-flex' : 'none';
      syncAutoFillBtn(targetId);
      state.customXLabels = item.customXLabels ? { ...item.customXLabels } : {};
      state.customYLabels = item.customYLabels ? { ...item.customYLabels } : {};
      state.grid = cloneGrid(item.grid);
      state.borderGrid = item.borderGrid ? cloneGrid(item.borderGrid) : createEmptyGrid(item.rows, item.cols);
      state.strokes = item.strokes ? cloneStrokes(item.strokes) : [];
      repeatInput.value = `${item.cols}×${item.rows}`;
      designTitle.value = item.title;
      if (typeof item.steps === 'string') {
        stepsTextarea.value = item.steps;
        localStorage.setItem(SAVED_STEPS_KEY, item.steps);
        state.checkedSteps = {};
        if (state.checklistMode) renderChecklist();
      }
      if (typeof window.FSD_LOAD_BASE_DESIGNS === 'function') {
        window.FSD_LOAD_BASE_DESIGNS(null, false, '');
      }
      pushHistory();
      renderGrid();
      historyDrawer.classList.remove('open');
      syncDrawerButtons();
      showToast(`"${item.title}" লোড হয়েছে`);
    }

    card.addEventListener('click', (e) => {
      if (e.target.closest('button')) return;
      openHistoryItem();
    });

    const loadBtn = document.createElement('button');
    loadBtn.className = 'primary';
    loadBtn.textContent = 'খুলুন';
    loadBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      openHistoryItem();
    });

    const delBtn = document.createElement('button');
    delBtn.className = 'danger-btn';
    delBtn.textContent = 'ডিলিট';
    delBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const updated = getSavedDesigns().filter(x => x.id !== item.id);
      setSavedDesigns(updated);
      renderSavedHistory();
      showToast('হিস্ট্রি থেকে মুছে ফেলা হয়েছে');
    });

    actions.appendChild(loadBtn);
    actions.appendChild(delBtn);

    card.appendChild(top);
    card.appendChild(timeEl);
    card.appendChild(actions);
    historyList.appendChild(card);
  });
}

exportBtn.addEventListener('click', () => {
  const isDark = document.body.classList.contains('dark');
  const cellPx = 40;
  const hasCW = (state.xThreadColors && state.xThreadColors.length > 0) || (state.yThreadColors && state.yThreadColors.length > 0);
  const padLeft = hasCW ? 62 : 48;
  const padRight = 24;
  const padTop = designTitle.value.trim() ? 52 : 24;
  const padBottom = hasCW ? 58 : 44;

  const width = padLeft + state.cols * cellPx + padRight;
  const height = padTop + state.rows * cellPx + padBottom;

  const canvas = document.createElement('canvas');
  canvas.width = width * 2;
  canvas.height = height * 2;
  const ctx = canvas.getContext('2d');
  ctx.scale(2, 2);

  ctx.fillStyle = isDark ? '#141417' : '#ffffff';
  ctx.fillRect(0, 0, width, height);

  const lineColor = isDark ? '#6e6e78' : '#64646e';
  const outerColor = isDark ? '#a1a1aa' : '#27272a';
  const textColor = isDark ? '#f4f4f6' : '#111113';
  const colors = {
    ink: isDark ? '#f4f4f6' : '#111113',
    blue: isDark ? '#60a5fa' : '#2563eb',
    green: isDark ? '#4ade80' : '#16a34a',
    amber: isDark ? '#fbbf24' : '#d97706',
    red: isDark ? '#f87171' : '#dc2626',
    purple: isDark ? '#c084fc' : '#9333ea',
    stitch: isDark ? '#ef4444' : '#dc2626',
    'dc-back': isDark ? '#4ade80' : '#16a34a',
    'dc-mutual': isDark ? '#fbbf24' : '#d97706',
    'dc-b2f': isDark ? '#f87171' : '#dc2626',
    'dc-f2b': isDark ? '#f4f4f6' : '#111113',
    'dc-wadded': isDark ? '#c084fc' : '#9333ea'
  };
  const bdPalette = isDark ? BORDER_COLORS_DARK : BORDER_COLORS_LIGHT;
  const bgPalette = isDark
    ? { orange: '#ea580c', blue: '#2563eb', green: '#16a34a', red: '#dc2626' }
    : { orange: '#fb923c', blue: '#60a5fa', green: '#4ade80', red: '#f87171' };
  const drawPalette = isDark ? DRAW_COLORS_DARK : DRAW_COLORS_LIGHT;

  if (designTitle.value.trim()) {
    ctx.fillStyle = textColor;
    ctx.font = '600 16px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(designTitle.value.trim(), width / 2, 26);
  }

  const cwLetter = { orange: 'O', blue: 'B', green: 'G', red: 'R' };
  const cwTagColor = isDark
    ? { orange: '#fb923c', blue: '#60a5fa', green: '#4ade80', red: '#f87171' }
    : { orange: '#c2410c', blue: '#1d4ed8', green: '#15803d', red: '#b91c1c' };

  for (let r = 0; r < state.rows; r++) {
    const y = padTop + (state.rows - 1 - r) * cellPx;
    const yt = state.yThreadColors && state.yThreadColors[r];
    if (yt && cwLetter[yt]) {
      ctx.fillStyle = cwTagColor[yt];
      ctx.fillRect(padLeft - 48, y + 6, 4, cellPx - 12);
      ctx.font = '800 11px sans-serif';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillText(cwLetter[yt], padLeft - 28, y + cellPx / 2);
    }

    ctx.fillStyle = textColor;
    ctx.font = '600 13px sans-serif';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(getAxisLabel(r, state.rows, false), padLeft - 10, y + cellPx / 2);

    for (let c = 0; c < state.cols; c++) {
      const x = padLeft + c * cellPx;
      const bdKey = state.borderGrid[r][c];
      const mark = state.grid[r][c];

      ctx.lineWidth = 1;
      ctx.strokeStyle = lineColor;
      ctx.strokeRect(x, y, cellPx, cellPx);

      if (bdKey && bdPalette[bdKey]) {
        ctx.lineWidth = 3;
        ctx.strokeStyle = bdPalette[bdKey];
        ctx.strokeRect(x + 2, y + 2, cellPx - 4, cellPx - 4);
      }

      const bgKey = (state.bgGrid && state.bgGrid[r]) ? state.bgGrid[r][c] : null;
      if (bgKey && bgPalette[bgKey]) {
        ctx.fillStyle = bgPalette[bgKey];
        ctx.fillRect(x, y, cellPx, cellPx);
      }

      if (mark === 'stitch') {
        ctx.fillStyle = colors.stitch;
        ctx.fillRect(x + 1, y + 1, cellPx - 2, cellPx - 2);
      } else if (mark === 'dc-mutual') {
        ctx.strokeStyle = colors['dc-mutual'];
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(x + cellPx / 2, y + cellPx / 2, cellPx * 0.28, 0, Math.PI * 2);
        ctx.stroke();
      } else if (mark === 'dc-back') {
        const cx = x + cellPx / 2, cy = y + cellPx / 2, rad = cellPx * 0.32, d = rad * 0.62;
        ctx.strokeStyle = colors['dc-back'];
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - d, cy - d); ctx.lineTo(cx + d, cy + d);
        ctx.moveTo(cx + d, cy - d); ctx.lineTo(cx - d, cy + d);
        ctx.stroke();
      } else if (mark === 'dc-b2f' || mark === 'dc-f2b') {
        const cx = x + cellPx / 2, cy = y + cellPx / 2, hw = cellPx * 0.3, hh = cellPx * 0.28;
        ctx.beginPath();
        ctx.moveTo(cx, cy - hh); ctx.lineTo(cx + hw, cy + hh); ctx.lineTo(cx - hw, cy + hh); ctx.closePath();
        if (mark === 'dc-f2b') {
          ctx.fillStyle = colors['dc-f2b'];
          ctx.fill();
        } else {
          ctx.strokeStyle = colors['dc-b2f'];
          ctx.lineWidth = 2.4;
          ctx.lineJoin = 'round';
          ctx.stroke();
        }
      } else if (mark === 'dc-wadded') {
        const cx = x + cellPx / 2, cy = y + cellPx / 2, rad = cellPx * 0.3;
        ctx.strokeStyle = colors['dc-wadded'];
        ctx.lineWidth = 2.4;
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad); ctx.lineTo(cx + rad, cy); ctx.lineTo(cx, cy + rad); ctx.lineTo(cx - rad, cy); ctx.closePath();
        ctx.stroke();
      } else if (mark) {
        ctx.fillStyle = bgKey ? (isDark ? '#ffffff' : '#111113') : colors[mark];
        ctx.font = '700 22px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('×', x + cellPx / 2, y + cellPx / 2 + 1);
      }
    }
  }

  if (hasSplitLines()) {
    const splitCol = Math.ceil(state.cols / 2);
    const splitRow = Math.ceil(state.rows / 2);
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = outerColor;
    if (splitCol < state.cols) {
      const sx = padLeft + splitCol * cellPx;
      ctx.beginPath();
      ctx.moveTo(sx, padTop);
      ctx.lineTo(sx, padTop + state.rows * cellPx);
      ctx.stroke();
    }
    if (splitRow < state.rows) {
      const sy = padTop + (state.rows - Math.floor(state.rows / 2) - 1) * cellPx + cellPx;
      ctx.beginPath();
      ctx.moveTo(padLeft, sy);
      ctx.lineTo(padLeft + state.cols * cellPx, sy);
      ctx.stroke();
    }
  }

  ctx.lineWidth = 1.5;
  ctx.strokeStyle = outerColor;
  ctx.strokeRect(padLeft, padTop, state.cols * cellPx, state.rows * cellPx);

  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  state.strokes.forEach(stroke => {
    if (!stroke.points || stroke.points.length === 0) return;
    const strokePx = (stroke.width || 2.5) * 1.1;
    ctx.lineWidth = strokePx;
    ctx.strokeStyle = drawPalette[stroke.colorKey] || drawPalette.ink;
    ctx.fillStyle = ctx.strokeStyle;

    if (stroke.points.length === 1) {
      const p = stroke.points[0];
      ctx.beginPath();
      ctx.arc(padLeft + p.cx * cellPx, padTop + p.cy * cellPx, strokePx / 2, 0, Math.PI * 2);
      ctx.fill();
      return;
    }

    ctx.beginPath();
    ctx.moveTo(padLeft + stroke.points[0].cx * cellPx, padTop + stroke.points[0].cy * cellPx);
    for (let i = 1; i < stroke.points.length; i++) {
      ctx.lineTo(padLeft + stroke.points[i].cx * cellPx, padTop + stroke.points[i].cy * cellPx);
    }
    ctx.stroke();
  });

  const axisY = padTop + state.rows * cellPx + 18;
  ctx.fillStyle = textColor;
  ctx.font = '700 13px sans-serif';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  ctx.fillText('#', padLeft - 10, axisY);

  ctx.font = '600 13px sans-serif';
  ctx.textAlign = 'center';
  for (let c = 0; c < state.cols; c++) {
    const x = padLeft + c * cellPx + cellPx / 2;
    ctx.fillStyle = textColor;
    ctx.fillText(getAxisLabel(c, state.cols, true), x, axisY);
    const xt = state.xThreadColors && state.xThreadColors[c];
    if (xt && cwLetter[xt]) {
      ctx.fillStyle = cwTagColor[xt];
      ctx.font = '800 11px sans-serif';
      ctx.fillText(cwLetter[xt], x, axisY + 16);
      ctx.fillRect(padLeft + c * cellPx + 6, axisY + 24, cellPx - 12, 4);
      ctx.font = '600 13px sans-serif';
    }
  }

  const link = document.createElement('a');
  link.download = (designTitle.value.trim() || `weave-${state.cols}x${state.rows}`) + '.png';
  link.href = canvas.toDataURL('image/png');
  link.click();
});

const navMenuBtn = document.getElementById('navMenuBtn');
const leftNavDrawer = document.getElementById('leftNavDrawer');
const closeLeftNavBtn = document.getElementById('closeLeftNavBtn');
const toggleCellBorderSwitch = document.getElementById('toggleCellBorderSwitch');
const toggleFreePenSwitch = document.getElementById('toggleFreePenSwitch');

const NAV_TOOLS_KEY = 'fsd_nav_tools_v1';

function getNavToolsState() {
  try {
    return JSON.parse(localStorage.getItem(NAV_TOOLS_KEY) || '{"cellborder":false,"draw":false}');
  } catch (_) {
    return { cellborder: false, draw: false };
  }
}

function applyNavToolsState(cfg) {
  const cbBtn = document.querySelector('.mode-btn[data-mode="cellborder"]');
  const drawBtn = document.querySelector('.mode-btn[data-mode="draw"]');

  if (cbBtn) cbBtn.style.display = cfg.cellborder ? 'inline-flex' : 'none';
  if (drawBtn) drawBtn.style.display = cfg.draw ? 'inline-flex' : 'none';

  toggleCellBorderSwitch.checked = !!cfg.cellborder;
  toggleFreePenSwitch.checked = !!cfg.draw;
  document.body.classList.toggle('has-cellborder', !!cfg.cellborder);
  document.body.classList.toggle('has-draw', !!cfg.draw);

  if ((!cfg.cellborder && state.toolMode === 'cellborder') || (!cfg.draw && state.toolMode === 'draw')) {
    setToolMode('cross');
  }
  // When Practice Mode is OFF, turning Cell Border or Free Pen ON immediately activates it
  if (document.body.classList.contains('view-only') && state.toolMode === 'cross') {
    if (cfg.cellborder) setToolMode('cellborder');
    else if (cfg.draw) setToolMode('draw');
  }
}

function saveAndApplyNavTools() {
  const cfg = {
    cellborder: toggleCellBorderSwitch.checked,
    draw: toggleFreePenSwitch.checked
  };
  localStorage.setItem(NAV_TOOLS_KEY, JSON.stringify(cfg));
  applyNavToolsState(cfg);
}

toggleCellBorderSwitch.addEventListener('change', saveAndApplyNavTools);
toggleFreePenSwitch.addEventListener('change', saveAndApplyNavTools);

// Base Helper Grids (Base A & Base B)
const baseState = {
  A: { cols: 4, rows: 4, grid: createEmptyGrid(4, 4), borderGrid: createEmptyGrid(4, 4), colLabels: null, rowLabels: null },
  B: { cols: 4, rows: 4, grid: createEmptyGrid(4, 4), borderGrid: createEmptyGrid(4, 4), colLabels: null, rowLabels: null }
};

function applyBaseCellBorderStyle(cell, bdKey) {
  const color = getCellBorderColor(bdKey);
  if (color) {
    cell.style.boxShadow = `inset 0 0 0 2.25px ${color}`;
    cell.style.position = 'relative';
    cell.style.zIndex = '2';
  } else {
    cell.style.boxShadow = '';
    cell.style.position = '';
    cell.style.zIndex = '';
  }
}

function toggleBaseCellBorder(b, r, c, cellEl) {
  const chosen = state.activeCellBorder === 'none' ? null : state.activeCellBorder;
  const next = b.borderGrid[r][c] === chosen ? null : chosen;
  b.borderGrid[r][c] = next;
  if (cellEl) applyBaseCellBorderStyle(cellEl, next);
}

function renderBaseGrid(key) {
  const b = baseState[key];
  if (!b.borderGrid || b.borderGrid.length !== b.rows || (b.borderGrid[0] && b.borderGrid[0].length !== b.cols)) {
    b.borderGrid = createEmptyGrid(b.rows, b.cols);
  }
  const host = document.getElementById(key === 'A' ? 'baseAGridEl' : 'baseBGridEl');
  host.className = 'base-mini-wrap';
  host.style.gridTemplateColumns = '';
  host.style.gridTemplateRows = '';
  host.innerHTML = '';

  const cellEls = Array.from({ length: b.rows }, () => Array(b.cols));

  const yAxis = document.createElement('div');
  yAxis.className = 'base-y-axis';
  yAxis.style.gridTemplateRows = `repeat(${b.rows}, 24px)`;
  for (let r = b.rows - 1; r >= 0; r--) {
    const lbl = document.createElement('span');
    lbl.className = 'base-axis-num';
    lbl.textContent = (b.rowLabels && b.rowLabels[r] != null) ? b.rowLabels[r] : String(r + 1);
    lbl.addEventListener('click', () => {
      if (state.toolMode !== 'cellborder') return;
      const chosen = state.activeCellBorder === 'none' ? null : state.activeCellBorder;
      const allSame = b.borderGrid[r].every(v => v === chosen);
      const next = allSame ? null : chosen;
      for (let c = 0; c < b.cols; c++) {
        b.borderGrid[r][c] = next;
        applyBaseCellBorderStyle(cellEls[r][c], next);
      }
    });
    yAxis.appendChild(lbl);
  }

  const gridEl = document.createElement('div');
  gridEl.className = 'base-mini-grid';
  gridEl.style.gridTemplateColumns = `repeat(${b.cols}, 24px)`;
  gridEl.style.gridTemplateRows = `repeat(${b.rows}, 24px)`;
  for (let r = b.rows - 1; r >= 0; r--) {
    for (let c = 0; c < b.cols; c++) {
      const cell = document.createElement('div');
      cell.className = 'base-mini-cell';
      cell.textContent = b.grid[r][c] ? '×' : '';
      applyBaseCellBorderStyle(cell, b.borderGrid[r][c]);
      cellEls[r][c] = cell;
      cell.addEventListener('click', () => {
        if (state.toolMode === 'cellborder') {
          toggleBaseCellBorder(b, r, c, cell);
          return;
        }
        if (document.body.classList.contains('view-only')) return;
        b.grid[r][c] = b.grid[r][c] ? null : 'ink';
        cell.textContent = b.grid[r][c] ? '×' : '';
      });
      gridEl.appendChild(cell);
    }
  }

  const corner = document.createElement('span');
  corner.className = 'base-corner';
  corner.textContent = '#';

  const xAxis = document.createElement('div');
  xAxis.className = 'base-x-axis';
  xAxis.style.gridTemplateColumns = `repeat(${b.cols}, 24px)`;
  for (let c = 0; c < b.cols; c++) {
    const lbl = document.createElement('span');
    lbl.className = 'base-axis-num';
    lbl.textContent = (b.colLabels && b.colLabels[c] != null) ? b.colLabels[c] : String(c + 1);
    lbl.addEventListener('click', () => {
      if (state.toolMode !== 'cellborder') return;
      const chosen = state.activeCellBorder === 'none' ? null : state.activeCellBorder;
      const allSame = b.borderGrid.every(row => row[c] === chosen);
      const next = allSame ? null : chosen;
      for (let r = 0; r < b.rows; r++) {
        b.borderGrid[r][c] = next;
        applyBaseCellBorderStyle(cellEls[r][c], next);
      }
    });
    xAxis.appendChild(lbl);
  }

  host.appendChild(yAxis);
  host.appendChild(gridEl);
  host.appendChild(corner);
  host.appendChild(xAxis);
}

function bindBaseControls(key, inputId, clearBtnId) {
  const inp = document.getElementById(inputId);
  const clr = document.getElementById(clearBtnId);
  function applySize() {
    const p = parseRepeatSize(inp.value);
    if (p) {
      const nextC = Math.min(16, p.cols);
      const nextR = Math.min(16, p.rows);
      const nextG = createEmptyGrid(nextR, nextC);
      for (let r = 0; r < Math.min(nextR, baseState[key].rows); r++) {
        for (let c = 0; c < Math.min(nextC, baseState[key].cols); c++) {
          nextG[r][c] = baseState[key].grid[r][c];
        }
      }
      baseState[key].cols = nextC;
      baseState[key].rows = nextR;
      baseState[key].grid = nextG;
      baseState[key].borderGrid = createEmptyGrid(nextR, nextC);
      inp.value = `${nextC}×${nextR}`;
      renderBaseGrid(key);
    } else {
      inp.value = `${baseState[key].cols}×${baseState[key].rows}`;
    }
  }
  inp.addEventListener('change', applySize);
  inp.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      applySize();
      inp.blur();
    }
  });
  clr.addEventListener('click', () => {
    baseState[key].grid = createEmptyGrid(baseState[key].rows, baseState[key].cols);
    renderBaseGrid(key);
  });
}

window.FSD_LOAD_BASE_DESIGNS = function (baseDesigns, showBothManual, panelTitle) {
  const panel = document.getElementById('baseGridsPanel');
  const titleEl = document.getElementById('basePanelTitle');
  const cardA = document.getElementById('baseACard');
  const cardB = document.getElementById('baseBCard');
  const labelA = document.getElementById('baseALabel');
  const labelB = document.getElementById('baseBLabel');

  if (Array.isArray(baseDesigns) && baseDesigns.length > 0) {
    panel.classList.add('open');
    if (titleEl) titleEl.textContent = panelTitle || '';
    const a = baseDesigns[0];
    baseState.A = {
      cols: a.cols,
      rows: a.rows,
      grid: cloneGrid(a.grid),
      borderGrid: createEmptyGrid(a.rows, a.cols),
      colLabels: Array.isArray(a.colLabels) ? [...a.colLabels] : null,
      rowLabels: Array.isArray(a.rowLabels) ? [...a.rowLabels] : null
    };
    document.getElementById('baseARepeat').value = `${a.cols}×${a.rows}`;
    labelA.textContent = a.label || 'Base Design A';
    cardA.style.display = 'flex';
    renderBaseGrid('A');

    if (baseDesigns.length >= 2) {
      const b = baseDesigns[1];
      baseState.B = {
        cols: b.cols,
        rows: b.rows,
        grid: cloneGrid(b.grid),
        borderGrid: createEmptyGrid(b.rows, b.cols),
        colLabels: Array.isArray(b.colLabels) ? [...b.colLabels] : null,
        rowLabels: Array.isArray(b.rowLabels) ? [...b.rowLabels] : null
      };
      document.getElementById('baseBRepeat').value = `${b.cols}×${b.rows}`;
      labelB.textContent = b.label || 'Base Design B';
      cardB.style.display = 'flex';
      renderBaseGrid('B');
    } else {
      cardB.style.display = 'none';
    }
  } else if (showBothManual) {
    panel.classList.add('open');
    if (titleEl) titleEl.textContent = panelTitle || '';
    cardA.style.display = 'flex';
    cardB.style.display = 'flex';
    labelA.textContent = 'Base Design A';
    labelB.textContent = 'Base Design B';
  } else {
    panel.classList.remove('open');
    if (titleEl) titleEl.textContent = '';
    cardA.style.display = 'flex';
    cardB.style.display = 'flex';
  }
};

bindBaseControls('A', 'baseARepeat', 'baseAClearBtn');
bindBaseControls('B', 'baseBRepeat', 'baseBClearBtn');
renderBaseGrid('A');
renderBaseGrid('B');

[historyToggleBtn, stepsToggleBtn].forEach(b => b.addEventListener('click', () => { leftNavDrawer.classList.remove('open'); navMenuBtn.classList.remove('is-active'); }));
navMenuBtn.addEventListener('click', () => {
  leftNavDrawer.classList.toggle('open');
  navMenuBtn.classList.toggle('is-active', leftNavDrawer.classList.contains('open'));
});

closeLeftNavBtn.addEventListener('click', () => {
  leftNavDrawer.classList.remove('open');
  navMenuBtn.classList.remove('is-active');
});

// Init
state.grid = createEmptyGrid(state.rows, state.cols);
state.borderGrid = createEmptyGrid(state.rows, state.cols);
pushHistory();
updateZoomLabel();
applyNavToolsState(getNavToolsState());
renderGrid();
window.addEventListener('resize', renderGrid);

(() => {
  const $ = id => document.getElementById(id);
  // বড় ঘর স্ক্রিনে ফিট করা (শুধু দেখার সাইজ)
  function fit() {
    const cell = Math.floor(($('gridScrollArea').clientWidth - 40 - 2 * drawPad()) / state.cols);
    state.zoom = Math.min(1, cell / getBaseCellSize());
    updateZoomLabel();
    renderGrid();
  }
  $('fitBtn').addEventListener('click', fit);
  document.querySelectorAll('.preset-btn, #applySizeBtn, .mode-btn').forEach(b => b.addEventListener('click', fit));
  $('repeatInput').addEventListener('keydown', e => { if (e.key === 'Enter') setTimeout(fit); });

  // বাইরে চাপলে বা ফোনের ব্যাক বাটনে বন্ধ
  const panels = [
    ['leftNavDrawer','closeLeftNavBtn'],
    ['historyDrawer','closeHistoryBtn'],
    ['stepsDrawer','closeStepsBtn'],
    ['planModalBackdrop','closePlanModalBtn'],
    ['designPickerModal','closeDesignPickerBtn'],
    ['infoPageModal','closeInfoPageBtn'],
    ['practiceInfoModal','closePracticeInfoBtn'],
    ['welcomeModal','closeWelcomeBtn']
  ];
  const isOpen = ([id]) => {
    const node = $(id);
    return !!(node && node.classList.contains('open'));
  };
  let pushed = false;
  let ignoringPop = false;
  let syncTimer = 0;
  function syncNow() {
    $('scrim').classList.toggle('on', panels.slice(0, 2).some(isOpen));
    const any = panels.some(isOpen);
    if (any && !pushed) {
      history.pushState({ panel: true }, '');
      pushed = true;
    } else if (!any && pushed) {
      pushed = false;
      ignoringPop = true;
      history.back();
      setTimeout(() => { ignoringPop = false; }, 120);
    }
  }
  function sync() {
    clearTimeout(syncTimer);
    syncTimer = setTimeout(syncNow, 0);
  }
  const closeAll = list => list.filter(isOpen).forEach(([, btn]) => {
    const b = $(btn);
    if (b) b.click();
  });
  const watcher = new MutationObserver(sync);
  panels.forEach(([id]) => {
    const node = $(id);
    if (node) watcher.observe(node, { attributes: true, attributeFilter: ['class'] });
  });
  window.addEventListener('popstate', () => {
    if (ignoringPop) { ignoringPop = false; return; }
    if (pushed) { pushed = false; closeAll(panels); $('scrim').classList.remove('on'); }
  });
  $('scrim').addEventListener('click', () => closeAll(panels.slice(0, 2)));
  syncNow();
})();

(() => {
  const input = document.getElementById('designTitle');
  const done = document.getElementById('titleDone');
  done.addEventListener('pointerdown', e => e.preventDefault());
  done.addEventListener('click', () => input.blur());
  input.addEventListener('keydown', e => { if (e.key === 'Enter') input.blur(); });
  document.addEventListener('pointerdown', e => { if (!e.target.closest('.title-row')) input.blur(); }, true);
})();

(() => {
  const input = document.getElementById('repeatInput');
  const ok = document.getElementById('applySizeBtn');
  input.inputMode = 'text';
  input.enterKeyHint = 'done';
  input.addEventListener('focus', () => input.select());
  input.addEventListener('blur', () => {
    const size = parseRepeatSize(input.value);
    if (size && (size.cols !== state.cols || size.rows !== state.rows)) ok.click();
    else input.value = `${state.cols}×${state.rows}`;
  });
  ok.addEventListener('pointerdown', e => e.preventDefault());
  ok.addEventListener('click', () => { if (document.activeElement === input) input.blur(); });
  document.addEventListener('pointerdown', e => { if (!e.target.closest('.repeat-input-wrap')) input.blur(); }, true);

  // বাটন দিয়ে জুম করলে মসৃণ অ্যানিমেশন
  const grid = document.getElementById('weaveGrid');
  let before = 0;
  ['zoomInBtn','zoomOutBtn','zoomResetBtn','fitBtn'].forEach(id => {
    const btn = document.getElementById(id);
    btn.parentElement.addEventListener('click', e => { if (btn.contains(e.target)) before = grid.getBoundingClientRect().width; }, true);
    btn.addEventListener('click', () => {
      const now = grid.getBoundingClientRect().width;
      if (before && now) document.getElementById('gridStage').animate([{ transform: `scale(${before / now})` }, { transform: 'scale(1)' }], { duration: 180, easing: 'ease-out' });
    });
  });
})();

(() => {
  const sel = document.getElementById('axisModeSelect');
  const btn = document.getElementById('designPickBtn');
  const text = document.querySelector('.design-pick-text');
  const modal = document.getElementById('designPickerModal');
  const listEl = document.getElementById('designPickerList');
  const closeBtn = document.getElementById('closeDesignPickerBtn');
  const searchInp = document.getElementById('designSearchInput');

  const sync = () => {
    const opt = sel.options[sel.selectedIndex];
    text.textContent = (opt && opt.value) ? opt.text.trim() : 'Tap to select';
  };

  function buildPickerList(query) {
    listEl.innerHTML = '';
    const current = sel.value;
    const q = String(query || '').trim().toLowerCase();
    let totalShown = 0;

    Array.from(sel.children).forEach(node => {
      if (node.tagName === 'OPTGROUP') {
        const gLabel = node.label || '';
        const groupMatch = q && gLabel.toLowerCase().includes(q);
        const matchedOpts = Array.from(node.children).filter(opt => {
          if (!q || groupMatch) return true;
          return opt.text.toLowerCase().includes(q) || opt.value.toLowerCase().includes(q);
        });
        if (matchedOpts.length === 0) return;
        const g = document.createElement('div');
        g.className = 'design-picker-group';
        g.textContent = gLabel;
        listEl.appendChild(g);
        matchedOpts.forEach(opt => { addOptButton(opt, current); totalShown++; });
      } else if (node.tagName === 'OPTION' && node.value) {
        if (!q || node.text.toLowerCase().includes(q) || node.value.toLowerCase().includes(q)) {
          addOptButton(node, current);
          totalShown++;
        }
      }
    });

    if (totalShown === 0) {
      const empty = document.createElement('div');
      empty.className = 'design-picker-empty';
      empty.textContent = 'কোনো ডিজাইন পাওয়া যায়নি';
      listEl.appendChild(empty);
    }
  }

  function addOptButton(opt, current) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'design-picker-opt' + (opt.value === current ? ' is-selected' : '');
    b.setAttribute('role', 'option');
    b.setAttribute('aria-selected', opt.value === current ? 'true' : 'false');
    const lbl = document.createElement('span');
    lbl.textContent = opt.text.trim();
    b.appendChild(lbl);
    if (opt.value === current) {
      const check = document.createElement('span');
      check.textContent = '✓';
      check.setAttribute('aria-hidden', 'true');
      b.appendChild(check);
    }
    b.addEventListener('click', () => {
      const changed = sel.value !== opt.value;
      sel.value = opt.value;
      sync();
      closePicker();
      if (changed) sel.dispatchEvent(new Event('change', { bubbles: true }));
    });
    listEl.appendChild(b);
  }

  function openPicker() {
    if (searchInp) searchInp.value = '';
    buildPickerList('');
    modal.hidden = false;
    modal.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');
    const selectedEl = listEl.querySelector('.design-picker-opt.is-selected');
    if (selectedEl) {
      requestAnimationFrame(() => selectedEl.scrollIntoView({ block: 'center', behavior: 'instant' }));
    } else {
      listEl.scrollTop = 0;
    }
  }

  if (searchInp) {
    searchInp.addEventListener('input', () => {
      buildPickerList(searchInp.value);
      listEl.scrollTop = 0;
    });
  }

  function closePicker() {
    modal.classList.remove('open');
    modal.hidden = true;
    btn.setAttribute('aria-expanded', 'false');
  }

  btn.addEventListener('click', openPicker);
  closeBtn.addEventListener('click', closePicker);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closePicker();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closePicker();
  });

  sel.addEventListener('change', sync);
  document.addEventListener('click', () => setTimeout(sync));
  sync();
})();

// PWA Install App Card in Menu (uses early-captured beforeinstallprompt)
(() => {
  const installBtn = document.getElementById('installAppBtn');
  if (!installBtn) return;

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    window.__fsdInstallPrompt = e;
  });

  window.addEventListener('appinstalled', () => {
    window.__fsdInstallPrompt = null;
    showToast('অ্যাপটি সফলভাবে ইনস্টল হয়েছে!');
  });

  installBtn.addEventListener('click', async () => {
    const ua = navigator.userAgent || '';
    const isApkWebView = /;\s*wv\)/i.test(ua) ||
      Boolean(window.FSD_IS_APK || window.Android || window.AndroidApp) ||
      document.referrer.startsWith('android-app://');
    const isStandalone = (window.matchMedia && (
      window.matchMedia('(display-mode: standalone)').matches ||
      window.matchMedia('(display-mode: fullscreen)').matches ||
      window.matchMedia('(display-mode: minimal-ui)').matches
    )) || window.navigator.standalone === true || isApkWebView;

    if (isStandalone) {
      showToast('অ্যাপটি ইন্সটল আছে');
      return;
    }
    const promptEvt = window.__fsdInstallPrompt;
    if (promptEvt && typeof promptEvt.prompt === 'function') {
      window.__fsdInstallPrompt = null;
      promptEvt.prompt();
      try {
        const res = await promptEvt.userChoice;
        if (res && res.outcome === 'accepted') {
          showToast('অ্যাপ ইনস্টল শুরু হয়েছে...');
        }
      } catch (_) {}
      return;
    }
    showToast('এই ব্রাউজার থেকে সরাসরি ইনস্টল হচ্ছে না — মেনু (⋮ / Share) → Install app / Add to Home Screen চাপুন');
  });
})();

// Full-page User Guideline & Acknowledgement Views + Welcome Popup
const YOUTUBE_GUIDE_URL = ''; // ইউটিউব ভিডিও লিংক পেলে এখানে বসিয়ে দাও

(() => {
  const modal = document.getElementById('infoPageModal');
  const titleEl = document.getElementById('infoPageTitle');
  const bodyEl = document.getElementById('infoPageBody');
  const closeBtn = document.getElementById('closeInfoPageBtn');
  const guideBtn = document.getElementById('openGuidelineBtn');
  const ackBtn = document.getElementById('openAckBtn');
  if (!modal || !guideBtn || !ackBtn) return;

  function buildVideoCardHTML() {
    const hasUrl = Boolean(YOUTUBE_GUIDE_URL && YOUTUBE_GUIDE_URL.trim());
    const actionEl = hasUrl
      ? `<a class="guide-video-btn" href="${YOUTUBE_GUIDE_URL.trim()}" target="_blank" rel="noopener noreferrer">ভিডিও দেখুন</a>`
      : `<button type="button" class="guide-video-btn is-disabled" id="guideVideoPendingBtn">ভিডিও দেখুন</button>`;
    return `
      <div class="guide-video-card">
        <div class="guide-video-info">
          <span class="guide-video-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M10 15l5.19-3L10 9v6m11.56-7.83c.13.47.22 1.1.28 1.9.07.8.1 1.49.1 2.09L22 12c0 2.19-.16 3.8-.44 4.83-.25.9-.83 1.48-1.73 1.73-.47.13-1.33.22-2.65.28-1.3.07-2.49.1-3.59.1L12 19c-4.19 0-6.8-.16-7.83-.44-.9-.25-1.48-.83-1.73-1.73-.13-.47-.22-1.1-.28-1.9-.07-.8-.1-1.49-.1-2.09L2 12c0-2.19.16-3.8.44-4.83.25-.9.83-1.48 1.73-1.73.47-.13 1.33-.22 2.65-.28 1.3-.07 2.49-.1 3.59-.1L12 5c4.19 0 6.8.16 7.83.44.9.25 1.48.83 1.73 1.73z"/></svg>
          </span>
          <div class="guide-video-text">
            <span class="guide-video-title">ভিডিও টিউটোরিয়াল (YouTube)</span>
            <span class="guide-video-sub">${hasUrl ? 'FSD খাতা ব্যবহারের সহজ ভিডিও গাইড' : 'ভিডিও টিউটোরিয়াল শীঘ্রই যুক্ত করা হবে'}</span>
          </div>
        </div>
        ${actionEl}
      </div>`;
  }

  const PAGES = {
    guide: {
      title: 'User Guideline',
      getHtml: () => `
        ${buildVideoCardHTML()}
        <div class="info-page-card">
          <h3>সহজভাবে একটি ডিজাইন যেভাবে আঁকবেন</h3>
          <p><strong>প্র্যাকটিস মোড কী?</strong> মেনুতে <strong>প্র্যাকটিস মোড</strong> চালু থাকলে আপনি নিজেই ঘরে ট্যাপ/ক্লিক করে × বসাবেন। আর বন্ধ করলে শুধু ফর্মুলা বা ডিজাইন সিলেক্ট করলেই ডিজাইন নিজেই তৈরি হয়ে যাবে।</p>
          <ol class="info-guide-list">
            <li><strong>রিপিট সাইজ ঠিক করুন:</strong> ওপরে <code>4×4</code>, <code>6×6</code>, <code>8×8</code> বাটনে চাপুন, অথবা <strong>এডিট</strong> চেপে নিজের মতো সাইজ (যেমন <code>10×8</code>) লিখে <strong>✓ ওকে</strong> দিন।</li>
            <li><strong>ডিজাইনের ধরন নির্বাচন করুন:</strong> ড্রপডাউন থেকে প্রয়োজনীয় ডিজাইন বাছুন (যেমন Plain, Twill, Diamond, Diaper, Satin, Mock Leno ইত্যাদি)।</li>
            <li><strong>স্টেপস দেখে আঁকুন:</strong> নিচের <strong>স্টেপস</strong> বাটনে চাপলে ডিজাইনের শর্ত (Criteria) ও ধাপগুলো দেখা যাবে। চাইলে <strong>এডিট</strong> চেপে নিজের মতো নোটও সেভ রাখতে পারবেন।</li>
            <li><strong>× বসানো ও মোছা:</strong> মাউস বা পেনে ক্লিক-ড্র্যাগ করুন। মোবাইলে আঙুল দিয়ে ট্যাপ করলে × বসবে, আর সোয়াইপ করলে স্ক্রল হবে। একই ঘরে আবার চাপলে মুছে যাবে।</li>
            <li><strong>অটো ফর্মুলা মোড:</strong> মেনু থেকে <strong>প্র্যাকটিস মোড</strong> বন্ধ করে ফর্মুলা (যেমন <code>2/2</code>, <code>3/1</code>, <code>3/2 1/1</code> বা <code>Move No.</code>) লিখে <strong>Create Design</strong> চাপুন।</li>
            <li><strong>ড্রাফটিং ও লিফটিং দেখুন:</strong> নিচের বাটন থেকে শুধু ড্রাফটিং, শুধু লিফটিং, অথবা তীরচিহ্নসহ ৩-বক্স প্ল্যান দেখে ছবি হিসেবে সেভ করতে পারবেন।</li>
            <li><strong>সেভ ও হিস্ট্রি:</strong> আপনার বর্তমান কাজ নিজে থেকেই অটোসেভ থাকে। আলাদা করে জমা রাখতে মেনুর <strong>সেভ</strong> বাটন চাপুন—হিস্ট্রি কার্ডে ক্লিক করলেই আবার খুলে যাবে।</li>
            <li><strong>শিক্ষক / ক্লাসের টুল (ঐচ্ছিক):</strong> মেনু থেকে <strong>সেল বর্ডার মার্ক</strong> বা <strong>ফ্রি পেন (Draw)</strong> চালু করে ক্লাসে ঘর হাইলাইট বা দাগ দিয়ে বোঝাতে পারবেন।</li>
          </ol>
        </div>`
    },
    ack: {
      title: 'Acknowledgement',
      getHtml: () => `
        <div class="info-page-card">
          <h3>কৃতজ্ঞতা স্বীকার</h3>
          <p>এই টুলে ব্যবহৃত ডিজাইনগুলো <strong>Akib ভাই (AE-44)</strong>, উনার নোট এবং <strong>সাইফুল স্যারের</strong> ক্লাস থেকে নেওয়া হয়েছে।</p>
          <p>এই টুলে কোনো ভুল খুঁজে পেলে বা কোনো পরামর্শ থাকলে আমাদের জানাবেন—মেনুর <strong>Developer</strong> অংশে নাম বা মেসেজ আইকনে ক্লিক করে সরাসরি যোগাযোগ করতে পারেন।</p>
          <p class="info-page-ack-en">More features will come in future versions.</p>
        </div>`
    }
  };

  function openInfo(key) {
    const data = PAGES[key];
    if (!data) return;
    leftNavDrawer.classList.remove('open');
    navMenuBtn.classList.remove('is-active');
    titleEl.textContent = data.title;
    bodyEl.innerHTML = data.getHtml();
    const pendingBtn = document.getElementById('guideVideoPendingBtn');
    if (pendingBtn) {
      pendingBtn.addEventListener('click', () => {
        showToast('ভিডিও লিংক শীঘ্রই যুক্ত করা হবে');
      });
    }
    bodyEl.scrollTop = 0;
    modal.classList.add('open');
  }

  function closeInfo() {
    modal.classList.remove('open');
  }

  guideBtn.addEventListener('click', () => openInfo('guide'));
  ackBtn.addEventListener('click', () => openInfo('ack'));
  closeBtn.addEventListener('click', closeInfo);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeInfo();
  });

  // Welcome Popup shown ONLY ONCE on first open per device
  const WELCOME_SEEN_KEY = 'fsd_welcome_seen_v1';
  const welcomeModal = document.getElementById('welcomeModal');
  const closeWelcomeBtn = document.getElementById('closeWelcomeBtn');
  const welcomeLearnBtn = document.getElementById('welcomeLearnBtn');
  const welcomeSkipBtn = document.getElementById('welcomeSkipBtn');

  function closeWelcome() {
    if (!welcomeModal) return;
    try { localStorage.setItem(WELCOME_SEEN_KEY, '1'); } catch (_) {}
    welcomeModal.classList.remove('open');
    welcomeModal.hidden = true;
  }

  let alreadySeenWelcome = false;
  try { alreadySeenWelcome = localStorage.getItem(WELCOME_SEEN_KEY) === '1'; } catch (_) {}

  if (welcomeModal) {
    if (!alreadySeenWelcome) {
      welcomeModal.hidden = false;
      welcomeModal.classList.add('open');
    }
    if (closeWelcomeBtn) closeWelcomeBtn.addEventListener('click', closeWelcome);
    if (welcomeSkipBtn) {
      welcomeSkipBtn.addEventListener('click', () => {
        closeWelcome();
        showToast('ঠিক আছে, তাহলে নিজে নিজেই এক্সপ্লোর করে দেখে নিন।');
      });
    }
    if (welcomeLearnBtn) {
      welcomeLearnBtn.addEventListener('click', () => {
        closeWelcome();
        openInfo('guide');
      });
    }
    welcomeModal.addEventListener('click', (e) => {
      if (e.target === welcomeModal) closeWelcome();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !welcomeModal.hidden) closeWelcome();
    });
  }
})();

(() => {
  const KEY = 'fsd_autosave_v1', VIEW = 'fsd_open_view';
  const el = id => document.getElementById(id);
  el('repeatEditBtn').addEventListener('click', () => { el('repeatInput').focus(); el('repeatInput').select(); });

  const save = () => {
    try {
      localStorage.setItem(KEY, JSON.stringify({
        cols: state.cols, rows: state.rows, axisMode: state.axisMode,
        designId: el('axisModeSelect').value || '',
        customXLabels: state.customXLabels, customYLabels: state.customYLabels,
        grid: state.grid, borderGrid: state.borderGrid,
        bgGrid: state.bgGrid, xThreadColors: state.xThreadColors, yThreadColors: state.yThreadColors,
        strokes: state.strokes,
        title: el('designTitle').value
      }));
    } catch (_) {}
  };
  let timer = 0;
  const later = () => { clearTimeout(timer); timer = setTimeout(save, 250); };
  ['pointerup', 'click', 'input', 'change', 'keyup'].forEach(t => document.addEventListener(t, later, true));
  window.addEventListener('pagehide', save);
  document.addEventListener('visibilitychange', () => { if (document.hidden) save(); });

  // রিফ্রেশের পর আগের ডিজাইন ফিরিয়ে আনা
  try {
    const d = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (d && d.grid && d.cols && d.rows) {
      state.cols = d.cols; state.rows = d.rows;
      state.axisMode = d.axisMode || 'normal';
      el('autoDiamondBtn').style.display = state.axisMode === 'diamond' ? 'inline-flex' : 'none';
      el('autoDiaperBtn').style.display = state.axisMode === 'diaper' ? 'inline-flex' : 'none';
      syncAutoFillBtn(d.designId || '');
      state.customXLabels = d.customXLabels || {};
      state.customYLabels = d.customYLabels || {};
      state.grid = d.grid;
      state.borderGrid = d.borderGrid || createEmptyGrid(d.rows, d.cols);
      state.bgGrid = Array.isArray(d.bgGrid) ? d.bgGrid : [];
      state.xThreadColors = Array.isArray(d.xThreadColors) ? d.xThreadColors : [];
      state.yThreadColors = Array.isArray(d.yThreadColors) ? d.yThreadColors : [];
      state.strokes = d.strokes || [];
      el('repeatInput').value = `${d.cols}×${d.rows}`;
      el('designTitle').value = d.title || '';
      pushHistory();
      renderGrid();
      el('fitBtn').click();
    }
  } catch (_) {}

  // ড্রাফটিং/লিফটিং পেজে থাকলে রিফ্রেশেও সেখানেই থাকবে
  const views = ['openDraftBtn', 'openLiftBtn', 'openFullPlanBtn'];
  views.forEach(id => el(id).addEventListener('click', () => { try { sessionStorage.setItem(VIEW, id); } catch (_) {} }));
  new MutationObserver(() => {
    if (!el('planModalBackdrop').classList.contains('open')) { try { sessionStorage.removeItem(VIEW); } catch (_) {} }
  }).observe(el('planModalBackdrop'), { attributes: true, attributeFilter: ['class'] });
  try {
    const v = sessionStorage.getItem(VIEW);
    if (v && views.includes(v)) setTimeout(() => el(v).click(), 50);
  } catch (_) {}
})();

(() => {
  const el = id => document.getElementById(id);
  const KEY = 'fsd_practice', FKEY = 'fsd_formula', DKEY = 'fsd_selected_design';
  const H = window.FSD_DESIGN_HELPERS || {};
  let formula = '';

  function getSelectedDesign() {
    const id = el('axisModeSelect').value;
    if (!id) return null;
    return (window.FSD_DESIGNS || []).find(d => d.id === id) || null;
  }

  function updateMoveOptions(design) {
    const moveField = el('moveField');
    const moveInp = el('moveInput');
    if (!design || !design.showMove) {
      if (moveField) moveField.hidden = true;
      return;
    }
    const p = H.parseFormula ? H.parseFormula(el('formulaInput').value.trim() || design.defaultFormula || '') : null;
    const n = p ? p.length : 5;
    const valid = H.getValidMoveNumbers ? H.getValidMoveNumbers(n) : [];
    if (valid.length > 0) {
      const parsedFromText = H.parseMoveSpec ? H.parseMoveSpec(el('formulaInput').value) : null;
      if (parsedFromText && !moveInp.value.trim()) moveInp.value = String(parsedFromText);
      else if (!moveInp.value.trim()) moveInp.value = String(valid[0]);
    }
    if (moveField) moveField.hidden = false;
  }

  function syncContextualInputs(design, fillDefault) {
    syncDoubleClothPens(design);
    syncAutoFillBtn(design ? design.id : '');
    const f1Label = el('formula1Label');
    const f2Field = el('formula2Field');
    const f2Label = el('formula2Label');
    const moveField = el('moveField');
    if (!design) {
      if (f1Label) f1Label.textContent = 'ফর্মুলা';
      if (f2Field) f2Field.hidden = true;
      if (moveField) moveField.hidden = true;
      return;
    }
    el('formulaInput').placeholder = design.placeholder || '2/2 বা 3/1';
    if (design.showSecondFormula) {
      if (f1Label) f1Label.textContent = 'Base A Formula';
      if (f2Label) f2Label.textContent = 'Base B Formula';
      if (f2Field) f2Field.hidden = false;
      el('formula2Input').placeholder = design.secondPlaceholder || '3/1';
      if ((fillDefault || !el('formula2Input').value.trim()) && design.defaultSecondFormula) {
        el('formula2Input').value = design.defaultSecondFormula;
      }
    } else {
      if (f1Label) f1Label.textContent = 'ফর্মুলা';
      if (f2Field) f2Field.hidden = true;
    }
    if (fillDefault && design.defaultFormula) {
      el('formulaInput').value = design.defaultFormula;
      formula = design.defaultFormula;
    }
    if (design.showMove && fillDefault) {
      el('moveInput').value = '';
    }
    updateMoveOptions(design);
  }

  function showError(msg) {
    const errEl = el('formulaError');
    if (msg) {
      errEl.textContent = msg;
      errEl.hidden = false;
      el('formulaInput').classList.add('bad');
    } else {
      errEl.textContent = '';
      errEl.hidden = true;
      el('formulaInput').classList.remove('bad');
    }
  }

  function applyDesign(opts) {
    const options = opts || {};
    const design = getSelectedDesign();
    if (!design || typeof design.generate !== 'function') {
      if (typeof window.FSD_LOAD_BASE_DESIGNS === 'function') window.FSD_LOAD_BASE_DESIGNS(null, false);
      return;
    }

    const text = el('formulaInput').value.trim() || design.defaultFormula || '';
    if (!el('formulaInput').value.trim() && design.defaultFormula) {
      el('formulaInput').value = design.defaultFormula;
    }
    updateMoveOptions(design);

    const rawMove = el('moveInput').value.trim();
    const moveVal = rawMove === '' ? null : parseInt(H.bnToEnDigits(rawMove), 10);

    const res = design.generate({
      formulaText: text,
      formula2Text: el('formula2Input').value.trim(),
      dir: 'Z',
      moveNo: moveVal,
      orderText: '',
      cols: state.cols,
      rows: state.rows,
      customSize: !!options.customSize
    });

    if (!res || res.error) {
      showError(res ? res.error : 'সঠিক ফর্মুলা দিন।');
      return;
    }

    showError('');
    formula = text;
    try { localStorage.setItem(FKEY, text); } catch (_) {}

    state.cols = res.cols;
    state.rows = res.rows;
    state.grid = res.grid;
    state.bgGrid = Array.isArray(res.bgGrid) ? res.bgGrid : [];
    state.xThreadColors = Array.isArray(res.xThreadColors) ? res.xThreadColors : [];
    state.yThreadColors = Array.isArray(res.yThreadColors) ? res.yThreadColors : [];
    state.axisMode = res.axisMode || design.axisMode || 'normal';
    state.customXLabels = res.customXLabels ? { ...res.customXLabels } : {};
    state.customYLabels = res.customYLabels ? { ...res.customYLabels } : {};
    state.borderGrid = createEmptyGrid(res.rows, res.cols);
    state.strokes = [];

    el('repeatInput').value = `${res.cols}×${res.rows}`;
    el('autoDiamondBtn').style.display = state.axisMode === 'diamond' ? 'inline-flex' : 'none';
    el('autoDiaperBtn').style.display = state.axisMode === 'diaper' ? 'inline-flex' : 'none';

    if (res.title) el('designTitle').value = res.title;
    if (res.formulaInfo && H.formatFractionHTML) {
      el('formulaFraction').innerHTML = H.formatFractionHTML(res.formulaInfo);
    } else {
      el('formulaFraction').innerHTML = '';
    }

    // Load 1 or 2 base helper boxes automatically for multi-step designs
    if (typeof window.FSD_LOAD_BASE_DESIGNS === 'function') {
      window.FSD_LOAD_BASE_DESIGNS(res.baseDesigns || null, false, design.name);
    }

    // Apply steps (keeps user's own custom device steps if saved for this design!)
    if (Array.isArray(res.steps) && res.steps.length > 0 && typeof window.FSD_APPLY_DESIGN_STEPS === 'function') {
      const stepsText = `${res.title || design.name}\n\n` + res.steps.join('\n');
      window.FSD_APPLY_DESIGN_STEPS(design.id, stepsText);
    }

    pushHistory();
    renderGrid();
    el('fitBtn').click();
    if (typeof window.FSD_LOG_EVENT === 'function') {
      window.FSD_LOG_EVENT('generate_design', {
        design_id: design.id,
        repeat_size: `${res.cols}x${res.rows}`
      });
    }
  }

  el('generateDesignBtn').addEventListener('click', () => applyDesign({ customSize: false }));
  el('formulaInput').addEventListener('input', () => updateMoveOptions(getSelectedDesign()));
  el('formulaInput').addEventListener('change', () => applyDesign({ customSize: false }));
  el('formulaInput').addEventListener('keydown', e => {
    if (e.key === 'Enter') { e.preventDefault(); applyDesign({ customSize: false }); el('formulaInput').blur(); }
  });
  el('formula2Input').addEventListener('change', () => applyDesign({ customSize: false }));
  el('formula2Input').addEventListener('keydown', e => {
    if (e.key === 'Enter') { e.preventDefault(); applyDesign({ customSize: false }); el('formula2Input').blur(); }
  });
  el('moveInput').addEventListener('change', () => applyDesign({ customSize: false }));
  el('moveInput').addEventListener('keydown', e => {
    if (e.key === 'Enter') { e.preventDefault(); applyDesign({ customSize: false }); el('moveInput').blur(); }
  });

  el('axisModeSelect').addEventListener('change', () => {
    const design = getSelectedDesign();
    try { localStorage.setItem(DKEY, el('axisModeSelect').value || ''); } catch (_) {}
    state.axisMode = design ? (design.axisMode || 'normal') : 'normal';
    el('autoDiamondBtn').style.display = state.axisMode === 'diamond' ? 'inline-flex' : 'none';
    el('autoDiaperBtn').style.display = state.axisMode === 'diaper' ? 'inline-flex' : 'none';
    const isPractice = el('practiceSwitch').checked;
    syncContextualInputs(design, !isPractice);
    if (!design) {
      el('formulaFraction').innerHTML = '';
      showError('');
      if (typeof window.FSD_LOAD_BASE_DESIGNS === 'function') window.FSD_LOAD_BASE_DESIGNS(null, false, '');
      return;
    }
    if (!isPractice) {
      setTimeout(() => applyDesign({ customSize: false }));
    } else {
      // Even in Practice Mode, show the Criteria & Steps (or user custom steps) + base boxes for 1/2-base designs!
      const preview = design.generate({ formulaText: design.defaultFormula || '', dir: 'Z' });
      if (preview && !preview.error) {
        if (preview.title) el('designTitle').value = preview.title;
        if (typeof window.FSD_LOAD_BASE_DESIGNS === 'function' && preview.baseDesigns) {
          window.FSD_LOAD_BASE_DESIGNS(preview.baseDesigns, false, design.name);
        } else if (typeof window.FSD_LOAD_BASE_DESIGNS === 'function') {
          window.FSD_LOAD_BASE_DESIGNS(null, false, '');
        }
        if (Array.isArray(preview.steps) && typeof window.FSD_APPLY_DESIGN_STEPS === 'function') {
          window.FSD_APPLY_DESIGN_STEPS(design.id, `${design.name}\n\n` + preview.steps.join('\n'));
        }
      }
      el('fitBtn').click();
    }
  });

  el('applySizeBtn').addEventListener('click', () => {
    if (!el('practiceSwitch').checked && getSelectedDesign() && formula) setTimeout(() => applyDesign({ customSize: true }));
  });

  const practiceModal = el('practiceInfoModal');
  const practiceTitle = el('practiceInfoTitle');
  const practiceMsg = el('practiceInfoMsg');
  const closePracticeBtn = el('closePracticeInfoBtn');

  function showPracticePopup(on) {
    if (!practiceModal) return;
    if (on) {
      practiceTitle.textContent = 'প্র্যাকটিস মোড চালু';
      practiceMsg.textContent = 'এখন আপনাকে নিজে ম্যানুয়ালি × বসাতে হবে।';
    } else {
      practiceTitle.textContent = 'প্র্যাকটিস মোড বন্ধ';
      practiceMsg.textContent = 'শুধু ফর্মুলা নাম্বার, রিপিট সাইজ ও ডিজাইন সিলেক্ট করলেই কাঙ্ক্ষিত ডিজাইনটি অটোমেটিক তৈরি হবে।';
    }
    practiceModal.hidden = false;
    practiceModal.classList.add('open');
  }

  function closePracticePopup() {
    if (!practiceModal) return;
    practiceModal.classList.remove('open');
    practiceModal.hidden = true;
  }

  if (closePracticeBtn) closePracticeBtn.addEventListener('click', closePracticePopup);
  if (practiceModal) {
    practiceModal.addEventListener('click', e => {
      if (e.target === practiceModal) closePracticePopup();
    });
  }
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && practiceModal && !practiceModal.hidden) closePracticePopup();
  });

  function setPractice(on, announce) {
    document.body.classList.toggle('view-only', !on);
    el('formulaRow').hidden = on;
    try { localStorage.setItem(KEY, on ? '1' : '0'); } catch (_) {}
    if (!on) {
      const design = getSelectedDesign();
      syncContextualInputs(design, !el('formulaInput').value.trim());
      if (state.toolMode === 'cross') {
        const bd = document.querySelector('.mode-btn[data-mode="cellborder"]');
        const dr = document.querySelector('.mode-btn[data-mode="draw"]');
        if (el('toggleCellBorderSwitch').checked && bd) bd.click();
        else if (el('toggleFreePenSwitch').checked && dr) dr.click();
      }
      if (design) applyDesign({ customSize: false });
    }
    if (announce) showPracticePopup(on);
  }
  el('practiceSwitch').addEventListener('change', e => setPractice(e.target.checked, true));

  try {
    // Restore previously selected design across reloads; show "Tap to select" only on first visit
    let savedDesignId = localStorage.getItem(DKEY) || '';
    if (!savedDesignId) {
      try {
        const auto = JSON.parse(localStorage.getItem('fsd_autosave_v1') || 'null');
        if (auto && auto.designId) savedDesignId = auto.designId;
      } catch (_) {}
    }
    const sel = el('axisModeSelect');
    const validOpt = savedDesignId && Array.from(sel.options).some(o => o.value === savedDesignId);
    sel.value = validOpt ? savedDesignId : '';
    const pickText = document.querySelector('.design-pick-text');
    if (pickText) {
      const opt = sel.options[sel.selectedIndex];
      pickText.textContent = (opt && opt.value) ? opt.text.trim() : 'Tap to select';
    }

    formula = localStorage.getItem(FKEY) || '';
    el('formulaInput').value = formula;

    const restoredDesign = getSelectedDesign();
    syncContextualInputs(restoredDesign, false);

    if (localStorage.getItem(KEY) === '0') {
      el('practiceSwitch').checked = false;
      document.body.classList.add('view-only');
      el('formulaRow').hidden = false;
    }

    if (restoredDesign && typeof restoredDesign.generate === 'function') {
      const text = el('formulaInput').value.trim() || restoredDesign.defaultFormula || '';
      const rawMove = el('moveInput').value.trim();
      const preview = restoredDesign.generate({
        formulaText: text,
        formula2Text: el('formula2Input').value.trim(),
        dir: 'Z',
        moveNo: rawMove === '' ? null : parseInt(H.bnToEnDigits(rawMove), 10),
        orderText: '',
        cols: state.cols,
        rows: state.rows,
        customSize: false
      });
      if (preview && !preview.error) {
        if (preview.formulaInfo && H.formatFractionHTML) {
          el('formulaFraction').innerHTML = H.formatFractionHTML(preview.formulaInfo);
        }
        if (typeof window.FSD_LOAD_BASE_DESIGNS === 'function') {
          window.FSD_LOAD_BASE_DESIGNS(preview.baseDesigns || null, false, restoredDesign.name);
        }
        if (Array.isArray(preview.steps) && preview.steps.length > 0 && typeof window.FSD_APPLY_DESIGN_STEPS === 'function') {
          window.FSD_APPLY_DESIGN_STEPS(restoredDesign.id, `${preview.title || restoredDesign.name}\n\n` + preview.steps.join('\n'));
        }
      }
    }
  } catch (_) {}
})();

(() => {
  const el = id => document.getElementById(id);
  const name = el('designTitle');
  let typed = false;

  const autoName = () => {
    const sel = el('axisModeSelect').value;
    const def = (window.FSD_DESIGNS || []).find(d => d.id === sel);
    const design = def ? def.name : (sel === 'diamond' ? 'Diamond' : sel === 'diaper' ? 'Diaper' : '');
    const f = (!el('practiceSwitch').checked && el('formulaInput').value.trim()) ? el('formulaInput').value.trim() + ' ' : '';
    return `${f}${design ? design + ' ' : ''}${state.cols}×${state.rows}`.trim();
  };
  const refresh = () => {
    document.body.classList.toggle('bd-mode', state.toolMode === 'cellborder');
    document.body.classList.toggle('draw-mode', state.toolMode === 'draw');
    if (!typed && document.activeElement !== name) name.value = autoName();
  };
  // লেখার সময় বিরক্ত করে না; বক্স খালি রেখে বের হলে আবার অটো নাম বসে
  name.addEventListener('input', () => { typed = name.value.trim() !== ''; });
  name.addEventListener('blur', () => setTimeout(refresh));
  ['click', 'change', 'keyup'].forEach(t => document.addEventListener(t, () => setTimeout(refresh), true));
  typed = name.value.trim() !== '' && name.value.trim() !== autoName();
  refresh();
})();

// Register Service Worker for PWA installability and offline support
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}
