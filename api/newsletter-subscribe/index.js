const crypto = require("crypto");
const { BlobServiceClient } = require("@azure/storage-blob");

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const OTP_TTL_MS = 10 * 60 * 1000; // 10 minutes
const OTP_MAX_ATTEMPTS = 5;
const OTP_RESEND_COOLDOWN_MS = 60 * 1000; // 60 seconds
const COOKIE_NAME = "cs_nl_verified";

function getPrincipal(req) {
  const header = req.headers["x-ms-client-principal"];
  if (!header) return null;
  try {
    return JSON.parse(Buffer.from(header, "base64").toString("utf8"));
  } catch {
    return null;
  }
}

function sha256(str) {
  return crypto.createHash("sha256").update(String(str)).digest("hex");
}

function hmacSha256B64(keyBuf, data) {
  return crypto.createHmac("sha256", keyBuf).update(data).digest("base64");
}

function maskEmail(email) {
  const [user, dom] = String(email || "").split("@");
  if (!user || !dom) return "";
  const shown = user.length <= 2 ? user[0] : user.slice(0, 2);
  return `${shown}***@${dom}`;
}

function parseCookies(cookieHeader) {
  const out = {};
  String(cookieHeader || "")
    .split(";")
    .forEach((pair) => {
      const idx = pair.indexOf("=");
      if (idx === -1) return;
      const k = pair.slice(0, idx).trim();
      const v = pair.slice(idx + 1).trim();
      if (k) out[k] = decodeURIComponent(v);
    });
  return out;
}

function timingSafeStrEqual(a, b) {
  const bufA = Buffer.from(String(a || ""), "utf8");
  const bufB = Buffer.from(String(b || ""), "utf8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function getCookieSecret() {
  return (
    process.env.NEWSLETTER_COOKIE_SECRET ||
    process.env.AZURE_STORAGE_CONNECTION_STRING ||
    ""
  );
}

function signCookie(userHash, emailMasked) {
  const secret = getCookieSecret();
  if (!secret) return "";
  const payload = Buffer.from(JSON.stringify({ h: userHash, m: emailMasked, t: Date.now() })).toString("base64url");
  const sig = crypto.createHmac("sha256", secret).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}

function verifyCookie(cookieVal) {
  const secret = getCookieSecret();
  if (!secret || !cookieVal || !cookieVal.includes(".")) return null;
  const [payload, sig] = cookieVal.split(".");
  const expected = crypto.createHmac("sha256", secret).update(payload).digest("base64url");
  if (!timingSafeStrEqual(sig, expected)) return null;
  try {
    return JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
  } catch {
    return null;
  }
}

async function getPrivateContainer() {
  const connStr = process.env.AZURE_STORAGE_CONNECTION_STRING;
  const name = process.env.AI_QUOTA_CONTAINER || "ai-quotas";
  if (!connStr) return null;
  return BlobServiceClient.fromConnectionString(connStr).getContainerClient(name);
}

async function readJsonBlob(container, blobName) {
  if (!container) return null;
  try {
    const dl = await container.getBlockBlobClient(blobName).download();
    const chunks = [];
    for await (const ch of dl.readableStreamBody) chunks.push(ch);
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    return null;
  }
}

async function writeJsonBlob(container, blobName, obj) {
  if (!container) return;
  const payload = JSON.stringify(obj);
  await container.getBlockBlobClient(blobName).upload(payload, Buffer.byteLength(payload), {
    blobHTTPHeaders: { blobContentType: "application/json" },
  });
}

async function deleteBlob(container, blobName) {
  if (!container) return;
  try {
    await container.getBlockBlobClient(blobName).deleteIfExists();
  } catch {
    // ignore
  }
}

// Parse ACS Connection String: endpoint=https://...;accesskey=...
function parseAcsConnectionString(connStr) {
  const map = {};
  String(connStr || "")
    .split(";")
    .forEach((part) => {
      const idx = part.indexOf("=");
      if (idx === -1) return;
      map[part.slice(0, idx).trim().toLowerCase()] = part.slice(idx + 1).trim();
    });
  return { endpoint: (map.endpoint || "").replace(/\/+$/, ""), accessKey: map.accesskey || "" };
}

// Send OTP via Azure Communication Services Email REST API (zero extra npm deps!)
async function sendOtpEmailAcs(toEmail, otpCode) {
  const connStr = (process.env.ACS_EMAIL_CONNECTION_STRING || "").trim();
  const sender = (process.env.ACS_EMAIL_SENDER || "").trim();
  if (!connStr || !sender) return { sent: false, reason: "acs_not_configured" };

  const { endpoint, accessKey } = parseAcsConnectionString(connStr);
  if (!endpoint || !accessKey) return { sent: false, reason: "acs_invalid_conn" };

  const pathAndQuery = "/emails:send?api-version=2023-03-31";
  const url = `${endpoint}${pathAndQuery}`;
  const host = new URL(endpoint).host;
  const utcDate = new Date().toUTCString();
  const payloadObj = {
    senderAddress: sender,
    content: {
      subject: `Seu código de verificação CloudSquad: ${otpCode}`,
      plainText: `Olá!\n\nSeu código de verificação para receber a newsletter do CloudSquad é:\n\n${otpCode}\n\nEste código expira em 10 minutos.\nSe você não solicitou isso, ignore este e-mail.`,
    },
    recipients: {
      to: [{ address: toEmail }],
    },
  };
  const bodyStr = JSON.stringify(payloadObj);
  const contentHash = crypto.createHash("sha256").update(bodyStr, "utf8").digest("base64");
  const stringToSign = `POST\n${pathAndQuery}\n${utcDate};${host};${contentHash}`;
  const signature = hmacSha256B64(Buffer.from(accessKey, "base64"), stringToSign);

  const resp = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-ms-date": utcDate,
      "x-ms-content-sha256": contentHash,
      Authorization: `HMAC-SHA256 SignedHeaders=x-ms-date;host;x-ms-content-sha256&Signature=${signature}`,
    },
    body: bodyStr,
  });
  if (!resp.ok) {
    return { sent: false, reason: `acs_http_${resp.status}` };
  }
  return { sent: true, provider: "acs" };
}

