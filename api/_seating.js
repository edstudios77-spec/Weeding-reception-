// Seat reservations and automatic table assignment.
// people:  seats/people/<name-key>.json   (one file per guest, so sign-ups never clash)
// seating: seats/seating.json             (written once reservations close, or by the admin)
import { store, getJSON, putJSON } from "./_store.js";
import { siteConfig } from "./_lib.js";

const PEOPLE = "seats/people/";
const SEATING = "seats/seating.json";

export const normalize = (s) => String(s || "").normalize("NFKD").replace(/[̀-ͯ]/g, "")
  .toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
export const keyOf = (name) => normalize(name).split(" ").join("-").slice(0, 60);
export const cleanName = (s) => String(s || "").replace(/\s+/g, " ").trim().slice(0, 60);

export function seatingSettings() {
  const c = siteConfig();
  const s = c.seating || {};
  return {
    closes: s.closes ? new Date(s.closes) : null,
    seatsPerTable: s.seatsPerTable || 10,
    tableCount: s.tableCount || 20,
    reserved: new Set((s.reservedTables || []).map(Number)),
    sides: s.sides || [],
    maxGuests: s.maxGuests ?? 0,
    autoAssign: !!s.autoAssign,
    tableNames: c.tableNames || {},
    fixed: (c.guests || []).filter((g) => g && g.name && g.table)
  };
}
export const isClosed = (cfg = seatingSettings()) => !!cfg.closes && Date.now() > cfg.closes.getTime();

export async function loadPeople() {
  const files = await store.list(PEOPLE);
  const people = [];
  for (let i = 0; i < files.length; i += 25) {
    const batch = await Promise.all(files.slice(i, i + 25).map((f) => getJSON(f.pathname).catch(() => null)));
    people.push(...batch.filter(Boolean));
  }
  return people;
}
export const getPerson = (key) => getJSON(PEOPLE + key + ".json");
export const savePerson = (p) => putJSON(PEOPLE + p.key + ".json", p);
export const deletePerson = (key) => store.del(PEOPLE + key + ".json");
export const loadSeating = () => getJSON(SEATING);
export const saveSeating = (s) => putJSON(SEATING, s);

/* Assign every registered guest to a table.
   - names in config.guests keep the table given there (e.g. the head table)
   - reserved tables are never filled automatically
   - each party (a guest and the people they registered) sits together
   - parties are grouped by side (bride's / groom's people), then by sign-up time */
export function assign(people, cfg = seatingSettings()) {
  const tables = new Map(); // table -> [{name, key, side}]
  const seat = (t, p) => { if (!tables.has(t)) tables.set(t, []); tables.get(t).push(p); };
  const fixedKeys = new Set();
  for (const g of cfg.fixed) { fixedKeys.add(keyOf(g.name)); seat(Number(g.table), { name: cleanName(g.name), key: keyOf(g.name), side: "", fixed: true }); }

  const parties = new Map();
  for (const p of people) {
    if (fixedKeys.has(p.key)) continue;
    const id = p.party || p.key;
    if (!parties.has(id)) parties.set(id, []);
    parties.get(id).push(p);
  }
  const sideRank = (s) => { const i = cfg.sides.indexOf(s); return i < 0 ? cfg.sides.length : i; };
  const ordered = [...parties.values()].map((members) => {
    members.sort((a, b) => (a.key === (a.party || a.key) ? -1 : 0) - (b.key === (b.party || b.key) ? -1 : 0) || a.createdAt - b.createdAt);
    return { members, side: members[0].side, at: Math.min(...members.map((m) => m.createdAt || 0)) };
  }).sort((a, b) => sideRank(a.side) - sideRank(b.side) || a.at - b.at || a.members[0].key.localeCompare(b.members[0].key));

  const free = (t) => cfg.seatsPerTable - (tables.get(t) || []).length;
  const usable = (t) => !cfg.reserved.has(t);
  for (const party of ordered) {
    let left = party.members.slice();
    while (left.length) {
      const need = Math.min(left.length, cfg.seatsPerTable);
      let t = 1;
      while (!(usable(t) && free(t) >= need)) t++;
      const room = Math.min(free(t), left.length);
      left.splice(0, room).forEach((m) => seat(t, { name: m.name, key: m.key, side: m.side }));
    }
  }

  const out = { generatedAt: new Date().toISOString(), seatsPerTable: cfg.seatsPerTable, tables: {}, index: [] };
  [...tables.keys()].sort((a, b) => a - b).forEach((t) => {
    out.tables[t] = tables.get(t).map((p) => p.name);
    tables.get(t).forEach((p) => out.index.push({ key: p.key, name: p.name, table: t }));
  });
  return out;
}

/* Seat a newly registered party in an existing plan without moving anyone else. */
export function placeParty(seating, members, cfg = seatingSettings()) {
  const keys = new Set(members.map((m) => m.key));
  for (const e of seating.index.filter((x) => keys.has(x.key))) {
    seating.tables[e.table] = (seating.tables[e.table] || []).filter((n) => n !== e.name);
    if (!seating.tables[e.table].length) delete seating.tables[e.table];
  }
  seating.index = seating.index.filter((x) => !keys.has(x.key));
  const free = (t) => cfg.seatsPerTable - (seating.tables[t] || []).length;
  let left = members.slice();
  while (left.length) {
    const need = Math.min(left.length, cfg.seatsPerTable);
    let t = 1;
    while (cfg.reserved.has(t) || free(t) < need) t++;
    left.splice(0, Math.min(free(t), left.length)).forEach((m) => {
      (seating.tables[t] = seating.tables[t] || []).push(m.name);
      seating.index.push({ key: m.key, name: m.name, table: t });
    });
  }
  return seating;
}

export async function generate() {
  const seating = assign(await loadPeople());
  await saveSeating(seating);
  return seating;
}

/* Seating if it exists; after reservations close it is created on first request. */
export async function currentSeating() {
  let s = await loadSeating();
  if (!s && isClosed() && seatingSettings().autoAssign) s = await generate();
  return s;
}

/* Give one guest a table (or 0 to take them off the plan). Creates the plan if needed. */
export function setTable(seating, person, table, cfg = seatingSettings()) {
  seating = seating || { generatedAt: new Date().toISOString(), seatsPerTable: cfg.seatsPerTable, tables: {}, index: [] };
  const old = seating.index.find((x) => x.key === person.key);
  if (old) {
    seating.tables[old.table] = (seating.tables[old.table] || []).filter((n) => n !== old.name);
    if (!seating.tables[old.table].length) delete seating.tables[old.table];
    seating.index = seating.index.filter((x) => x.key !== person.key);
  }
  if (table > 0) {
    (seating.tables[table] = seating.tables[table] || []).push(person.name);
    seating.index.push({ key: person.key, name: person.name, table });
  }
  seating.generatedAt = new Date().toISOString();
  return seating;
}

export function search(seating, query) {
  const q = normalize(query);
  if (q.length < 2) return [];
  const qt = q.split(" ");
  return seating.index.map((p) => {
    const n = normalize(p.name), nt = n.split(" ");
    let score = 0;
    if (n === q) score = 100;
    else if (qt.every((t) => nt.some((w) => w.startsWith(t)))) score = 80 - Math.abs(nt.length - qt.length);
    else if (n.includes(q)) score = 50;
    return { ...p, score };
  }).filter((p) => p.score >= 50).sort((a, b) => b.score - a.score).slice(0, 5);
}
