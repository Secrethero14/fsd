// Double Cloth Weaves (Part-B pages 59–73)
// 7 Designs:
// 1. Face to Back Stitch Double Cloth (p.59–60)
// 2. Back to Face Stitch Double Cloth (p.61–62)
// 3. Combined Stitch Double Cloth (p.63–64)
// 4. Warp Wadded Double Cloth (p.65–66)
// 5. Weft Wadded Double Cloth (p.67–68)
// 6. Centre Warp Stitch Double Cloth (p.69–71)
// 7. Centre Weft Stitch Double Cloth (p.72–73)

(function () {
  const H = window.FSD_DESIGN_HELPERS;

  // Parse either twill formula (e.g. "4/4", "5/3") or satin/sateen with move (e.g. "6/1 (3)", "1/6 (3)")
  function parseLayerWeave(text, fallback) {
    const raw = H.bnToEnDigits(String(text || fallback || '4/4').trim());
    const move = H.parseMoveSpec ? H.parseMoveSpec(raw) : null;
    const stripped = raw.replace(/\(\s*\d+\s*\)/g, '').trim();
    const p = H.parseFormula(stripped);
    if (!p) return null;
    const L = p.length;
    if (move && L >= 5 && H.getValidMoveNumbers && H.getValidMoveNumbers(L).includes(move)) {
      const isWarpSatin = p.tops.length === 1 && p.tops[0] === L - 1 && p.bottoms[0] === 1;
      const isWeftSateen = p.tops.length === 1 && p.tops[0] === 1 && p.bottoms[0] === L - 1;
      if (isWarpSatin || isWeftSateen) {
        const g = H.makeGrid(L, L, null);
        for (let r = 0; r < L; r++) {
          const specialC = (r * move) % L;
          for (let c = 0; c < L; c++) {
            const isSpecial = c === specialC;
            if (isWeftSateen) g[r][c] = isSpecial ? 'ink' : null;
            else g[r][c] = isSpecial ? null : 'ink';
          }
        }
        return { p, length: L, grid: g, move, label: `${p.tops[0]}/${p.bottoms[0]} (${move})` };
      }
    }
    const g = H.buildBasicTwillGrid(p.seq, 'Z', L, L);
    return {
      p,
      length: L,
      grid: g,
      move: null,
      label: p.tops.map((u, i) => `${u}/${p.bottoms[i]}`).join(' ')
    };
  }

  function makeLayerBaseBox(label, layer, colorMark) {
    const g = H.makeGrid(layer.length, layer.length, null);
    for (let r = 0; r < layer.length; r++) {
      for (let c = 0; c < layer.length; c++) {
        g[r][c] = layer.grid[r][c] ? colorMark : null;
      }
    }
    return {
      label: `${label}: ${layer.label} (${layer.length}×${layer.length})`,
      cols: layer.length,
      rows: layer.length,
      grid: g
    };
  }

  // Find best diagonal shift for Face-to-Back or Back-to-Face stitching points (Part-B p.58)
  function findBestDiagonalShift(faceG, backG, L, mode) {
    let bestShift = 0;
    let bestScore = -1;
    for (let shift = 0; shift < L; shift++) {
      let score = 0;
      for (let i = 0; i < L; i++) {
        if (mode === 'f2b') {
          // Stitch on Face end f, Back pick b
          const b = i;
          const f = (b + shift) % L;
          const faceUpHere = !!faceG[b % faceG.length][f % faceG[0].length];
          const faceUpPrev = !!faceG[(b + L - 1) % faceG.length][f % faceG[0].length];
          const faceUpNext = !!faceG[(b + 1) % faceG.length][f % faceG[0].length];
          const backUpL = !!backG[b % backG.length][(f + L - 1) % backG[0].length];
          const backUpR = !!backG[b % backG.length][(f + 1) % backG[0].length];
          if (!faceUpHere) score += 3;
          if (!faceUpPrev && !faceUpNext) score += 2;
          if (backUpL && backUpR) score += 2;
          else if (backUpL || backUpR) score += 1;
        } else {
          // Back-to-Face stitch on Back end bc, Face pick fr
          const fr = i;
          const bc = (fr + shift) % L;
          const backUpHere = !!backG[fr % backG.length][bc % backG[0].length];
          const backUpPrev = !!backG[(fr + L - 1) % backG.length][bc % backG[0].length];
          const backUpNext = !!backG[(fr + 1) % backG.length][bc % backG[0].length];
          const faceUpL = !!faceG[fr % faceG.length][(bc + L - 1) % faceG[0].length];
          const faceUpR = !!faceG[fr % faceG.length][(bc + 1) % faceG[0].length];
          if (backUpHere) score += 3;
          if (backUpPrev && backUpNext) score += 1;
          if (faceUpL && faceUpR) score += 2;
          else if (!faceUpL && !faceUpR) score += 1;
        }
      }
      if (score > bestScore) {
        bestScore = score;
        bestShift = shift;
      }
    }
    return bestShift;
  }

  const DC_LEGEND = {
    face: '× = Face warp up।',
    back: '⊗ (বৃত্তে ক্রস) = Back warp up।',
    mutual: '○ (বৃত্ত) = Mutual point (F×B, Face warp up)।',
    mutualCW: '○ (বৃত্ত) = Mutual point (F×B এবং S×B)।',
    mutualCWeft: '○ (বৃত্ত) = Mutual point (F×B এবং F×S)।',
    f2b: '▲ (ভরাট ত্রিভুজ) = Face→Back stitching।',
    b2f: '△ (ফাঁকা ত্রিভুজ) = Back→Face stitching।',
    wWarp: '◇ (ফাঁকা বরফি) = Wadded warp up (W×B)।',
    wWeft: '◇ (ফাঁকা বরফি) = Face warp up over Wadded weft (F×W)।',
    cwF: '△ (ফাঁকা ত্রিভুজ) = Stitching warp (S) up on Face pick।',
    cwB: '▲ (ভরাট ত্রিভুজ) = Stitching warp (S) down on Back pick।',
    cweftS: '△ (ফাঁকা ত্রিভুজ) = Back end up on Stitching pick (S)।'
  };

  function makeLegendLines(keys) {
    return ['সিম্বল পরিচিতি:', ...keys.map((k) => DC_LEGEND[k])];
  }

  // Build standard 1:1 Self-stitched Double Cloth (Face-to-Back / Back-to-Face / Combined)
  function buildSelfStitched(cfg) {
    const face = parseLayerWeave(cfg.formulaText, cfg.defaultFace);
    const back = parseLayerWeave(cfg.formula2Text, cfg.defaultBack);
    if (!face || !back) return { error: 'Face ও Back দুটোর জন্যই সঠিক ফর্মুলা দিন (যেমন: 4/4 এবং 4/4)।' };
    const L = H.lcm(face.length, back.length);
    if (L > 12) return { error: `LCM (${L}) খুব বড় হয়ে গেছে (মোট রিপিট ${L * 2}×${L * 2})। ছোট ফর্মুলা দিন (যেমন: 4/4, 5/3, 3/1)।` };

    const cols = L * 2;
    const rows = L * 2;
    const grid = H.makeGrid(rows, cols, null);
    const xLabels = {};
    const yLabels = {};

    for (let i = 0; i < L; i++) {
      xLabels[i * 2] = 'F';
      xLabels[i * 2 + 1] = 'B';
      yLabels[i * 2] = 'F';
      yLabels[i * 2 + 1] = 'B';
    }

    // Fill Face, Back, and Mutual points
    for (let r = 0; r < rows; r++) {
      const rIsFace = r % 2 === 0;
      const ri = Math.floor(r / 2);
      for (let c = 0; c < cols; c++) {
        const cIsFace = c % 2 === 0;
        const ci = Math.floor(c / 2);
        if (cIsFace && rIsFace) {
          grid[r][c] = face.grid[ri % face.length][ci % face.length] ? 'blue' : null;
        } else if (!cIsFace && !rIsFace) {
          grid[r][c] = back.grid[ri % back.length][ci % back.length] ? 'dc-back' : null;
        } else if (cIsFace && !rIsFace) {
          // Mutual point: hollow circle ○
          grid[r][c] = 'dc-mutual';
        }
      }
    }

    // Apply stitching points (▲ filled triangle = F→B, △ hollow triangle = B→F)
    if (cfg.mode === 'f2b' || cfg.mode === 'combined') {
      const f2bShift = findBestDiagonalShift(face.grid, back.grid, L, 'f2b');
      for (let b = 0; b < L; b++) {
        const f = (b + f2bShift) % L;
        grid[b * 2 + 1][f * 2] = 'dc-f2b';
      }
    }
    if (cfg.mode === 'b2f' || cfg.mode === 'combined') {
      const b2fShift = findBestDiagonalShift(face.grid, back.grid, L, 'b2f');
      for (let fr = 0; fr < L; fr++) {
        const bc = (fr + b2fShift) % L;
        grid[fr * 2][bc * 2 + 1] = 'dc-b2f';
      }
    }

    const modeSteps = {
      f2b: [
        'ধাপ ৪ (Stitching): নির্বাচিত F×B ঘরে Face end-কে Back pick-এর নিচে নামিয়ে ভরাট ত্রিভুজ (▲) বসাও।'
      ],
      b2f: [
        'ধাপ ৪ (Stitching): নির্বাচিত B×F ঘরে Back end-কে Face pick-এর ওপরে তুলে ফাঁকা ত্রিভুজ (△) বসাও।'
      ],
      combined: [
        'ধাপ ৪ (Stitching): নির্বাচিত F×B ঘরে ভরাট ত্রিভুজ (▲) ও B×F ঘরে ফাঁকা ত্রিভুজ (△) বসাও।'
      ]
    };

    const legendKeys = cfg.mode === 'f2b'
      ? ['face', 'back', 'mutual', 'f2b']
      : cfg.mode === 'b2f'
        ? ['face', 'back', 'mutual', 'b2f']
        : ['face', 'back', 'mutual', 'b2f', 'f2b'];

    return {
      cols,
      rows,
      grid,
      axisMode: 'normal',
      customXLabels: xLabels,
      customYLabels: yLabels,
      baseDesigns: [
        makeLayerBaseBox('Base A (Face)', face, 'ink'),
        makeLayerBaseBox('Base B (Back)', back, 'ink')
      ],
      title: `${cols}×${rows} ${cfg.title}`,
      formulaInfo: { tops: face.label, bottoms: back.label, suffix: 'F:B=1:1' },
      steps: [
        `⚠️ শর্ত (Criteria): F:B = 1:1 রেশিওতে মোট রিপিট = ২×LCM(${face.length}, ${back.length}) = ${cols}×${rows}। Divided Draft ব্যবহৃত হয়।`,
        ...makeLegendLines(legendKeys),
        'ধাপ ১: নিচে ও বামে ১ ঘর পরপর F, B, F, B... চিহ্নিত করো।',
        `ধাপ ২: F×F ঘরে Face Weave (${face.label}, নরমাল ×) এবং B×B ঘরে Back Weave (${back.label}, বৃত্তে ক্রস ⊗) বসাও।`,
        'ধাপ ৩: সব F×B ঘরে Face warp ওপরে তুলে দাও (বৃত্ত ○ — Mutual Point)।',
        ...modeSteps[cfg.mode]
      ]
    };
  }

  // 1. Face to Back Stitch Double Cloth (p.59–60)
  window.registerFsdDesign({
    id: 'dc-face-to-back',
    family: 'double-cloth',
    name: 'Face to Back Stitch Double Cloth',
    axisMode: 'normal',
    placeholder: 'Face (যেমন: 4/4)',
    defaultFormula: '4/4',
    showSecondFormula: true,
    secondPlaceholder: 'Back (যেমন: 4/4)',
    defaultSecondFormula: '4/4',
    generate: (args) => buildSelfStitched({
      ...args,
      mode: 'f2b',
      defaultFace: '4/4',
      defaultBack: '4/4',
      title: 'Face to Back Stitch Double Cloth'
    })
  });

  // 2. Back to Face Stitch Double Cloth (p.61–62)
  window.registerFsdDesign({
    id: 'dc-back-to-face',
    family: 'double-cloth',
    name: 'Back to Face Stitch Double Cloth',
    axisMode: 'normal',
    placeholder: 'Face (যেমন: 5/3)',
    defaultFormula: '5/3',
    showSecondFormula: true,
    secondPlaceholder: 'Back (যেমন: 4/4)',
    defaultSecondFormula: '4/4',
    generate: (args) => buildSelfStitched({
      ...args,
      mode: 'b2f',
      defaultFace: '5/3',
      defaultBack: '4/4',
      title: 'Back to Face Stitch Double Cloth'
    })
  });

  // 3. Combined Stitch Double Cloth (p.63–64)
  window.registerFsdDesign({
    id: 'dc-combined-stitch',
    family: 'double-cloth',
    name: 'Combined Stitch Double Cloth',
    axisMode: 'normal',
    placeholder: 'Face (যেমন: 4/4)',
    defaultFormula: '4/4',
    showSecondFormula: true,
    secondPlaceholder: 'Back (যেমন: 4/4)',
    defaultSecondFormula: '4/4',
    generate: (args) => buildSelfStitched({
      ...args,
      mode: 'combined',
      defaultFace: '4/4',
      defaultBack: '4/4',
      title: 'Combined Stitch Double Cloth'
    })
  });

  // 4. Warp Wadded Double Cloth (p.65–66)
  window.registerFsdDesign({
    id: 'dc-warp-wadded',
    family: 'double-cloth',
    name: 'Warp Wadded Double Cloth',
    axisMode: 'normal',
    placeholder: 'Face (যেমন: 5/3)',
    defaultFormula: '5/3',
    showSecondFormula: true,
    secondPlaceholder: 'Back (যেমন: 2/2)',
    defaultSecondFormula: '2/2',
    generate({ formulaText, formula2Text }) {
      const face = parseLayerWeave(formulaText, '5/3');
      const back = parseLayerWeave(formula2Text, '2/2');
      if (!face || !back) return { error: 'Face ও Back দুটোর জন্যই সঠিক ফর্মুলা দিন (যেমন: 5/3 এবং 2/2)।' };
      const L = H.lcm(face.length, back.length);
      if (L > 10) return { error: `LCM (${L}) খুব বড় হয়ে গেছে (মোট কলাম ${L * 3})। ছোট ফর্মুলা দিন।` };

      // Warp ratio F:B:W = 1:1:1 (3L cols), Weft ratio F:B = 1:1 (2L rows)
      const cols = L * 3;
      const rows = L * 2;
      const grid = H.makeGrid(rows, cols, null);
      const xLabels = {};
      const yLabels = {};
      for (let i = 0; i < L; i++) {
        xLabels[i * 3] = 'F';
        xLabels[i * 3 + 1] = 'B';
        xLabels[i * 3 + 2] = 'W';
        yLabels[i * 2] = 'F';
        yLabels[i * 2 + 1] = 'B';
      }

      for (let r = 0; r < rows; r++) {
        const rIsFace = r % 2 === 0;
        const ri = Math.floor(r / 2);
        for (let c = 0; c < cols; c++) {
          const cType = c % 3; // 0=F, 1=B, 2=W
          const ci = Math.floor(c / 3);
          if (cType === 0 && rIsFace) {
            grid[r][c] = face.grid[ri % face.length][ci % face.length] ? 'blue' : null;
          } else if (cType === 1 && !rIsFace) {
            grid[r][c] = back.grid[ri % back.length][ci % back.length] ? 'dc-back' : null;
          } else if (cType === 0 && !rIsFace) {
            grid[r][c] = 'dc-mutual';
          } else if (cType === 2 && !rIsFace) {
            // Wadded warp up over all back picks (hollow diamond ◇)
            grid[r][c] = 'dc-wadded';
          }
        }
      }

      const b2fShift = findBestDiagonalShift(face.grid, back.grid, L, 'b2f');
      for (let fr = 0; fr < L; fr++) {
        const bc = (fr + b2fShift) % L;
        grid[fr * 2][bc * 3 + 1] = 'dc-b2f';
      }

      return {
        cols,
        rows,
        grid,
        axisMode: 'normal',
        customXLabels: xLabels,
        customYLabels: yLabels,
        baseDesigns: [
          makeLayerBaseBox('Base A (Face)', face, 'ink'),
          makeLayerBaseBox('Base B (Back)', back, 'ink')
        ],
        title: `${cols}×${rows} Warp Wadded Double Cloth`,
        formulaInfo: { tops: face.label, bottoms: back.label, suffix: 'F:B:W=1:1:1' },
        steps: [
          `⚠️ শর্ত (Criteria): Warp Wadded-এ ওয়ার্পে F:B:W = 1:1:1 (${cols} কলাম) এবং ওয়েফটে F:B = 1:1 (${rows} রো)।`,
          ...makeLegendLines(['face', 'back', 'mutual', 'wWarp', 'b2f']),
          'ধাপ ১: কলামে F, B, W... এবং রো-তে F, B... চিহ্নিত করো।',
          `ধাপ ২: F×F ঘরে Face Weave (${face.label}, নরমাল ×) এবং B×B ঘরে Back Weave (${back.label}, বৃত্তে ক্রস ⊗) বসাও।`,
          'ধাপ ৩: সব F×B ঘরে Face warp ওপরে তোলো (বৃত্ত ○)।',
          'ধাপ ৪: সব W (Wadded) কলামকে সব Back (B) রো-তে ওপরে তোলো (ফাঁকা বরফি ◇)।',
          'ধাপ ৫: নির্বাচিত B×F ঘরে Back-to-Face stitching point (ফাঁকা ত্রিভুজ △) বসাও।'
        ]
      };
    }
  });

  // 5. Weft Wadded Double Cloth (p.67–68)
  window.registerFsdDesign({
    id: 'dc-weft-wadded',
    family: 'double-cloth',
    name: 'Weft Wadded Double Cloth',
    axisMode: 'normal',
    placeholder: 'Face (যেমন: 6/1 (3))',
    defaultFormula: '6/1 (3)',
    showSecondFormula: true,
    secondPlaceholder: 'Back (যেমন: 1/6 (3))',
    defaultSecondFormula: '1/6 (3)',
    generate({ formulaText, formula2Text }) {
      const face = parseLayerWeave(formulaText, '6/1 (3)');
      const back = parseLayerWeave(formula2Text, '1/6 (3)');
      if (!face || !back) return { error: 'Face ও Back দুটোর জন্যই সঠিক ফর্মুলা দিন (যেমন: 6/1 (3) এবং 1/6 (3))।' };
      const L = H.lcm(face.length, back.length);
      if (L > 10) return { error: `LCM (${L}) খুব বড় হয়ে গেছে (মোট রো ${L * 3})। ছোট ফর্মুলা দিন।` };

      // Warp ratio F:B = 1:1 (2L cols), Weft ratio F:B:W = 1:1:1 (3L rows)
      const cols = L * 2;
      const rows = L * 3;
      const grid = H.makeGrid(rows, cols, null);
      const xLabels = {};
      const yLabels = {};
      for (let i = 0; i < L; i++) {
        xLabels[i * 2] = 'F';
        xLabels[i * 2 + 1] = 'B';
        yLabels[i * 3] = 'F';
        yLabels[i * 3 + 1] = 'B';
        yLabels[i * 3 + 2] = 'W';
      }

      for (let r = 0; r < rows; r++) {
        const rType = r % 3; // 0=F, 1=B, 2=W
        const ri = Math.floor(r / 3);
        for (let c = 0; c < cols; c++) {
          const cIsFace = c % 2 === 0;
          const ci = Math.floor(c / 2);
          if (cIsFace && rType === 0) {
            grid[r][c] = face.grid[ri % face.length][ci % face.length] ? 'blue' : null;
          } else if (!cIsFace && rType === 1) {
            grid[r][c] = back.grid[ri % back.length][ci % back.length] ? 'dc-back' : null;
          } else if (cIsFace && rType === 1) {
            grid[r][c] = 'dc-mutual';
          } else if (cIsFace && rType === 2) {
            // All face ends up over all wadding picks (hollow diamond ◇)
            grid[r][c] = 'dc-wadded';
          }
        }
      }

      const b2fShift = findBestDiagonalShift(face.grid, back.grid, L, 'b2f');
      for (let fr = 0; fr < L; fr++) {
        const bc = (fr + b2fShift) % L;
        grid[fr * 3][bc * 2 + 1] = 'dc-b2f';
      }

      return {
        cols,
        rows,
        grid,
        axisMode: 'normal',
        customXLabels: xLabels,
        customYLabels: yLabels,
        baseDesigns: [
          makeLayerBaseBox('Base A (Face)', face, 'ink'),
          makeLayerBaseBox('Base B (Back)', back, 'ink')
        ],
        title: `${cols}×${rows} Weft Wadded Double Cloth`,
        formulaInfo: { tops: face.label, bottoms: back.label, suffix: 'F:B:W=1:1:1' },
        steps: [
          `⚠️ শর্ত (Criteria): Weft Wadded-এ ওয়েফটে F:B:W = 1:1:1 (${rows} রো) এবং ওয়ার্পে F:B = 1:1 (${cols} কলাম)।`,
          ...makeLegendLines(['face', 'back', 'mutual', 'wWeft', 'b2f']),
          'ধাপ ১: কলামে F, B... এবং রো-তে F, B, W... চিহ্নিত করো।',
          `ধাপ ২: F×F ঘরে Face Weave (${face.label}, নরমাল ×) এবং B×B ঘরে Back Weave (${back.label}, বৃত্তে ক্রস ⊗) বসাও।`,
          'ধাপ ৩: সব F×B ঘরে Face warp ওপরে তোলো (বৃত্ত ○)।',
          'ধাপ ৪: সব W (Wadded) রো-তে সব Face (F) কলাম ওপরে তোলো (ফাঁকা বরফি ◇)।',
          'ধাপ ৫: নির্বাচিত B×F ঘরে Back-to-Face stitching point (ফাঁকা ত্রিভুজ △) বসাও।'
        ]
      };
    }
  });

  // 6. Centre Warp Stitch Double Cloth (p.69–71)
  window.registerFsdDesign({
    id: 'dc-centre-warp',
    family: 'double-cloth',
    name: 'Centre Warp Stitch Double Cloth',
    axisMode: 'normal',
    placeholder: 'Face (যেমন: 3/2)',
    defaultFormula: '3/2',
    showSecondFormula: true,
    secondPlaceholder: 'Back (যেমন: 2/3)',
    defaultSecondFormula: '2/3',
    generate({ formulaText, formula2Text }) {
      const face = parseLayerWeave(formulaText, '3/2');
      const back = parseLayerWeave(formula2Text, '2/3');
      if (!face || !back) return { error: 'Face ও Back দুটোর জন্যই সঠিক ফর্মুলা দিন (যেমন: 3/2 এবং 2/3)।' };
      const L = H.lcm(face.length, back.length);
      if (L > 10) return { error: `LCM (${L}) খুব বড় হয়ে গেছে। ছোট ফর্মুলা দিন।` };

      // Insert 1 Centre Warp stitching end 'S' after column floor(L/2)+1 pair (matches p.70 11x10!)
      const colTypes = [];
      const stitchAfterPair = Math.min(L - 1, Math.max(0, Math.floor(L / 2) + 1));
      for (let i = 0; i < L; i++) {
        colTypes.push({ type: 'F', idx: i });
        if (i === stitchAfterPair) colTypes.push({ type: 'S', idx: 0 });
        colTypes.push({ type: 'B', idx: i });
      }
      const cols = colTypes.length;
      const rows = L * 2;
      const grid = H.makeGrid(rows, cols, null);
      const xLabels = {};
      const yLabels = {};
      colTypes.forEach((ct, c) => { xLabels[c] = ct.type; });
      for (let i = 0; i < L; i++) {
        yLabels[i * 2] = 'F';
        yLabels[i * 2 + 1] = 'B';
      }

      const stitchFaceRow = Math.min(L - 1, Math.floor((L * 4) / 5)) * 2; // F pick (e.g. row 9 in 11x10)
      const stitchBackRow = Math.min(L - 1, 1) * 2 + 1; // B pick (e.g. row 4 in 11x10)

      for (let r = 0; r < rows; r++) {
        const rIsFace = r % 2 === 0;
        const ri = Math.floor(r / 2);
        for (let c = 0; c < cols; c++) {
          const ct = colTypes[c];
          if (ct.type === 'F' && rIsFace) {
            grid[r][c] = face.grid[ri % face.length][ct.idx % face.length] ? 'blue' : null;
          } else if (ct.type === 'B' && !rIsFace) {
            grid[r][c] = back.grid[ri % back.length][ct.idx % back.length] ? 'dc-back' : null;
          } else if (ct.type === 'F' && !rIsFace) {
            grid[r][c] = 'dc-mutual';
          } else if (ct.type === 'S') {
            if (r === stitchFaceRow) grid[r][c] = 'dc-b2f';
            else if (r === stitchBackRow) grid[r][c] = 'dc-f2b';
            else if (!rIsFace) grid[r][c] = 'dc-mutual';
          }
        }
      }

      return {
        cols,
        rows,
        grid,
        axisMode: 'normal',
        customXLabels: xLabels,
        customYLabels: yLabels,
        baseDesigns: [
          makeLayerBaseBox('Base A (Face)', face, 'ink'),
          makeLayerBaseBox('Base B (Back)', back, 'ink')
        ],
        title: `${cols}×${rows} Centre Warp Stitch Double Cloth`,
        formulaInfo: { tops: face.label, bottoms: back.label, suffix: 'S (Warp)' },
        steps: [
          `⚠️ শর্ত (Criteria): Centre Warp Stitch-এ অতিরিক্ত চিকন S (Stitching) ওয়ার্প সুতা থাকে (মোট ${cols}×${rows})।`,
          ...makeLegendLines(['face', 'back', 'mutualCW', 'cwF', 'cwB']),
          'ধাপ ১: কলামে F, B-এর মাঝে একটি Stitching সুতা (S) এবং রো-তে F, B... চিহ্নিত করো।',
          `ধাপ ২: F×F ঘরে Face Weave (${face.label}, নরমাল ×) ও B×B ঘরে Back Weave (${back.label}, বৃত্তে ক্রস ⊗) বসাও।`,
          'ধাপ ৩: সব F×B ঘরে Face warp ওপরে তোলো (বৃত্ত ○) এবং S কলামকে বাকি Back রো-তে ওপরে রাখো (○)।',
          'ধাপ ৪: S কলামটিকে নির্বাচিত Face pick-এ ফাঁকা ত্রিভুজ (△) এবং Back pick-এ ভরাট ত্রিভুজ (▲) দিয়ে স্টিচ করো।'
        ]
      };
    }
  });

  // 7. Centre Weft Stitch Double Cloth (p.72–73)
  window.registerFsdDesign({
    id: 'dc-centre-weft',
    family: 'double-cloth',
    name: 'Centre Weft Stitch Double Cloth',
    axisMode: 'normal',
    placeholder: 'Face (যেমন: 3/3)',
    defaultFormula: '3/3',
    showSecondFormula: true,
    secondPlaceholder: 'Back (যেমন: 4/2)',
    defaultSecondFormula: '4/2',
    generate({ formulaText, formula2Text }) {
      const face = parseLayerWeave(formulaText, '3/3');
      const back = parseLayerWeave(formula2Text, '4/2');
      if (!face || !back) return { error: 'Face ও Back দুটোর জন্যই সঠিক ফর্মুলা দিন (যেমন: 3/3 এবং 4/2)।' };
      const L = H.lcm(face.length, back.length);
      if (L > 10) return { error: `LCM (${L}) খুব বড় হয়ে গেছে। ছোট ফর্মুলা দিন।` };

      // Insert 2 Centre Weft stitching picks 'S' evenly (matches p.73 12x14!)
      const sAfter = new Set([Math.max(0, Math.floor(L / 4)), Math.max(1, Math.floor((L * 3) / 4))]);
      const rowTypes = [];
      for (let i = 0; i < L; i++) {
        rowTypes.push({ type: 'F', idx: i });
        if (sAfter.has(i)) rowTypes.push({ type: 'S', idx: rowTypes.length });
        rowTypes.push({ type: 'B', idx: i });
      }

      const cols = L * 2;
      const rows = rowTypes.length;
      const grid = H.makeGrid(rows, cols, null);
      const xLabels = {};
      const yLabels = {};
      for (let i = 0; i < L; i++) {
        xLabels[i * 2] = 'F';
        xLabels[i * 2 + 1] = 'B';
      }
      rowTypes.forEach((rt, r) => { yLabels[r] = rt.type; });

      let sCount = 0;
      for (let r = 0; r < rows; r++) {
        const rt = rowTypes[r];
        if (rt.type === 'S') {
          // On stitching pick S: all Face ends up (○) + 1 Back end stitching (△)
          for (let c = 0; c < cols; c++) {
            if (c % 2 === 0) grid[r][c] = 'dc-mutual';
          }
          const bTarget = sCount === 0 ? Math.min(L - 1, Math.floor(L / 4)) : Math.min(L - 1, Math.floor((L * 3) / 4));
          grid[r][bTarget * 2 + 1] = 'dc-b2f';
          sCount++;
          continue;
        }
        for (let c = 0; c < cols; c++) {
          const cIsFace = c % 2 === 0;
          const ci = Math.floor(c / 2);
          if (cIsFace && rt.type === 'F') {
            grid[r][c] = face.grid[rt.idx % face.length][ci % face.length] ? 'blue' : null;
          } else if (!cIsFace && rt.type === 'B') {
            grid[r][c] = back.grid[rt.idx % back.length][ci % back.length] ? 'dc-back' : null;
          } else if (cIsFace && rt.type === 'B') {
            grid[r][c] = 'dc-mutual';
          }
        }
      }

      return {
        cols,
        rows,
        grid,
        axisMode: 'normal',
        customXLabels: xLabels,
        customYLabels: yLabels,
        baseDesigns: [
          makeLayerBaseBox('Base A (Face)', face, 'ink'),
          makeLayerBaseBox('Base B (Back)', back, 'ink')
        ],
        title: `${cols}×${rows} Centre Weft Stitch Double Cloth`,
        formulaInfo: { tops: face.label, bottoms: back.label, suffix: 'S (Weft)' },
        steps: [
          `⚠️ শর্ত (Criteria): Centre Weft Stitch-এ অতিরিক্ত চিকন S (Stitching) ওয়েফট সুতা থাকে (মোট ${cols}×${rows})।`,
          ...makeLegendLines(['face', 'back', 'mutualCWeft', 'cweftS']),
          'ধাপ ১: কলামে F, B... এবং রো-তে F, B-এর মাঝে Stitching রো (S) চিহ্নিত করো।',
          `ধাপ ২: F×F ঘরে Face Weave (${face.label}, নরমাল ×) ও B×B ঘরে Back Weave (${back.label}, বৃত্তে ক্রস ⊗) বসাও।`,
          'ধাপ ৩: সব F×B ঘরে Face warp ওপরে তোলো (বৃত্ত ○)।',
          'ধাপ ৪: প্রতিটি S রো-তে সব Face end ওপরে রাখো (বৃত্ত ○) এবং নির্বাচিত ১টি Back end ওপরে তুলে ফাঁকা ত্রিভুজ (△) বসাও।'
        ]
      };
    }
  });
})();
