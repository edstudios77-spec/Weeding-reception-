// GET /api/photo?p=<pathname>[&download=1] — streams one photo to the unlocked album.
import { get } from "@vercel/blob";
import { ACCESS, PREFIX, json, isLoggedIn } from "./_lib.js";

export async function GET(request) {
  if (!isLoggedIn(request)) return json({ error: "Locked" }, 401);
  const url = new URL(request.url);
  const p = url.searchParams.get("p") || "";
  if (!p.startsWith(PREFIX) || p.includes("..")) return json({ error: "Not found" }, 404);

  const result = await get(p, { access: ACCESS });
  if (!result || result.statusCode !== 200) return json({ error: "Not found" }, 404);

  const headers = {
    "content-type": result.blob.contentType || "image/jpeg",
    "cache-control": "private, max-age=86400"
  };
  if (url.searchParams.get("download")) {
    headers["content-disposition"] = `attachment; filename="${p.slice(PREFIX.length).replace(/[^\w.-]/g, "_")}"`;
  }
  return new Response(result.stream, { headers });
}
