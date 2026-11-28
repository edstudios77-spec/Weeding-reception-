// POST /api/photos {pin} — unlocks the album (sets a cookie).
// GET  /api/photos        — lists every uploaded photo (album must be unlocked).
import { list } from "@vercel/blob";
import { PREFIX, json, pinMatches, sessionCookie, isLoggedIn } from "./_lib.js";

export async function POST(request) {
  if (!process.env.GALLERY_PIN) return json({ error: "Album passcode is not set up yet (GALLERY_PIN)" }, 500);
  const { pin } = await request.json().catch(() => ({}));
  if (!pinMatches(pin)) return json({ error: "Wrong passcode" }, 401);
  return json({ ok: true }, 200, { "set-cookie": sessionCookie() });
}

export async function GET(request) {
  if (!isLoggedIn(request)) return json({ error: "Locked" }, 401);
  if (new URL(request.url).searchParams.has("check")) return json({ ok: true }, 200, { "cache-control": "no-store" });
  const all = [];
  let cursor;
  do {
    const page = await list({ prefix: PREFIX, cursor, limit: 1000 });
    all.push(...page.blobs);
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);

  const photos = all
    .sort((a, b) => new Date(b.uploadedAt) - new Date(a.uploadedAt))
    .map((b) => {
      const m = b.pathname.match(/__([^./]+?)(?:-[A-Za-z0-9]{20,})?\.\w+$/);
      const by = m && m[1] !== "guest" ? m[1].replace(/-/g, " ") : "";
      return { src: "/api/photo?p=" + encodeURIComponent(b.pathname), by, at: b.uploadedAt, size: b.size };
    });
  return json({ photos }, 200, { "cache-control": "no-store" });
}
