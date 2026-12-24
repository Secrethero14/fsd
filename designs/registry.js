(function () {
  window.FSD_DESIGNS = window.FSD_DESIGNS || [];
  window.FSD_DESIGN_HELPERS = window.FSD_DESIGN_HELPERS || {};

  window.registerFsdDesign = function (definition) {
    if (!definition || !definition.id) return;
    const idx = window.FSD_DESIGNS.findIndex((d) => d.id === definition.id);
    if (idx >= 0) {
      window.FSD_DESIGNS[idx] = definition;
    } else {
      window.FSD_DESIGNS.push(definition);
    }
  };

  const H = window.FSD_DESIGN_HELPERS;

  H.bnToEnDigits = function (str) {
    const bn = '০১২৩৪৫৬৭৮৯';
    return String(str || '').replace(/[০-৯]/g, (d) => String(bn.indexOf(d)));
  };

  H.gcd = function (a, b) {
    let x = Math.abs(a);
    let y = Math.abs(b);
    while (y !== 0) {
      const t = y;
      y = x % y;
      x = t;
    }
    return x;
  };

  H.lcm = function (a, b) {
    if (!a || !b) return 0;
    return Math.abs(a * b) / H.gcd(a, b);
  };

  H.makeGrid = function (rows, cols, fill) {
    return Array.from({ length: rows }, () => Array(cols).fill(fill || null));
  };

  // Parse "3/1 2/2" or "2/2" into { seq: boolean[], pairs: [{up, down}], tops: number[], bottoms: number[] }
  H.parseFormula = function (text) {
    const norm = H.bnToEnDigits(String(text || '').trim());
    const re = /(\d+)\s*\/\s*(\d+)/g;
    const pairs = [];
    const seq = [];
    let m;
    while ((m = re.exec(norm))) {
      const up = parseInt(m[1], 10);
      const down = parseInt(m[2], 10);
      if (up < 0 || down < 0 || (up === 0 && down === 0)) continue;
      pairs.push({ up, down });
      for (let i = 0; i < up; i++) seq.push(true);
      for (let i = 0; i < down; i++) seq.push(false);
    }
    if (pairs.length === 0 || seq.length < 2 || seq.length > 60) return null;
    return {
      pairs,
      seq,
      length: seq.length,
      tops: pairs.map((p) => p.up),
      bottoms: pairs.map((p) => p.down)
    };
  };

  // Parse group like "(2+1)" or "(3)" or "2+1" or "3"
  H.parseGroupSpec = function (text) {
    const norm = H.bnToEnDigits(String(text || '').trim());
    const paren = norm.match(/\(([^)]+)\)/);
    const raw = paren ? paren[1] : norm;
    const nums = raw.match(/\d+/g);
    if (!nums || nums.length === 0) return null;
    return nums.map((n) => parseInt(n, 10)).filter((n) => n > 0);
  };

  // Parse trailing "(2)" move number
  H.parseMoveSpec = function (text) {
    const norm = H.bnToEnDigits(String(text || '').trim());
    const paren = norm.match(/\(\s*(\d+)\s*\)/);
    if (paren) return parseInt(paren[1], 10);
    const plain = norm.match(/^\d+$/);
    return plain ? parseInt(plain[0], 10) : null;
  };

  // Extract direction S or Z from text
  H.parseDirection = function (text, fallback) {
    const t = String(text || '').toUpperCase();
    if (/\bS\b/.test(t) || t.endsWith('S')) return 'S';
    if (/\bZ\b/.test(t) || t.endsWith('Z')) return 'Z';
    return fallback || 'Z';
  };

  // Build stacked (or staggered diagonal for multiple twill) fraction HTML from { tops, bottoms, suffix }
  H.formatFractionHTML = function (info) {
    if (!info) return '';
    const isMulti = Array.isArray(info.tops) && Array.isArray(info.bottoms) &&
      info.tops.length > 1 && info.tops.length === info.bottoms.length;
    const rawSuffix = info.suffix ? String(info.suffix).replace(/(^|\s)[ZS](?=\s|$)/g, ' ').replace(/\s+/g, ' ').trim() : '';
    const suffix = rawSuffix ? `<span class="frac-suffix">${rawSuffix}</span>` : '';
    const prefix = info.prefix ? `<span class="frac-prefix">${info.prefix}</span>` : '';

    if (isMulti) {
      const len = info.tops.length;
      const topCells = [];
      const botCells = [];
      for (let i = 0; i < len; i++) {
        topCells.push(`<span class="frac-num" style="grid-row:1;grid-column:${i * 2 + 1};">${info.tops[i]}</span>`);
        botCells.push(`<span class="frac-num" style="grid-row:3;grid-column:${i * 2 + 2};">${info.bottoms[i]}</span>`);
      }
      return `${prefix}<span class="weave-frac is-staggered" style="grid-template-columns:repeat(${len * 2}, auto);">${topCells.join('')}<span class="frac-bar" style="grid-row:2;"></span>${botCells.join('')}</span>${suffix}`;
    }

    const topStr = Array.isArray(info.tops) ? info.tops.join(' ') : String(info.tops ?? '');
    const botStr = Array.isArray(info.bottoms) ? info.bottoms.join(' ') : String(info.bottoms ?? '');
    if (!topStr && !botStr) return `${prefix}${suffix}`;
    return `${prefix}<span class="weave-frac"><span class="frac-top">${topStr}</span><span class="frac-bot">${botStr}</span></span>${suffix}`;
  };

  // Build basic twill column-major grid (row 0 = bottom, col 0 = left)
  H.buildBasicTwillGrid = function (seq, dir, cols, rows) {
    const L = seq.length;
    const cCount = cols || L;
    const rCount = rows || L;
    const grid = H.makeGrid(rCount, cCount, null);
    for (let r = 0; r < rCount; r++) {
      for (let c = 0; c < cCount; c++) {
        const idx = dir === 'S'
          ? (((r + c) % L) + L) % L
          : (((r - c) % L) + L) % L;
        grid[r][c] = seq[idx] ? 'ink' : null;
      }
    }
    return grid;
  };
})();
