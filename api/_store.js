// Storage used by every API route. On Vercel this is Vercel Blob (private).
// Locally (LOCAL_STORE_DIR set) the same calls read and write plain files, so the
// whole site can be run and tested without a Blob token: `npm run dev`.
import fs from "node:fs/promises";
import path from "node:path";
import { randomBytes } from "node:crypto";
import * as blob from "@vercel/blob";

const ACCESS = process.env.BLOB_ACCESS === "public" ? "public" : "private";
const LOCAL = process.env.LOCAL_STORE_DIR;

const local = {
  async put(pathname, body, { contentType, addRandomSuffix } = {}) {
    if (addRandomSuffix) pathname = pathname.replace(/(\.\w+)?$/, (ext) => "-" + randomBytes(12).toString("hex") + (ext || ""));
    const file = path.join(LOCAL, pathname);
    await fs.mkdir(path.dirname(file), { recursive: true });
    await fs.writeFile(file, body);
    await fs.writeFile(file + ".meta", JSON.stringify({ contentType, uploadedAt: new Date().toISOString() }));
    return { pathname };
  },
  async get(pathname) {
    try {
      const buf = await fs.readFile(path.join(LOCAL, pathname));
      const meta = JSON.parse(await fs.readFile(path.join(LOCAL, pathname + ".meta"), "utf8"));
      return { stream: new Response(buf).body, contentType: meta.contentType, size: buf.length };
    } catch { return null; }
  },
  async list(prefix) {
    const out = [];
    async function walk(dir) {
      let entries = [];
      try { entries = await fs.readdir(dir, { withFileTypes: true }); } catch { return; }
      for (const e of entries) {
        const full = path.join(dir, e.name);
        if (e.isDirectory()) await walk(full);
        else if (!e.name.endsWith(".meta")) {
          const rel = path.relative(LOCAL, full).split(path.sep).join("/");
          if (rel.startsWith(prefix)) {
            const st = await fs.stat(full);
            out.push({ pathname: rel, size: st.size, uploadedAt: st.mtime });
          }
        }
      }
    }
    await walk(LOCAL);
    return out;
  },
  async del(pathname) {
    await fs.rm(path.join(LOCAL, pathname), { force: true });
    await fs.rm(path.join(LOCAL, pathname + ".meta"), { force: true });
  }
};

const remote = {
  put: (pathname, body, { contentType, addRandomSuffix = false } = {}) =>
    blob.put(pathname, body, { access: ACCESS, contentType, addRandomSuffix, allowOverwrite: !addRandomSuffix }),
  async get(pathname, { fresh = false } = {}) {
    const r = await blob.get(pathname, { access: ACCESS, useCache: !fresh });
    if (!r || r.statusCode !== 200) return null;
    return { stream: r.stream, contentType: r.blob.contentType, size: r.blob.size };
  },
  async list(prefix) {
    const all = [];
    let cursor;
    do {
      const page = await blob.list({ prefix, cursor, limit: 1000 });
      all.push(...page.blobs);
      cursor = page.hasMore ? page.cursor : undefined;
    } while (cursor);
    return all;
  },
  del: (pathname) => blob.del(pathname)
};

export const store = LOCAL ? local : remote;

export async function getJSON(pathname) {
  const r = await store.get(pathname, { fresh: true });
  return r ? new Response(r.stream).json() : null;
}
export const putJSON = (pathname, data) => store.put(pathname, JSON.stringify(data), { contentType: "application/json" });
