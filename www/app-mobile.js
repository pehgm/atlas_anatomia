(function () {
  // ========== TELA DE LOADING AO ABRIR O APP ==========
  function showLaunchLoader() {
    var alreadyShown = false;
    try {
      alreadyShown = sessionStorage.getItem('atlas_app_loaded') === '1';
    } catch (e) {}
    if (alreadyShown) return;

    var loader = document.createElement('div');
    loader.className = 'atlas-loader';
    loader.id = 'atlasLoader';
    loader.setAttribute('role', 'status');
    loader.setAttribute('aria-live', 'polite');
    loader.innerHTML =
      '<div class="atlas-loader__spacer" aria-hidden="true"></div>' +
      '<div class="atlas-loader__center">' +
        '<div class="atlas-loader__glow" aria-hidden="true"></div>' +
        '<div class="atlas-loader__logo" aria-hidden="true">' +
          '<div class="atlas-loader__ring"></div>' +
          '<div class="atlas-loader__badge">' +
            '<img src="assets/medicina-veterinaria-logo-png_seeklogo-90465.png" alt="Logo Medicina Veterinária">' +
          '</div>' +
        '</div>' +
        '<h1 class="atlas-loader__title">Atlas Anatomia</h1>' +
        '<p class="atlas-loader__sub">Medicina Veterinária</p>' +
        '<div class="atlas-loader__bar" aria-hidden="true"></div>' +
      '</div>' +
      '<p class="atlas-loader__footer">by pehgm</p>';

    if (document.body) {
      document.body.appendChild(loader);
    } else {
      document.addEventListener('DOMContentLoaded', function () {
        document.body.appendChild(loader);
      }, { once: true });
    }

    var startTime = Date.now();
    var minShowMs = 1600;
    var hidden = false;

    function hideLoader() {
      if (hidden) return;
      hidden = true;
      try { sessionStorage.setItem('atlas_app_loaded', '1'); } catch (e) {}
      var elapsed = Date.now() - startTime;
      var wait = Math.max(0, minShowMs - elapsed);
      setTimeout(function () {
        loader.classList.add('atlas-loader--hide');
        setTimeout(function () {
          if (loader.parentNode) loader.parentNode.removeChild(loader);
        }, 500);
      }, wait);
    }

    if (document.readyState === 'complete') {
      hideLoader();
    } else {
      window.addEventListener('load', hideLoader, { once: true });
      setTimeout(hideLoader, 2800);
    }
  }

  showLaunchLoader();

  // ========== SERVICE WORKER (MODO OFFLINE PWA) ==========
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    var isCapacitor = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
    if (!isCapacitor) {
      window.addEventListener('load', function () {
        navigator.serviceWorker.register('sw.js').catch(function () {});
      });
    }
  }

  // ========== INTEGRAÇÃO NATIVA CAPACITOR ==========
  function setupCapacitor() {
    if (!window.Capacitor || !window.Capacitor.Plugins) return;
    var plugins = window.Capacitor.Plugins;

    if (plugins.StatusBar) {
      plugins.StatusBar.setBackgroundColor({ color: '#0b3f23' }).catch(function () {});
      plugins.StatusBar.setStyle({ style: 'DARK' }).catch(function () {});
    }

    if (plugins.SplashScreen) {
      setTimeout(function () {
        plugins.SplashScreen.hide().catch(function () {});
      }, 250);
    }

    if (plugins.App) {
      plugins.App.addListener('backButton', function (info) {
        var openDialog = document.querySelector('dialog[open]');
        if (openDialog) {
          openDialog.close();
          return;
        }

        var panel = document.getElementById('panel');
        var btn = document.getElementById('menuBtn');
        if (panel && !panel.hidden) {
          panel.hidden = true;
          if (btn) btn.setAttribute('aria-expanded', 'false');
          return;
        }

        var lightbox = document.querySelector('.lightbox.open, .lightbox-overlay.open, [data-lightbox][aria-hidden="false"]');
        if (lightbox) {
          var closeBtn = lightbox.querySelector('button[aria-label*="Fechar"], .close, .lightbox-close');
          if (closeBtn) { closeBtn.click(); return; }
        }

        var path = location.pathname;
        var isHome = path === '/' || path.endsWith('/index.html') || path === 'index.html';
        if (info && info.canGoBack && !isHome) {
          window.history.back();
        } else if (!isHome) {
          location.href = 'index.html';
        } else {
          plugins.App.exitApp();
        }
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setupCapacitor);
  } else {
    setupCapacitor();
  }
})();
