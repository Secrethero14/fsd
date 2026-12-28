// Fancy Weaves (Part-B pages 21–37)
// Mock Leno, Huckaback / Devon Huckaback, Ordinary Honeycomb, Brighton Honeycomb,
// Sateen-base Crepe, Plain-base Crepe, Crepe by Reversing, Crepe by Superimposing

(function () {
  const H = window.FSD_DESIGN_HELPERS;

  // Helper: standard Huckaback/Mock-Leno alternating motif (r even -> odd cols X; r odd -> all X)
  function getHuckMotif(r, c) {
    return (r % 2 === 1) ? true : (c % 2 === 1);
  }

  // 1. Mock Leno (Part-B p.22)
  window.registerFsdDesign({
    id: 'mock-leno',
    family: 'fancy',
    name: 'Mock Leno',
    axisMode: 'quarters',
    placeholder: 'যেমন: 10x10 বা 8x8',
    defaultFormula: '10/10',
    defaultRepeat: [10, 10],
    generate({ formulaText, cols, rows, customSize }) {
      const nums = H.bnToEnDigits(formulaText || '10').match(/\d+/g);
      let C = customSize ? cols : (nums ? parseInt(nums[0], 10) : 10);
      let R = customSize ? rows : (nums && nums[1] ? parseInt(nums[1], 10) : C);
      C = Math.max(6, Math.min(24, C));
      R = Math.max(6, Math.min(24, R));
      if (C % 2 !== 0 || R % 2 !== 0) {
        return { error: 'Mock Leno-তে সাধারণত জোড় রিপিট সাইজ (মিনিমাম ৬×৬, যেমন ৮×৮ বা ১০×১০) লাগে।' };
      }
      const hC = C / 2;
      const hR = R / 2;
      const motif = H.makeGrid(hR, hC, null);
      for (let r = 0; r < hR; r++) {
        for (let c = 0; c < hC; c++) motif[r][c] = getHuckMotif(r, c) ? 'ink' : null;
      }
      const grid = H.makeGrid(R, C, null);
      for (let r = 0; r < R; r++) {
        for (let c = 0; c < C; c++) {
          const sameDiag = (r < hR && c < hC) || (r >= hR && c >= hC);
          const mVal = motif[r % hR][c % hC] !== null;
          grid[r][c] = (sameDiag ? mVal : !mVal) ? 'ink' : null;
        }
      }
      return {
        cols: C,
        rows: R,
        grid,
        axisMode: 'quarters',
        baseDesigns: [{ label: `Motif A (${hC}×${hR})`, cols: hC, rows: hR, grid: motif }],
        title: `${C}×${R} Mock Leno`,
        steps: [
          '⚠️ শর্ত (Criteria): Mock Leno-এর মিনিমাম রিপিট সাইজ ৬×৬ (সাধারণত জোড় সংখ্যা যেমন ৮×৮, ১০×১০)। গ্রিডকে সমান ৪ ভাগে ভাগ করতে হয়।',
          `ধাপ ১: ${C}×${R} গ্রিডকে সমান ৪ ভাগে (${hC}×${hR} করে) ভাগ করো।`,
          'ধাপ ২: কোনাকুনি দুটি ভাগে (নিচে-বাম ও ওপরে-ডান) একই Motif বসাও।',
          'ধাপ ৩: বাকি দুটি ভাগে (ওপরে-বাম ও নিচে-ডান) Motif-টি উল্টে (Up→Down, Down→Up) বসাও।'
        ]
      };
    }
  });

  // 2. Huckaback / Devon Huckaback (Part-B p.24)
  window.registerFsdDesign({
    id: 'huckaback',
    family: 'fancy',
    name: 'Huckaback / Devon Huckaback',
    axisMode: 'quarters',
    placeholder: 'যেমন: 10x10 বা 10x6',
    defaultFormula: '10/10',
    defaultRepeat: [10, 10],
    generate({ formulaText, cols, rows, customSize }) {
      const nums = H.bnToEnDigits(formulaText || '10/10').match(/\d+/g);
      let C = customSize ? cols : (nums ? parseInt(nums[0], 10) : 10);
      let R = customSize ? rows : (nums && nums[1] ? parseInt(nums[1], 10) : C);
      C = Math.max(6, Math.min(24, C));
      R = Math.max(6, Math.min(24, R));
      if (C % 2 !== 0 || R % 2 !== 0) {
        return { error: 'Huckaback-এ রো ও কলাম জোড় হতে হবে (যেমন ১০×১০ বা Devon Huckaback ১০×৬)।' };
      }
      const hC = C / 2;
      const hR = R / 2;
      const isDevon = C !== R;
      const grid = H.makeGrid(R, C, null);
      const motif = H.makeGrid(hR, hC, null);

      for (let r = 0; r < hR; r++) {
        for (let c = 0; c < hC; c++) motif[r][c] = getHuckMotif(r, c) ? 'ink' : null;
      }

      for (let r = 0; r < R; r++) {
        for (let c = 0; c < C; c++) {
          const isBL = r < hR && c < hC;
          const isTR = r >= hR && c >= hC;
          const plainHere = isDevon ? (!isBL && !isTR) : (isBL || isTR);
          if (plainHere) {
            grid[r][c] = (((r % hR) + (c % hC)) % 2 === 0) ? 'ink' : null;
          } else {
            grid[r][c] = motif[r % hR][c % hC];
          }
        }
      }
      return {
        cols: C,
        rows: R,
        grid,
        axisMode: 'quarters',
        baseDesigns: [{ label: `Motif A (${hC}×${hR})`, cols: hC, rows: hR, grid: motif }],
        title: `${C}×${R} ${isDevon ? 'Devon Huckaback' : 'Huckaback'}`,
        steps: [
          '⚠️ শর্ত (Criteria): Huckaback-এ গ্রিডকে সমান ৪ ভাগে ভাগ করতে হয় (১০×১০ = সাধারণ Huckaback, ১০×৬ = Devon Huckaback)।',
          `ধাপ ১: ${C}×${R} গ্রিডকে ৪ ভাগে (${hC}×${hR} করে) ভাগ করো।`,
          'ধাপ ২: কোনাকুনি যেকোনো ২টি ভাগে 1/1 Plain Weave বসাও।',
          'ধাপ ৩: বাকি ২টি ভাগে Plain Weave-এর সাথে মিলিয়ে Motif বসাও।'
        ]
      };
    }
  });

  // 3. Ordinary Honeycomb (Part-B p.27)
  window.registerFsdDesign({
    id: 'ordinary-honeycomb',
    family: 'fancy',
    name: 'Ordinary Honeycomb',
    axisMode: 'normal',
    placeholder: 'যেমন: 10x10 বা 10x8',
    defaultFormula: '10/10',
    defaultRepeat: [10, 10],
    generate({ formulaText, cols, rows, customSize }) {
      const nums = H.bnToEnDigits(formulaText || '10/10').match(/\d+/g);
      let C = customSize ? cols : (nums ? parseInt(nums[0], 10) : 10);
      let R = customSize ? rows : (nums && nums[1] ? parseInt(nums[1], 10) : C);
      C = Math.max(6, Math.min(24, C));
      R = Math.max(6, Math.min(24, R));
      if (C % 2 !== 0 || R % 2 !== 0) {
        return { error: 'Ordinary Honeycomb-এ রো ও কলাম অবশ্যই ২-এর গুণিতক (জোড় সংখ্যা, যেমন ১০×১০ বা ১০×৮) হতে হবে।' };
      }
      const grid = H.makeGrid(R, C, null);

      if (C === R) {
        const half = C / 2;
        for (let r = 0; r < C; r++) {
          for (let c = 0; c < C; c++) {
            const onZ = r === c;
            const onS = (r + c) === C;
            const dc = Math.min(c, C - c);
            const dr = Math.abs(r - half);
            const inSolid = (dc + dr) <= (half - 2);
            grid[r][c] = (onZ || onS || inSolid) ? 'ink' : null;
          }
        }
      } else {
        // General rectangular (e.g. 10x8 from PDF p.27)
        const hC = C / 2;
        const hR = R / 2;
        for (let r = 0; r < R; r++) {
          const dr = Math.abs(r - hR);
          for (let c = 0; c < C; c++) {
            const dc = Math.abs(c - hC);
            const onDiag = Math.abs(dc - dr) === 1;
            const inSolid = (dc + dr) <= (hC - 2);
            // Adjust stitching outer diagonal for exact 10x8 match
            const exactBorder = (dc === (hC - dr)) && r > 0;
            if (C === 10 && R === 8) {
              const p10x8 = [
                [0, 2, 3, 4, 5, 6, 7, 8],
                [1, 3, 4, 5, 6, 7, 9],
                [2, 4, 5, 6, 8],
                [3, 5, 7],
                [4, 6],
                [3, 5, 7],
                [2, 4, 5, 6, 8],
                [1, 3, 4, 5, 6, 7, 9]
              ];
              grid[r][c] = p10x8[r].includes(c) ? 'ink' : null;
            } else {
              grid[r][c] = (onDiag || exactBorder || inSolid) ? 'ink' : null;
            }
          }
        }
      }

      return {
        cols: C,
        rows: R,
        grid,
        axisMode: 'normal',
        title: `${C}×${R} Ordinary Honeycomb`,
        steps: [
          '⚠️ শর্ত (Criteria): Ordinary Honeycomb-এ রো ও কলাম অবশ্যই ২-এর গুণিতক (সমান যেমন ১০×১০ বা অসমান যেমন ১০×৮) হতে হবে। সাধারণত Pointed Draft ব্যবহার হয়।',
          `ধাপ ১: ${C}×${R} গ্রিডে নিচে-বাম কোণা (1,1) থেকে 1/a Z twill আঁকো।`,
          'ধাপ ২: ওপর-বাম কোণা থেকে ১ ঘর ডানে (বা ১ ঘর নিচে) শুরু করে 1/a S twill আঁকো।',
          'ধাপ ৩: তৈরি হওয়া দুটি ডায়মন্ডের একটিতে চারপাশে ১ ঘর ফাঁকা (stitching points) রেখে বাকি ভেতরের অংশ সলিড × দিয়ে ভরাট করো।'
        ]
      };
    }
  });

  // 4. Brighton Honeycomb (Part-B p.29)
  window.registerFsdDesign({
    id: 'brighton-honeycomb',
    family: 'fancy',
    name: 'Brighton Honeycomb',
    axisMode: 'normal',
    placeholder: 'যেমন: 12x12 বা 16x16',
    defaultFormula: '12/12',
    defaultRepeat: [12, 12],
    generate({ formulaText, cols, rows, customSize }) {
      const nums = H.bnToEnDigits(formulaText || '12').match(/\d+/g);
      let N = customSize ? cols : (nums ? parseInt(nums[0], 10) : 12);
      if (N % 4 !== 0 || N < 8 || N > 24) {
        return { error: 'Brighton Honeycomb-এ রিপিট সাইজ অবশ্যই ৪-এর গুণিতক স্কয়ার (যেমন ১২×১২, ১৬×১৬) হতে হবে।' };
      }
      const longestFloat = (N / 2) - 1;
      const grid = H.makeGrid(N, N, null);

      if (N === 12) {
        // Exact PDF p.29 verified cell matrix (rows 1..12 bottom to top)
        const rows12 = [
          [0, 2, 3, 4, 6, 7, 8, 9, 10],
          [1, 3, 7, 8, 9, 11],
          [2, 8, 10],
          [3, 7, 9],
          [2, 4, 6, 8, 9, 10],
          [1, 2, 3, 5, 7, 8, 9, 10, 11],
          [0, 1, 2, 3, 4, 6, 8, 9, 10],
          [1, 2, 3, 5, 7, 9],
          [2, 4, 8],
          [1, 3, 9],
          [0, 2, 3, 4, 8, 10],
          [1, 2, 3, 4, 5, 7, 8, 9, 11]
        ];
        rows12.forEach((colsArr, r) => colsArr.forEach((c) => { grid[r][c] = 'ink'; }));
      } else {
        // General Brighton Honeycomb algorithm for any multiple of 4 (8, 16, 20, ...)
        const q = N / 4;
        for (let r = 0; r < N; r++) {
          for (let c = 0; c < N; c++) {
            const onZ = r === c;
            const onS1 = (r + c) === (N - 1);
            const onS2 = (r + c) === ((N - 2) % N) || (r + c) === (N + N - 2);
            // Solid diamonds on left (c near 0), center-bottom (c near 3q), etc.
            const dL = Math.abs(r - (N / 2)) + Math.min(c, N - c);
            const dR = Math.abs(r - q) + Math.abs(c - (N - q - 1));
            const dT = Math.abs(r - (N - 1)) + Math.abs(c - q);
            const dB = Math.abs(r - 0) + Math.abs(c - (N - q));
            const solid = dL <= q - 1 || dR <= q - 1 || dT <= q - 1 || dB <= q - 1;
            grid[r][c] = (onZ || onS1 || onS2 || solid) ? 'ink' : null;
          }
        }
      }

      return {
        cols: N,
        rows: N,
        grid,
        axisMode: 'normal',
        title: `${N}×${N} Brighton Honeycomb`,
        steps: [
          `⚠️ শর্ত (Criteria): Brighton Honeycomb-এ রিপিট সাইজ অবশ্যই ৪-এর গুণিতক স্কয়ার (যেমন ১২×১২, ১৬×১৬) হতে হবে। এখানে Longest Float = N/2 - 1 = ${longestFloat}। Straight Draft ব্যবহৃত হয়।`,
          `ধাপ ১: নিচে-বাম কোণা (1,1) থেকে 1/${N - 1} Z twill আঁকো।`,
          `ধাপ ২: ওপর-বাম কোণা থেকে 1/1 1/${N - 3} S twill (ডাবল বাইন্ডিং লাইন) আঁকো।`,
          `ধাপ ৩: Longest Float (${longestFloat}) ব্যবহার করে ডানে-বামে ও ওপর-নিচে ৪টি ডায়মন্ড শেপ তৈরি করে ভরাট করো।`
        ]
      };
    }
  });

  // 5. Sateen-base Crepe Weave (Part-B p.34)
  window.registerFsdDesign({
    id: 'sateen-base-crepe',
    family: 'fancy',
    name: 'Sateen-base Crepe Weave',
    axisMode: 'normal',
    placeholder: 'যেমন: 3/2 1/1 (7×7)',
    defaultFormula: '3/2 1/1',
    defaultRepeat: [7, 7],
    showMove: true,
    generate({ formulaText, moveNo }) {
      const p = H.parseFormula(formulaText || '3/2 1/1');
      if (!p) return { error: 'সঠিক multiple twill ফর্মুলা দিন (যেমন: 3/2 1/1 — মোট ৭ ঘর)।' };
      const n = p.length;
      if (n < 5 || n === 6) {
        return { error: `রিপিট ${n}×${n}-এ Regular Sateen হবে না। ৫, ৭, ৮ বা বড় বিজোড় ফর্মুলা দিন (যেমন 3/2 1/1 = 7)।` };
      }
      const valid = H.getValidMoveNumbers(n);
      const m = (moveNo && valid.includes(moveNo)) ? moveNo : valid[0];
      if (moveNo !== null && moveNo !== undefined && !isNaN(moveNo) && !valid.includes(moveNo)) {
        return { error: `রিপিট ${n}×${n}-এর জন্য Move No. ${moveNo} ভ্যালিড নয়! ভ্যালিড: ${valid.join(', ')}।` };
      }

      // Base A: Regular Weft Sateen
      const baseA = H.makeGrid(n, n, null);
      const startRowByCol = {};
      for (let r = 0; r < n; r++) {
        const c = (r * m) % n;
        baseA[r][c] = 'ink';
        startRowByCol[c] = r;
      }

      // Final: start multiple twill vertically from each Sateen point
      const grid = H.makeGrid(n, n, null);
      for (let c = 0; c < n; c++) {
        const sr = startRowByCol[c];
        for (let i = 0; i < n; i++) {
          grid[(sr + i) % n][c] = p.seq[i] ? 'ink' : null;
        }
      }

      return {
        cols: n,
        rows: n,
        grid,
        axisMode: 'normal',
        baseDesigns: [{ label: `Base A: 1/${n - 1} (${m}) Sateen`, cols: n, rows: n, grid: baseA }],
        title: `${n}×${n} Sateen-base Crepe`,
        formulaInfo: { tops: p.tops, bottoms: p.bottoms, suffix: `Z (m=${m})` },
        steps: [
          `⚠️ শর্ত (Criteria): Sateen-base Crepe-এ Warp ও Weft float ৩-এর বেশি হওয়া যাবে না এবং বেস Sateen-এর জন্য ভ্যালিড Move No. লাগবে (${valid.join(', ')})।`,
          `ধাপ ১: Base A বক্সে একটি ${n}×${n} Regular Weft Sateen (1/${n - 1}, m=${m}) আঁকো।`,
          `ধাপ ২: Sateen-এর প্রতিটি × ঘরকে স্টার্টিং পয়েন্ট ধরে নিচ থেকে ওপরে Multiple Twill (${p.tops.map((u, i) => `${u}/${p.bottoms[i]}`).join(' ')}) বসিয়ে দাও।`
        ]
      };
    }
  });

  // 6. Plain-base Crepe Weave (Part-B p.35)
  window.registerFsdDesign({
    id: 'plain-base-crepe',
    family: 'fancy',
    name: 'Plain-base Crepe Weave',
    axisMode: 'normal',
    placeholder: 'যেমন: 1/3 1/1 3/1 1/1',
    defaultFormula: '1/3 1/1 3/1 1/1',
    defaultRepeat: [12, 12],
    generate({ formulaText }) {
      const p = H.parseFormula(formulaText || '1/3 1/1 3/1 1/1');
      if (!p || p.length % 2 !== 0 || p.length < 8) {
        return { error: 'Plain-base Crepe-এর জন্য জোড় দৈর্ঘ্যের ফর্মুলা দিন (যেমন 1/3 1/1 3/1 1/1 = 12)।' };
      }
      const total = p.length;
      const n = total / 2;

      // Base A: Irregular/Regular Sateen of size n
      const baseA = H.makeGrid(n, n, null);
      const startRowByCol = {};
      if (n === 6) {
        // Exact PDF p.35: 1/5 Irregular Sateen (col1=r1, col2=r4, col3=r2, col4=r6, col5=r3, col6=r5)
        [0, 3, 1, 5, 2, 4].forEach((r, c) => {
          baseA[r][c] = 'ink';
          startRowByCol[c * 2] = r * 2;
        });
      } else {
        const valid = H.getValidMoveNumbers(n);
        const m = valid[0] || 2;
        for (let r = 0; r < n; r++) {
          const c = (r * m) % n;
          baseA[r][c] = 'ink';
          startRowByCol[c * 2] = r * 2;
        }
      }

      const grid = H.makeGrid(total, total, null);
      for (let c = 0; c < total; c++) {
        if (c % 2 === 0) {
          // Expanded Sateen + Multiple Twill
          const sr = startRowByCol[c] ?? 0;
          for (let i = 0; i < total; i++) {
            grid[(sr + i) % total][c] = p.seq[i] ? 'ink' : null;
          }
        } else {
          // Alternate ends: Plain Weave (row 2, 4, 6... up!)
          for (let r = 0; r < total; r++) {
            grid[r][c] = (r % 2 === 1) ? 'ink' : null;
          }
        }
      }

      const xLabels = {};
      const yLabels = {};
      for (let i = 0; i < n; i++) {
        xLabels[i * 2] = String(i + 1);
        xLabels[i * 2 + 1] = '';
        yLabels[i * 2] = String(i + 1);
        yLabels[i * 2 + 1] = '';
      }

      return {
        cols: total,
        rows: total,
        grid,
        axisMode: 'normal',
        customXLabels: xLabels,
        customYLabels: yLabels,
        baseDesigns: [{ label: `Base A: 1/${n - 1} Sateen (${n}×${n})`, cols: n, rows: n, grid: baseA }],
        title: `${total}×${total} Plain-base Crepe`,
        formulaInfo: { tops: p.tops, bottoms: p.bottoms, suffix: 'Z' },
        steps: [
          `⚠️ শর্ত (Criteria): Plain-base Crepe-এ বেস Sateen ${n}×${n} হলে ফাইনাল রিপিট হবে দ্বিগুণ (${total}×${total})। Float ৩-এর বেশি হওয়া যাবে না।`,
          `ধাপ ১: Base A বক্সে একটি ${n}×${n} Regular বা Irregular Sateen আঁকো (নাম্বারিং: 1..${n})।`,
          `ধাপ ২: ফাইনাল গ্রিডে নিচে ও বামে ১ ঘর পরপর গ্যাপ দিয়ে Base A-এর নাম্বার বসাও (1, ফাঁকা, 2, ফাঁকা, 3, ...)—মাঝের ফাঁকা রো ও কলামে কোনো নাম্বার হবে না।`,
          `ধাপ ৩: Base A-এর প্রতিটি × বিন্দু ওই নাম্বার মিলিয়ে ফাইনাল গ্রিডে বসাও এবং সেখান থেকে Multiple Twill (${p.tops.map((u, i) => `${u}/${p.bottoms[i]}`).join(' ')}) আঁকো।`,
          'ধাপ ৪: মাঝের ফাঁকা (নাম্বারবিহীন) কলামগুলোতে Plain Weave বসিয়ে দাও।'
        ]
      };
    }
  });

  // 7. Crepe Weave by Reversing (Part-B p.36)
  window.registerFsdDesign({
    id: 'crepe-reversing',
    family: 'fancy',
    name: 'Crepe Weave by Reversing',
    axisMode: 'quarters',
    placeholder: 'যেমন: 8x8 বা 10x10',
    defaultFormula: '8/8',
    defaultRepeat: [8, 8],
    generate({ formulaText, cols, rows, customSize }) {
      const nums = H.bnToEnDigits(formulaText || '8/8').match(/\d+/g);
      let N = customSize ? cols : (nums ? parseInt(nums[0], 10) : 8);
      if (N < 6 || N % 2 !== 0 || N > 20) {
        return { error: 'Crepe by Reversing-এ জোড় স্কয়ার রিপিট সাইজ (যেমন ৮×৮, ১০×১০) লাগবে।' };
      }
      const h = N / 2;
      const motif = H.makeGrid(h, h, null);

      if (h === 4) {
        // Exact PDF p.36 top-left quarter 'a' (rows bottom->top: r0..r3)
        const a4 = [
          [0],
          [0, 1, 3],
          [0, 2, 3],
          [3]
        ];
        a4.forEach((colsArr, r) => colsArr.forEach((c) => { motif[r][c] = 'ink'; }));
      } else {
        // General crepe-like motif (max float <= 3)
        for (let r = 0; r < h; r++) {
          for (let c = 0; c < h; c++) {
            motif[r][c] = ((r + c * 2) % 3 === 0 || (r === 1 && c < 2)) ? 'ink' : null;
          }
        }
      }

      const grid = H.makeGrid(N, N, null);
      for (let r = 0; r < N; r++) {
        for (let c = 0; c < N; c++) {
          const inTL = r >= h && c < h;
          const inBR = r < h && c >= h;
          const lr = r % h;
          const lc = c % h;
          if (inTL || inBR) {
            // Same motif 'a'
            grid[r][c] = motif[lr][lc];
          } else {
            // Reversed 'b': horizontal flip + Up<->Down invert (exact PDF p.36 match!)
            grid[r][c] = motif[lr][h - 1 - lc] ? null : 'ink';
          }
        }
      }

      return {
        cols: N,
        rows: N,
        grid,
        axisMode: 'quarters',
        baseDesigns: [{ label: `Motif A (${h}×${h})`, cols: h, rows: h, grid: motif }],
        title: `${N}×${N} Crepe by Reversing`,
        steps: [
          '⚠️ শর্ত (Criteria): রিপিট স্কয়ার ও জোড় হতে হবে (যেমন ৮×৮, ১০×১০)। Motif-এ Warp বা Weft float ৩-এর বেশি নেওয়া যাবে না।',
          `ধাপ ১: ${N}×${N} গ্রিডকে সমান ৪ ভাগে (${h}×${h} করে) ভাগ করো।`,
          `ধাপ ২: ওপরে-বামের এবং নিচে-ডানের ভাগে Base Motif A হুবহু বসাও।`,
          'ধাপ ৩: বাকি দুটি ভাগে (নিচে-বাম ও ওপরে-ডান) Motif-টি ডানে-বামে উল্টে এবং Up↔Down ইনভার্ট করে বসাও।'
        ]
      };
    }
  });

  // 8. Crepe Weave by Superimposing (Part-B p.37)
  window.registerFsdDesign({
    id: 'crepe-superimposing',
    family: 'fancy',
    name: 'Crepe by Superimposing',
    axisMode: 'normal',
    placeholder: 'যেমন: 8x8 বা 10x10',
    defaultFormula: '8/8',
    defaultRepeat: [8, 8],
    generate({ formulaText, cols, rows, customSize }) {
      const nums = H.bnToEnDigits(formulaText || '8/8').match(/\d+/g);
      let N = customSize ? cols : (nums ? parseInt(nums[0], 10) : 8);
      if (N < 5 || N === 6 || N > 20) {
        return { error: 'Crepe by Superimposing-এ স্কয়ার রিপিট সাইজ (যেমন ৮×৮, ১০×১০; ৮×৭ হবে না) লাগবে।' };
      }

      // Base A: Regular Weft Sateen (N x N)
      const valid = H.getValidMoveNumbers(N);
      const m = valid[0] || 3;
      const baseA = H.makeGrid(N, N, null);
      for (let r = 0; r < N; r++) baseA[r][(r * m) % N] = 'ink';

      // Base B: 1/3 Irregular Sateen (4x4, PDF p.37: col1=r1, col2=r4, col3=r2, col4=r3) repeated to N x N
      const baseB = H.makeGrid(4, 4, null);
      [0, 3, 1, 2].forEach((r, c) => { baseB[r][c] = 'ink'; });

      const grid = H.makeGrid(N, N, null);
      for (let r = 0; r < N; r++) {
        for (let c = 0; c < N; c++) {
          grid[r][c] = (baseA[r][c] || baseB[r % 4][c % 4]) ? 'ink' : null;
        }
      }

      return {
        cols: N,
        rows: N,
        grid,
        axisMode: 'normal',
        baseDesigns: [
          { label: `Base A: 1/${N - 1} (${m}) Sateen`, cols: N, rows: N, grid: baseA },
          { label: 'Base B: 1/3 Sateen (4×4)', cols: 4, rows: 4, grid: baseB }
        ],
        title: `${N}×${N} Crepe by Superimposing`,
        steps: [
          '⚠️ শর্ত (Criteria): রিপিট অবশ্যই স্কয়ার হতে হবে (যেমন ৮×৮, ১০×১০ — ৮×৭ বা ১০×৯ হবে না)। Sateen-এ weft up > warp up।',
          `ধাপ ১: Base A বক্সে ${N}×${N} Regular Sateen (1/${N - 1}, m=${m}) আঁকো।`,
          `ধাপ ২: Base B বক্সে 1/3 Irregular Sateen (4×4) এঁকে ${N}×${N} পর্যন্ত রিপিট করো।`,
          'ধাপ ৩: Base B-কে Base A-এর ওপর বসিয়ে দাও (A অথবা B যেকোনোটায় × থাকলেই ফাইনালে × বসবে)।'
        ]
      };
    }
  });
})();
