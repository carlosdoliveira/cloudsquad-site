const { BlobServiceClient } = require("@azure/storage-blob");

function getPrincipal(req) {
  const header = req.headers["x-ms-client-principal"];
  if (!header) return null;
  try {
    return JSON.parse(Buffer.from(header, "base64").toString("utf8"));
  } catch {
    return null;
  }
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

  const prefix = req.query?.prefix === "brand" ? "brand/" : "images/";

  try {
    const blobService = BlobServiceClient.fromConnectionString(connStr);
    const container = blobService.getContainerClient(containerName);

    const items = [];
    for await (const blob of container.listBlobsFlat({ prefix })) {
      items.push({
        name: blob.name,
        url: `${container.url}/${blob.name}`,
        size: blob.properties.contentLength || 0,
        contentType: blob.properties.contentType || "",
        lastModified: blob.properties.lastModified ? blob.properties.lastModified.toISOString() : "",
      });
    }

    items.sort((a, b) => (b.lastModified || "").localeCompare(a.lastModified || ""));

    context.res = {
      status: 200,
      headers: { "Content-Type": "application/json" },
      body: {
        container: containerName,
        prefix,
        total: items.length,
        items: items.slice(0, 24),
      },
    };
  } catch (err) {
    context.log.error("Erro ao listar blobs:", err.message);
    context.res = { status: 500, body: { error: "Falha ao listar arquivos do Blob Storage." } };
  }
};
