(function () {
  fetch('/.auth/me')
    .then(function (r) { return r.json(); })
    .then(function (data) {
      var p = data && data.clientPrincipal;
      var badge = document.getElementById('member-badge');
      if (badge && p && p.userDetails) {
        badge.textContent = '• Logado como @' + p.userDetails;
      }
    })
    .catch(function () {});

  var statusEl = document.getElementById('nl-status');
  var emailForm = document.getElementById('nl-email-form');
  var emailInput = document.getElementById('nl-email-input');
  var otpForm = document.getElementById('nl-otp-form');
  var otpInput = document.getElementById('nl-otp-input');
  var fbEl = document.getElementById('nl-feedback');

  function setFeedback(msg, ok) {
    if (!fbEl) return;
    fbEl.textContent = msg;
    fbEl.style.color = ok ? '#047857' : '#b91c1c';
    fbEl.style.fontWeight = '600';
  }

  fetch('/api/newsletter/subscribe', { cache: 'no-store' })
    .then(function (r) { return r.json(); })
    .then(function (d) {
      if (d && d.verified) {
        if (statusEl) {
          statusEl.textContent = '✅ Inscrito com e-mail verificado: ' + (d.email_masked || '');
          statusEl.style.color = '#047857';
          statusEl.style.fontWeight = '600';
        }
        if (emailForm) emailForm.hidden = true;
      } else {
        if (statusEl) statusEl.textContent = 'Você ainda não cadastrou seu e-mail na newsletter.';
        if (emailForm) emailForm.hidden = false;
      }
    })
    .catch(function () {
      if (statusEl) statusEl.textContent = 'Não foi possível verificar o status agora.';
      if (emailForm) emailForm.hidden = false;
    });

  if (emailForm) {
    emailForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = (emailInput && emailInput.value || '').trim();
      if (!email) return;
      setFeedback('Enviando código de verificação…', true);
      fetch('/api/newsletter/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'request_otp', email: email }),
      })
        .then(function (r) { return r.json().then(function (d) { return { ok: r.ok, d: d }; }); })
        .then(function (res) {
          if (!res.ok) {
            setFeedback(res.d.error || 'Erro ao solicitar código.', false);
            return;
          }
          setFeedback(res.d.message || 'Código enviado!', true);
          if (res.d.delivery === 'sent' && otpForm) {
            otpForm.hidden = false;
            if (otpInput) otpInput.focus();
          }
        })
        .catch(function () {
          setFeedback('Erro de conexão.', false);
        });
    });
  }

  if (otpForm) {
    otpForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var code = (otpInput && otpInput.value || '').trim();
      if (!code) return;
      setFeedback('Verificando código…', true);
      fetch('/api/newsletter/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'verify_otp', code: code }),
      })
        .then(function (r) { return r.json().then(function (d) { return { ok: r.ok, d: d }; }); })
        .then(function (res) {
          if (!res.ok) {
            setFeedback(res.d.error || 'Código inválido.', false);
            return;
          }
          setFeedback(res.d.message || 'Verificado!', true);
          if (statusEl) {
            statusEl.textContent = '✅ Inscrito com e-mail verificado: ' + (res.d.email_masked || '');
            statusEl.style.color = '#047857';
            statusEl.style.fontWeight = '600';
          }
          if (emailForm) emailForm.hidden = true;
          if (otpForm) otpForm.hidden = true;
        })
        .catch(function () {
          setFeedback('Erro de conexão.', false);
        });
    });
  }
})();
