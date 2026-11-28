// Seat reservations & table finder.
//  GET  /api/seats?status            -> reservation window + whether tables are out
//  GET  /api/seats?q=<name>          -> find a guest's table (or confirm they're registered)
//  GET  /api/seats?table=<n>         -> who sits at a table
//  POST /api/seats {action:"register", name, side, phone, guests[]}
//  Admin (album cookie): GET ?admin=1 | ?admin=csv, POST {action:"generate"|"delete"|"move"}
import { json, isLoggedIn } from "./_lib.js";
import {
  seatingSettings, isClosed, keyOf, cleanName, getPerson, savePerson, deletePerson,
  loadPeople, loadSeating, saveSeating, currentSeating, generate, search, placeParty
} from "./_seating.js";

const noStore = { "cache-control": "no-store" };
const tableLabel = (cfg, t) => cfg.tableNames[t] || "";

export async function GET(request) {
  const url = new URL(request.url);
  const p = url.searchParams;
  const cfg = seatingSettings();

  if (p.has("admin")) {
    if (!isLoggedIn(request)) return json({ error: "Locked" }, 401);
    const [people, seating] = await Promise.all([loadPeople(), loadSeating()]);
    people.sort((a, b) => b.createdAt - a.createdAt);
    if (p.get("admin") === "csv") {
      const where = new Map((seating?.index || []).map((x) => [x.key, x.table]));
      const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
      const rows = [["Name", "Side", "Phone", "Registered with", "Table", "Registered at"]].concat(
        people.map((x) => [x.name, x.side, x.phone, x.partyNames && x.partyNames[0] !== x.name ? x.partyNames[0] : "", where.get(x.key) || "", new Date(x.createdAt).toISOString()]));
      return new Response(rows.map((r) => r.map(esc).join(",")).join("\n"), {
        headers: { "content-type": "text/csv; charset=utf-8", "content-disposition": 'attachment; filename="guest-list.csv"', ...noStore }
      });
    }
    return json({ people, seating, closes: cfg.closes, closed: isClosed(cfg), settings: { seatsPerTable: cfg.seatsPerTable, tableCount: cfg.tableCount, reserved: [...cfg.reserved] } }, 200, noStore);
  }

  if (p.has("status")) {
    const s = await loadSeating();
    return json({ closes: cfg.closes, closed: isClosed(cfg), seated: !!s || isClosed(cfg) }, 200, noStore);
  }

  if (p.has("table")) {
    const t = parseInt(p.get("table"), 10);
    const s = await currentSeating();
    return json({ table: t, name: tableLabel(cfg, t), guests: s ? s.tables[t] || [] : null }, 200, noStore);
  }

  const q = cleanName(p.get("q"));
  if (q.length < 2) return json({ error: "Type at least 2 letters" }, 400);
  const seating = await currentSeating();
  if (seating) {
    const matches = search(seating, q).map((m) => ({
      name: m.name, table: m.table, tableName: tableLabel(cfg, m.table),
      tablemates: (seating.tables[m.table] || []).filter((n) => n !== m.name)
    }));
    if (matches.length) return json({ status: "seated", matches }, 200, noStore);
    const person = await getPerson(keyOf(q));
    if (person) return json({ status: "registered", name: person.name, closes: cfg.closes }, 200, noStore);
    return json({ status: "not_found", open: !isClosed(cfg), closes: cfg.closes }, 200, noStore);
  }
  const person = await getPerson(keyOf(q));
  if (person) return json({ status: "registered", name: person.name, closes: cfg.closes }, 200, noStore);
  return json({ status: "not_found", open: !isClosed(cfg), closes: cfg.closes }, 200, noStore);
}

export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const cfg = seatingSettings();

  if (body.action === "register") {
    if (body.website) return json({ ok: true, names: [] }); // honeypot for bots
    if (isClosed(cfg)) return json({ error: "Reservations have closed. Please speak to the couple or an usher." }, 403);
    const name = cleanName(body.name);
    if (name.length < 3 || !/[a-zA-Z]/.test(name)) return json({ error: "Please enter your full name" }, 400);
    const side = cfg.sides.includes(body.side) ? body.side : "";
    const phone = String(body.phone || "").replace(/[^\d+ ]/g, "").slice(0, 20);
    const extra = (Array.isArray(body.guests) ? body.guests : []).map(cleanName).filter((n) => n.length >= 2).slice(0, cfg.maxGuests);
    const names = [name, ...extra.filter((n) => keyOf(n) !== keyOf(name))];
    const party = keyOf(name);
    const now = Date.now();
    const existing = await getPerson(party);
    const members = names.map((n, i) => ({
      key: keyOf(n), name: n, party, partyNames: names, side, phone: i === 0 ? phone : "",
      createdAt: (i === 0 && existing?.createdAt) || now + i
    }));
    await Promise.all(members.map(savePerson));
    // Tables already assigned (by the couple, before the deadline)? Seat this party straight away.
    const seating = await loadSeating();
    let table = null;
    if (seating) {
      placeParty(seating, members, cfg);
      await saveSeating(seating);
      table = seating.index.find((x) => x.key === party)?.table ?? null;
    }
    return json({ ok: true, updated: !!existing, names, closes: cfg.closes, table });
  }

  if (!isLoggedIn(request)) return json({ error: "Locked" }, 401);

  if (body.action === "generate") {
    const s = await generate();
    return json({ ok: true, tables: Object.keys(s.tables).length, guests: s.index.length });
  }
  if (body.action === "delete" && body.key) {
    await deletePerson(String(body.key));
    return json({ ok: true });
  }
  if (body.action === "move" && body.key && body.table) {
    const s = await loadSeating();
    if (!s) return json({ error: "Generate the tables first" }, 400);
    const entry = s.index.find((x) => x.key === body.key);
    const to = parseInt(body.table, 10);
    if (!entry || !(to > 0)) return json({ error: "Not found" }, 404);
    s.tables[entry.table] = (s.tables[entry.table] || []).filter((n) => n !== entry.name);
    if (!s.tables[entry.table].length) delete s.tables[entry.table];
    (s.tables[to] = s.tables[to] || []).push(entry.name);
    entry.table = to;
    await saveSeating(s);
    return json({ ok: true });
  }
  return json({ error: "Unknown action" }, 400);
}
