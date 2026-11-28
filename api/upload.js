// POST /api/upload — guests send one photo per request (body = image bytes).
import { put } from "@vercel/blob";
import { ACCESS, PREFIX, json } from "./_lib.js";

const MAX_BYTES = 4.4 * 1024 * 1024; // Vercel functions accept bodies up to 4.5 MB
const EXT = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/heic": "heic", "image/heif": "heif", "image/gif": "gif" };

export async function POST(request) {
  const type = (request.headers.get("content-type") || "").split(";")[0].trim().toLowerCase();
  if (!EXT[type]) return json({ error: "Please upload a photo (JPEG, PNG, WEBP or HEIC)" }, 415);

  const declared = Number(request.headers.get("content-length") || 0);
  if (declared > MAX_BYTES) return json({ error: "Photo too large" }, 413);

  const body = Buffer.from(await request.arrayBuffer());
  if (!body.length) return json({ error: "Empty file" }, 400);
  if (body.length > MAX_BYTES) return json({ error: "Photo too large" }, 413);

  let name = "";
  try { name = decodeURIComponent(request.headers.get("x-guest-name") || ""); } catch {}
  const slug = name.normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/\s+/g, "-").slice(0, 40) || "guest";
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");

  try {
    const blob = await put(`${PREFIX}${stamp}__${slug}.${EXT[type]}`, body, {
      access: ACCESS,
      contentType: type,
      addRandomSuffix: true
    });
    return json({ ok: true, pathname: blob.pathname });
  } catch (err) {
    console.error("upload failed", err);
    return json({ error: "Upload failed, please try again" }, 500);
  }
}
