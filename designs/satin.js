// Satin & Sateen Weave & Derivatives (Part-A pages 52–60)
// Regular Warp Satin, Regular Weft Sateen, Irregular Warp Satin (4x4, 6x6), Irregular Weft Sateen (4x4, 6x6)

(function () {
  const H = window.FSD_DESIGN_HELPERS;

  H.getValidMoveNumbers = function (repeatSize) {
    const n = parseInt(repeatSize, 10);
    if (isNaN(n) || n < 5) return [];
    const valid = [];
    for (let m = 2; m <= n - 2; m++) {
      if (H.gcd(m, n) === 1) valid.push(m);
    }
    return valid;
  };

  // Fixed PDF p.59–60 orders for Irregular Satin/Sateen (0-indexed row per column)
  const IRREGULAR_WARP_ORDERS = {
    4: [0, 2, 1, 3],           // (1,1), (2,3), (3,2), (4,4)
    6: [0, 2, 3, 1, 5, 4]      // (1,1), (2,3), (3,4), (4,2), (5,6), (6,5)
  };
  const IRREGULAR_WEFT_ORDERS = {
    4: [0, 2, 1, 3],           // (1,1), (2,3), (3,2), (4,4)
    6: [0, 2, 4, 1, 5, 3]      // (1,1), (2,3), (3,5), (4,2), (5,6), (6,4)
  };

  // Helper: place binding points starting at (col=0, row=0), moving right by m, up by 1
  function buildRegularSatinPoints(n, m) {
    const points = [];
    for (let r = 0; r < n; r++) {
      const c = (r * m) % n;
      points.push({ r, c });
    }
    return points;
  }

  // 1. Regular Warp Satin (p.57)
  window.registerFsdDesign({
    id: 'regular-warp-satin',
    family: 'satin',
    name: 'Regular Warp Satin',
    axisMode: 'normal',
    placeholder: 'যেমন: 4/1 (2) বা 6/1 (5)',
    defaultFormula: '4/1 (2)',
    showMove: true,
    generate({ formulaText, moveNo }) {
      const p = H.parseFormula(formulaText || '4/1 (2)');
      const n = p ? p.length : 5;
      if (n < 5 || n === 6) {
        return { error: `রিপিট ${n}×${n}-এ কোনো ভ্যালিড মুভ নাম্বার নেই! ৪×৪ এবং ৬×৬-এর জন্য Irregular Warp Satin ব্যবহার করুন।` };
      }
      const valid = H.getValidMoveNumbers(n);
      const parsedMove = (moveNo !== null && moveNo !== undefined && !isNaN(moveNo)) ? moveNo : H.parseMoveSpec(formulaText);
      if (parsedMove !== null && parsedMove !== undefined && !isNaN(parsedMove) && !valid.includes(parsedMove)) {
        return { error: `রিপিট ${n}×${n}-এর জন্য Move No. ${parsedMove} ভ্যালিড নয়! ভ্যালিড Move No.: ${valid.join(', ')}।` };
      }
      const m = (parsedMove && valid.includes(parsedMove)) ? parsedMove : valid[0];
      const grid = H.makeGrid(n, n, 'ink');
      const pts = buildRegularSatinPoints(n, m);
      pts.forEach(({ r, c }) => { grid[r][c] = null; });
      const coordText = pts.map(({ r, c }) => `(${c + 1},${r + 1})`).join(', ');
      return {
        cols: n,
        rows: n,
        grid,
        axisMode: 'normal',
        title: `${n - 1}/1 (${m}) Regular Warp Satin`,
        formulaInfo: { tops: String(n - 1), bottoms: '1', suffix: `(${m})` },
        steps: [
          `⚠️ শর্ত (Criteria): Regular Warp Satin-এ রিপিট N ≥ 5 এবং N ≠ 6 হতে হবে। Move No. অবশ্যই 2 ≤ m ≤ N-2 এবং N-এর সাথে সহমৌলিক (gcd = 1) হবে। (ভ্যালিড: ${valid.join(', ')})`,
          `ধাপ ১: রিপিট সাইজ ${n}×${n}, নির্বাচিত m = ${m}।`,
          'ধাপ ২: প্রথমে একদম নিচের-বামের ঘর (1,1) ফাঁকা (Down) রাখো।',
          `ধাপ ৩: ওই রো বরাবর ডানে ${m} ঘর গুনে গিয়ে ঠিক তার ওপরের ঘরে ফাঁকা দাও (ডানে শেষ হলে বাম থেকে আবার গুনবে)।`,
          `ধাপ ৪: ফাঁকা ঘরগুলো হলো: ${coordText}।`,
          'ধাপ ৫: শেষে বাকি সব ঘরে × (Warp Up) বসিয়ে দাও।'
        ]
      };
    }
  });

  // 2. Regular Weft Sateen (p.58)
  window.registerFsdDesign({
    id: 'regular-weft-sateen',
    family: 'satin',
    name: 'Regular Weft Sateen',
    axisMode: 'normal',
    placeholder: 'যেমন: 1/4 (3) বা 1/7 (3)',
    defaultFormula: '1/4 (3)',
    showMove: true,
    generate({ formulaText, moveNo }) {
      const p = H.parseFormula(formulaText || '1/4 (3)');
      const n = p ? p.length : 5;
      if (n < 5 || n === 6) {
        return { error: `রিপিট ${n}×${n}-এ কোনো ভ্যালিড মুভ নাম্বার নেই! ৪×৪ এবং ৬×৬-এর জন্য Irregular Weft Sateen ব্যবহার করুন।` };
      }
      const valid = H.getValidMoveNumbers(n);
      const parsedMove = (moveNo !== null && moveNo !== undefined && !isNaN(moveNo)) ? moveNo : H.parseMoveSpec(formulaText);
      if (parsedMove !== null && parsedMove !== undefined && !isNaN(parsedMove) && !valid.includes(parsedMove)) {
        return { error: `রিপিট ${n}×${n}-এর জন্য Move No. ${parsedMove} ভ্যালিড নয়! ভ্যালিড Move No.: ${valid.join(', ')}।` };
      }
      const m = (parsedMove && valid.includes(parsedMove)) ? parsedMove : valid[0];
      const grid = H.makeGrid(n, n, null);
      const pts = buildRegularSatinPoints(n, m);
      pts.forEach(({ r, c }) => { grid[r][c] = 'ink'; });
      const coordText = pts.map(({ r, c }) => `(${c + 1},${r + 1})`).join(', ');
      return {
        cols: n,
        rows: n,
        grid,
        axisMode: 'normal',
        title: `1/${n - 1} (${m}) Regular Weft Sateen`,
        formulaInfo: { tops: '1', bottoms: String(n - 1), suffix: `(${m})` },
        steps: [
          `⚠️ শর্ত (Criteria): Regular Weft Sateen-এ রিপিট N ≥ 5 এবং N ≠ 6 হতে হবে। Move No. অবশ্যই 2 ≤ m ≤ N-2 এবং gcd(m,N) = 1 হতে হবে। (ভ্যালিড: ${valid.join(', ')})`,
          `ধাপ ১: রিপিট সাইজ ${n}×${n}, নির্বাচিত m = ${m}।`,
          'ধাপ ২: প্রথমে একদম নিচের-বামের ঘর (1,1)-এ × (Up) দাও।',
          `ধাপ ৩: ওই রো বরাবর ডানে ${m} ঘর গুনে গিয়ে ঠিক তার ওপরের ঘরে × দাও (ডানে শেষ হলে বাম থেকে আবার গুনবে)।`,
          `ধাপ ৪: × ঘরগুলো হলো: ${coordText}। বাকি সব ঘর ফাঁকা (Down) থাকবে।`
        ]
      };
    }
  });

  // 3. Irregular Warp Satin (p.59 — 4x4 & 6x6)
  window.registerFsdDesign({
    id: 'irregular-warp-satin',
    family: 'satin',
    name: 'Irregular Warp Satin',
    axisMode: 'normal',
    placeholder: '3/1 (4×4) বা 5/1 (6×6)',
    defaultFormula: '3/1',
    generate({ formulaText }) {
      const p = H.parseFormula(formulaText || '3/1');
      const n = (p && p.length === 6) ? 6 : 4;
      const order = IRREGULAR_WARP_ORDERS[n];
      const grid = H.makeGrid(n, n, 'ink');
      order.forEach((r, c) => { grid[r][c] = null; });
      const coordText = order.map((r, c) => `(${c + 1},${r + 1})`).join(', ');
      return {
        cols: n,
        rows: n,
        grid,
        axisMode: 'normal',
        title: `${n - 1}/1 Irregular Warp Satin`,
        formulaInfo: { tops: String(n - 1), bottoms: '1' },
        steps: [
          `⚠️ শর্ত (Criteria): ৪×৪ এবং ৬×৬ সাইজের কোনো ভ্যালিড Move No. নেই, তাই শুধু এ দুটিতেই Irregular Warp Satin হয়।`,
          `ধাপ ১: প্রতি কলামে আলাদা আলাদা ১টি করে ঘর ফাঁকা (Down) রাখো: ${coordText}।`,
          'ধাপ ২: বাকি সব ঘরে × (Warp Up) বসিয়ে দাও।'
        ]
      };
    }
  });

  // 4. Irregular Weft Sateen (p.60 — 4x4 & 6x6)
  window.registerFsdDesign({
    id: 'irregular-weft-sateen',
    family: 'satin',
    name: 'Irregular Weft Sateen',
    axisMode: 'normal',
    placeholder: '1/3 (4×4) বা 1/5 (6×6)',
    defaultFormula: '1/3',
    generate({ formulaText }) {
      const p = H.parseFormula(formulaText || '1/3');
      const n = (p && p.length === 6) ? 6 : 4;
      const order = IRREGULAR_WEFT_ORDERS[n];
      const grid = H.makeGrid(n, n, null);
      order.forEach((r, c) => { grid[r][c] = 'ink'; });
      const coordText = order.map((r, c) => `(${c + 1},${r + 1})`).join(', ');
      return {
        cols: n,
        rows: n,
        grid,
        axisMode: 'normal',
        title: `1/${n - 1} Irregular Weft Sateen`,
        formulaInfo: { tops: '1', bottoms: String(n - 1) },
        steps: [
          `⚠️ শর্ত (Criteria): ৪×৪ এবং ৬×৬ সাইজের কোনো ভ্যালিড Move No. নেই, তাই শুধু এ দুটিতেই Irregular Weft Sateen হয়।`,
          `ধাপ ১: প্রতি কলামে আলাদা আলাদা ১টি করে ঘরে × (Up) দাও: ${coordText}।`,
          'ধাপ ২: বাকি সব ঘর ফাঁকা (Down) থাকবে।'
        ]
      };
    }
  });
})();
