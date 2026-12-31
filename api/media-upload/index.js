const { BlobServiceClient } = require("@azure/storage-blob");
const path = require("path");

const ALLOWED_TYPES = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif",
  "image/avif",
  "application/pdf",
  "audio/mpeg",
]);

const MIME_TO_EXTS = {
  "image/png": [".png"],
  "image/jpeg": [".jpg", ".jpeg"],
  "image/webp": [".webp"],
  "image/gif": [".gif"],
  "image/avif": [".avif"],
  "application/pdf": [".pdf"],
  "audio/mpeg": [".mp3"],
};

const MAX_BYTES = 10 * 1024 * 1024; // 10 MB

function getPrincipal(req) {
  const header = req.headers["x-ms-client-principal"];
  if (!header) return null;
  try {
    return JSON.parse(Buffer.from(header, "base64").toString("utf8"));
  } catch {
    return null;
  }
}

function sanitizeBaseName(filename) {
  const ext = path.extname(filename || "").toLowerCase().replace(/[^.a-z0-9]/g, "");
  const rawBase = path.basename(filename || "arquivo", path.extname(filename || ""));
  const base = rawBase
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60) || "media";
  return { base, ext };
}

module.exports = async function (context, req) {
  const principal = getPrincipal(req);
  const roles = principal?.userRoles || [];
  if (!principal || !roles.includes("admin")) {
    context.res = { status: 403, body: { error: "Acesso restrito ao administrador." } };
    return;
  }

  const connStr = process.env.AZURE_STORAGE_CONNECTION_STRING;
  const containerName = process.env.AZURE_STORAGE_CONTAINER || "ghost-content";
  if (!connStr) {
    context.res = { status: 500, body: { error: "AZURE_STORAGE_CONNECTION_STRING não configurada." } };
    return;
  }

  const { filename, contentType, base64, folder } = req.body || {};
  if (!filename || !contentType || !base64) {
    context.res = { status: 400, body: { error: "Campos obrigatórios: filename, contentType, base64." } };
    return;
  }

  if (!ALLOWED_TYPES.has(contentType)) {
    context.res = { status: 415, body: { error: `Tipo de arquivo não permitido: ${contentType}` } };
    return;
  }

  const cleanBase64 = String(base64).includes(",") ? String(base64).split(",")[1] : String(base64);
  const buffer = Buffer.from(cleanBase64, "base64");
  if (!buffer.length || buffer.length > MAX_BYTES) {
    context.res = { status: 413, body: { error: "Arquivo vazio ou maior que 10 MB." } };
    return;
  }

  const now = new Date();
  const yyyy = now.getUTCFullYear();
  const mm = String(now.getUTCMonth() + 1).padStart(2, "0");
  const { base, ext } = sanitizeBaseName(filename);

  const allowedExts = MIME_TO_EXTS[contentType] || [];
  if (!allowedExts.includes(ext)) {
    context.res = { status: 400, body: { error: `Extensão (${ext || "vazia"}) incompatível com ${contentType}.` } };
    return;
  }

  const safeFolder = folder === "brand" ? "brand" : `images/${yyyy}/${mm}`;
  const blobName = `${safeFolder}/${base}-${Date.now()}${ext}`;

  try {
    const blobService = BlobServiceClient.fromConnectionString(connStr);
    const container = blobService.getContainerClient(containerName);
    const blockBlob = container.getBlockBlobClient(blobName);

    await blockBlob.uploadData(buffer, {
      blobHTTPHeaders: {
        blobContentType: contentType,
        blobCacheControl: "public, max-age=31536000, immutable",
      },
    });

    context.res = {
      status: 201,
      headers: { "Content-Type": "application/json" },
      body: {
        url: blockBlob.url,
        blobName,
        contentType,
        size: buffer.length,
        uploadedBy: principal.userDetails || "admin",
      },
    };
  } catch (err) {
    context.log.error("Erro no upload para Blob Storage:", err.message);
    context.res = { status: 500, body: { error: "Falha ao enviar arquivo para o Blob Storage." } };
  }
};
