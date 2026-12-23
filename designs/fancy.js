// Fancy Weaves & Color-Weave Derivatives:
// Mock Leno, Huckaback, Honeycomb (Ordinary & Brighton),
// Crepe Weave, Bedford Cord, Pique / Welt

(function () {
  const derivatives = [
    { id: 'fancy-mock-leno', family: 'fancy', name: 'Mock Leno', defaultRepeat: [10, 10], axisMode: 'quarters' },
    { id: 'fancy-huckaback', family: 'fancy', name: 'Huckaback / Devon Huckaback', defaultRepeat: [10, 10], axisMode: 'quarters' },
    { id: 'fancy-honeycomb-ordinary', family: 'fancy', name: 'Ordinary Honeycomb', defaultRepeat: [10, 10] },
    { id: 'fancy-honeycomb-brighton', family: 'fancy', name: 'Brighton Honeycomb', defaultRepeat: [12, 12] },
    { id: 'fancy-crepe', family: 'fancy', name: 'Crepe Weave', defaultRepeat: [8, 8] },
    { id: 'fancy-bedford-cord', family: 'fancy', name: 'Bedford Cord', defaultRepeat: [12, 4] },
    { id: 'fancy-pique', family: 'fancy', name: 'Pique / Welt', defaultRepeat: [6, 8] }
  ];

  derivatives.forEach((d) => window.registerFsdDesign(d));
})();
