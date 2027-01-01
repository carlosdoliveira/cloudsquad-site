const crypto = require("crypto");
const { BlobServiceClient } = require("@azure/storage-blob");

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const OTP_TTL_MS = 10 * 60 * 1000; // 10 minutes
const OTP_MAX_ATTEMPTS = 5;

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

function maskEmail(email) {
  const [user, dom] = String(email || "").split("@");
  if (!user || !dom) return "";
  const shown = user.length <= 2 ? user[0] : user.slice(0, 2);
  return `${shown}***@${dom}`;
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

async function sendOtpEmailMailgun(toEmail, otpCode) {
  const apiKey = (process.env.MAILGUN_API_KEY || "").trim();
  const domain = (process.env.MAILGUN_DOMAIN || "").trim();
  if (!apiKey || !domain) return { sent: false, reason: "provider_not_configured" };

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
  if (!resp.ok) {
    return { sent: false, reason: `mailgun_http_${resp.status}` };
  }
  return { sent: true };
}

function timingSafeHexEqual(a, b) {
  const bufA = Buffer.from(String(a || ""), "utf8");
  const bufB = Buffer.from(String(b || ""), "utf8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

module.exports = async function (context, req) {
  const principal = getPrincipal(req);
  if (!principal || !principal.userId) {
    context.res = { status: 401, headers: { "Content-Type": "application/json" }, body: { error: "Faça login com GitHub." } };
    return;
  }

  const userHash = sha256(principal.userId).slice(0, 32);
  const subBlob = `_newsletter_subscribers/${userHash}.json`;
  const otpBlob = `_newsletter_otp/${userHash}.json`;
  const container = await getPrivateContainer();

  // GET -> check current subscription status
  if (String(req.method).toUpperCase() === "GET") {
    const sub = await readJsonBlob(container, subBlob);
    context.res = {
      status: 200,
      headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
      body: {
        ok: true,
        subscribed: Boolean(sub && sub.verified),
        verified: Boolean(sub && sub.verified),
        email_masked: sub?.email ? maskEmail(sub.email) : "",
        github: principal.userDetails || "",
      },
    };
    return;
  }

  const { action = "", email = "", code = "" } = req.body || {};

  if (action === "request_otp") {
    const cleanEmail = String(email || "").trim().toLowerCase();
    if (!EMAIL_RE.test(cleanEmail) || cleanEmail.length > 160) {
      context.res = { status: 400, headers: { "Content-Type": "application/json" }, body: { error: "Informe um e-mail válido." } };
      return;
    }

    const otpCode = String(crypto.randomInt(100000, 999999));
    const otpHash = sha256(`${userHash}|${cleanEmail}|${otpCode}`);
    const delivery = await sendOtpEmailMailgun(cleanEmail, otpCode);

    await writeJsonBlob(container, otpBlob, {
      email: cleanEmail,
      otp_hash: otpHash,
      github: principal.userDetails || "",
      expires_at: Date.now() + OTP_TTL_MS,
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
          message: "E-mail registrado! O envio automático de código OTP será ativado assim que o provedor de e-mail (MAILGUN_API_KEY / MAILGUN_DOMAIN) for configurado.",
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
    if (!timingSafeHexEqual(candidateHash, pending.otp_hash)) {
      await writeJsonBlob(container, otpBlob, { ...pending, attempts: Number(pending.attempts || 0) + 1 });
      context.res = { status: 400, headers: { "Content-Type": "application/json" }, body: { error: "Código incorreto. Tente novamente." } };
      return;
    }

    await writeJsonBlob(container, subBlob, {
      email: pending.email,
      github: principal.userDetails || "",
      user_hash: userHash,
      verified: true,
      verified_at: new Date().toISOString(),
    });
    await deleteBlob(container, otpBlob);

    context.res = {
      status: 200,
      headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
      body: {
        ok: true,
        subscribed: true,
        verified: true,
        email_masked: maskEmail(pending.email),
        message: "E-mail verificado! Você está inscrito na newsletter do CloudSquad.",
      },
    };
    return;
  }

  context.res = { status: 400, headers: { "Content-Type": "application/json" }, body: { error: "Ação inválida." } };
};
