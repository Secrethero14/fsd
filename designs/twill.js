// Twill Weave & Derivatives (Part-A pages 32–51)
// Basic, Zig-zag (H/V), Herringbone (H/V), Diamond, Diaper,
// Broken, Re-arranged (Warp/Weft), Corkscrew (Odd/Even),
// Stepped (Warp/Weft), Elongated (Warp/Weft), Combined (Warp/Weft), Shaded (Single/Double)

(function () {
  const H = window.FSD_DESIGN_HELPERS;

  H.getDiamondSourceIndex = function (idx, total) {
    const half = Math.ceil(total / 2);
    if (idx < half) return idx;
    if (total % 2 === 0 && idx === total - 1) return half - 1;
    const offset = idx - half;
    return Math.max(0, half - 2 - offset);
  };

  function getZigzagOrder(L) {
    const order = [];
    for (let i = 0; i < L; i++) order.push(i);
    for (let i = L - 2; i >= 0; i--) order.push(i);
    order.push(L - 1);
    return order; // e.g. L=4 -> [0,1,2,3, 2,1,0,3] => 1 2 3 4 3 2 1 4
  }

  function formatOrderLabel(arr) {
    return arr.map((i) => i + 1).join(' ');
  }

  // 1. Basic Twill (Z / S)
  window.registerFsdDesign({
    id: 'normal',
    family: 'twill',
    name: 'Basic Twill (Z / S)',
    axisMode: 'normal',
    placeholder: 'যেমন: 2/2 বা 3/1 2/1',
    defaultFormula: '2/2',
    showDir: true,
    defaultRepeat: [4, 4],
    generate({ formulaText, dir, cols, rows, customSize }) {
      const p = H.parseFormula(formulaText || '2/2');
      if (!p) return { error: 'সঠিক টুইল ফর্মুলা দিন (যেমন: 2/2, 3/2, 3/1 2/1)।' };
      const d = H.parseDirection(formulaText, dir || 'Z');
      const C = customSize ? cols : p.length;
      const R = customSize ? rows : p.length;
      return {
        cols: C,
        rows: R,
        grid: H.buildBasicTwillGrid(p.seq, d, C, R),
        axisMode: 'normal',
        title: `${p.tops.map((u, i) => `${u}/${p.bottoms[i]}`).join(' ')} Basic Twill`,
        formulaInfo: { tops: p.tops, bottoms: p.bottoms, suffix: d },
        steps: [
          '⚠️ শর্ত (Criteria): Basic Twill-এ ফর্মুলার মোট যোগফল কমপক্ষে ৩ হতে হবে (যেমন 2/1 = 3, 2/2 = 4)।',
          `ধাপ ১: ফর্মুলার যোগফল = ${p.length}। তাই বেস রিপিট সাইজ ${p.length}×${p.length} (বর্তমান গ্রিড ${C}×${R})।`,
          `ধাপ ২: # এর পাশের ১ নম্বর কলামে নিচ থেকে ফর্মুলা অনুযায়ী আপ (×) ও ডাউন (ফাঁকা) বসাও।`,
          `ধাপ ৩: যেহেতু এটি ${d}-Twill, তাই প্রতিটি পরের কলামে প্যাটার্নটি ১ ঘর করে ${d === 'Z' ? 'ওপরে' : 'নিচে'} সরিয়ে বসাও।`
        ]
      };
    }
  });

  // 2. Horizontal Zig-zag / Pointed Twill (p.38)
  window.registerFsdDesign({
    id: 'horizontal-zigzag',
    family: 'twill',
    name: 'Horizontal Zig-zag Twill',
    axisMode: 'normal',
    placeholder: 'যেমন: 2/2',
    defaultFormula: '2/2',
    showDir: true,
    generate({ formulaText, dir }) {
      const p = H.parseFormula(formulaText || '2/2');
      if (!p) return { error: 'সঠিক ফর্মুলা দিন (যেমন: 2/2)।' };
      const d = H.parseDirection(formulaText, dir || 'Z');
      const L = p.length;
      const base = H.buildBasicTwillGrid(p.seq, d, L, L);
      const order = getZigzagOrder(L);
      const cols = order.length;
      const grid = H.makeGrid(L, cols, null);
      const xLabels = {};
      order.forEach((srcC, c) => {
        xLabels[c] = String(srcC + 1);
        for (let r = 0; r < L; r++) grid[r][c] = base[r][srcC];
      });
      return {
        cols,
        rows: L,
        grid,
        axisMode: 'normal',
        customXLabels: xLabels,
        baseDesigns: [{ label: `Base Twill A (${L}×${L})`, cols: L, rows: L, grid: base }],
        title: `${p.tops.map((u, i) => `${u}/${p.bottoms[i]}`).join(' ')} Horizontal Zig-zag`,
        formulaInfo: { tops: p.tops, bottoms: p.bottoms, suffix: d },
        steps: [
          `⚠️ শর্ত (Criteria): Horizontal Zig-zag-এ বেস ${L}×${L} টুইলের পর রিপিট হয় (2L)×L = ${cols}×${L}।`,
          `ধাপ ১: প্রথমে বেস ${L}×${L} ${d}-Twill এঁকে নাও (কলাম 1..${L})।`,
          `ধাপ ২: কলামের অর্ডার হবে: ${formatOrderLabel(order)} — প্রতিটি নম্বরে বেস টুইলের সেই কলামটি হুবহু কপি করো।`
        ]
      };
    }
  });

  // 3. Vertical Zig-zag / Pointed Twill (p.38)
  window.registerFsdDesign({
    id: 'vertical-zigzag',
    family: 'twill',
    name: 'Vertical Zig-zag Twill',
    axisMode: 'normal',
    placeholder: 'যেমন: 2/2',
    defaultFormula: '2/2',
    showDir: true,
    generate({ formulaText, dir }) {
      const p = H.parseFormula(formulaText || '2/2');
      if (!p) return { error: 'সঠিক ফর্মুলা দিন (যেমন: 2/2)।' };
      const d = H.parseDirection(formulaText, dir || 'Z');
      const L = p.length;
      const base = H.buildBasicTwillGrid(p.seq, d, L, L);
      const order = getZigzagOrder(L);
      const rows = order.length;
      const grid = H.makeGrid(rows, L, null);
      const yLabels = {};
      order.forEach((srcR, r) => {
        yLabels[r] = String(srcR + 1);
        for (let c = 0; c < L; c++) grid[r][c] = base[srcR][c];
      });
      return {
        cols: L,
        rows,
        grid,
        axisMode: 'normal',
        customYLabels: yLabels,
        baseDesigns: [{ label: `Base Twill A (${L}×${L})`, cols: L, rows: L, grid: base }],
        title: `${p.tops.map((u, i) => `${u}/${p.bottoms[i]}`).join(' ')} Vertical Zig-zag`,
        formulaInfo: { tops: p.tops, bottoms: p.bottoms, suffix: d },
        steps: [
          `⚠️ শর্ত (Criteria): Vertical Zig-zag-এ বেস ${L}×${L} টুইলের পর রিপিট হয় L×(2L) = ${L}×${rows}।`,
          `ধাপ ১: প্রথমে বেস ${L}×${L} ${d}-Twill এঁকে নাও (রো 1..${L})।`,
          `ধাপ ২: নিচ থেকে ওপরে রো-এর অর্ডার হবে: ${formatOrderLabel(order)} — প্রতিটি রো-তে বেসের সেই রো হুবহু কপি করো।`
        ]
      };
    }
  });

  // 4. Horizontal Herringbone Twill (p.39)
  window.registerFsdDesign({
    id: 'horizontal-herringbone',
    family: 'twill',
    name: 'Horizontal Herringbone',
    axisMode: 'normal',
    placeholder: 'যেমন: 2/2',
    defaultFormula: '2/2',
    showDir: true,
    generate({ formulaText, dir }) {
      const p = H.parseFormula(formulaText || '2/2');
      if (!p) return { error: 'সঠিক ফর্মুলা দিন (যেমন: 2/2)।' };
      const d = H.parseDirection(formulaText, dir || 'Z');
      const L = p.length;
      const base = H.buildBasicTwillGrid(p.seq, d, L, L);
      const cols = L * 2;
      const grid = H.makeGrid(L, cols, null);
      const xLabels = {};
      for (let c = 0; c < L; c++) {
        xLabels[c] = String(c + 1);
        for (let r = 0; r < L; r++) grid[r][c] = base[r][c];
      }
      for (let c = 0; c < L; c++) {
        const srcC = L - 1 - c;
        xLabels[L + c] = `${srcC + 1}'`;
        for (let r = 0; r < L; r++) grid[r][L + c] = base[r][srcC] ? null : 'ink';
      }
      return {
        cols,
        rows: L,
        grid,
        axisMode: 'normal',
        customXLabels: xLabels,
        baseDesigns: [{ label: `Base Twill A (${L}×${L})`, cols: L, rows: L, grid: base }],
        title: `${p.tops.map((u, i) => `${u}/${p.bottoms[i]}`).join(' ')} Horizontal Herringbone`,
        formulaInfo: { tops: p.tops, bottoms: p.bottoms, suffix: d },
        steps: [
          `⚠️ শর্ত (Criteria): Herringbone-এ পরের অর্ধেকে শুধু কলামের ক্রমই উল্টো হয় না, Up↔Down-ও উল্টে যায় (তাই ড্যাশ ${L}'..1')।`,
          `ধাপ ১: বেস ${L}×${L} ${d}-Twill আঁকো (কলাম 1..${L})।`,
          `ধাপ ২: ডানপাশে কলাম নাম্বার দাও ${L}'..1' এবং প্রতিটি কলামে বেসের সেই কলামটি উল্টে (Up→Down, Down→Up) বসাও।`
        ]
      };
    }
  });

  // 5. Vertical Herringbone Twill (p.39)
  window.registerFsdDesign({
    id: 'vertical-herringbone',
    family: 'twill',
    name: 'Vertical Herringbone',
    axisMode: 'normal',
    placeholder: 'যেমন: 2/2',
    defaultFormula: '2/2',
    showDir: true,
    generate({ formulaText, dir }) {
      const p = H.parseFormula(formulaText || '2/2');
      if (!p) return { error: 'সঠিক ফর্মুলা দিন (যেমন: 2/2)।' };
      const d = H.parseDirection(formulaText, dir || 'Z');
      const L = p.length;
      const base = H.buildBasicTwillGrid(p.seq, d, L, L);
      const rows = L * 2;
      const grid = H.makeGrid(rows, L, null);
      const yLabels = {};
      for (let r = 0; r < L; r++) {
        yLabels[r] = String(r + 1);
        for (let c = 0; c < L; c++) grid[r][c] = base[r][c];
      }
      for (let r = 0; r < L; r++) {
        const srcR = L - 1 - r;
        yLabels[L + r] = `${srcR + 1}'`;
        for (let c = 0; c < L; c++) grid[L + r][c] = base[srcR][c] ? null : 'ink';
      }
      return {
        cols: L,
        rows,
        grid,
        axisMode: 'normal',
        customYLabels: yLabels,
        baseDesigns: [{ label: `Base Twill A (${L}×${L})`, cols: L, rows: L, grid: base }],
        title: `${p.tops.map((u, i) => `${u}/${p.bottoms[i]}`).join(' ')} Vertical Herringbone`,
        formulaInfo: { tops: p.tops, bottoms: p.bottoms, suffix: d },
        steps: [
          `⚠️ শর্ত (Criteria): Vertical Herringbone-এ ওপরের অর্ধেকে রো-এর ক্রম ও Up↔Down দুটোই উল্টে যায় (${L}'..1')।`,
          `ধাপ ১: বেস ${L}×${L} ${d}-Twill আঁকো (রো 1..${L})।`,
          `ধাপ ২: ওপরের অংশে নিচ থেকে রো নাম্বার দাও ${L}'..1' এবং প্রতিটি রো-তে বেসের সেই রো উল্টে বসাও।`
        ]
      };
    }
  });

  // 6. Diamond Design (p.40 — exact 1..L, (L-1)..1, L on both X & Y)
  window.registerFsdDesign({
    id: 'diamond',
    family: 'twill',
    name: 'Diamond Design',
    axisMode: 'diamond',
    placeholder: 'যেমন: 2/2',
    defaultFormula: '2/2',
    showDir: true,
    generate({ formulaText, dir, cols, rows, customSize }) {
      const p = H.parseFormula(formulaText || '2/2');
      if (!p) return { error: 'সঠিক ফর্মুলা দিন (যেমন: 2/2)।' };
      const d = H.parseDirection(formulaText, dir || 'Z');
      const C = customSize ? cols : p.length * 2;
      const R = customSize ? rows : p.length * 2;
      const baseC = Math.ceil(C / 2);
      const baseR = Math.ceil(R / 2);
      const base = H.buildBasicTwillGrid(p.seq, d, baseC, baseR);
      const grid = H.makeGrid(R, C, null);
      for (let r = 0; r < baseR; r++) {
        for (let c = 0; c < baseC; c++) grid[r][c] = base[r][c];
        for (let c = baseC; c < C; c++) {
          const srcC = H.getDiamondSourceIndex(c, C);
          grid[r][c] = grid[r][srcC];
        }
      }
      for (let r = baseR; r < R; r++) {
        const srcR = H.getDiamondSourceIndex(r, R);
        for (let c = 0; c < C; c++) grid[r][c] = grid[srcR][c];
      }
      const xOrd = Array.from({ length: C }, (_, i) => H.getDiamondSourceIndex(i, C) + 1).join(' ');
      return {
        cols: C,
        rows: R,
        grid,
        axisMode: 'diamond',
        title: `${p.tops.map((u, i) => `${u}/${p.bottoms[i]}`).join(' ')} Diamond`,
        formulaInfo: { tops: p.tops, bottoms: p.bottoms, suffix: d },
        steps: [
          '⚠️ শর্ত (Criteria): Diamond-এ মোট রিপিট বেস ইউনিটের দ্বিগুণ এবং গ্রিডকে সমান ৪ ভাগে ভাগ করতে হয়।',
          `ধাপ ১: বেস ইউনিট (${baseC}×${baseR}) এর জন্য মোট রিপিট সাইজ = ${C}×${R}। ৪ ভাগে ভাগ করো।`,
          `ধাপ ২: X ও Y উভয় অক্ষে নাম্বারিং করো: ${xOrd}।`,
          `ধাপ ৩: নিচে-বামের বেস ভাগে ${d}-Twill আঁকো।`,
          `ধাপ ৪: নিচে-ডানের ভাগে কলাম নাম্বার অনুযায়ী বেসের সেই কলাম হুবহু কপি করো।`,
          `ধাপ ৫: ওপরের অংশে রো বরাবর নাম্বার অনুযায়ী পুরো রো হুবহু কপি করো।`
        ]
      };
    }
  });

  // 7. Diaper Design (p.40, 45 — exact 1..L, L'..1' inverted both ways)
  window.registerFsdDesign({
    id: 'diaper',
    family: 'twill',
    name: 'Diaper Design',
    axisMode: 'diaper',
    placeholder: 'যেমন: 2/2',
    defaultFormula: '2/2',
    showDir: true,
    generate({ formulaText, dir, cols, rows, customSize }) {
      const p = H.parseFormula(formulaText || '2/2');
      if (!p) return { error: 'সঠিক ফর্মুলা দিন (যেমন: 2/2)।' };
      const d = H.parseDirection(formulaText, dir || 'Z');
      const C = customSize ? cols : p.length * 2;
      const R = customSize ? rows : p.length * 2;
      const baseC = Math.ceil(C / 2);
      const baseR = Math.ceil(R / 2);
      const base = H.buildBasicTwillGrid(p.seq, d, baseC, baseR);
      const grid = H.makeGrid(R, C, null);
      for (let r = 0; r < R; r++) {
        for (let c = 0; c < C; c++) {
          const srcR = r < baseR ? r : (R - 1 - r);
          const srcC = c < baseC ? c : (C - 1 - c);
          const srcVal = base[srcR][srcC];
          const shouldInvert = (c >= baseC) !== (r >= baseR);
          grid[r][c] = shouldInvert ? (srcVal ? null : 'ink') : srcVal;
        }
      }
      return {
        cols: C,
        rows: R,
        grid,
        axisMode: 'diaper',
        title: `${p.tops.map((u, i) => `${u}/${p.bottoms[i]}`).join(' ')} Diaper`,
        formulaInfo: { tops: p.tops, bottoms: p.bottoms, suffix: d },
        steps: [
          '⚠️ শর্ত (Criteria): Diaper-এ মোট রিপিট বেস ইউনিটের দ্বিগুণ এবং বিপরীত কোয়ার্টারে Up↔Down উল্টাতে হয়।',
          `ধাপ ১: বেস ইউনিট (${baseC}×${baseR}) এর জন্য মোট রিপিট সাইজ = ${C}×${R}। ৪ ভাগে ভাগ করো।`,
          `ধাপ ২: X ও Y উভয় অক্ষে নাম্বারিং করো: 1..${baseC}, ${baseC}'..1'।`,
          `ধাপ ৩: নিচে-বামের ভাগে ${d}-Twill আঁকো।`,
          'ধাপ ৪: নিচে-ডান ও ওপরে-বাম ভাগে উল্টো ক্রমে (Up→Down, Down→Up) বসাও।',
          'ধাপ ৫: ওপরে-ডান ভাগে আবার উল্টানোর ফলে আসল প্যাটার্নটি ফিরে আসে।'
        ]
      };
    }
  });

  // 8. Broken / Reversed Twill (p.41)
  window.registerFsdDesign({
    id: 'broken-twill',
    family: 'twill',
    name: 'Broken / Reversed Twill',
    axisMode: 'normal',
    placeholder: 'যেমন: 2/2 বা 3/3',
    defaultFormula: '2/2',
    showDir: true,
    generate({ formulaText, dir }) {
      const p = H.parseFormula(formulaText || '2/2');
      if (!p) return { error: 'সঠিক ফর্মুলা দিন (যেমন: 2/2, 3/3)।' };
      const d = H.parseDirection(formulaText, dir || 'Z');
      const L = p.length;
      const base = H.buildBasicTwillGrid(p.seq, d, L, L);
      const half = Math.ceil(L / 2);
      const order = [];
      for (let i = 0; i < half; i++) order.push(i);
      for (let i = L - 1; i >= half; i--) order.push(i);
      const grid = H.makeGrid(L, L, null);
      const xLabels = {};
      order.forEach((srcC, c) => {
        xLabels[c] = String(srcC + 1);
        for (let r = 0; r < L; r++) grid[r][c] = base[r][srcC];
      });
      return {
        cols: L,
        rows: L,
        grid,
        axisMode: 'normal',
        customXLabels: xLabels,
        baseDesigns: [{ label: `Base Twill A (${L}×${L})`, cols: L, rows: L, grid: base }],
        title: `${p.tops.map((u, i) => `${u}/${p.bottoms[i]}`).join(' ')} Broken Twill`,
        formulaInfo: { tops: p.tops, bottoms: p.bottoms, suffix: d },
        steps: [
          '⚠️ শর্ত (Criteria): Broken Twill-এ শুধু পরের অর্ধেকের কলাম ক্রম উল্টো হয়, Up↔Down ইনভার্ট হয় না।',
          `ধাপ ১: বেস ${L}×${L} ${d}-Twill আঁকো।`,
          `ধাপ ২: প্রথম অর্ধেক কলাম (1..${half}) ঠিক রাখো এবং পরের অর্ধেক উল্টো ক্রমে বসাও।`,
          `ধাপ ৩: কলামের অর্ডার হবে: ${formatOrderLabel(order)}।`
        ]
      };
    }
  });

  // 9a. Re-arranged Twill — Warp-way (p.41–42)
  window.registerFsdDesign({
    id: 'rearranged-twill-warp',
    family: 'twill',
    name: 'Re-arranged Twill (Warp-way)',
    axisMode: 'normal',
    placeholder: 'যেমন: 2/2',
    defaultFormula: '2/2',
    showDir: true,
    showOrder: true,
    orderPlaceholder: 'যেমন: 1 4 3 2 বা 3 4 1 2',
    generate({ formulaText, dir, orderText }) {
      const p = H.parseFormula(formulaText || '2/2');
      if (!p) return { error: 'সঠিক ফর্মুলা দিন (যেমন: 2/2)।' };
      const d = H.parseDirection(formulaText, dir || 'Z');
      const L = p.length;
      const base = H.buildBasicTwillGrid(p.seq, d, L, L);
      let order = H.bnToEnDigits(orderText || '').match(/\d+/g)?.map((n) => parseInt(n, 10) - 1);
      if (!order || order.length === 0) {
        // Default: 1 4 3 2 style (or split groups swapped for >=4)
        order = L === 4 ? [0, 3, 2, 1] : Array.from({ length: L }, (_, i) => (i + Math.floor(L / 2)) % L);
      }
      order = order.filter((i) => i >= 0 && i < L);
      if (order.length === 0) return { error: `অর্ডারে 1 থেকে ${L} এর মধ্যে কলাম নম্বর দাও।` };
      const grid = H.makeGrid(L, order.length, null);
      const xLabels = {};
      order.forEach((srcC, c) => {
        xLabels[c] = String(srcC + 1);
        for (let r = 0; r < L; r++) grid[r][c] = base[r][srcC];
      });
      return {
        cols: order.length,
        rows: L,
        grid,
        axisMode: 'normal',
        customXLabels: xLabels,
        baseDesigns: [{ label: `Base Twill A (${L}×${L})`, cols: L, rows: L, grid: base }],
        title: `${p.tops.map((u, i) => `${u}/${p.bottoms[i]}`).join(' ')} Re-arranged (Warp)`,
        formulaInfo: { tops: p.tops, bottoms: p.bottoms, suffix: d },
        steps: [
          '⚠️ শর্ত (Criteria): আগে একটি বেস টুইল এঁকে তারপর কলামের ক্রম (যেমন 1 4 3 2 বা 3 4 1 2) অনুযায়ী সাজাতে হয়।',
          `ধাপ ১: বেস ${L}×${L} ${d}-Twill আঁকো।`,
          `ধাপ ২: কলামগুলো ${formatOrderLabel(order)} ক্রমে সাজাও।`
        ]
      };
    }
  });

  // 9b. Re-arranged Twill — Weft-way (p.41)
  window.registerFsdDesign({
    id: 'rearranged-twill-weft',
    family: 'twill',
    name: 'Re-arranged Twill (Weft-way)',
    axisMode: 'normal',
    placeholder: 'যেমন: 2/2',
    defaultFormula: '2/2',
    showDir: true,
    showOrder: true,
    orderPlaceholder: 'যেমন: 1 4 3 2',
    generate({ formulaText, dir, orderText }) {
      const p = H.parseFormula(formulaText || '2/2');
      if (!p) return { error: 'সঠিক ফর্মুলা দিন (যেমন: 2/2)।' };
      const d = H.parseDirection(formulaText, dir || 'Z');
      const L = p.length;
      const base = H.buildBasicTwillGrid(p.seq, d, L, L);
      let order = H.bnToEnDigits(orderText || '').match(/\d+/g)?.map((n) => parseInt(n, 10) - 1);
      if (!order || order.length === 0) {
        order = L === 4 ? [0, 3, 2, 1] : Array.from({ length: L }, (_, i) => (i + Math.floor(L / 2)) % L);
      }
      order = order.filter((i) => i >= 0 && i < L);
      if (order.length === 0) return { error: `অর্ডারে 1 থেকে ${L} এর মধ্যে রো নম্বর দাও।` };
      const grid = H.makeGrid(order.length, L, null);
      const yLabels = {};
      order.forEach((srcR, r) => {
        yLabels[r] = String(srcR + 1);
        for (let c = 0; c < L; c++) grid[r][c] = base[srcR][c];
      });
      return {
        cols: L,
        rows: order.length,
        grid,
        axisMode: 'normal',
        customYLabels: yLabels,
        baseDesigns: [{ label: `Base Twill A (${L}×${L})`, cols: L, rows: L, grid: base }],
        title: `${p.tops.map((u, i) => `${u}/${p.bottoms[i]}`).join(' ')} Re-arranged (Weft)`,
        formulaInfo: { tops: p.tops, bottoms: p.bottoms, suffix: d },
        steps: [
          '⚠️ শর্ত (Criteria): আগে একটি বেস টুইল এঁকে তারপর রো-এর ক্রম (যেমন 1 4 3 2) অনুযায়ী সাজাতে হয়।',
          `ধাপ ১: বেস ${L}×${L} ${d}-Twill আঁকো।`,
          `ধাপ ২: নিচ থেকে ওপরে রো-গুলো ${formatOrderLabel(order)} ক্রমে সাজাও।`
        ]
      };
    }
  });

  // 10. Odd No. Corkscrew Weave (p.42)
  window.registerFsdDesign({
    id: 'odd-corkscrew',
    family: 'twill',
    name: 'Odd No. Corkscrew',
    axisMode: 'normal',
    placeholder: 'যেমন: 3/2 (Move=2)',
    defaultFormula: '3/2',
    showMove: true,
    generate({ formulaText, moveNo }) {
      const p = H.parseFormula(formulaText || '3/2');
      if (!p) return { error: 'সঠিক বিজোড় ফর্মুলা দিন (যেমন: 3/2, 4/3)।' };
      const L = p.length;
      if (L % 2 === 0 || L < 5) return { error: 'Odd Corkscrew-এ ফর্মুলার যোগফল অবশ্যই বিজোড় ও ≥ ৫ হতে হবে (যেমন: 3/2 = 5)।' };
      const validMoves = window.FSD_DESIGN_HELPERS.getValidMoveNumbers(L);
      if (moveNo !== null && moveNo !== undefined && !isNaN(moveNo)) {
        if (!validMoves.includes(moveNo)) {
          return { error: `রিপিট ${L}×${L}-এর জন্য Move No. ${moveNo} ভ্যালিড নয়! ভ্যালিড Move No.: ${validMoves.join(', ')}।` };
        }
      }
      const m = (moveNo && validMoves.includes(moveNo)) ? moveNo : (validMoves[0] || 2);
      const base = H.buildBasicTwillGrid(p.seq, 'Z', L, L);
      const grid = H.makeGrid(L, L, null);
      const startRowByCol = {};
      for (let r = 0; r < L; r++) {
        const c = (r * m) % L;
        startRowByCol[c] = r;
      }
      for (let c = 0; c < L; c++) {
        const sr = startRowByCol[c];
        for (let i = 0; i < L; i++) {
          const r = (sr + i) % L;
          grid[r][c] = p.seq[i] ? 'ink' : null;
        }
      }
      const startsList = Array.from({ length: L }, (_, c) => startRowByCol[c] + 1).join(', ');
      return {
        cols: L,
        rows: L,
        grid,
        axisMode: 'normal',
        baseDesigns: [{ label: `Base Twill A (${L}×${L})`, cols: L, rows: L, grid: base }],
        title: `${p.tops.map((u, i) => `${u}/${p.bottoms[i]}`).join(' ')} Odd Corkscrew (m=${m})`,
        formulaInfo: { tops: p.tops, bottoms: p.bottoms, suffix: `Z (m=${m})` },
        steps: [
          `⚠️ শর্ত (Criteria): Odd Corkscrew-এ ফর্মুলার যোগফল অবশ্যই বিজোড় ও ≥ ৫ হতে হবে (যেমন 3/2 = 5) এবং ভ্যালিড Move No. লাগবে (${validMoves.join(', ')})।`,
          `ধাপ ১: ফর্মুলার যোগফল = ${L}, নির্বাচিত মুভ নাম্বার m = ${m}। রিপিট সাইজ ${L}×${L}।`,
          `ধাপ ২: (1,1) থেকে শুরু করে ডানে ${m} ঘর গিয়ে ১ ঘর ওপরে স্টার্টিং পয়েন্ট বসাও (কলামগুলোর শুরু রো: ${startsList})।`,
          'ধাপ ৩: প্রতিটি স্টার্টিং পয়েন্ট থেকে নিচ থেকে ওপরে ফর্মুলা অনুযায়ী আপ (×) ও ডাউন বসাও।'
        ]
      };
    }
  });

  // 11. Even No. Corkscrew Weave (p.42)
  window.registerFsdDesign({
    id: 'even-corkscrew',
    family: 'twill',
    name: 'Even No. Corkscrew',
    axisMode: 'normal',
    placeholder: 'যেমন: 2/2',
    defaultFormula: '2/2',
    showSecondFormula: true,
    secondPlaceholder: 'যেমন: 3/1',
    defaultSecondFormula: '3/1',
    showDir: true,
    generate({ formulaText, formula2Text, dir }) {
      const p1 = H.parseFormula(formulaText || '2/2');
      const p2 = H.parseFormula(formula2Text || '3/1');
      if (!p1 || !p2) return { error: 'দুটো সঠিক ফর্মুলা দিন (যেমন: 2/2 এবং 3/1)।' };
      if (p1.length !== p2.length) return { error: 'Even Corkscrew-এ দুটো ডিজাইনের রিপিট সাইজ সমান হতে হবে (যেমন 2/2 ও 3/1 — দুটোই 4)।' };
      const d = H.parseDirection(formulaText, dir || 'Z');
      const L = p1.length;
      const g1 = H.buildBasicTwillGrid(p1.seq, d, L, L);
      const g2 = H.buildBasicTwillGrid(p2.seq, d, L, L);
      const half = Math.floor(L / 2);
      const letters = 'abcdefghijklmnopqrstuvwxyz';
      // 2nd design split into two halves, second half placed first: c, d, a, b
      const secondOrder = [];
      for (let i = half; i < L; i++) secondOrder.push(i);
      for (let i = 0; i < half; i++) secondOrder.push(i);

      const cols = L * 2;
      const grid = H.makeGrid(L, cols, null);
      const xLabels = {};
      for (let i = 0; i < L; i++) {
        xLabels[i * 2] = String(i + 1);
        xLabels[i * 2 + 1] = letters[secondOrder[i]] || `b${secondOrder[i] + 1}`;
        for (let r = 0; r < L; r++) {
          grid[r][i * 2] = g1[r][i];
          grid[r][i * 2 + 1] = g2[r][secondOrder[i]];
        }
      }
      const f1Label = p1.tops.map((u, i) => `${u}/${p1.bottoms[i]}`).join(' ');
      const f2Label = p2.tops.map((u, i) => `${u}/${p2.bottoms[i]}`).join(' ');
      return {
        cols,
        rows: L,
        grid,
        axisMode: 'normal',
        customXLabels: xLabels,
        baseDesigns: [
          {
            label: `Base A: ${f1Label} (${L}×${L})`,
            cols: L,
            rows: L,
            grid: g1,
            colLabels: Array.from({ length: L }, (_, i) => String(i + 1))
          },
          {
            label: `Base B: ${f2Label} (${L}×${L})`,
            cols: L,
            rows: L,
            grid: g2,
            colLabels: Array.from({ length: L }, (_, i) => letters[i] || `b${i + 1}`)
          }
        ],
        title: `Even Corkscrew (${f1Label} & ${f2Label})`,
        formulaInfo: { tops: f1Label, bottoms: f2Label },
        steps: [
          `⚠️ শর্ত (Criteria): Even No. Corkscrew-এ সমান রিপিট সাইজের (L₁ = L₂) দুটি জোড়-সাইজের বেস টুইল ডিজাইন লাগে।`,
          `ধাপ ১: সমান রিপিট সাইজ (${L}×${L})-এর দুটি বেস টুইল আঁকো (১মটি 1..${L}, ২য়টি a..${letters[L - 1]})।`,
          'ধাপ ২: ২য় ডিজাইনকে মাঝখান দিয়ে ২ ভাগ করে শেষভাগ আগে নাও।',
          `ধাপ ৩: মোট ${cols}×${L} গ্রিডে ১টা পর ১টা বসাও: ${Object.values(xLabels).join(' ')}।`
        ]
      };
    }
  });

  // 12a. Stepped Twill — Warp-way Same Direction (p.43)
  window.registerFsdDesign({
    id: 'stepped-twill-warp',
    family: 'twill',
    name: 'Stepped Twill (Warp-way)',
    axisMode: 'normal',
    placeholder: 'যেমন: 2/2',
    defaultFormula: '2/2',
    showDir: true,
    generate({ formulaText, dir }) {
      const p = H.parseFormula(formulaText || '2/2');
      if (!p) return { error: 'সঠিক ফর্মুলা দিন (যেমন: 2/2)।' };
      const d = H.parseDirection(formulaText, dir || 'Z');
      const L = p.length;
      const baseCol0 = p.seq.map((v) => !!v);
      const colsData = [];
      let curCol = [...baseCol0];
      const maxSteps = L * 8;
      for (let step = 0; step < maxSteps; step++) {
        // Insert L columns with twill shift
        for (let i = 0; i < L; i++) {
          const col = Array(L);
          for (let r = 0; r < L; r++) {
            const idx = d === 'S' ? (((r + i) % L) + L) % L : (((r - i) % L) + L) % L;
            col[r] = curCol[idx];
          }
          colsData.push(col);
        }
        // Step: next column is inverse (Up<->Down) of the last column
        const last = colsData[colsData.length - 1];
        curCol = last.map((v) => !v);
        if (curCol.every((v, idx) => v === baseCol0[idx])) break;
      }
      const cols = colsData.length;
      const grid = H.makeGrid(L, cols, null);
      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < L; r++) grid[r][c] = colsData[c][r] ? 'ink' : null;
      }
      return {
        cols,
        rows: L,
        grid,
        axisMode: 'normal',
        title: `${p.tops.map((u, i) => `${u}/${p.bottoms[i]}`).join(' ')} Warp-way Stepped Twill`,
        formulaInfo: { tops: p.tops, bottoms: p.bottoms, suffix: d },
        steps: [
          '⚠️ শর্ত (Criteria): Warp-way Stepped Twill-এ প্রতি বেস কলাম শেষে পরের কলামটি উল্টে (Up↔Down) শুরু করতে হয়।',
          `ধাপ ১: প্রথমে ${L}×${L} বেস ${d}-Twill আঁকো।`,
          `ধাপ ২: প্রতি ${L}টি কলাম শেষে পরের কলামে "step" দাও — অর্থাৎ আগের কলামের ঠিক বিপরীত (Up→Down, Down→Up) বসাও।`,
          `ধাপ ৩: সেখান থেকে আবার ${d}-Twill নিয়মে ${L}টি কলাম আগাও — যতক্ষণ না ১ নম্বর কলামের প্যাটার্নটি আবার ফিরে আসে (${cols}×${L})।`
        ]
      };
    }
  });

  // 12b. Stepped Twill — Weft-way Same Direction (p.44)
  window.registerFsdDesign({
    id: 'stepped-twill-weft',
    family: 'twill',
    name: 'Stepped Twill (Weft-way)',
    axisMode: 'normal',
    placeholder: 'যেমন: 2/2',
    defaultFormula: '2/2',
    showDir: true,
    generate({ formulaText, dir }) {
      const p = H.parseFormula(formulaText || '2/2');
      if (!p) return { error: 'সঠিক ফর্মুলা দিন (যেমন: 2/2)।' };
      const d = H.parseDirection(formulaText, dir || 'Z');
      const L = p.length;
      const base = H.buildBasicTwillGrid(p.seq, d, L, L);
      const baseRow0 = base[0].map((v) => !!v);
      const rowsData = [];
      let curRow = [...baseRow0];
      const maxSteps = L * 8;
      for (let step = 0; step < maxSteps; step++) {
        for (let i = 0; i < L; i++) {
          const row = Array(L);
          for (let c = 0; c < L; c++) {
            const idx = d === 'S' ? (((c - i) % L) + L) % L : (((c + i) % L) + L) % L;
            row[c] = curRow[idx];
          }
          rowsData.push(row);
        }
        const last = rowsData[rowsData.length - 1];
        curRow = last.map((v) => !v);
        if (curRow.every((v, idx) => v === baseRow0[idx])) break;
      }
      const rows = rowsData.length;
      const grid = H.makeGrid(rows, L, null);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < L; c++) grid[r][c] = rowsData[r][c] ? 'ink' : null;
      }
      return {
        cols: L,
        rows,
        grid,
        axisMode: 'normal',
        title: `${p.tops.map((u, i) => `${u}/${p.bottoms[i]}`).join(' ')} Weft-way Stepped Twill`,
        formulaInfo: { tops: p.tops, bottoms: p.bottoms, suffix: d },
        steps: [
          '⚠️ শর্ত (Criteria): Weft-way Stepped Twill-এ প্রতি বেস রো শেষে পরের রো-টি উল্টে (Up↔Down) শুরু করতে হয়।',
          `ধাপ ১: প্রথমে ${L}×${L} বেস ${d}-Twill আঁকো।`,
          `ধাপ ২: প্রতি ${L}টি রো শেষে পরের রো-তে "step" দাও — আগের রো-এর বিপরীত (Up→Down, Down→Up)।`,
          `ধাপ ৩: এভাবে চলতে থাকবে যতক্ষণ না ১ নম্বর রো-এর প্যাটার্ন ফিরে আসে (${L}×${rows})।`
        ]
      };
    }
  });

  // 13a. Elongated / Steep Twill — Warp-way (p.46)
  window.registerFsdDesign({
    id: 'elongated-twill-warp',
    family: 'twill',
    name: 'Elongated Twill (Warp-way)',
    axisMode: 'normal',
    placeholder: 'যেমন: 4/3 বা 4/2',
    defaultFormula: '4/3',
    showDir: true,
    generate({ formulaText, dir }) {
      const p = H.parseFormula(formulaText || '4/3');
      if (!p) return { error: 'সঠিক ফর্মুলা দিন (যেমন: 4/3 বা 4/2)।' };
      const d = H.parseDirection(formulaText, dir || 'Z');
      const L = p.length;
      const base = H.buildBasicTwillGrid(p.seq, d, L, L);
      const order = [];
      for (let i = 0; i < L; i += 2) order.push(i);
      if (L % 2 === 1) {
        for (let i = 1; i < L; i += 2) order.push(i);
      }
      const cols = order.length;
      const grid = H.makeGrid(L, cols, null);
      const xLabels = {};
      order.forEach((srcC, c) => {
        xLabels[c] = String(srcC + 1);
        for (let r = 0; r < L; r++) grid[r][c] = base[r][srcC];
      });
      return {
        cols,
        rows: L,
        grid,
        axisMode: 'normal',
        customXLabels: xLabels,
        baseDesigns: [{ label: `Base Twill A (${L}×${L})`, cols: L, rows: L, grid: base }],
        title: `${p.tops.map((u, i) => `${u}/${p.bottoms[i]}`).join(' ')} Warp Elongated`,
        formulaInfo: { tops: p.tops, bottoms: p.bottoms, suffix: d },
        steps: [
          `⚠️ শর্ত (Criteria): Elongated Twill-এ L বিজোড় হলে বাদ যাওয়া কলামগুলো শেষে বসে (L×L); L জোড় হলে বাদ যাওয়াগুলো লাগে না।`,
          `ধাপ ১: বেস ${L}×${L} ${d}-Twill আঁকো।`,
          L % 2 === 1
            ? `ধাপ ২: ${L} বিজোড় হওয়ায় ১ ঘর বাদ দিয়ে (1, 3, 5...) নেওয়ার পর বাদ যাওয়াগুলো শেষে বসাও: ${formatOrderLabel(order)}।`
            : `ধাপ ২: ${L} জোড় হওয়ায় শুধু ১ ঘর বাদ দিয়ে (1, 3, 5...) বসালেই হবে: ${formatOrderLabel(order)} (রিপিট ${cols}×${L})।`
        ]
      };
    }
  });

  // 13b. Elongated / Steep Twill — Weft-way (p.47)
  window.registerFsdDesign({
    id: 'elongated-twill-weft',
    family: 'twill',
    name: 'Elongated Twill (Weft-way)',
    axisMode: 'normal',
    placeholder: 'যেমন: 4/3 বা 4/2',
    defaultFormula: '4/3',
    showDir: true,
    generate({ formulaText, dir }) {
      const p = H.parseFormula(formulaText || '4/3');
      if (!p) return { error: 'সঠিক ফর্মুলা দিন (যেমন: 4/3 বা 4/2)।' };
      const d = H.parseDirection(formulaText, dir || 'Z');
      const L = p.length;
      const base = H.buildBasicTwillGrid(p.seq, d, L, L);
      const order = [];
      for (let i = 0; i < L; i += 2) order.push(i);
      if (L % 2 === 1) {
        for (let i = 1; i < L; i += 2) order.push(i);
      }
      const rows = order.length;
      const grid = H.makeGrid(rows, L, null);
      const yLabels = {};
      order.forEach((srcR, r) => {
        yLabels[r] = String(srcR + 1);
        for (let c = 0; c < L; c++) grid[r][c] = base[srcR][c];
      });
      return {
        cols: L,
        rows,
        grid,
        axisMode: 'normal',
        customYLabels: yLabels,
        baseDesigns: [{ label: `Base Twill A (${L}×${L})`, cols: L, rows: L, grid: base }],
        title: `${p.tops.map((u, i) => `${u}/${p.bottoms[i]}`).join(' ')} Weft Elongated`,
        formulaInfo: { tops: p.tops, bottoms: p.bottoms, suffix: d },
        steps: [
          `⚠️ শর্ত (Criteria): Elongated Twill (Weft-way)-এ L বিজোড় হলে বাদ যাওয়া রো-গুলো ওপরে বসে (L×L); L জোড় হলে বাদ যাওয়াগুলো লাগে না।`,
          `ধাপ ১: বেস ${L}×${L} ${d}-Twill আঁকো।`,
          L % 2 === 1
            ? `ধাপ ২: ${L} বিজোড় হওয়ায় নিচ থেকে ১ রো বাদ দিয়ে নেওয়ার পর বাদ যাওয়াগুলো ওপরে বসাও: ${formatOrderLabel(order)}।`
            : `ধাপ ২: ${L} জোড় হওয়ায় শুধু ১ রো বাদ দিয়ে বসালেই হবে: ${formatOrderLabel(order)} (রিপিট ${L}×${rows})।`
        ]
      };
    }
  });

  // 14a. Combined Twill — Warp-way (p.48)
  window.registerFsdDesign({
    id: 'combined-twill-warp',
    family: 'twill',
    name: 'Combined Twill (Warp-way)',
    axisMode: 'normal',
    placeholder: 'যেমন: 2/2 বা 2/1',
    defaultFormula: '2/2',
    showSecondFormula: true,
    secondPlaceholder: 'যেমন: 3/1 বা 4/2',
    defaultSecondFormula: '3/1',
    showDir: true,
    generate({ formulaText, formula2Text, dir }) {
      const p1 = H.parseFormula(formulaText || '2/2');
      const p2 = H.parseFormula(formula2Text || '3/1');
      if (!p1 || !p2) return { error: 'দুটো সঠিক ফর্মুলা দিন (যেমন: 2/2 এবং 3/1)।' };
      const d = H.parseDirection(formulaText, dir || 'Z');
      const M = Math.min(20, H.lcm(p1.length, p2.length));
      const g1 = H.buildBasicTwillGrid(p1.seq, d, p1.length, p1.length);
      const g2 = H.buildBasicTwillGrid(p2.seq, d, p2.length, p2.length);
      const letters = 'abcdefghijklmnopqrstuvwxyz';
      const cols = M * 2;
      const grid = H.makeGrid(M, cols, null);
      const xLabels = {};
      for (let i = 0; i < M; i++) {
        const c1 = i % p1.length;
        const c2 = i % p2.length;
        xLabels[i * 2] = String(c1 + 1);
        xLabels[i * 2 + 1] = letters[c2] || `b${c2 + 1}`;
        for (let r = 0; r < M; r++) {
          grid[r][i * 2] = g1[r % p1.length][c1];
          grid[r][i * 2 + 1] = g2[r % p2.length][c2];
        }
      }
      const f1Label = p1.tops.map((u, i) => `${u}/${p1.bottoms[i]}`).join(' ');
      const f2Label = p2.tops.map((u, i) => `${u}/${p2.bottoms[i]}`).join(' ');
      return {
        cols,
        rows: M,
        grid,
        axisMode: 'normal',
        customXLabels: xLabels,
        baseDesigns: [
          {
            label: `Base A: ${f1Label} (${p1.length}×${p1.length})`,
            cols: p1.length,
            rows: p1.length,
            grid: g1,
            colLabels: Array.from({ length: p1.length }, (_, i) => String(i + 1))
          },
          {
            label: `Base B: ${f2Label} (${p2.length}×${p2.length})`,
            cols: p2.length,
            rows: p2.length,
            grid: g2,
            colLabels: Array.from({ length: p2.length }, (_, i) => letters[i] || `b${i + 1}`)
          }
        ],
        title: `Combined Warp (${f1Label} & ${f2Label})`,
        formulaInfo: { tops: f1Label, bottoms: f2Label, suffix: `(LCM=${M})` },
        steps: [
          `⚠️ শর্ত (Criteria): Combined Twill-এ দুটি আলাদা ফর্মুলা লাগে; রিপিট অসমান হলে লসাগু (LCM) = রো সংখ্যা এবং কলাম = ২×LCM।`,
          `ধাপ ১: Base A (${f1Label})-এর রিপিট ${p1.length} ও Base B (${f2Label})-এর রিপিট ${p2.length}। দুটো ডিজাইন একই সাথে শেষ হয়ে পুনরায় একসাথে শুরু হওয়ার জন্য লসাগু (LCM) নেওয়া হয়—এখানে LCM(${p1.length}, ${p2.length}) = ${M}।`,
          `ধাপ ২: Warp-way হওয়ায় রো সংখ্যা = ${M} এবং কলাম সংখ্যা = 2×${M} = ${cols}। তাই মোট রিপিট ${cols}×${M}।`,
          `ধাপ ৩: Base A-এর কলামগুলো (1..${p1.length}) ও Base B-এর কলামগুলো (a..${letters[p2.length - 1]}) ১টা পর ১টা বসাও: ${Object.values(xLabels).join(' ')}।`
        ]
      };
    }
  });

  // 14b. Combined Twill — Weft-way (p.49)
  window.registerFsdDesign({
    id: 'combined-twill-weft',
    family: 'twill',
    name: 'Combined Twill (Weft-way)',
    axisMode: 'normal',
    placeholder: 'যেমন: 2/2 বা 2/1',
    defaultFormula: '2/2',
    showSecondFormula: true,
    secondPlaceholder: 'যেমন: 3/1 বা 4/2',
    defaultSecondFormula: '3/1',
    showDir: true,
    generate({ formulaText, formula2Text, dir }) {
      const p1 = H.parseFormula(formulaText || '2/2');
      const p2 = H.parseFormula(formula2Text || '3/1');
      if (!p1 || !p2) return { error: 'দুটো সঠিক ফর্মুলা দিন (যেমন: 2/2 এবং 3/1)।' };
      const d = H.parseDirection(formulaText, dir || 'Z');
      const M = Math.min(20, H.lcm(p1.length, p2.length));
      const g1 = H.buildBasicTwillGrid(p1.seq, d, p1.length, p1.length);
      const g2 = H.buildBasicTwillGrid(p2.seq, d, p2.length, p2.length);
      const letters = 'abcdefghijklmnopqrstuvwxyz';
      const rows = M * 2;
      const grid = H.makeGrid(rows, M, null);
      const yLabels = {};
      for (let i = 0; i < M; i++) {
        const r1 = i % p1.length;
        const r2 = i % p2.length;
        yLabels[i * 2] = String(r1 + 1);
        yLabels[i * 2 + 1] = letters[r2] || `b${r2 + 1}`;
        for (let c = 0; c < M; c++) {
          grid[i * 2][c] = g1[r1][c % p1.length];
          grid[i * 2 + 1][c] = g2[r2][c % p2.length];
        }
      }
      const f1Label = p1.tops.map((u, i) => `${u}/${p1.bottoms[i]}`).join(' ');
      const f2Label = p2.tops.map((u, i) => `${u}/${p2.bottoms[i]}`).join(' ');
      return {
        cols: M,
        rows,
        grid,
        axisMode: 'normal',
        customYLabels: yLabels,
        baseDesigns: [
          {
            label: `Base A: ${f1Label} (${p1.length}×${p1.length})`,
            cols: p1.length,
            rows: p1.length,
            grid: g1,
            rowLabels: Array.from({ length: p1.length }, (_, i) => String(i + 1))
          },
          {
            label: `Base B: ${f2Label} (${p2.length}×${p2.length})`,
            cols: p2.length,
            rows: p2.length,
            grid: g2,
            rowLabels: Array.from({ length: p2.length }, (_, i) => letters[i] || `b${i + 1}`)
          }
        ],
        title: `Combined Weft (${f1Label} & ${f2Label})`,
        formulaInfo: { tops: f1Label, bottoms: f2Label, suffix: `(LCM=${M})` },
        steps: [
          `⚠️ শর্ত (Criteria): Combined Twill (Weft-way)-এ দুটি ফর্মুলা লাগে; কলাম = LCM এবং রো = ২×LCM।`,
          `ধাপ ১: Base A (${f1Label})-এর রিপিট ${p1.length} ও Base B (${f2Label})-এর রিপিট ${p2.length}। দুটো ডিজাইন একই সাথে শেষ হয়ে পুনরায় একসাথে শুরু হওয়ার জন্য লসাগু (LCM) নেওয়া হয়—এখানে LCM(${p1.length}, ${p2.length}) = ${M}।`,
          `ধাপ ২: Weft-way হওয়ায় কলাম সংখ্যা = ${M} এবং রো সংখ্যা = 2×${M} = ${rows}। তাই মোট রিপিট ${M}×${rows}।`,
          `ধাপ ৩: Base A-এর রো-গুলো (1..${p1.length}) ও Base B-এর রো-গুলো (a..${letters[p2.length - 1]}) নিচ থেকে ১টা পর ১টা বসাও: ${Object.values(yLabels).join(' ')}।`
        ]
      };
    }
  });

  // 15a. Single Shaded Twill (p.50)
  window.registerFsdDesign({
    id: 'shaded-twill-single',
    family: 'twill',
    name: 'Single Shaded Twill',
    axisMode: 'normal',
    placeholder: 'যেমন: 4/1 3/2 2/3 1/4',
    defaultFormula: '4/1 3/2 2/3 1/4',
    showDir: true,
    generate({ formulaText, dir }) {
      const p = H.parseFormula(formulaText || '4/1 3/2 2/3 1/4');
      if (!p) return { error: 'যেমন: 4/1 3/2 2/3 1/4 দিন।' };
      const d = H.parseDirection(formulaText, dir || 'Z');
      const L = p.length;
      return {
        cols: L,
        rows: L,
        grid: H.buildBasicTwillGrid(p.seq, d, L, L),
        axisMode: 'normal',
        title: `Single Shaded Twill ${L}×${L}`,
        formulaInfo: { tops: p.tops, bottoms: p.bottoms, suffix: d },
        steps: [
          '⚠️ শর্ত (Criteria): Single Shaded Twill-এ Warp Up ক্রমান্বয়ে কমে (বা বাড়ে) ও মোট রিপিট = ফর্মুলার সব সংখ্যার যোগফল।',
          `ধাপ ১: ফর্মুলাটি হলো Multiple Twill (${p.tops.map((u, i) => `${u}/${p.bottoms[i]}`).join(' ')}), মোট রিপিট = ${L}×${L}।`,
          'ধাপ ২: ক্রমান্বয়ে Warp Up কমতে থাকে এবং Warp Down বাড়তে থাকে।',
          `ধাপ ৩: # এর পাশের ১ নম্বর কলামে নিচ থেকে ফর্মুলা বসিয়ে ${d}-Twill নিয়মে প্রতি কলামে ১ ঘর ${d === 'Z' ? 'ওপরে' : 'নিচে'} সরাও।`
        ]
      };
    }
  });

  // 15b. Double Shaded Twill (p.51)
  window.registerFsdDesign({
    id: 'shaded-twill-double',
    family: 'twill',
    name: 'Double Shaded Twill',
    axisMode: 'normal',
    placeholder: 'যেমন: 1/4 2/3 3/2 4/1 4/2 3/3 2/4',
    defaultFormula: '1/4 2/3 3/2 4/1 4/2 3/3 2/4',
    showDir: true,
    generate({ formulaText, dir }) {
      const p = H.parseFormula(formulaText || '1/4 2/3 3/2 4/1 4/2 3/3 2/4');
      if (!p) return { error: 'যেমন: 1/4 2/3 3/2 4/1 4/2 3/3 2/4 দিন।' };
      const d = H.parseDirection(formulaText, dir || 'Z');
      const L = p.length;
      return {
        cols: L,
        rows: L,
        grid: H.buildBasicTwillGrid(p.seq, d, L, L),
        axisMode: 'normal',
        title: `Double Shaded Twill ${L}×${L}`,
        formulaInfo: { tops: p.tops, bottoms: p.bottoms, suffix: d },
        steps: [
          '⚠️ শর্ত (Criteria): Double Shaded Twill-এ Warp Up প্রথমে ক্রমান্বয়ে বাড়ে ও পরে কমে; মোট রিপিট = সব সংখ্যার যোগফল।',
          `ধাপ ১: Double Shaded ফর্মুলার মোট রিপিট = ${L}×${L}।`,
          'ধাপ ২: প্রথমে Warp Up ধীরে ধীরে বাড়ে, তারপর আবার ধীরে ধীরে কমে।',
          `ধাপ ৩: ${d}-Twill নিয়মে পুরো ${L}×${L} গ্রিড ভরো।`
        ]
      };
    }
  });
})();
