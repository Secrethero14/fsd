// Color & Weave Effects (Part-B Chapter 1, pages 6–15)
// Rule (p.6):
//   Warp up (×)   -> Warp color (column color)
//   Warp down ( ) -> Weft color (row color)
//   Drafting & Lifting Plan ALWAYS follow the weave (×) plan, NEVER the colors.

(function () {
  const H = window.FSD_DESIGN_HELPERS;

  // Build alternating thread color array from ratio e.g. "2:2" -> ['orange','orange','blue','blue',...]
  function parseColorOrder(orderStr, defaultOrder) {
    const raw = H.bnToEnDigits(String(orderStr || defaultOrder || '2:2').trim());
    const nums = raw.match(/\d+/g);
    if (!nums || nums.length < 2) {
      const def = String(defaultOrder || '2:2').match(/\d+/g).map(Number);
      return def;
    }
    return nums.map(n => Math.max(1, parseInt(n, 10)));
  }

  function buildColorSeq(total, counts, startOffset) {
    const palette = ['orange', 'blue'];
    const seq = [];
    let groupIdx = 0;
    while (seq.length < total) {
      const color = palette[(groupIdx + (startOffset || 0)) % 2];
      const count = counts[groupIdx % counts.length];
      for (let k = 0; k < count && seq.length < total; k++) seq.push(color);
      groupIdx++;
    }
    return seq;
  }

  function buildColorWeaveOutput({ cols, rows, weaveGrid, xColors, yColors, baseLabel, baseCols, baseRows, baseGrid, title, formulaInfo, steps, axisMode }) {
    const bgGrid = H.makeGrid(rows, cols, null);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        bgGrid[r][c] = weaveGrid[r][c] ? xColors[c] : yColors[r];
      }
    }
    return {
      cols,
      rows,
      grid: weaveGrid,
      bgGrid,
      xThreadColors: xColors,
      yThreadColors: yColors,
      axisMode: axisMode || 'normal',
      baseDesigns: baseGrid ? [{ label: baseLabel, cols: baseCols, rows: baseRows, grid: baseGrid }] : null,
      title,
      formulaInfo,
      steps
    };
  }

  function makeSimpleCW({ id, name, weaveFormula, weaveType, defaultOrder, defaultRepeat, stepsNote }) {
    window.registerFsdDesign({
      id,
      family: 'color-weave',
      name,
      axisMode: 'normal',
      placeholder: `Color ratio (যেমন: ${defaultOrder})`,
      defaultFormula: defaultOrder,
      defaultRepeat: [defaultRepeat, defaultRepeat],
      generate({ formulaText, cols, rows, customSize }) {
        const counts = parseColorOrder(formulaText, defaultOrder);
        const orderLabel = counts.join(':');
        const C = customSize ? cols : defaultRepeat;
        const R = customSize ? rows : defaultRepeat;

        let baseGrid;
        let baseCols;
        let baseRows;
        let baseLabel;
        const weaveGrid = H.makeGrid(R, C, null);

        if (weaveType === 'plain') {
          baseCols = 2; baseRows = 2;
          baseGrid = H.makeGrid(2, 2, null);
          for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) baseGrid[r][c] = ((r + c) % 2 === 0) ? 'ink' : null;
          baseLabel = 'Base Weave: 1/1 Plain (2×2)';
          for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) weaveGrid[r][c] = ((r + c) % 2 === 0) ? 'ink' : null;
        } else if (weaveType === 'matt') {
          baseCols = 4; baseRows = 4;
          baseGrid = H.makeGrid(4, 4, null);
          for (let r = 0; r < 4; r++) {
            for (let c = 0; c < 4; c++) {
              const same = (r < 2 && c < 2) || (r >= 2 && c >= 2);
              baseGrid[r][c] = same ? 'ink' : null;
            }
          }
          baseLabel = 'Base Weave: 2/2 (2) Matt (4×4)';
          for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) weaveGrid[r][c] = baseGrid[r % 4][c % 4];
        } else {
          const p = H.parseFormula(weaveFormula);
          baseCols = p.length; baseRows = p.length;
          baseGrid = H.buildBasicTwillGrid(p.seq, 'Z', p.length, p.length);
          baseLabel = `Base Weave: ${weaveFormula} Twill (${p.length}×${p.length})`;
          for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) weaveGrid[r][c] = baseGrid[r % p.length][c % p.length];
        }

        const xColors = buildColorSeq(C, counts, 0);
        const yColors = buildColorSeq(R, counts, 0);

        return buildColorWeaveOutput({
          cols: C,
          rows: R,
          weaveGrid,
          xColors,
          yColors,
          baseLabel,
          baseCols,
          baseRows,
          baseGrid,
          title: `${C}×${R} ${name} (${orderLabel})`,
          formulaInfo: { tops: weaveFormula.split('/')[0], bottoms: weaveFormula.split('/')[1], suffix: `(${orderLabel})` },
          steps: [
            `⚠️ শর্ত (Criteria): ${name}-এ বেস উইভ ${weaveFormula} এবং Order of Coloring = ${orderLabel}। Drafting ও Lifting Plan সবসময় উইভ (×) অনুযায়ী হবে—রঙ দেখে নয়!`,
            'সিম্বল পরিচিতি:',
            '× = Warp up (নিচের কলামের রঙ বসবে)।',
            'ফাঁকা ঘর = Warp down / Weft up (বামের রো-এর রঙ বসবে)।',
            'O = Orange (কমলা রঙের সুতা)।',
            'B = Blue (নীল রঙের সুতা)।',
            `ধাপ ১: ${C}×${R} গ্রিডে নিচে (Warp) ও বামে (Weft) ${orderLabel} অনুপাতে O ও B চিহ্নিত করো।`,
            `ধাপ ২: ${baseLabel} পুরো গ্রিডে রিপিট করে × বসাও।`,
            'ধাপ ৩: প্রতিটি × ঘরে ওই কলামের (নিচের) রঙ এবং ফাঁকা ঘরে ওই রো-এর (বামের) রঙ ভরাট করো।',
            ...(stepsNote ? [stepsNote] : [])
          ]
        });
      }
    });
  }

  // 1. End & End Coloring Pattern (Part-B p.7)
  makeSimpleCW({
    id: 'cw-end-and-end',
    name: 'End & End Coloring (C&W)',
    weaveFormula: '1/1',
    weaveType: 'plain',
    defaultOrder: '1:1',
    defaultRepeat: 8,
    stepsNote: 'টিপস: Plain Weave-এ সবসময় Skip Draft ব্যবহৃত হয়।'
  });

  // 2. Crow's Foot Pattern (Part-B p.7)
  makeSimpleCW({
    id: 'cw-crowsfoot',
    name: "Crow's Foot Pattern (C&W)",
    weaveFormula: '1/1',
    weaveType: 'plain',
    defaultOrder: '2:2',
    defaultRepeat: 8,
    stepsNote: 'টিপস: ডিজাইনটি কাকের পায়ের মতো দেখায় বলে একে Crow\'s Foot বলে।'
  });

  // 3. Hairlines / Pin Stripe (Part-B p.8)
  makeSimpleCW({
    id: 'cw-hairlines',
    name: 'Hairlines / Pin Stripe (C&W)',
    weaveFormula: '2/2',
    weaveType: 'matt',
    defaultOrder: '2:2',
    defaultRepeat: 8,
    stepsNote: 'টিপস: প্যাটার্নটি সোজা রেখার মতো দেখা যায় বলে একে Hairlines / Pin Stripe বলে।'
  });

  // 4. Stepped Twill Color Pattern (Part-B p.8)
  makeSimpleCW({
    id: 'cw-stepped-twill',
    name: 'Stepped Twill Pattern (C&W)',
    weaveFormula: '2/2',
    weaveType: 'twill',
    defaultOrder: '1:1',
    defaultRepeat: 8
  });

  // 5. Continuous Line Effect (Part-B p.9)
  makeSimpleCW({
    id: 'cw-continuous-line',
    name: 'Continuous Line Effect (C&W)',
    weaveFormula: '2/2',
    weaveType: 'twill',
    defaultOrder: '2:2',
    defaultRepeat: 8
  });

  // 6. Dog's Tooth / Hound's Tooth Pattern (Part-B p.9)
  makeSimpleCW({
    id: 'cw-houndstooth',
    name: "Dog's / Hound's Tooth (C&W)",
    weaveFormula: '2/2',
    weaveType: 'twill',
    defaultOrder: '4:4',
    defaultRepeat: 8
  });

  // 7. Shepherd's Check Pattern (Part-B p.10)
  makeSimpleCW({
    id: 'cw-shepherds-check',
    name: "Shepherd's Check (C&W)",
    weaveFormula: '2/2',
    weaveType: 'twill',
    defaultOrder: '6:6',
    defaultRepeat: 12
  });

  // 8. All Over Effect (Part-B p.10)
  makeSimpleCW({
    id: 'cw-all-over',
    name: 'All Over Effect (C&W)',
    weaveFormula: '4/4',
    weaveType: 'twill',
    defaultOrder: '6:6',
    defaultRepeat: 12
  });

  // 9. Bird's Eye Effect (Part-B p.11)
  window.registerFsdDesign({
    id: 'cw-birds-eye',
    family: 'color-weave',
    name: "Bird's Eye Effect (C&W)",
    axisMode: 'quarters',
    placeholder: 'যেমন: 8x8',
    defaultFormula: '2:2',
    defaultRepeat: [8, 8],
    generate() {
      const C = 8;
      const R = 8;
      // Exact Motif from Part-B p.11 BL quarter (rows 1..4 bottom->top)
      const motif = H.makeGrid(4, 4, null);
      const rows4 = [
        [0, 3],
        [0, 1, 3],
        [0, 2, 3],
        [3]
      ];
      rows4.forEach((colsArr, r) => colsArr.forEach(c => { motif[r][c] = 'ink'; }));

      const weaveGrid = H.makeGrid(R, C, null);
      for (let r = 0; r < R; r++) {
        for (let c = 0; c < C; c++) {
          const sameDiag = (r < 4 && c < 4) || (r >= 4 && c >= 4);
          const mv = !!motif[r % 4][c % 4];
          weaveGrid[r][c] = (sameDiag ? mv : !mv) ? 'ink' : null;
        }
      }

      // p.11 rule: first & last thread same color (orange), middle 2:2 (B, B, O, O, B, B)
      const colorOrder = ['orange', 'blue', 'blue', 'orange', 'orange', 'blue', 'blue', 'orange'];

      return buildColorWeaveOutput({
        cols: C,
        rows: R,
        weaveGrid,
        xColors: [...colorOrder],
        yColors: [...colorOrder],
        baseLabel: 'Motif A (4×4)',
        baseCols: 4,
        baseRows: 4,
        baseGrid: motif,
        axisMode: 'quarters',
        title: "8×8 Bird's Eye Effect (2:2)",
        formulaInfo: { tops: 'M', bottoms: '2:2', suffix: 'Motif' },
        steps: [
          '⚠️ শর্ত (Criteria): Bird\'s Eye Effect-এ ৮×৮ গ্রিডকে সমান ৪ ভাগে ভাগ করে কোনাকুনি একই Motif ও বাকি ২ ভাগে উল্টো Motif (Up↔Down) বসাতে হয়।',
          'সিম্বল পরিচিতি:',
          '× = Warp up (নিচের কলামের রঙ বসবে)।',
          'ফাঁকা ঘর = Warp down / Weft up (বামের রো-এর রঙ বসবে)।',
          'O = Orange (কমলা রঙের সুতা)।',
          'B = Blue (নীল রঙের সুতা)।',
          'ধাপ ১: Warp ও Weft-এ শুরু ও শেষে O এবং মাঝে ২:২ অনুপাতে (O, B, B, O, O, B, B, O) রঙ চিহ্নিত করো।',
          'ধাপ ২: নিচে-বাম ও ওপরে-ডান কোয়ার্টারে Motif A বসাও; বাকি ২ কোয়ার্টারে Up↔Down উল্টে দাও।',
          'ধাপ ৩: প্রতিটি × ঘরে নিচের রঙ এবং ফাঁকা ঘরে বামের রঙ ভরাট করো।'
        ]
      });
    }
  });
})();
