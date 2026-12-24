// Firebase Analytics (owner-only dashboard in Firebase Console; no visible counter in app)
(function () {
  var analyticsInstance = null;

  window.FSD_LOG_EVENT = function (eventName, params) {
    try {
      if (analyticsInstance && typeof analyticsInstance.logEvent === 'function') {
        analyticsInstance.logEvent(eventName, params || {});
      }
    } catch (_) {
      // Ignore analytics errors (e.g. offline, ad blockers)
    }
  };

  try {
    // Only initialize on http/https origins (skip file:// local previews)
    if (location.protocol !== 'https:' && location.protocol !== 'http:') return;
    if (!window.firebase || typeof window.firebase.initializeApp !== 'function') return;

    var firebaseConfig = {
      apiKey: 'AIzaSyD48L-cgwcLPH9dQ9_u3eC2DPf4yLPxtAg',
      authDomain: 'fsd-weave-studio.firebaseapp.com',
      projectId: 'fsd-weave-studio',
      storageBucket: 'fsd-weave-studio.firebasestorage.app',
      messagingSenderId: '177424608384',
      appId: '1:177424608384:web:c0353ab7ce5d7221190a65',
      measurementId: 'G-TRZ32ZJ4CL'
    };

    if (!window.firebase.apps || window.firebase.apps.length === 0) {
      window.firebase.initializeApp(firebaseConfig);
    }

    if (typeof window.firebase.analytics === 'function') {
      analyticsInstance = window.firebase.analytics();
      var isStandalone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
        window.navigator.standalone === true;
      window.FSD_LOG_EVENT('app_open', {
        mode: isStandalone ? 'pwa' : 'browser'
      });
    }
  } catch (_) {
    // Fail silently if offline or blocked
  }
})();