async function sendOtpEmailMailgun(toEmail, otpCode) {
  const apiKey = (process.env.MAILGUN_API_KEY || "").trim();
  const domain = (process.env.MAILGUN_DOMAIN || "").trim();
  if (!apiKey || !domain) return { sent: false, reason: "mailgun_not_configured" };

  const base = (process.env.MAILGUN_API_BASE || "https://api.mailgun.net").replace(/\/+$/, "");
  const from = (process.env.MAILGUN_FROM || `CloudSquad <newsletter@${domain}>`).trim();
  const auth = "Basic " + Buffer.from(`api:${apiKey}`).toString("base64");
  const body = new URLSearchParams({
    from,
    to: toEmail,
    subject: `Seu código de verificação CloudSquad: ${otpCode}`,
    text: `Olá!\n\nSeu código de verificação para receber a newsletter do CloudSquad é:\n\n${otpCode}\n\nEste código expira em 10 minutos.\nSe você não solicitou isso, ignore este e-mail.`,
  });

  const resp = await fetch(`${base}/v3/${domain}/messages`, {
    method: "POST",
    headers: { Authorization: auth, "Content-Type": "application/x-www-form-urlencoded" },
    body: body.toString(),
  });
  if (!resp.ok) return { sent: false, reason: `mailgun_http_${resp.status}` };
  return { sent: true, provider: "mailgun" };
}

async function sendOtpEmailBrevo(toEmail, otpCode) {
  const apiKey = (process.env.BREVO_API_KEY || "").trim();
  const senderEmail = (process.env.BREVO_SENDER_EMAIL || "no-reply@cloudsquad.com.br").trim();
  const senderName = (process.env.BREVO_SENDER_NAME || "CloudSquad").trim();
  if (!apiKey) return { sent: false, reason: "brevo_not_configured" };

  const resp = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      "api-key": apiKey,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      sender: { name: senderName, email: senderEmail },
      to: [{ email: toEmail }],
      subject: `Seu código de verificação CloudSquad: ${otpCode}`,
      textContent: `Olá!\n\nSeu código de verificação para receber a newsletter do CloudSquad é:\n\n${otpCode}\n\nEste código expira em 10 minutos.\nSe você não solicitou isso, ignore este e-mail.`,
    }),
  });
  if (!resp.ok) {
    return { sent: false, reason: `brevo_http_${resp.status}` };
  }
  return { sent: true, provider: "brevo" };
}

