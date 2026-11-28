// Shared helpers for the photo API (files starting with "_" are not exposed as endpoints).
import { createHmac, timingSafeEqual } from "node:crypto";
import fs from "node:fs";
import path from "node:path";

// The site's settings live in assets/config.js (a browser script). The server reads the
// same file so dates and table settings are never duplicated.
let cachedConfig;
export function siteConfig() {
  if (!cachedConfig) {
    const code = fs.readFileSync(path.join(process.cwd(), "assets", "config.js"), "utf8");
    const win = {};
    new Function("window", code)(win);
    cachedConfig = win.WEDDING;
  }
  return cachedConfig;
}

export const PREFIX = "photos/";
const COOKIE = "album";

export const json = (data, status = 200, headers = {}) =>
  new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json", ...headers } });

function sessionValue() {
  const pin = process.env.GALLERY_PIN || "";
  return createHmac("sha256", pin + "|" + (process.env.BLOB_READ_WRITE_TOKEN || "wedding")).update("album-v1").digest("hex");
}

export function pinMatches(pin) {
  const real = process.env.GALLERY_PIN;
  if (!real || typeof pin !== "string") return false;
  const a = Buffer.from(pin), b = Buffer.from(real);
  return a.length === b.length && timingSafeEqual(a, b);
}

export function sessionCookie() {
  return `${COOKIE}=${sessionValue()}; Path=/; HttpOnly; ${process.env.LOCAL_STORE_DIR ? "" : "Secure; "}SameSite=Lax; Max-Age=${60 * 60 * 24 * 60}`;
}

export function isLoggedIn(request) {
  if (!process.env.GALLERY_PIN) return false;
  const m = (request.headers.get("cookie") || "").match(new RegExp(`(?:^|;\\s*)${COOKIE}=([a-f0-9]+)`));
  if (!m) return false;
  const a = Buffer.from(m[1]), b = Buffer.from(sessionValue());
  return a.length === b.length && timingSafeEqual(a, b);
}
