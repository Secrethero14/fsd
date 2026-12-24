// Google Analytics 4 / Firebase Analytics (owner-only dashboard; no API key in repo, no visible counter in app)
(function () {
  var MEASUREMENT_ID = 'G-TRZ32ZJ4CL';
  var isWebOrigin = location.protocol === 'https:' || location.protocol === 'http:';

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = window.gtag || gtag;

  window.FSD_LOG_EVENT = function (eventName, params) {
    try {
      if (!isWebOrigin || typeof window.gtag !== 'function') return;
      window.gtag('event', eventName, params || {});
    } catch (_) {
      // Ignore analytics errors (e.g. offline, ad blockers)
    }
  };

  try {
    if (!isWebOrigin) return;

    window.gtag('js', new Date());
    window.gtag('config', MEASUREMENT_ID);

    var isStandalone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
      window.navigator.standalone === true;
    window.FSD_LOG_EVENT('app_open', {
      mode: isStandalone ? 'pwa' : 'browser'
    });
  } catch (_) {
    // Fail silently if offline or blocked
  }
})();
