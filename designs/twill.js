// Twill Weave & Derivatives:
// Basic Twill, Zig-zag/Pointed, Herringbone, Diamond, Diaper,
// Broken, Re-arranged, Corkscrew, Stepped, Elongated, Combined, Shaded

(function () {
  window.FSD_DESIGN_HELPERS.getDiamondSourceIndex = function (idx, total) {
    const half = Math.ceil(total / 2);
    if (idx < half) return idx;
    if (total % 2 === 0 && idx === total - 1) return half - 1;
    const offset = idx - half;
    return Math.max(0, half - 2 - offset);
  };

  const derivatives = [
    { id: 'twill-basic', family: 'twill', name: 'Basic Twill (S / Z)', defaultRepeat: [4, 4] },
    { id: 'twill-zigzag', family: 'twill', name: 'Zig-zag / Pointed Twill', defaultRepeat: [8, 4] },
    { id: 'twill-herringbone', family: 'twill', name: 'Herringbone Twill', defaultRepeat: [8, 4] },
    { id: 'twill-diamond', family: 'twill', name: 'Diamond Design', defaultRepeat: [8, 8], axisMode: 'diamond' },
    { id: 'twill-diaper', family: 'twill', name: 'Diaper Design', defaultRepeat: [8, 8], axisMode: 'diaper' },
    { id: 'twill-broken', family: 'twill', name: 'Broken / Reversed Twill', defaultRepeat: [6, 6] },
    { id: 'twill-rearranged', family: 'twill', name: 'Re-arranged / Transposed Twill', defaultRepeat: [4, 4] },
    { id: 'twill-corkscrew', family: 'twill', name: 'Corkscrew Weave (Odd / Even)', defaultRepeat: [5, 5] },
    { id: 'twill-stepped', family: 'twill', name: 'Stepped Twill', defaultRepeat: [8, 4] },
    { id: 'twill-elongated', family: 'twill', name: 'Elongated / Steep Twill', defaultRepeat: [6, 6] },
    { id: 'twill-combined', family: 'twill', name: 'Combined Twill', defaultRepeat: [12, 6] },
    { id: 'twill-shaded', family: 'twill', name: 'Shaded Twill', defaultRepeat: [20, 20] }
  ];

  derivatives.forEach((d) => window.registerFsdDesign(d));
})();
