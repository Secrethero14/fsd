// Satin & Sateen Weave & Derivatives:
// Regular Warp Satin, Regular Weft Sateen, Irregular Warp Satin, Irregular Weft Sateen

(function () {
  function gcd(a, b) {
    let x = Math.abs(a);
    let y = Math.abs(b);
    while (y !== 0) {
      const t = y;
      y = x % y;
      x = t;
    }
    return x;
  }

  window.FSD_DESIGN_HELPERS.getValidMoveNumbers = function (repeatSize) {
    const n = parseInt(repeatSize, 10);
    if (isNaN(n) || n < 5) return [];
    const valid = [];
    for (let m = 2; m <= n - 2; m++) {
      if (gcd(m, n) === 1) valid.push(m);
    }
    return valid;
  };

  const derivatives = [
    { id: 'satin-regular-warp', family: 'satin', name: 'Regular Warp Satin', defaultRepeat: [5, 5] },
    { id: 'satin-regular-weft', family: 'satin', name: 'Regular Weft Sateen', defaultRepeat: [5, 5] },
    { id: 'satin-irregular-warp', family: 'satin', name: 'Irregular Warp Satin', defaultRepeat: [4, 4] },
    { id: 'satin-irregular-weft', family: 'satin', name: 'Irregular Weft Sateen', defaultRepeat: [4, 4] }
  ];

  derivatives.forEach((d) => window.registerFsdDesign(d));
})();
