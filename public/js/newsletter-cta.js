(function () {
  var banners = document.querySelectorAll('[data-nl-cta]');
  if (!banners.length) return;

  fetch('/api/newsletter/subscribe', { cache: 'no-store' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (d) {
      // Hide banner completely if user already has verified newsletter subscription
      if (d && d.verified) return;

      banners.forEach(function (el) {
        var titleEl = el.querySelector('[data-nl-cta-title]');
        var descEl = el.querySelector('[data-nl-cta-desc]');
        var btnEl = el.querySelector('[data-nl-cta-btn]');

        if (d && d.is_github_member) {
          if (titleEl) titleEl.textContent = (d.github ? '@' + d.github + ', confirme ' : 'Confirme ') + 'seu e-mail na newsletter';
          if (descEl) descEl.textContent = 'Você já está conectado com GitHub, mas ainda não verificou um e-mail para receber novos artigos.';
          if (btnEl) {
            btnEl.textContent = 'Confirmar e-mail';
            btnEl.setAttribute('href', '/membros/#nl-otp-card');
          }
        }
        el.hidden = false;
      });
    })
    .catch(function () {
      // Fallback: show public CTA for visitors
      banners.forEach(function (el) { el.hidden = false; });
    });
})();
