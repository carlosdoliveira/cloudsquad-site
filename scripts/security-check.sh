#!/usr/bin/env bash
# CloudSquad — Local Open-Source Security Workflow Orchestrator
# Runs Secret Scan, SCA (npm/pip), SAST sinks, Live Headers (A+ check), Auth Gates, and Studio Guardrails.
set -euo pipefail

SITE_DIR="${CLOUDSQUAD_SITE_DIR:-/home/carlosoliveira/.gemini/antigravity/scratch/cloudsquad-site}"
STUDIO_DIR="${CLOUDSQUAD_STUDIO_DIR:-/home/carlosoliveira/.gemini/antigravity/scratch/cloudsquad-studio}"
TARGET_URL="${CLOUDSQUAD_URL:-https://cloudsquad.com.br}"
STUDIO_URL="${CLOUDSQUAD_STUDIO_URL:-http://127.0.0.1:8787}"
FAIL=0

pass() { printf "  [PASS] %s\n" "$1"; }
warn() { printf "  [WARN] %s\n" "$1"; }
fail() { printf "  [FAIL] %s\n" "$1"; FAIL=1; }

echo "============================================================"
echo " CloudSquad Local Security Workflow"
echo "============================================================"

# 1. Secret Scanning (gitleaks if available, else regex fallback)
echo ""
echo "[1/6] Secret Scanning"
if command -v gitleaks >/dev/null 2>&1; then
  if gitleaks detect --source "$SITE_DIR" --no-git --redact >/dev/null 2>&1; then
    pass "gitleaks: zero segredos detectados em cloudsquad-site"
  else
    fail "gitleaks: possíveis segredos detectados em cloudsquad-site"
  fi
else
  if grep -rnE "AccountKey=[A-Za-z0-9+/=]{20,}|SharedAccessSignature=|ghp_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|sk-[A-Za-z0-9_-]{24,}|-----BEGIN (RSA|EC|OPENSSH) PRIVATE KEY-----" \
    "$SITE_DIR/src" "$SITE_DIR/api" "$SITE_DIR/public" "$SITE_DIR/.github" >/dev/null 2>&1; then
    fail "regex secret scan: possível segredo encontrado em cloudsquad-site"
  else
    pass "regex secret scan: zero segredos em src/, api/, public/, .github/ (dica: instale gitleaks para cobertura total)"
  fi
fi

# 2. SCA — Dependency Vulnerability Audit
echo ""
echo "[2/6] SCA (npm audit & pip check)"
export PATH="$HOME/.nvm/versions/node/v22.24.0/bin:$PATH"
if (cd "$SITE_DIR" && npm audit --audit-level=high >/dev/null 2>&1); then
  pass "npm audit: 0 vulnerabilidades high/critical"
else
  fail "npm audit: vulnerabilidades high/critical encontradas"
fi
if [[ -x "$STUDIO_DIR/.venv/bin/pip" ]]; then
  if "$STUDIO_DIR/.venv/bin/pip" check >/dev/null 2>&1; then
    pass "pip check (Studio): dependências íntegras"
  else
    warn "pip check (Studio): inconsistência detectada"
  fi
fi

# 3. SAST — Static Application Security Testing
echo ""
echo "[3/6] SAST (semgrep ou scan de sinks)"
if command -v semgrep >/dev/null 2>&1; then
  if semgrep --config auto --error --quiet "$SITE_DIR/api" "$STUDIO_DIR/app.py" >/dev/null 2>&1; then
    pass "semgrep: zero achados críticos"
  else
    fail "semgrep: achados detectados"
  fi
else
  if grep -rnE "shell\s*=\s*True|os\.system\(|eval\(|new Function\(" "$SITE_DIR/api" "$STUDIO_DIR/app.py" >/dev/null 2>&1; then
    fail "sinks perigosos (shell=True/os.system/eval) encontrados"
  else
    pass "sinks perigosos: zero ocorrências em api/ e app.py (dica: instale semgrep para regras avançadas)"
  fi
fi

