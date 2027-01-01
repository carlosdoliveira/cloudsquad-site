(function () {
  var TIER_LABELS = {
    public: 'Visitante (Público)',
    free: 'Membro Gratuito',
    insider: 'Membro Insider',
    pro: 'Membro Squad Pro',
  };
  var params = new URLSearchParams(window.location.search);
  var fromUrl = params.get('as');
  if (fromUrl && TIER_LABELS[fromUrl]) {
    localStorage.setItem('cs_impersonate_tier', fromUrl);
  }
  var current = localStorage.getItem('cs_impersonate_tier');
  var banner = document.getElementById('impersonation-banner');
  var label = document.getElementById('impersonation-label');
  var exitBtn = document.getElementById('impersonation-exit');
  if (current && TIER_LABELS[current] && banner && label) {
    banner.style.display = 'block';
    label.textContent = 'Modo simulação (preview visual): visualizando como ' + TIER_LABELS[current];
    document.documentElement.dataset.previewTier = current;
  }
  if (exitBtn) {
    exitBtn.addEventListener('click', function () {
      localStorage.removeItem('cs_impersonate_tier');
      if (window.location.search.indexOf('as=') !== -1) {
        window.location.href = window.location.pathname;
      } else {
        window.location.reload();
      }
    });
  }
})();
