// Plain Weave & Derivatives (Part-A pages 18–27)
// Includes: Plain, Regular/Irregular Warp Rib, Regular/Irregular Weft Rib,
// Regular Matt, Irregular Matt, Stitch Matt (odd x only), Fancy Matt (even=X, odd=+)

(function () {
  const H = window.FSD_DESIGN_HELPERS;

  function makePlainGrid(cols, rows) {
    const grid = H.makeGrid(rows, cols, null);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        grid[r][c] = (r + c) % 2 === 0 ? 'ink' : null;
      }
    }
    return grid;
  }

  // 1. Plain Weave (1/1)
  window.registerFsdDesign({
    id: 'plain',
    family: 'plain',
    name: 'Plain Weave',
    axisMode: 'normal',
    placeholder: '1/1',
    defaultFormula: '1/1',
    defaultRepeat: [2, 2],
    generate({ cols, rows, customSize }) {
      const C = customSize ? cols : 2;
      const R = customSize ? rows : 2;
      return {
        cols: C,
        rows: R,
        grid: makePlainGrid(C, R),
        axisMode: 'normal',
        title: `1/1 Plain ${C}×${R}`,
        formulaInfo: { tops: '1', bottoms: '1', suffix: 'Plain' },
        steps: [
          '⚠️ শর্ত (Criteria): Plain Weave-এর মিনিমাম রিপিট সাইজ ২×২ (১ আপ / ১ ডাউন)। বড় গ্রিডে জোড় সাইজ নেওয়া ভালো।',
          'ধাপ ১: রিপিট সাইজ ২×২ (বা প্রয়োজনমতো গুণিতক) নাও।',
          'ধাপ ২: # এর পাশের ১ নম্বর কলামে নিচ থেকে ১ ঘর × (Warp Up), পরের ১ ঘর ফাঁকা (Warp Down) দাও।',
          'ধাপ ৩: ২ নম্বর কলামে ঠিক উল্টো — ১ ঘর ফাঁকা, পরের ১ ঘর × দাও।',
          'ধাপ ৪: বড় গ্রিড হলে এই ২×২ প্যাটার্নটি বারবার বসাও।'
        ]
      };
    }
  });

  // 2. Regular Warp Rib
  window.registerFsdDesign({
    id: 'regular-warp-rib',
    family: 'plain',
    name: 'Regular Warp Rib',
    axisMode: 'normal',
    placeholder: 'যেমন: 2/2 বা 3/3',
    defaultFormula: '2/2',
    defaultRepeat: [2, 4],
    generate({ formulaText }) {
      const p = H.parseFormula(formulaText || '2/2');
      if (!p || p.pairs.length !== 1) return { error: 'Regular Warp Rib-এর জন্য x/x ফর্মুলা দিন (যেমন: 2/2, 3/3)।' };
      const { up, down } = p.pairs[0];
      if (up !== down || up < 2) return { error: 'Regular Warp Rib-এ ওপর-নিচ সমান হতে হবে (যেমন: 2/2, 3/3, 4/4)।' };
      const rows = up + down;
      const cols = 2;
      const grid = H.makeGrid(rows, cols, null);
      for (let r = 0; r < rows; r++) {
        const isUp = r < up;
        grid[r][0] = isUp ? 'ink' : null;
        grid[r][1] = isUp ? null : 'ink';
      }
      return {
        cols,
        rows,
        grid,
        axisMode: 'normal',
        title: `${up}/${down} Regular Warp Rib`,
        formulaInfo: { tops: String(up), bottoms: String(down) },
        steps: [
          '⚠️ শর্ত (Criteria): Regular Warp Rib-এ কলাম সবসময় ২টি এবং আপ-ডাউন সমান (x = y, মিনিমাম 2/2) হতে হবে।',
          `ধাপ ১: রো সংখ্যা = ${up} + ${down} = ${rows}। তাই রিপিট সাইজ ২×${rows}।`,
          `ধাপ ২: ১ নম্বর কলামে নিচ থেকে প্রথম ${up}টি ঘরে × (Up) এবং পরের ${down}টি ঘর ফাঁকা (Down) রাখো।`,
          `ধাপ ৩: ২ নম্বর কলামে ঠিক উল্টো — প্রথম ${up}টি ঘর ফাঁকা এবং পরের ${down}টি ঘরে × দাও।`
        ]
      };
    }
  });

  // 3. Irregular Warp Rib
  window.registerFsdDesign({
    id: 'irregular-warp-rib',
    family: 'plain',
    name: 'Irregular Warp Rib',
    axisMode: 'normal',
    placeholder: 'যেমন: 3/2 বা 4/1',
    defaultFormula: '3/2',
    defaultRepeat: [2, 5],
    generate({ formulaText }) {
      const p = H.parseFormula(formulaText || '3/2');
      if (!p || p.pairs.length !== 1) return { error: 'Irregular Warp Rib-এর জন্য x/y ফর্মুলা দিন (যেমন: 3/2, 4/1)।' };
      const { up, down } = p.pairs[0];
      if (up < 1 || down < 1) return { error: 'সঠিক x/y ফর্মুলা দিন (যেমন: 3/2)।' };
      const rows = up + down;
      const cols = 2;
      const grid = H.makeGrid(rows, cols, null);
      for (let r = 0; r < rows; r++) {
        const isUp = r < up;
        grid[r][0] = isUp ? 'ink' : null;
        grid[r][1] = isUp ? null : 'ink';
      }
      return {
        cols,
        rows,
        grid,
        axisMode: 'normal',
        title: `${up}/${down} Irregular Warp Rib`,
        formulaInfo: { tops: String(up), bottoms: String(down) },
        steps: [
          '⚠️ শর্ত (Criteria): Irregular Warp Rib-এ কলাম সবসময় ২টি এবং আপ-ডাউন অসমান (x ≠ y, যেমন 3/2, 4/1) হয়।',
          `ধাপ ১: রো সংখ্যা = ${up} + ${down} = ${rows}। তাই রিপিট সাইজ ২×${rows}।`,
          `ধাপ ২: ১ নম্বর কলামে নিচ থেকে প্রথম ${up}টি ঘরে × (Up) এবং বাকি ${down}টি ঘর ফাঁকা (Down) রাখো।`,
          `ধাপ ৩: ২ নম্বর কলামে ঠিক উল্টো — প্রথম ${up}টি ঘর ফাঁকা এবং বাকি ${down}টি ঘরে × দাও।`
        ]
      };
    }
  });

  // 4. Regular Weft Rib
  window.registerFsdDesign({
    id: 'regular-weft-rib',
    family: 'plain',
    name: 'Regular Weft Rib',
    axisMode: 'normal',
    placeholder: 'যেমন: 1/1 (2) বা 1/1 (3)',
    defaultFormula: '1/1 (2)',
    defaultRepeat: [4, 2],
    generate({ formulaText }) {
      const grp = H.parseGroupSpec(formulaText || '1/1 (2)');
      const g = grp && grp.length >= 1 ? grp[0] : 2;
      if (g < 2 || g > 20) return { error: 'Regular Weft Rib-এর জন্য যেমন 1/1 (2) বা 1/1 (3) দিন।' };
      const cols = g * 2;
      const rows = 2;
      const grid = H.makeGrid(rows, cols, null);
      for (let c = 0; c < cols; c++) {
        const isUp = c < g;
        grid[0][c] = isUp ? 'ink' : null;
        grid[1][c] = isUp ? null : 'ink';
      }
      return {
        cols,
        rows,
        grid,
        axisMode: 'normal',
        title: `1/1 (${g}) Regular Weft Rib`,
        formulaInfo: { tops: '1', bottoms: '1', suffix: `(${g})` },
        steps: [
          '⚠️ শর্ত (Criteria): Regular Weft Rib-এ রো সবসময় ২টি, ফর্মুলা সবসময় 1/1 এবং গ্রুপ সাইজ সমান (g ≥ 2) হবে।',
          `ধাপ ১: কলাম সংখ্যা = (1+1) × ${g} = ${cols}। রিপিট সাইজ ${cols}×2।`,
          `ধাপ ২: ১ নম্বর (নিচের) রো-তে প্রথম ${g}টি ঘরে × (Up) এবং পরের ${g}টি ঘর ফাঁকা রাখো।`,
          `ধাপ ৩: ২ নম্বর (ওপরের) রো-তে ঠিক উল্টো — প্রথম ${g}টি ঘর ফাঁকা এবং পরের ${g}টি ঘরে × দাও।`
        ]
      };
    }
  });

  // 5. Irregular Weft Rib
  window.registerFsdDesign({
    id: 'irregular-weft-rib',
    family: 'plain',
    name: 'Irregular Weft Rib',
    axisMode: 'normal',
    placeholder: 'যেমন: 1/1 (2+1) বা 1/1 (3+1)',
    defaultFormula: '1/1 (2+1)',
    defaultRepeat: [3, 2],
    generate({ formulaText }) {
      const grp = H.parseGroupSpec(formulaText || '1/1 (2+1)');
      if (!grp || grp.length < 2) return { error: 'Irregular Weft Rib-এর জন্য যেমন 1/1 (2+1) বা 1/1 (3+1) দিন।' };
      const a = grp[0];
      const b = grp[1];
      const cols = a + b;
      const rows = 2;
      const grid = H.makeGrid(rows, cols, null);
      for (let c = 0; c < cols; c++) {
        const isUp = c < a;
        grid[0][c] = isUp ? 'ink' : null;
        grid[1][c] = isUp ? null : 'ink';
      }
      return {
        cols,
        rows,
        grid,
        axisMode: 'normal',
        title: `1/1 (${a}+${b}) Irregular Weft Rib`,
        formulaInfo: { tops: '1', bottoms: '1', suffix: `(${a}+${b})` },
        steps: [
          '⚠️ শর্ত (Criteria): Irregular Weft Rib-এ রো সবসময় ২টি, ফর্মুলা 1/1 এবং গ্রুপ সাইজ অসমান (a ≠ b, যেমন 2+1) হবে।',
          `ধাপ ১: কলাম সংখ্যা = ${a} + ${b} = ${cols}। রিপিট সাইজ ${cols}×2।`,
          `ধাপ ২: ১ নম্বর রো-তে প্রথম ${a}টি ঘরে × এবং পরের ${b}টি ঘর ফাঁকা রাখো।`,
          `ধাপ ৩: ২ নম্বর রো-তে ঠিক উল্টো — প্রথম ${a}টি ঘর ফাঁকা এবং পরের ${b}টি ঘরে × দাও।`
        ]
      };
    }
  });

  // 6. Regular Matt / Hopsack / Basket (min 4x4, square, 4-part split)
  window.registerFsdDesign({
    id: 'regular-matt',
    family: 'plain',
    name: 'Regular Matt (Hopsack)',
    axisMode: 'quarters',
    placeholder: 'যেমন: 2/2 (2) বা 3/3 (3)',
    defaultFormula: '2/2 (2)',
    defaultRepeat: [4, 4],
    generate({ formulaText }) {
      const p = H.parseFormula(formulaText || '2/2 (2)');
      if (!p || p.pairs.length !== 1) return { error: 'Regular Matt-এর জন্য x/x (x) ফর্মুলা দিন (যেমন: 2/2 (2), 4/4 (4))।' };
      const { up, down } = p.pairs[0];
      if (up !== down || up < 2) {
        return { error: 'Regular Matt-এ আপ-ডাউন সমান হতে হবে এবং মিনিমাম 2/2 (2) অর্থাৎ ৪×৪ লাগবে।' };
      }
      const x = up;
      const n = x * 2;
      const grid = H.makeGrid(n, n, null);
      for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {
          const inBL = r < x && c < x;
          const inTR = r >= x && c >= x;
          grid[r][c] = (inBL || inTR) ? 'ink' : null;
        }
      }
      return {
        cols: n,
        rows: n,
        grid,
        axisMode: 'quarters',
        title: `${x}/${x} (${x}) Regular Matt`,
        formulaInfo: { tops: String(x), bottoms: String(x), suffix: `(${x})` },
        steps: [
          '⚠️ শর্ত (Criteria): Regular Matt অবশ্যই স্কয়ার ও সমান (x/x) হতে হবে এবং মিনিমাম রিপিট সাইজ ৪×৪ (2/2)।',
          `ধাপ ১: x = ${x} হলে রিপিট সাইজ = ${n}×${n}।`,
          `ধাপ ২: পুরো ${n}×${n} গ্রিডকে সমান ৪ ভাগে (${x}×${x} করে) ভাগ করো।`,
          `ধাপ ৩: নিচে-বামের (${x}×${x}) এবং ওপরে-ডানের (${x}×${x}) কোণাকুণি দুটি ভাগে সব ঘরে × (Warp Up) দাও।`,
          'ধাপ ৪: বাকি দুটি ভাগ (ওপরে-বাম এবং নিচে-ডান) সম্পূর্ণ ফাঁকা (Warp Down) রাখো।'
        ]
      };
    }
  });

  // 7. Irregular Matt (min 3x3, e.g. 3/1 (3+1), 3/2 (3+2), 3/2 (4+2) -> 6x5)
  window.registerFsdDesign({
    id: 'irregular-matt',
    family: 'plain',
    name: 'Irregular Matt',
    axisMode: 'normal',
    placeholder: 'যেমন: 3/1 (3+1) বা 3/2 (4+2)',
    defaultFormula: '3/1 (3+1)',
    defaultRepeat: [4, 4],
    generate({ formulaText }) {
      const text = formulaText || '3/1 (3+1)';
      const p = H.parseFormula(text);
      if (!p || p.pairs.length !== 1) return { error: 'Irregular Matt-এর জন্য x/y (a+b) ফর্মুলা দিন (যেমন: 3/1 (3+1) বা 3/2 (3+2))।' };
      const { up, down } = p.pairs[0];
      const parenMatch = H.bnToEnDigits(text).match(/\(([^)]+)\)/);
      const grp = parenMatch ? H.parseGroupSpec(parenMatch[1]) : [up, down];
      const a = grp[0] || up;
      const b = grp[1] || down;
      const cols = a + b;
      const rows = up + down;
      if (cols < 3 || rows < 3) {
        return { error: 'Irregular Matt-এর মিনিমাম রিপিট সাইজ ৩×৩ (যেমন: 2/1 (2+1))।' };
      }
      const grid = H.makeGrid(rows, cols, null);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const inBL = r < up && c < a;
          const inTR = r >= up && c >= a;
          grid[r][c] = (inBL || inTR) ? 'ink' : null;
        }
      }
      return {
        cols,
        rows,
        grid,
        axisMode: 'normal',
        title: `${up}/${down} (${a}+${b}) Irregular Matt`,
        formulaInfo: { tops: String(up), bottoms: String(down), suffix: `(${a}+${b})` },
        steps: [
          '⚠️ শর্ত (Criteria): Irregular Matt-এ আপ-ডাউন অসমান হবে এবং মিনিমাম রিপিট সাইজ ৩×৩ (যেমন 2/1 (2+1))।',
          `ধাপ ১: ফর্মুলা ${up}/${down} (${a}+${b}) অনুযায়ী কলাম = ${a}+${b} = ${cols} এবং রো = ${up}+${down} = ${rows}। রিপিট সাইজ ${cols}×${rows}।`,
          `ধাপ ২: নিচে-বামের অংশে প্রথম ${a}টি কলাম ও নিচ থেকে ${up}টি রো-তে সব ঘরে × দাও।`,
          `ধাপ ৩: ওপরে-ডানের অংশে বাকি ${b}টি কলাম ও ওপরের ${down}টি রো-তে সব ঘরে × দাও।`,
          'ধাপ ৪: বাকি দুটি অংশ সম্পূর্ণ ফাঁকা রাখো।'
        ]
      };
    }
  });

  // 8. Stitch Matt (ODD x ONLY, min 3/3 (3) = 6x6)
  window.registerFsdDesign({
    id: 'stitch-matt',
    family: 'plain',
    name: 'Stitch Matt',
    axisMode: 'quarters',
    placeholder: 'বিজোড় যেমন: 3/3 (3) বা 5/5 (5)',
    defaultFormula: '5/5 (5)',
    defaultRepeat: [10, 10],
    generate({ formulaText }) {
      const p = H.parseFormula(formulaText || '5/5 (5)');
      if (!p || p.pairs.length !== 1) return { error: 'Stitch Matt-এর জন্য x/x (x) ফর্মুলা দিন (যেমন: 3/3 (3), 5/5 (5))।' };
      const { up, down } = p.pairs[0];
      if (up !== down || up < 3 || up % 2 === 0) {
        return { error: 'Stitch Matt-এ ফর্মুলার সংখ্যা অবশ্যই বিজোড় ও সমান হতে হবে এবং মিনিমাম 3/3 (3) অর্থাৎ ৬×৬ লাগবে।' };
      }
      const x = up;
      const n = x * 2;
      const mid = Math.floor(x / 2);
      const grid = H.makeGrid(n, n, null);
      for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {
          const inBL = r < x && c < x;
          const inTR = r >= x && c >= x;
          let isUp = inBL || inTR;
          // Flip exact center cell of each x*x quadrant
          const localR = r % x;
          const localC = c % x;
          if (localR === mid && localC === mid) isUp = !isUp;
          grid[r][c] = isUp ? 'ink' : null;
        }
      }
      return {
        cols: n,
        rows: n,
        grid,
        axisMode: 'quarters',
        title: `${x}/${x} (${x}) Stitch Matt`,
        formulaInfo: { tops: String(x), bottoms: String(x), suffix: `(${x})` },
        steps: [
          '⚠️ শর্ত (Criteria): Stitch Matt-এ ফর্মুলা অবশ্যই বিজোড় ও সমান (x = 3, 5, 7...) হতে হবে এবং মিনিমাম রিপিট সাইজ ৬×৬ (3/3)। জোড় সংখ্যা বা 4/5 দিয়ে হবে না।',
          `ধাপ ১: x = ${x} হলে রিপিট সাইজ = ${n}×${n}।`,
          `ধাপ ২: প্রথমে ${x}/${x} (${x}) Regular Matt বসাও (নিচে-বাম ও ওপরে-ডান ভাগ ×, বাকি ২ ভাগ ফাঁকা)।`,
          `ধাপ ৩: প্রতিটি ${x}×${x} ভাগের ঠিক মাঝের ঘর (${mid + 1} নম্বর) উল্টে দাও: × থাকলে ফাঁকা করো, ফাঁকা থাকলে × দাও।`,
          `ধাপ ৪: অর্থাৎ (${mid + 1},${mid + 1}) ও (${x + mid + 1},${x + mid + 1}) ফাঁকা, এবং (${mid + 1},${x + mid + 1}) ও (${x + mid + 1},${mid + 1}) ঘরে × বসবে।`
        ]
      };
    }
  });

  // 9. Fancy Matt (Regular Matt only: even x -> X shape, odd x -> + shape)
  window.registerFsdDesign({
    id: 'fancy-matt',
    family: 'plain',
    name: 'Fancy Matt',
    axisMode: 'quarters',
    placeholder: 'যেমন: 4/4 (4) বা 5/5 (5)',
    defaultFormula: '5/5 (5)',
    defaultRepeat: [10, 10],
    generate({ formulaText }) {
      const p = H.parseFormula(formulaText || '5/5 (5)');
      if (!p || p.pairs.length !== 1) return { error: 'Fancy Matt-এর জন্য Regular Matt ফর্মুলা x/x (x) দিন (যেমন: 4/4 (4), 5/5 (5))।' };
      const { up, down } = p.pairs[0];
      if (up !== down || up < 3) {
        return { error: 'Fancy Matt-এ শুধু Regular Matt (সমান আপ-ডাউন, মিনিমাম 3/3) চলে; ইরেগুলার দিয়ে হবে না।' };
      }
      const x = up;
      const n = x * 2;
      const isEven = x % 2 === 0;
      const mid = Math.floor(x / 2);
      const grid = H.makeGrid(n, n, null);

      for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {
          const isBaseQuad = (r < x && c < x) || (r >= x && c >= x);
          const lr = r % x;
          const lc = c % x;
          // Even -> X shape on diagonals; Odd -> + shape on center row & col
          const onPattern = isEven
            ? (lr === lc || lr + lc === x - 1)
            : (lr === mid || lc === mid);
          const isUp = isBaseQuad ? onPattern : !onPattern;
          grid[r][c] = isUp ? 'ink' : null;
        }
      }

      const shapeName = isEven ? '× (ক্রস)' : '+ (যোগ)';
      return {
        cols: n,
        rows: n,
        grid,
        axisMode: 'quarters',
        title: `${x}/${x} (${x}) Fancy Matt`,
        formulaInfo: { tops: String(x), bottoms: String(x), suffix: `(${x})` },
        steps: [
          '⚠️ শর্ত (Criteria): Fancy Matt-এ অবশ্যই Regular Matt (x/x সমান, মিনিমাম 3/3) নিতে হবে — ইরেগুলার (যেমন 3/4) দিয়ে হবে না। জোড় x হলে × (ক্রস) এবং বিজোড় x হলে + (যোগ) চিহ্ন হয়।',
          `ধাপ ১: x = ${x} (${isEven ? 'জোড়' : 'বিজোড়'}), তাই রিপিট সাইজ = ${n}×${n} এবং ৪ ভাগ হবে।`,
          `ধাপ ২: ফর্মুলা ${isEven ? 'জোড়' : 'বিজোড়'} হওয়ায় নিচে-বামের (${x}×${x}) ভাগে পাশের ঘরগুলো Down রেখে মাঝখানে ${shapeName} চিহ্ন তৈরি করো।`,
          `ধাপ ৩: ঠিক একই ${shapeName} চিহ্ন কোণাকুণি ওপরে-ডানের ভাগেও বসাও।`,
          `ধাপ ৪: পাশের দুটি ভাগে (ওপরে-বাম এবং নিচে-ডান) ঠিক তার উল্টো করো — ${shapeName} জায়গাটি ফাঁকা রেখে বাকি সব ঘরে × দাও।`
        ]
      };
    }
  });
})();