async function sendOtpEmail(toEmail, otpCode) {
  const brevoRes = await sendOtpEmailBrevo(toEmail, otpCode);
  if (brevoRes.sent) return brevoRes;
  const acsRes = await sendOtpEmailAcs(toEmail, otpCode);
  if (acsRes.sent) return acsRes;
  const mgRes = await sendOtpEmailMailgun(toEmail, otpCode);
  if (mgRes.sent) return mgRes;
  return { sent: false, reason: brevoRes.reason || acsRes.reason || mgRes.reason || "provider_not_configured" };
}

module.exports = async function (context, req) {
  const principal = getPrincipal(req);
  const isGithubMember = Boolean(principal && principal.userId);
  const cookies = parseCookies(req.headers.cookie);
  const nlCookie = verifyCookie(cookies[COOKIE_NAME]);
  const container = await getPrivateContainer();

  // Resolve identity key: GitHub userId when logged in, otherwise cookie hash or email hash
  const getUserHashForEmail = (cleanEmail) =>
    isGithubMember
      ? sha256(principal.userId).slice(0, 32)
      : sha256(`email:${cleanEmail}`).slice(0, 32);

  // GET -> check current subscription status
  if (String(req.method).toUpperCase() === "GET") {
    if (isGithubMember) {
      const ghHash = sha256(principal.userId).slice(0, 32);
      const sub = await readJsonBlob(container, `_newsletter_subscribers/${ghHash}.json`);
      if (sub && sub.verified) {
        context.res = {
          status: 200,
          headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
          body: {
            ok: true,
            is_github_member: true,
            github: principal.userDetails || "",
            subscribed: true,
            verified: true,
            email_masked: maskEmail(sub.email),
          },
        };
        return;
      }
    }
    if (nlCookie && nlCookie.h) {
      const sub = await readJsonBlob(container, `_newsletter_subscribers/${nlCookie.h}.json`);
      if (sub && sub.verified) {
        context.res = {
          status: 200,
          headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
          body: {
            ok: true,
            is_github_member: isGithubMember,
            github: isGithubMember ? (principal.userDetails || "") : "",
            subscribed: true,
            verified: true,
            email_masked: maskEmail(sub.email),
          },
        };
        return;
      }
    }
    context.res = {
      status: 200,
      headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
      body: {
        ok: true,
        is_github_member: isGithubMember,
        github: isGithubMember ? (principal.userDetails || "") : "",
        subscribed: false,
        verified: false,
        email_masked: "",
      },
    };
    return;
  }

  const { action = "", email = "", code = "" } = req.body || {};
  const cleanEmail = String(email || "").trim().toLowerCase();

  if (action === "request_otp") {
    if (!EMAIL_RE.test(cleanEmail) || cleanEmail.length > 160) {
      context.res = { status: 400, headers: { "Content-Type": "application/json" }, body: { error: "Informe um e-mail válido." } };
      return;
    }

    const userHash = getUserHashForEmail(cleanEmail);
    const otpBlob = `_newsletter_otp/${userHash}.json`;
    const existing = await readJsonBlob(container, otpBlob);
    if (existing && existing.last_sent_at && Date.now() - Number(existing.last_sent_at) < OTP_RESEND_COOLDOWN_MS) {
      const waitSec = Math.ceil((OTP_RESEND_COOLDOWN_MS - (Date.now() - Number(existing.last_sent_at))) / 1000);
      context.res = {
        status: 429,
        headers: { "Content-Type": "application/json" },
        body: { error: `Aguarde ${waitSec}s antes de solicitar outro código.` },
      };
      return;
    }

    const otpCode = String(crypto.randomInt(100000, 999999));
    const otpHash = sha256(`${userHash}|${cleanEmail}|${otpCode}`);
    const delivery = await sendOtpEmail(cleanEmail, otpCode);

    await writeJsonBlob(container, otpBlob, {
      email: cleanEmail,
      otp_hash: otpHash,
      github: isGithubMember ? (principal.userDetails || "") : "",
      expires_at: Date.now() + OTP_TTL_MS,
      last_sent_at: Date.now(),
      attempts: 0,
      delivery_sent: delivery.sent,
    });

    if (!delivery.sent) {
      context.res = {
        status: 200,
        headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
        body: {
          ok: true,
          delivery: "pending_provider",
          email_masked: maskEmail(cleanEmail),
          message: "E-mail validado! O disparo do código OTP será ativado assim que o provedor de e-mail (ACS Email) terminar de provisionar.",
        },
      };
      return;
    }

    context.res = {
      status: 200,
      headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
      body: {
        ok: true,
        delivery: "sent",
        provider: delivery.provider,
        email_masked: maskEmail(cleanEmail),
        message: `Enviamos um código de 6 dígitos para ${maskEmail(cleanEmail)}. Válido por 10 minutos.`,
      },
    };
    return;
  }

  if (action === "verify_otp") {
    const cleanCode = String(code || "").replace(/\D/g, "");
    if (cleanCode.length !== 6) {
      context.res = { status: 400, headers: { "Content-Type": "application/json" }, body: { error: "Digite o código de 6 dígitos." } };
      return;
    }
    if (!isGithubMember && (!EMAIL_RE.test(cleanEmail) || cleanEmail.length > 160)) {
      context.res = { status: 400, headers: { "Content-Type": "application/json" }, body: { error: "Informe o mesmo e-mail usado para solicitar o código." } };
      return;
    }

    const userHash = getUserHashForEmail(cleanEmail);
    const otpBlob = `_newsletter_otp/${userHash}.json`;
    const subBlob = `_newsletter_subscribers/${userHash}.json`;
    const pending = await readJsonBlob(container, otpBlob);
    if (!pending) {
      context.res = { status: 404, headers: { "Content-Type": "application/json" }, body: { error: "Nenhum código pendente. Solicite um novo código." } };
      return;
    }
    if (Date.now() > Number(pending.expires_at || 0)) {
      await deleteBlob(container, otpBlob);
      context.res = { status: 410, headers: { "Content-Type": "application/json" }, body: { error: "Código expirado. Solicite um novo código." } };
      return;
    }
    if (Number(pending.attempts || 0) >= OTP_MAX_ATTEMPTS) {
      await deleteBlob(container, otpBlob);
      context.res = { status: 429, headers: { "Content-Type": "application/json" }, body: { error: "Muitas tentativas. Solicite um novo código." } };
      return;
    }

    const candidateHash = sha256(`${userHash}|${pending.email}|${cleanCode}`);
    if (!timingSafeStrEqual(candidateHash, pending.otp_hash)) {
      await writeJsonBlob(container, otpBlob, { ...pending, attempts: Number(pending.attempts || 0) + 1 });
      context.res = { status: 400, headers: { "Content-Type": "application/json" }, body: { error: "Código incorreto. Tente novamente." } };
      return;
    }

    await writeJsonBlob(container, subBlob, {
      email: pending.email,
      github: isGithubMember ? (principal.userDetails || "") : "",
      user_hash: userHash,
      verified: true,
      auth_method: isGithubMember ? "github+otp" : "email+otp",
      verified_at: new Date().toISOString(),
    });
    await deleteBlob(container, otpBlob);

    const masked = maskEmail(pending.email);
    const token = signCookie(userHash, masked);
    const headers = { "Content-Type": "application/json", "Cache-Control": "no-store" };
    if (token) {
      headers["Set-Cookie"] = `${COOKIE_NAME}=${encodeURIComponent(token)}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=31536000`;
    }

    context.res = {
      status: 200,
      headers,
      body: {
        ok: true,
        subscribed: true,
        verified: true,
        email_masked: masked,
        message: "E-mail verificado! Você está inscrito na newsletter do CloudSquad.",
      },
    };
    return;
  }

  context.res = { status: 400, headers: { "Content-Type": "application/json" }, body: { error: "Ação inválida." } };
};
