(function () {
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  // Update member badge when on /membros/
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
  var sendBtn = document.getElementById('nl-send-btn');
  var otpSlot = document.getElementById('nl-otp-slot');
  var fbEl = document.getElementById('nl-feedback');
  var pendingEmail = '';
  var cooldownTimer = null;

  function setFeedback(msg, ok) {
    if (!fbEl) return;
    fbEl.textContent = msg;
    fbEl.style.color = ok ? '#047857' : '#b91c1c';
    fbEl.style.fontWeight = '600';
  }

  function clearOtpStep() {
    if (otpSlot) otpSlot.innerHTML = '';
    if (cooldownTimer) { clearInterval(cooldownTimer); cooldownTimer = null; }
  }

  function startResendCooldown(btn, seconds) {
    if (!btn) return;
    var left = seconds;
    btn.disabled = true;
    btn.textContent = 'Reenviar código (' + left + 's)';
    if (cooldownTimer) clearInterval(cooldownTimer);
    cooldownTimer = setInterval(function () {
      left--;
      if (left <= 0) {
        clearInterval(cooldownTimer);
        cooldownTimer = null;
        btn.disabled = false;
        btn.textContent = 'Reenviar código';
      } else {
        btn.textContent = 'Reenviar código (' + left + 's)';
      }
    }, 1000);
  }

  function renderOtpStep(maskedEmail) {
    if (!otpSlot) return;
    otpSlot.innerHTML = '';

    var form = document.createElement('form');
    form.id = 'nl-otp-form';
    form.style.cssText = 'display:flex;flex-direction:column;gap:0.55rem;margin-top:0.65rem;';

    var label = document.createElement('label');
    label.htmlFor = 'nl-otp-input';
    label.textContent = 'Código de 6 dígitos enviado para ' + (maskedEmail || pendingEmail) + ':';
    label.style.cssText = 'font-size:0.83rem;color:#3f3f3f;font-weight:600;';

    var row = document.createElement('div');
    row.style.cssText = 'display:flex;gap:0.45rem;flex-wrap:wrap;align-items:center;';

    var input = document.createElement('input');
    input.id = 'nl-otp-input';
    input.type = 'text';
    input.inputMode = 'numeric';
    input.maxLength = 6;
    input.required = true;
    input.placeholder = '000000';
    input.style.cssText = 'width:130px;padding:0.5rem 0.7rem;border:1px solid #d1d5db;border-radius:7px;font-size:0.95rem;letter-spacing:0.2em;text-align:center;';

    var validateBtn = document.createElement('button');
    validateBtn.type = 'submit';
    validateBtn.className = 'btn btn-primary';
    validateBtn.style.cssText = 'padding:0.5rem 0.95rem;font-size:0.85rem;';
    validateBtn.textContent = 'Validar Código';

    row.appendChild(input);
    row.appendChild(validateBtn);

    var helpers = document.createElement('div');
    helpers.style.cssText = 'display:flex;gap:0.85rem;font-size:0.8rem;align-items:center;';

    var resendBtn = document.createElement('button');
    resendBtn.type = 'button';
    resendBtn.style.cssText = 'background:none;border:none;padding:0;color:#c24614;font-weight:600;cursor:pointer;text-decoration:underline;';
    resendBtn.textContent = 'Reenviar código';
    resendBtn.addEventListener('click', function () {
      requestOtp(pendingEmail, resendBtn);
    });

    var changeBtn = document.createElement('button');
    changeBtn.type = 'button';
    changeBtn.style.cssText = 'background:none;border:none;padding:0;color:#595959;cursor:pointer;text-decoration:underline;';
    changeBtn.textContent = 'Alterar e-mail';
    changeBtn.addEventListener('click', function () {
      clearOtpStep();
      if (emailForm) emailForm.hidden = false;
      setFeedback('', true);
      if (emailInput) emailInput.focus();
    });

    helpers.appendChild(resendBtn);
    helpers.appendChild(changeBtn);

    form.appendChild(label);
    form.appendChild(row);
    form.appendChild(helpers);
    otpSlot.appendChild(form);
    input.focus();
    startResendCooldown(resendBtn, 60);

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var code = (input.value || '').replace(/\D/g, '');
      if (code.length !== 6) {
        setFeedback('Digite os 6 dígitos do código.', false);
        return;
      }
      validateBtn.disabled = true;
      setFeedback('Validando código…', true);
      fetch('/api/newsletter/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'verify_otp', email: pendingEmail, code: code }),
      })
        .then(function (r) { return r.json().then(function (d) { return { ok: r.ok, d: d }; }); })
        .then(function (res) {
          if (!res.ok) {
            validateBtn.disabled = false;
            setFeedback(res.d.error || 'Código incorreto.', false);
            return;
          }
          clearOtpStep();
          if (emailForm) emailForm.hidden = true;
          if (statusEl) {
            statusEl.textContent = '✅ Inscrito com e-mail verificado: ' + (res.d.email_masked || '');
            statusEl.style.color = '#047857';
            statusEl.style.fontWeight = '600';
          }
          setFeedback(res.d.message || 'E-mail verificado com sucesso!', true);
        })
        .catch(function () {
          validateBtn.disabled = false;
          setFeedback('Erro de conexão.', false);
        });
    });
  }

  function requestOtp(email, triggerBtn) {
    if (!EMAIL_RE.test(email)) {
      setFeedback('Informe um e-mail válido antes de enviar.', false);
      return;
    }
    if (triggerBtn) triggerBtn.disabled = true;
    setFeedback('Enviando código de verificação…', true);
    fetch('/api/newsletter/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'request_otp', email: email }),
    })
      .then(function (r) { return r.json().then(function (d) { return { ok: r.ok, d: d }; }); })
      .then(function (res) {
        if (triggerBtn) triggerBtn.disabled = false;
        if (!res.ok) {
          setFeedback(res.d.error || 'Erro ao solicitar código.', false);
          return;
        }
        pendingEmail = email;
        setFeedback(res.d.message || 'Código enviado!', true);
        if (res.d.delivery === 'sent') {
          if (emailForm) emailForm.hidden = true;
          renderOtpStep(res.d.email_masked);
        }
      })
      .catch(function () {
        if (triggerBtn) triggerBtn.disabled = false;
        setFeedback('Erro de conexão.', false);
      });
  }

  // Check initial subscription status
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
        clearOtpStep();
      } else {
        if (statusEl) {
          statusEl.textContent = d && d.is_github_member
            ? 'Você ainda não confirmou seu e-mail para receber a newsletter.'
            : 'Informe seu e-mail para receber um código de verificação.';
        }
        if (emailForm) emailForm.hidden = false;
      }
    })
    .catch(function () {
      if (statusEl) statusEl.textContent = 'Informe seu e-mail para se inscrever na newsletter.';
      if (emailForm) emailForm.hidden = false;
    });

  if (emailForm) {
    emailForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = (emailInput && emailInput.value || '').trim().toLowerCase();
      requestOtp(email, sendBtn);
    });
  }
})();