# 4. Live HTTP Security Headers (A+ validation)
echo ""
echo "[4/6] Live HTTP Security Headers ($TARGET_URL)"
HDRS="$(curl -sI "$TARGET_URL" | tr -d '\r')"
check_hdr() {
  local label="$1" pattern="$2"
  if echo "$HDRS" | grep -iqE "$pattern"; then
    pass "$label"
  else
    fail "$label (ausente ou fora do padrão)"
  fi
}
check_hdr "HSTS (max-age=31536000; includeSubDomains; preload)" "^strict-transport-security:.*max-age=31536000.*includeSubDomains.*preload"
check_hdr "CSP sem script-src 'unsafe-inline'" "^content-security-policy:.*object-src 'none'.*frame-ancestors 'none'"
if echo "$HDRS" | grep -iqE "^content-security-policy:.*script-src[^;]*'unsafe-inline'"; then
  fail "CSP ainda contém 'unsafe-inline' em script-src (impede nota A+)"
else
  pass "CSP script-src livre de 'unsafe-inline'"
fi
if echo "$HDRS" | grep -iqE "^x-xss-protection:\s*1"; then
  fail "X-XSS-Protection está em modo legado '1; mode=block' (defina como 0)"
else
  pass "X-XSS-Protection seguro (0 ou ausente)"
fi
check_hdr "X-Frame-Options: DENY" "^x-frame-options:\s*DENY"
check_hdr "X-Content-Type-Options: nosniff" "^x-content-type-options:\s*nosniff"
check_hdr "Referrer-Policy: strict-origin-when-cross-origin" "^referrer-policy:\s*strict-origin-when-cross-origin"
check_hdr "Permissions-Policy presente" "^permissions-policy:"
check_hdr "Cross-Origin-Opener-Policy: same-origin" "^cross-origin-opener-policy:\s*same-origin"
check_hdr "Cross-Origin-Resource-Policy: same-origin" "^cross-origin-resource-policy:\s*same-origin"

# 5. Live Auth Gate Checks
echo ""
echo "[5/6] Auth Gates (rotas protegidas devem retornar 302 ou 401; newsletter pública deve retornar 200)"
for route in "/api/media/list" "/api/ai/chat" "/admin/"; do
  CODE="$(curl -s -o /dev/null -w '%{http_code}' "$TARGET_URL$route")"
  if [[ "$CODE" == "302" || "$CODE" == "401" || "$CODE" == "403" ]]; then
    pass "$route -> HTTP $CODE (bloqueado)"
  else
    fail "$route -> HTTP $CODE (EXPOSTO!)"
  fi
done
NL_CODE="$(curl -s -o /dev/null -w '%{http_code}' "$TARGET_URL/api/newsletter/subscribe")"
if [[ "$NL_CODE" == "200" ]]; then
  pass "/api/newsletter/subscribe -> HTTP 200 (aberto para inscrição pública com OTP)"
else
  fail "/api/newsletter/subscribe -> HTTP $NL_CODE (esperado 200)"
fi

# 6. Local CloudSquad Studio Guardrails
echo ""
echo "[6/6] CloudSquad Studio Local Guardrails"
for f in "$STUDIO_DIR/data/studio.db" "$STUDIO_DIR/data/ai_harness.json"; do
  if [[ -f "$f" ]]; then
    MODE="$(stat -c '%a' "$f")"
    if [[ "$MODE" == "600" ]]; then
      pass "$(basename "$f") permissão $MODE"
    else
      fail "$(basename "$f") permissão $MODE (esperado 600)"
    fi
  fi
done
if curl -s -o /dev/null -w '%{http_code}' "$STUDIO_URL/api/health" | grep -q "200"; then
  CSRF_CODE="$(curl -s -o /dev/null -w '%{http_code}' -X POST -H 'Content-Type: application/json' -d '{"title":"x"}' "$STUDIO_URL/api/content/preflight")"
  [[ "$CSRF_CODE" == "403" ]] && pass "Studio CSRF block -> HTTP 403" || fail "Studio CSRF não bloqueou -> HTTP $CSRF_CODE"
  HOST_CODE="$(curl -s -o /dev/null -w '%{http_code}' -H 'Host: evil.example.com' "$STUDIO_URL/api/health")"
  [[ "$HOST_CODE" == "403" ]] && pass "Studio Host allowlist -> HTTP 403" || fail "Studio Host não bloqueou -> HTTP $HOST_CODE"
else
  warn "Studio não está ativo em $STUDIO_URL (ignorado)"
fi

echo ""
echo "============================================================"
if [[ "$FAIL" -eq 0 ]]; then
  echo " RESULTADO: PASS (todos os checks críticos aprovados)"
  exit 0
else
  echo " RESULTADO: FAIL (revise os itens [FAIL] acima)"
  exit 1
fi
