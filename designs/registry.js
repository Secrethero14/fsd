(function () {
  window.FSD_DESIGNS = window.FSD_DESIGNS || [];
  window.FSD_DESIGN_HELPERS = window.FSD_DESIGN_HELPERS || {};

  window.registerFsdDesign = function (definition) {
    if (!definition || !definition.id) return;
    const idx = window.FSD_DESIGNS.findIndex((d) => d.id === definition.id);
    if (idx >= 0) {
      window.FSD_DESIGNS[idx] = definition;
    } else {
      window.FSD_DESIGNS.push(definition);
    }
  };
})();
