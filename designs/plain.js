// Plain Weave & Derivatives:
// 1. Plain Weave (1/1)
// 2. Warp Rib (Regular & Irregular)
// 3. Weft Rib (Regular & Irregular)
// 4. Matt / Hopsack / Basket (Regular, Irregular, Stitch, Fancy)

(function () {
  const derivatives = [
    { id: 'plain-basic', family: 'plain', name: 'Plain Weave (1/1)', defaultRepeat: [2, 2] },
    { id: 'plain-warp-rib', family: 'plain', name: 'Warp Rib (Regular / Irregular)', defaultRepeat: [2, 4] },
    { id: 'plain-weft-rib', family: 'plain', name: 'Weft Rib (Regular / Irregular)', defaultRepeat: [4, 2] },
    { id: 'plain-matt', family: 'plain', name: 'Matt / Hopsack / Basket', defaultRepeat: [4, 4] }
  ];

  derivatives.forEach((d) => window.registerFsdDesign(d));
})();
