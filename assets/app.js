/* Layout, icons and page rendering. All content comes from assets/config.js */
(function () {
  const W = window.WEDDING;
  const page = document.body.dataset.page;
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const $ = (sel, el = document) => el.querySelector(sel);

  /* ---------- hand-drawn line icons (48×48) ---------- */
  const S = (inner) => `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
  const flute = (tx, rot) => `<g transform="translate(${tx} 7) rotate(${rot} 0 33)">
      <path d="M-4.2 3.5h8.4"/><path d="M-4.2 3.5c-.4 9 .6 15.5 4.2 17 3.6-1.5 4.6-8 4.2-17"/>
      <path d="M-3.6 10.5c2.4.7 4.8.7 7.2 0" opacity=".7"/><path d="M0 20.5v11.5"/><path d="M-4 33h8"/>
      <circle cx="-.6" cy="14" r=".45"/><circle cx="1.2" cy="12.5" r=".35"/><circle cx=".2" cy="17" r=".4"/></g>`;
  const ICONS = {
    church: S(`<path d="M24 3.5v6M21.6 5.8h4.8"/><path d="M19.5 18 24 10l4.5 8"/><path d="M20.3 17.3v8.2M27.7 17.3v8.2"/>
      <circle cx="24" cy="20.6" r="1.4"/><path d="M11.5 28.5 24 19.8l12.5 8.7"/><path d="M13.8 27v15.5h20.4V27"/>
      <path d="M21.4 42.5v-6.2a2.6 2.6 0 0 1 5.2 0v6.2"/><path d="M16.6 34v-2.6a1.1 1.1 0 0 1 2.2 0V34zM29.2 34v-2.6a1.1 1.1 0 0 1 2.2 0V34z"/>
      <path d="M5 42.5h38"/><path d="M8 42.5v-4.2M8 38.3c-2.6 0-3.6-2.4-3-4.8.6-2.6 1.8-5.6 3-7.5 1.2 1.9 2.4 4.9 3 7.5.6 2.4-.4 4.8-3 4.8z"/>
      <path d="M40 42.5v-4.2M40 38.3c-2.6 0-3.6-2.4-3-4.8.6-2.6 1.8-5.6 3-7.5 1.2 1.9 2.4 4.9 3 7.5.6 2.4-.4 4.8-3 4.8z"/>`),
    glasses: S(flute(19, -13) + flute(29, 13) + `<path d="M24 2.5v3M20.6 4.2l1.4 1.6M27.4 4.2 26 5.8"/>
      <path d="M10 15.5c-1.3-1-2.4-2.6-1.8-4.4.4 1.3 1.4 2 2.6 2.2M38 15.5c1.3-1 2.4-2.6 1.8-4.4-.4 1.3-1.4 2-2.6 2.2" opacity=".6"/>`),
    rings: S(`<circle cx="19.5" cy="29" r="9.5"/><circle cx="19.5" cy="29" r="8" opacity=".45"/><circle cx="29.5" cy="29" r="9.5"/>
      <circle cx="29.5" cy="29" r="8" opacity=".45"/><path d="M16.5 16.5h6l1.6 2.2-4.6 3.6-4.6-3.6z"/><path d="M14.9 18.7h9.2M18 16.5l1.5 5.8 1.5-5.8" opacity=".6"/>
      <path d="M33 10.5v3M31.5 12h3M38 15v2M37 16h2" opacity=".7"/>`),
    dinner: S(`<circle cx="24" cy="26" r="11"/><circle cx="24" cy="26" r="7.2" opacity=".6"/>
      <path d="M7 13.5v6.2a2 2 0 0 0 4 0v-6.2M9 13.5v6M9 21.7v17.8"/><path d="M41 39.5V13.5c-2.6 1.8-3.4 6.8-3.4 11.6H41"/>`),
    cake: S(`<path d="M9 41.5h30"/><path d="M13 41.5V33h22v8.5"/><path d="M16.5 33v-7h15v7"/><path d="M20 26v-6h8v6"/>
      <path d="M13 36.2c2 1.4 3.6-1.2 5.5 0s3.6-1.2 5.5 0 3.6-1.2 5.5 0 3.6-1.2 5.5 0M16.5 28.8c1.7 1.2 3-1 4.6 0s3-1 4.6 0 3-1 4.6 0" opacity=".65"/>
      <path d="M24 20v-4.5"/><path d="M24 15.5c-1.4-1.4-3.4-.4-3.4 1.2 0 1.8 3.4 3.6 3.4 3.6s3.4-1.8 3.4-3.6c0-1.6-2-2.6-3.4-1.2z"/>`),
    dance: S(`<path d="M24 3.5v10.5"/><circle cx="24" cy="26.5" r="12"/><ellipse cx="24" cy="26.5" rx="12" ry="4.3"/>
      <path d="M13.6 20.5h20.8M13.6 32.5h20.8"/><ellipse cx="24" cy="26.5" rx="5.6" ry="12"/><path d="M24 14.5v24"/>
      <path d="M38.5 8.5v5M36 11h5M8.5 13v3.6M6.7 14.8h3.6" opacity=".75"/>`),
    arrival: S(`<path d="M24 39.5S13.5 28.6 13.5 20.8a10.5 10.5 0 0 1 21 0c0 7.8-10.5 18.7-10.5 18.7z"/><circle cx="24" cy="20.8" r="3.8"/>
      <path d="M15 37.8c-4 .8-6.5 2-6.5 3.3 0 2.2 7 4 15.5 4s15.5-1.8 15.5-4c0-1.3-2.5-2.5-6.5-3.3" opacity=".6"/>`),
    camera: S(`<rect x="7" y="15.5" width="34" height="23" rx="3.5"/><path d="M17 15.5l2.6-4.5h8.8l2.6 4.5"/><circle cx="24" cy="27" r="7"/>
      <circle cx="24" cy="27" r="3.6" opacity=".6"/><circle cx="35.2" cy="20.6" r="1"/><path d="M10.5 15.5v-2h4v2"/>`),
    envelope: S(`<rect x="7.5" y="13.5" width="33" height="23" rx="1.6"/><path d="M8 14.5 24 27l16-12.5"/><path d="M8 36 19.5 23.5M40 36 28.5 23.5" opacity=".6"/>
      <path d="M24 33.6c-.9-.9-2.3-.3-2.3.9 0 1.3 2.3 2.5 2.3 2.5s2.3-1.2 2.3-2.5c0-1.2-1.4-1.8-2.3-.9z" transform="translate(0 -9)"/>`),
    seat: S(`<ellipse cx="24" cy="22" rx="12.5" ry="3.4"/><path d="M24 25.4V39M19 39.5h10"/><path d="M21.6 21.6l2.4-4.4 2.4 4.4" opacity=".7"/>
      <path d="M6.5 13.5v26M6.5 30h7.5v9.5M41.5 13.5v26M41.5 30H34v9.5"/>`),
    pin: S(`<path d="M24 41S14 30.5 14 22.5a10 10 0 0 1 20 0c0 8-10 18.5-10 18.5z"/><circle cx="24" cy="22.5" r="3.6"/>`),
    back: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>`,
    sprig: `<svg viewBox="0 0 64 18" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round"><path d="M4 9.5C18 9 36 9 60 8.5"/>
      ${[12, 22, 32, 42].map((x, i) => `<path d="M${x} 9.2c2.6-3.6 6-4.6 8.6-4.2-1.4 2.8-4.6 4.4-8.6 4.2z"/><path d="M${x + 4} 9c2.4 3.4 5.6 4.4 8.2 4-1.4-2.6-4.4-4.2-8.2-4z"/>`).join("")}
      <path d="M52 8.6c2.2-1.6 4.4-1.8 6-1.2" /></svg>`,
    knot: `<svg viewBox="0 0 22 14" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round"><path d="M3 3c3 0 5 2 8 4 3-2 5-4 8-4M3 11c3 0 5-2 8-4 3 2 5 4 8 4"/></svg>`
  };
  const icon = (name, cls = "ico-md") => `<span class="ico ${cls}" aria-hidden="true">${ICONS[name] || ICONS.church}</span>`;
  const sprig = (cls = "") => `<span class="sprig ${cls}" aria-hidden="true">${ICONS.sprig}</span>`;
  const knot = () => `<div class="knot" aria-hidden="true">${ICONS.knot}</div>`;

  Object.assign(ICONS, {
    ext: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8 16 16 8M10 8h6v6"/></svg>`,
    dots: `<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5.5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="18.5" cy="12" r="1.6"/></svg>`,
    close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>`,
    heart: S(`<path d="M24 39S8.5 29.6 8.5 19.2A8 8 0 0 1 24 15.6a8 8 0 0 1 15.5 3.6C39.5 29.6 24 39 24 39z"/><path d="M17 19.5a3.6 3.6 0 0 1 3.4-2.8" opacity=".55"/>`),
    qr: S(`<rect x="9" y="9" width="11" height="11" rx="1"/><rect x="28" y="9" width="11" height="11" rx="1"/><rect x="9" y="28" width="11" height="11" rx="1"/>
      <path d="M13 13h3v3h-3zM32 13h3v3h-3zM13 32h3v3h-3z"/><path d="M28 28h4v4M36 28h3M28 36v3h4M35 33v6h4v-4"/>`),
    album: S(`<rect x="8" y="12" width="26" height="26" rx="1.5"/><path d="M14 8h26v26" opacity=".6"/><path d="M8 32l7.5-7.5 5.5 5.5 4.5-4.5L34 34"/><circle cx="26" cy="19.5" r="2.4"/>`),
    sheet: S(`<path d="M13 6.5h16l7 7V41.5H13z"/><path d="M29 6.5v7h7"/><path d="M18 22h13M18 27.5h13M18 33h9" opacity=".7"/>`),
    dress: S(`<path d="M18.5 5.5 16.5 12l3.2 3.4L12 41.5h24l-7.7-26.1 3.2-3.4-2-6.5"/><path d="M18.5 5.5c1.6 2.9 3.4 4.2 5.5 4.2s3.9-1.3 5.5-4.2"/><path d="M19.8 15.4h8.4M16 33c5 1.6 11 1.6 16 0" opacity=".6"/>`),
    bed: S(`<path d="M6 36V12M42 36V25H6"/><path d="M6 30h36"/><rect x="10" y="18" width="10" height="7" rx="3"/><path d="M22 25v-5a2 2 0 0 1 2-2h14a4 4 0 0 1 4 4v3" opacity=".8"/>`),
    phone: S(`<path d="M14.5 8h5l2.5 7-3.5 2.5a19 19 0 0 0 10 10l2.5-3.5 7 2.5v5a3 3 0 0 1-3 3C21.6 34.5 11.5 24.4 11.5 11a3 3 0 0 1 3-3z"/>`),
    people: S(`<circle cx="17" cy="15" r="5.5"/><circle cx="31" cy="15" r="5.5"/><path d="M7 38c0-7 4.5-11.5 10-11.5S27 31 27 38M21 38c0-7 4.5-11.5 10-11.5S41 31 41 38"/>`),
    ticket: S(`<path d="M7 15.5h34v5a3.5 3.5 0 0 0 0 7v5H7v-5a3.5 3.5 0 0 0 0-7z"/><path d="M30 16v16" stroke-dasharray="2 2.4" opacity=".7"/><path d="M14 21.5h10M14 26.5h7" opacity=".7"/>`)
  });

  /* ---------- helpers ---------- */
  const abs = (u) => new URL(u, location.href).href; // CSS variables resolve paths from the stylesheet, so use full URLs
  const img = (k) => { const v = W.images[k] || W.images.hero; return typeof v === "string" ? { src: v, pos: "50% 40%" } : v; };
  document.documentElement.style.setProperty("--hero-url", `url("${abs(img("hero").src)}")`);
  const photo = (k, cls, inner = "", attrs = "") => { const i = img(k);
    return `<div class="photo ${cls}" data-src="${esc(i.src)}" ${attrs}><div class="ph-img" style='--img:url("${esc(abs(i.src))}");background-position:${esc(i.pos || "50% 40%")}'></div>${inner}</div>`; };
  const names = () => `${esc(W.couple.partner1)}<span class="amp">&amp;</span>${esc(W.couple.partner2)}`;
  const tableName = (n) => (W.tableNames && W.tableNames[n]) || "";
  const timeline = (items, withIcons) => `<ol class="timeline">${items.map((i) => `
      <li>${withIcons ? icon(i.icon || "church", "") : ""}
        <div style="${withIcons ? "" : "grid-column:2 / 4"}">${i.time ? `<div class="t">${esc(i.time)}</div>` : ""}<div class="what">${esc(i.title)}</div>${i.detail ? `<div class="detail">${esc(i.detail)}</div>` : ""}</div></li>`).join("")}</ol>`;
  const timeRule = (t) => `<div class="time-rule">${esc(t || W.dateShort)}</div>`;
  const venue = (v) => v.venue
    ? `<p class="caps venue-name">${esc(v.venue)}</p><p class="addr">${esc(v.address)}${v.dressCode ? `<br>Dress code · ${esc(v.dressCode)}` : ""}</p>`
    : `<p class="caps venue-name">Venue details</p><p class="addr" style="font-style:italic">To be announced soon</p>`;
  const dirUrl = (v) => v.mapQuery ? "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(v.mapQuery) : (v.mapUrl || "");
  const mapBlock = (v) => v.mapQuery ? `<div class="map reveal"><iframe loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Map to ${esc(v.venue)}"
      src="https://www.google.com/maps?q=${encodeURIComponent(v.mapQuery)}&z=15&output=embed"></iframe></div>` : "";
  const dirBtn = (v, cls = "btn") => dirUrl(v) ? `<a class="${cls}" href="${esc(dirUrl(v))}" target="_blank" rel="noopener">${icon("pin", "")}Get directions</a>` : "";
  const S8 = W.seating || {};
  const closesAt = S8.closes ? new Date(S8.closes) : null;
  const fmtDate = (d) => d ? d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }) : "";
  const fmtShort = (d) => d ? d.toLocaleDateString("en-GB", { day: "numeric", month: "long", timeZone: "UTC" }) : "";
  const isOpen = () => !closesAt || Date.now() < closesAt.getTime();
  const store = {
    get: (k) => { try { return localStorage.getItem(k) || ""; } catch (e) { return ""; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  const api = async (url, opts = {}) => {
    const r = await fetch(url, { credentials: "same-origin", ...opts, headers: { "content-type": "application/json", ...(opts.headers || {}) } });
    const data = await r.json().catch(() => ({}));
    if (!r.ok) { const e = new Error(data.error || "Something went wrong. Please try again."); e.status = r.status; throw e; }
    return data;
  };

  const shell = $(".shell");
  const content = $("#content");

  /* ---------- menu (all pages) ---------- */
  const has = (a) => Array.isArray(a) && a.length > 0;
  const MENU = [["index.html", "Home"], ["details.html", "Wedding Details"], ["story.html", "Our Story"], ["style-guide.html", "Style Guide"],
    ["program.html", "Wedding Program"], ["reception.html", "Reception"],
    ...(has(W.bridalParty) ? [["bridal-party.html", "Meet the Bridal Party"]] : []),
    ...(has(W.menu) ? [["menu.html", "Reception Menu"]] : []),
    ...(has(W.accommodation) ? [["accommodation.html", "Accommodation"]] : []),
    ["rsvp.html", "Reserve Your Seat"], ["tables.html", "Find Your Table"], ["photos.html", "Photos"], ["invitation.html", "View Invitation"]];
  const here = location.pathname.split("/").pop() || "index.html";
  if (!document.body.dataset.nomenu) {
    const menu = document.createElement("div");
    menu.className = "menu"; menu.id = "menu";
    menu.innerHTML = `
      <button class="topbtn close" type="button" aria-label="Close menu">${ICONS.close}</button>
      <div class="script mono">${esc(W.couple.monogram)}</div>
      ${sprig()}
      <nav>${MENU.map(([h, l], i) => `<a href="${h}" class="${(h === "index.html" ? "home" : h.replace(".html", "")) === page ? "here" : ""}" style="transition-delay:${60 + i * 40}ms">${l}</a>`).join("")}</nav>
      <div class="caps faint" style="font-size:10px">${esc(W.dateShort)} · ${esc(W.city)}</div>`;
    document.body.append(menu);
    const btn = document.createElement("button");
    btn.className = "topbtn right"; btn.type = "button"; btn.setAttribute("aria-label", "Menu"); btn.innerHTML = ICONS.dots;
    shell.prepend(btn);
    btn.onclick = () => menu.classList.add("open");
    $(".close", menu).onclick = () => menu.classList.remove("open");
    document.addEventListener("keydown", (e) => e.key === "Escape" && menu.classList.remove("open"));
  }

  /* Sub pages get a photo header with a back button */
  function subHeader(title, iconName, photoKey = "story1", kicker = "") {
    const head = document.createElement("div");
    head.innerHTML = `
      <a class="topbtn left" href="index.html" aria-label="Back to home">${ICONS.back}</a>
      ${photo(photoKey, "sub-hero tear-b", `<div class="inner"><div class="script names">${names()}</div><div class="caps">${esc(W.dateShort)}</div></div>`)}
      ${title != null ? `<div class="page-head reveal">${kicker ? `<div class="chapter-label">${esc(kicker)}</div>` : ""}${iconName ? icon(iconName, "ico-lg") : ""}<h1 class="italic-title">${esc(title)}</h1>${sprig()}</div>` : ""}`;
    shell.prepend(...head.childNodes);
  }

  /* Bridal party cards: arched frames, the first (chief) one featured */
  const partyCards = (list) => `<div class="maids">${list.map((p, i) => `
      <figure class="maid reveal ${i === 0 ? "chief" : ""}" style="transition-delay:${(i % 2) * 90}ms">
        <div class="arch">${p.photo ? `<img loading="lazy" src="${esc(p.photo)}" alt="${esc(p.name)}">` : `<div class="noimg"><span class="script">${esc((p.name || "?")[0])}</span></div>`}</div>
        <figcaption>${i === 0 ? `<span class="badge">${esc(p.role)}</span>` : `<span class="caps">${esc(p.role || "")}</span>`}
          <b class="script">${esc(p.name)}</b>${p.note ? `<em>${esc(p.note)}</em>` : ""}</figcaption></figure>`).join("")}</div>`;
  const backTop = () => `<p class="center" style="margin:4px 0 0"><a class="totop" href="#" onclick="scrollTo({top:0,behavior:'smooth'});return false">↑ Back to top</a></p>`;
  const tel = (n) => String(n || "").replace(/[^\d+]/g, "");
  const wa = (n) => { let d = String(n || "").replace(/\D/g, ""); if (d.startsWith("0")) d = "233" + d.slice(1); return "https://wa.me/" + d; };
  const swatches = () => `<div class="swatches">${(W.styleGuide?.colours || []).map((c) => `<div><i style="background:${esc(c.hex)}"></i><span>${esc(c.name)}</span></div>`).join("")}</div>`;
  const foot = () => `<div class="foot"><div class="caps">${esc(W.couple.partner1)} &amp; ${esc(W.couple.partner2)} · ${esc(W.dateShort)}</div></div>`;

  /* ---------- confetti (lilac, purple, blush, gold) ---------- */
  function confetti() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const c = document.createElement("canvas"); c.className = "confetti"; document.body.append(c);
    const ctx = c.getContext("2d"), dpr = Math.min(2, devicePixelRatio || 1);
    const resize = () => { c.width = innerWidth * dpr; c.height = innerHeight * dpr; };
    resize();
    const colors = ["#5c899d", "#c5a25a", "#cfe1e7", "#a9c6d1", "#e3c98f"];
    const parts = Array.from({ length: 140 }, () => ({
      x: innerWidth / 2 + (Math.random() - .5) * 80, y: innerHeight * .42,
      vx: (Math.random() - .5) * 13, vy: -Math.random() * 13 - 4, r: Math.random() * 6 + 4,
      a: Math.random() * Math.PI, va: (Math.random() - .5) * .3, c: colors[(Math.random() * colors.length) | 0], s: Math.random() < .5
    }));
    let t = 0;
    (function frame() {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, innerWidth, innerHeight);
      parts.forEach((p) => {
        p.vy += .32; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.a += p.va;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = p.c; ctx.globalAlpha = Math.max(0, 1 - t / 160);
        if (p.s) ctx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); else { ctx.beginPath(); ctx.arc(0, 0, p.r / 3, 0, 7); ctx.fill(); }
        ctx.restore();
      });
      if (++t < 170) requestAnimationFrame(frame); else c.remove();
    })();
  }

  /* Count-up roll for table numbers */
  function rollTo(el, n) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = n; return; }
    const start = performance.now(), dur = 1300;
    (function step(now) {
      const p = Math.min(1, (now - start) / dur), e = 1 - Math.pow(1 - p, 4);
      el.textContent = p < 1 ? Math.max(1, Math.round(e * n + (1 - e) * Math.random() * Math.max(n, 9))) : n;
      if (p < 1) requestAnimationFrame(step);
    })(start);
  }

  /* Calendar invite */
  function downloadICS() {
    const start = new Date(W.dateTime);
    const end = new Date(start.getTime() + 10 * 36e5);
    const f = (d) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
    const r = W.reception;
    const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//BV//Wedding//EN", "BEGIN:VEVENT",
      `UID:${f(start)}-bv@wedding`, `DTSTAMP:${f(new Date())}`, `DTSTART:${f(start)}`, `DTEND:${f(end)}`,
      `SUMMARY:${W.couple.partner1} & ${W.couple.partner2}'s Wedding`,
      `LOCATION:${[r.venue, r.address].filter(Boolean).join(", ")}`,
      `DESCRIPTION:${location.origin}`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
    a.download = "bernice-and-victor-wedding.ics"; a.click();
  }

  /* ---------- pages ---------- */
  const pages = {
    home() {
      const c = W.ceremony, r = W.reception;
      content.innerHTML = `
        <header class="ahero">
          <div class="niche">
            <div class="k enter" style="animation-delay:.2s">We're getting married</div>
            <h1 class="n enter" style="animation-delay:.35s">${esc(W.couple.partner1)}<span>&amp;</span>${esc(W.couple.partner2)}</h1>
            <div class="d enter" style="animation-delay:.5s">${esc(W.dateShort)}</div>
          </div>
        </header>
        <section class="section hero-info reveal">
          <div class="full">${esc(W.couple.fullName1)}<br>&amp; ${esc(W.couple.fullName2)}</div>
          <div class="facts"><span>${esc(W.dateLong)}</span><i class="dot"></i><span>${esc(W.city)}</span></div>
          <div class="cd-wrap">
            <img class="col" src="assets/gate/column.webp" alt="" aria-hidden="true">
            <div class="cd-mid"><h3 class="script cd-t">Countdown</h3><p class="cd-s">The big day is getting closer</p>
              <div class="chips" id="countdown">
                <div><b data-k="d">0</b><span>Days</span></div><div><b data-k="h">0</b><span>Hours</span></div>
                <div><b data-k="m">0</b><span>Mins</span></div><div><b data-k="s">0</b><span>Secs</span></div>
              </div></div>
            <img class="col r" src="assets/gate/column.webp" alt="" aria-hidden="true">
          </div>
          <div class="cta-row">
            ${isOpen() ? `<a class="btn" href="rsvp.html">Reserve your seat</a>` : `<a class="btn" href="tables.html">Find your table</a>`}
            <a class="btn ghost" href="story.html">Our story</a>
          </div>
        </section>

        <section class="section welcome reveal">
          <div class="chapter-label">Welcome</div>
          <h2 class="italic-title">You're invited</h2>
          ${sprig()}
          <p class="lede">We're getting married, and it would mean the world to us to have you there.</p>
          <p class="body">Thank you for loving us, praying for us and cheering us on. On ${esc(W.dateLong)} we begin our forever — come and celebrate it with us.</p>
          <p class="sig script">${esc(W.couple.partner1)} &amp; ${esc(W.couple.partner2)}</p>
        </section>
        ${knot()}

        <section class="section reveal" style="padding-bottom:4px">
          <div class="chapter-label">Chapter I</div>
          <h2 class="italic-title">How it all began</h2>
          <p class="lede">“${esc(W.story.intro)}”</p>
        </section>
        ${stripHTML()}
        <div class="section reveal" style="padding-top:6px"><a class="link-arrow" href="story.html">Read our story</a></div>

        <section class="section reveal" style="padding-top:18px">
          <div class="chapter-label">Chapter II</div>
          <h2 class="italic-title">The day we say “I do”</h2>
          <p class="soft" style="font-size:15px;margin:2px 0 14px">${esc(W.dateLong)}</p>
        </section>
        <div class="evframe reveal">
          <div class="ev-in">
            <div class="caps ev-k">Join us to celebrate</div>
            <h3 class="script ev-t">Event Details</h3>
            <p class="ev-date">${esc(W.dateLong)}</p>
            ${[["The ceremony", c, "church", "program.html", "Order of service"], ["The reception", r, "glasses", "reception.html", "Program & menu"]].map(([k, v, ic, href, more]) => `
            <div class="ev-block">
              ${icon(ic, "ico-md")}
              <p class="caps">${k}${v.time ? " · " + esc(v.time) : ""}</p>
              <b>${esc(v.venue || "To be announced")}</b><span>${esc(v.address || "")}</span>
              <div class="ev-btns">${dirUrl(v) ? `<a class="pillbtn" href="${esc(dirUrl(v))}" target="_blank" rel="noopener">${icon("pin", "")}Open in Google Maps</a>` : ""}<a class="pillbtn ghost" href="${href}">${more}</a></div>
            </div>`).join(`<div class="ev-sep">${sprig()}</div>`)}
            <button class="pillbtn" type="button" id="evCal">${icon("ticket", "")}Add to calendar</button>
          </div>
        </div>
        <div class="day-head reveal">
          <div class="row">${sprig("flip")}<span class="caps">The day at a glance</span>${sprig()}</div>
        </div>
        <div class="reveal">${timeline(W.day, true)}</div>
        ${knot()}

        ${has(W.bridalParty) ? `<section class="section reveal" id="maids-chapter">
          <div class="chapter-label">Chapter III</div>
          ${icon("people", "ico-lg")}
          <h2 class="italic-title">Her girls</h2>
          <p class="lede" style="margin-bottom:6px">Every love story has its loyal supporters. Meet the women walking beside ${esc(W.couple.partner2)} on her big day.</p>
        </section>
        ${partyCards(W.bridalParty)}
        ${knot()}` : ""}

        <section class="section reveal" id="seat-chapter">
          <div class="chapter-label">Chapter ${has(W.bridalParty) ? "IV" : "III"}</div>
          ${icon("ticket", "ico-lg")}
          <h2 class="italic-title">A seat at our table</h2>
          <ol class="steps">
            <li class="${isOpen() ? "" : "done"}"><div class="n">1</div><div><b>Reserve your seat</b><span>Add your name before ${esc(fmtShort(closesAt))}.</span></div></li>
            <li class="${isOpen() ? "" : "done"}"><div class="n">2</div><div><b>We arrange the seating</b><span>${esc(W.couple.partner1)} &amp; ${esc(W.couple.partner2)} place every guest personally.</span></div></li>
            <li><div class="n">3</div><div><b>Find your table</b><span>Search your name here or scan the QR code at the venue.</span></div></li>
          </ol>
          ${W.headcountNote ? `<p class="lede" style="font-size:16.5px;margin:0 auto 16px">${esc(W.headcountNote)}</p>` : ""}
          <div class="cta-row">
            ${isOpen() ? `<a class="btn" href="rsvp.html">Reserve your seat</a><a class="btn ghost" href="tables.html">Find your table</a>`
              : `<a class="btn" href="tables.html">Find your table</a>`}
          </div>
        </section>

        <div style="height:34px"></div>
        ${photo("story2", "story tear-tb to-mist", `<span class="tear-top"></span>`, "data-parallax")}

        <section class="mist tear-b">
          <div class="reveal">
            <div class="chapter-label">Chapter ${has(W.bridalParty) ? "V" : "IV"}</div>
            ${icon("camera", "ico-md")}
            <h2 class="italic-title">Through your eyes</h2>
            <p>${esc(W.photos.intro)}</p>
            <a class="btn tag" href="photos.html">${esc(W.couple.hashtag || "Upload photos")}</a>
          </div>
        </section>

        <div class="closing reveal">
          <div class="chapter-label">Epilogue</div>
          <div class="script mono" style="margin-top:8px">${esc(W.couple.monogram)}</div>
          ${sprig()}
          <p class="lede" style="margin-top:10px">We can't wait to celebrate with you.</p>
          <div class="caps">${esc(W.dateShort)} · ${esc(W.city)}</div>
        </div>
        <section class="smoke-dir" id="directory">
          <canvas class="smoke-canvas" aria-hidden="true"></canvas>
          <div class="sd-inner">
            <div class="sd-crest reveal">${sprig()}</div>
            <p class="sd-note reveal">Everything you need, in one place. Scan the QR code on your invitation to come back anytime.</p>
            <nav class="sd-list">${MENU.filter(([h]) => h !== "index.html").map(([h, l], i) =>
              `<a class="reveal" style="transition-delay:${i * 40}ms" href="${h}"><span>${l}</span><i>${h === "invitation.html" ? ICONS.ext : "→"}</i></a>`).join("")}</nav>
          </div>
        </section>
        ${foot()}`;
      startCountdown();
      initStrip();
      const ec = $("#evCal"); ec && (ec.onclick = downloadICS);
    },

    story() {
      const s = W.story;
      const chapters = s.chapters.filter((c) => (c.text && c.text.trim()) || (c.photos && c.photos.length));
      subHeader(s.title || "Our Story", "heart", "story1", "Our story");
      const two = (n) => (n < 10 ? "0" : "") + n;
      // one slide per photo; a chapter without photos gets a typographic slide
      const slides = [];
      chapters.forEach((c, ci) => {
        const ph = c.photos && c.photos.length ? c.photos : [null];
        ph.forEach((p) => slides.push({ ci, p, call: c.layout === "phone" }));
      });
      const slide = (sl, i) => {
        const c = chapters[sl.ci];
        const cap = sl.p && sl.p.caption ? sl.p.caption : (sl.p ? "" : "");
        const media = sl.p
          ? `<img src="${esc(sl.p.src)}" alt="${esc(cap || c.title)}" ${i < 3 ? "" : 'loading="lazy"'} decoding="async" draggable="false" style="object-position:${esc(sl.p.pos || "50% 40%")}">`
          : `<div class="cs-type"><span class="m">${esc(W.couple.monogram || "V & B")}</span><span class="d">${esc(W.dateShort)}</span><span class="t">The rest is history</span></div>`;
        return `<figure class="cs-card${sl.p ? "" : " type"}" data-i="${i}" data-ch="${sl.ci}">
          <div class="cs-in">${media}
            <span class="cs-chip">Chapter ${two(sl.ci + 1)}</span>
            ${sl.call ? `<span class="cs-call"><i></i>Video call</span>` : ""}
            ${cap ? `<figcaption>${esc(cap)}</figcaption>` : ""}
          </div></figure>`;
      };
      content.innerHTML = `
        <section class="section reveal" style="padding-bottom:0"><p class="quote">“${esc(s.intro)}”</p></section>
        <div class="cs-pin" style="--n:${slides.length}">
          <div class="cs-sticky">
            <nav class="cs-tabs" aria-label="Chapters">${chapters.map((c, i) => `<button type="button" data-ch="${i}">${two(i + 1)}</button>`).join("")}</nav>
            <div class="cs-stage"><div class="cs-track" aria-label="Our story">${slides.map(slide).join("")}</div></div>
            <div class="cs-ctrl">
              <button type="button" class="cs-arrow" data-d="-1" aria-label="Previous">‹</button>
              <div class="cs-meta"><span class="cs-count"><b>01</b> / ${two(slides.length)}</span><span class="cs-bar"><i></i></span></div>
              <button type="button" class="cs-arrow" data-d="1" aria-label="Next">›</button>
            </div>
            <section class="cs-text" aria-live="polite"></section>
            <p class="cs-hint">Scroll to read our story</p>
          </div>
        </div>
        <section class="chapter reveal">
          <p class="full-names" style="margin-top:6px">${esc(W.couple.fullName1)}<br>&amp;<br>${esc(W.couple.fullName2)}</p>
          <div class="caps" style="margin-top:10px">${esc(W.dateLong)}</div>
        </section>
        <div class="section btn-stack reveal" style="padding:14px 0 22px"><a class="btn" href="${isOpen() ? "rsvp.html" : "tables.html"}">${isOpen() ? "Reserve your seat" : "Find your table"}</a></div>
        ${foot()}`;

      // The section pins to the screen; scrolling the page moves the carousel sideways.
      const pin = $(".cs-pin"), track = $(".cs-track"), cards = [...track.children], text = $(".cs-text");
      const tabs = [...document.querySelectorAll(".cs-tabs button")];
      const count = $(".cs-count b"), bar = $(".cs-bar i"), N = cards.length;
      let active = -1, shownCh = -1, raf = 0;
      const showChapter = (ci) => {
        if (ci === shownCh) return; shownCh = ci;
        const c = chapters[ci];
        text.classList.remove("in"); void text.offsetWidth;
        text.innerHTML = `${c.when ? `<div class="when">${esc(c.when)}</div>` : ""}
          <h2 class="italic-title">${esc(c.title)}</h2>
          ${(c.text || "").split(/\n\n+/).filter(Boolean).map((p) => `<p class="body">${esc(p)}</p>`).join("")}`;
        text.classList.add("in");
        tabs.forEach((t, i) => t.classList.toggle("on", i === ci));
      };
      const range = () => Math.max(1, pin.offsetHeight - innerHeight);
      const pinTop = () => pin.getBoundingClientRect().top + scrollY;
      // each photo rests for a moment, then glides to the next
      const ease = (f) => { const t = Math.min(1, Math.max(0, (f - 0.22) / 0.56)); return t * t * (3 - 2 * t); };
      const layout = () => {
        raf = 0;
        const prog = Math.min(1, Math.max(0, (scrollY - pinTop()) / range()));
        const raw = prog * (N - 1), base = Math.min(N - 2, Math.floor(raw));
        const x = N < 2 ? 0 : base + ease(raw - base);
        const w = cards[0].offsetWidth, gap = 6;
        track.style.transform = `translate3d(${(-x * (w + gap)).toFixed(1)}px,0,0)`;
        cards.forEach((el, i) => {
          const d = i - x, a = Math.abs(d), k = Math.min(a, 1), t = el.firstElementChild;
          t.style.transformOrigin = d < 0 ? "100% 50%" : "0% 50%";
          t.style.transform = `perspective(800px) translateX(${(-Math.sign(d) * Math.max(0, a - 1) * 40).toFixed(1)}px) rotateY(${(-Math.sign(d) * (k * 46 + Math.max(0, a - 1) * 10)).toFixed(2)}deg) scale(${(1 - k * 0.06).toFixed(3)})`;
          el.style.zIndex = String(10 - Math.round(a * 2));
          t.style.setProperty("--dim", (k * 0.35).toFixed(3));
          el.style.visibility = a > 3.2 ? "hidden" : "";
        });
        const best = Math.round(x);
        if (best !== active) {
          active = best;
          cards.forEach((el, i) => el.classList.toggle("on", i === best));
          count.textContent = two(best + 1);
          bar.style.transform = `scaleX(${(best + 1) / N})`;
          showChapter(+cards[best].dataset.ch);
        }
        document.body.classList.toggle("cs-moved", prog > 0.01);
      };
      const tick = () => { raf || (raf = requestAnimationFrame(layout)); };
      const go = (i) => {
        i = Math.max(0, Math.min(N - 1, i));
        scrollTo({ top: pinTop() + (N < 2 ? 0 : (i / (N - 1)) * range()) + 1, behavior: "smooth" });
      };
      addEventListener("scroll", tick, { passive: true });
      addEventListener("resize", tick);
      document.querySelectorAll(".cs-arrow").forEach((b) => (b.onclick = () => go(active + +b.dataset.d)));
      tabs.forEach((t) => (t.onclick = () => go(cards.findIndex((c) => +c.dataset.ch === +t.dataset.ch))));
      cards.forEach((c, i) => c.addEventListener("click", () => i !== active && go(i)));
      // a sideways swipe on the photos also works: it scrolls the page for you
      let sx = null, sy = null;
      track.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
      track.addEventListener("touchend", (e) => {
        if (sx === null) return;
        const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; sx = null;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.3) go(active + (dx < 0 ? 1 : -1));
      }, { passive: true });
      layout();
    },

    program() {
      const c = W.ceremony;
      subHeader("Order of Service", "church", "hero", "Chapter II · The vows");
      content.innerHTML = `
        <section class="section reveal">
          ${timeRule(c.time)}
          ${venue(c)}
          ${dirBtn(c)}
        </section>
        ${mapBlock(c)}
        ${knot()}
        <div class="reveal">${timeline(c.program, false)}</div>
        <div class="section reveal" style="padding-bottom:18px"><a class="btn" href="reception.html">Reception</a></div>
        ${foot()}`;
    },

    reception() {
      const r = W.reception;
      subHeader("Reception", "glasses", "story2", "Chapter II · The celebration");
      content.innerHTML = `
        <section class="section reveal">
          ${timeRule(r.time)}
          ${venue(r)}
          ${dirBtn(r)}
        </section>
        ${mapBlock(r)}
        ${knot()}
        <div class="reveal">${timeline(r.program, false)}</div>
        ${r.menu && r.menu.length ? `
          <section class="section reveal">
            ${icon("dinner", "ico-md")}
            <p class="caps" style="font-size:11px;margin:10px 0 14px">Menu</p>
            ${r.menu.map((m) => `<div class="menu-item">${esc(m)}</div>`).join("")}
          </section>${knot()}` : ""}
        ${has(W.menu) ? `<div class="section reveal" style="padding-bottom:10px"><a class="btn ghost" href="menu.html">${icon("dinner", "")}See the menu</a></div>` : ""}
        <div class="section btn-stack reveal" style="padding-bottom:18px">
          <a class="btn" href="tables.html">Find your table</a>
          <a class="btn ghost" href="photos.html">Share photos</a>
        </div>
        ${foot()}`;
    },

    /* ---------- Reserve your seat ---------- */
    rsvp() {
      subHeader("Reserve your seat", "ticket", "story2", "Chapter III");
      if (!isOpen()) {
        content.innerHTML = `
          <div class="notice-card reveal"><p class="lede" style="margin-top:0">Reservations closed on ${esc(fmtShort(closesAt))}. Thank you for your love.</p>
          <a class="btn" href="tables.html">Find your table</a></div>${foot()}`;
        return;
      }
      const sides = S8.sides || [];
      content.innerHTML = `
        <section class="section reveal" style="padding-bottom:4px">
          <p class="lede" style="margin-top:0">Let us know you're coming and we'll save you a seat.</p>
          ${W.headcountNote ? `<p class="note-card">${esc(W.headcountNote)}</p>` : ""}
          <p class="faint" style="font-size:14px;margin-bottom:6px">Reservations close ${esc(fmtDate(closesAt))}. Your table number will appear on the Find your table page once we've arranged the seating.</p>
        </section>
        <form class="form-card reveal" id="rsvpForm" novalidate>
          <div class="field"><label for="fname">Your full name</label><input id="fname" name="name" type="text" autocomplete="name" required maxlength="60" placeholder="e.g. Ama Serwaa Mensah"></div>
          ${sides.length ? `<div class="field"><label>You're here for</label><div class="pills">${sides.map((s, i) =>
            `<label><input type="radio" name="side" value="${esc(s)}" ${i === 0 ? "" : ""}><span>${esc(s)}</span></label>`).join("")}</div></div>` : ""}
          <div class="field"><label for="phone">Phone (optional)</label><input id="phone" name="phone" type="tel" autocomplete="tel" maxlength="20" placeholder="So we can reach you"></div>
          <input class="hp" name="website" tabindex="-1" autocomplete="off">
          <button class="btn" style="width:100%">Reserve my seat</button>
          <p class="form-msg" id="msg"></p>
        </form>
        <p class="center faint" style="font-size:13.5px;padding:0 30px 6px">Already reserved? <a href="tables.html" style="color:var(--olive)">Check your status</a></p>
        ${foot()}`;

      $("#fname").value = store.get("reservedName");

      $("#rsvpForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        const f = e.target, msg = $("#msg"), btn = f.querySelector(".btn");
        const name = f.elements.name.value.trim();
        if (name.split(/\s+/).length < 2) { msg.textContent = "Please enter your first and last name."; f.elements.name.focus(); return; }
        btn.disabled = true; btn.textContent = "Reserving…"; msg.textContent = "";
        try {
          const res = await api("/api/seats", { method: "POST", body: JSON.stringify({
            action: "register", name, phone: f.phone.value, website: f.website.value,
            side: (f.querySelector("input[name=side]:checked") || {}).value || ""
          }) });
          store.set("reservedName", res.names[0] || name);
          const first = (res.names[0] || name).split(" ")[0];
          content.innerHTML = `
            <section class="section" style="padding-top:6px">
              <svg class="check" viewBox="0 0 72 72"><circle cx="36" cy="36" r="34"/><path d="M23 37l9 9 17-19"/></svg>
              <h2 class="italic-title">${res.updated ? "Updated" : "You're on the list"}, ${esc(first)}!</h2>
              <p class="lede" style="margin-top:0">${res.table ? `Your table is ready: <b style="color:var(--olive)">Table ${res.table}</b>.` : `We'll let you know your table closer to the day. Just search your name on the Find your table page.`}</p>
              <div class="btn-stack" style="margin-top:6px">
                <button class="btn" type="button" id="cal">Add to calendar</button>
                <a class="btn ghost" href="tables.html">${res.table ? "See my table" : "Check my status"}</a>
              </div>
            </section>${knot()}${foot()}`;
          $("#cal").onclick = downloadICS;
          window.scrollTo({ top: 0, behavior: "smooth" });
          confetti();
        } catch (err) {
          msg.textContent = err.message; btn.disabled = false; btn.textContent = "Reserve my seat";
        }
      });
    },

    /* ---------- Find your table ---------- */
    tables() {
      const q = new URLSearchParams(location.search).get("table");
      if (q && /^\d+$/.test(q)) return tableWelcome(+q);

      subHeader("Find your table", "seat", "story1", "Chapter III");
      content.innerHTML = `
        <form class="form-card reveal" id="find" style="margin-top:0">
          <div class="search-row">
            <div class="field"><label for="q">Your name</label><input id="q" type="search" autocomplete="name" placeholder="First and last name" required></div>
            <button class="btn">Find</button>
          </div>
        </form>
        <div id="result" aria-live="polite"></div>
        ${isOpen() ? `<p class="center faint" style="font-size:13.5px;padding:0 30px 4px">Haven't reserved yet? <a href="rsvp.html" style="color:var(--olive)">Reserve your seat</a></p>` : ""}
        ${foot()}`;
      const input = $("#q"), out = $("#result");
      input.value = store.get("reservedName");

      const show = (m) => {
        out.innerHTML = `
          <div class="ticket">
            <div class="k">Welcome</div>
            <div class="who">${esc(m.name)}</div>
            <div class="k" style="margin-top:6px">Your table</div>
            <div class="num" id="num">1</div>
            ${m.tableName ? `<div class="tn">${esc(m.tableName)}</div>` : ""}
            <div class="perf"></div>
            ${m.tablemates.length ? `<div class="k" style="margin-bottom:10px">Sharing your table</div><div class="mates">${m.tablemates.map((n) => `<span>${esc(n)}</span>`).join("")}</div>` : ""}
            <div class="meta">${esc(W.couple.partner1)} &amp; ${esc(W.couple.partner2)} · ${esc(W.dateShort)}</div>
          </div>
          <div class="btn-stack" style="margin-bottom:16px"><a class="btn" href="photos.html">Share your photos</a><a class="btn ghost" href="reception.html">Reception program</a></div>`;
        rollTo($("#num"), m.table);
        out.scrollIntoView({ behavior: "smooth", block: "center" });
        setTimeout(confetti, 900);
        store.set("reservedName", m.name);
      };

      async function find(name) {
        out.innerHTML = `<div class="shimmer"></div>`;
        try {
          const [res] = await Promise.all([api("/api/seats?q=" + encodeURIComponent(name)), new Promise((r) => setTimeout(r, 650))]);
          if (res.status === "seated") {
            if (res.matches.length === 1 || res.matches[0].name.toLowerCase() === name.toLowerCase()) return show(res.matches[0]);
            out.innerHTML = `<p class="center caps faint" style="font-size:10px;margin:4px 0 10px">Which one is you?</p><div class="pick">${res.matches.map((m, i) =>
              `<button type="button" data-i="${i}">${esc(m.name)}<span>Table ${m.table}</span></button>`).join("")}</div>`;
            out.querySelectorAll("[data-i]").forEach((b) => (b.onclick = () => show(res.matches[+b.dataset.i])));
          } else if (res.status === "registered") {
            out.innerHTML = `<div class="notice-card"><svg class="check" viewBox="0 0 72 72"><circle cx="36" cy="36" r="34"/><path d="M23 37l9 9 17-19"/></svg>
              <h2 class="italic-title" style="font-size:25px">You're on the list, ${esc(res.name.split(" ")[0])}!</h2>
              <p class="lede" style="margin:4px auto 0">Your seat is saved. Your table number will appear here once the seating has been arranged, so check back closer to the day.</p></div>`;
          } else {
            out.innerHTML = `<div class="notice-card"><p class="lede" style="margin-top:0">We couldn't find “${esc(name)}”.</p>
              <p class="faint" style="font-size:14px">Try your full name as you reserved it${res.open ? ", or reserve your seat now" : ", or ask an usher. We'll take care of you"}.</p>
              ${res.open ? `<a class="btn" href="rsvp.html">Reserve your seat</a>` : ""}</div>`;
          }
        } catch (err) { out.innerHTML = `<div class="notice-card"><p class="faint">${esc(err.message)}</p></div>`; }
      }
      $("#find").addEventListener("submit", (e) => { e.preventDefault(); const v = input.value.trim(); if (v.length >= 2) find(v); });
      if (new URLSearchParams(location.search).get("name")) { input.value = new URLSearchParams(location.search).get("name"); find(input.value); }
    },

    details() {
      const c = W.ceremony, r = W.reception, g = W.styleGuide || {};
      subHeader("Wedding Details", "heart", "hero", "The essentials");
      const venue2 = (k, v, ic) => `<div class="dcard reveal">${icon(ic, "ico-md")}<p class="caps">${k}</p>
          <h3>${esc(v.venue || "To be announced")}</h3><p class="faint">${esc(v.address || "")}${v.time ? " · " + esc(v.time) : ""}</p>
          ${dirUrl(v) ? `<a class="btn ghost" href="${esc(dirUrl(v))}" target="_blank" rel="noopener">${icon("pin", "")}Directions</a>` : ""}</div>`;
      content.innerHTML = `
        <section class="section reveal"><div class="time-rule">${esc(W.dateLong)}</div><p class="faint" style="font-size:15px">${esc(W.city)}</p></section>
        <div class="dgrid">${venue2("The ceremony", c, "church")}${venue2("The reception", r, "glasses")}</div>
        ${knot()}
        ${W.headcountNote ? `<section class="section reveal"><p class="caps">Please note</p><p class="note-card">${esc(W.headcountNote)}</p>
          <a class="btn" href="rsvp.html">Reserve your seat</a></section>${knot()}` : ""}
        <section class="section reveal"><p class="caps">Dress code</p><p class="lede" style="margin:6px auto 10px">${esc(g.dressCode || "Elegant")}</p>
          ${swatches()}<a class="link-arrow" href="style-guide.html">See the style guide</a></section>
        ${has(W.contacts) ? `${knot()}<section class="section reveal"><p class="caps">Questions? Reach us</p><div class="contacts">${W.contacts.map((p) => `
          <div class="contact"><div><b>${esc(p.name)}</b>${p.role ? `<span>${esc(p.role)}</span>` : ""}<small>${esc(p.phone)}</small></div>
          <a href="tel:${esc(tel(p.phone))}" aria-label="Call ${esc(p.name)}">${icon("phone", "")}</a>
          <a href="${esc(wa(p.phone))}" target="_blank" rel="noopener" aria-label="WhatsApp ${esc(p.name)}">WA</a></div>`).join("")}</div></section>` : ""}
        ${W.couple.hashtag ? `${knot()}<section class="section reveal"><p class="caps">Wedding hashtag</p>
          <button class="hashtag" type="button" id="tag">${esc(W.couple.hashtag)}</button><p class="faint" style="font-size:13px" id="tagMsg">Tap to copy · use it on every post</p></section>` : ""}
        ${backTop()}${foot()}`;
      const t = $("#tag");
      t && (t.onclick = async () => { try { await navigator.clipboard.writeText(W.couple.hashtag); $("#tagMsg").textContent = "Copied. See you on the timeline!"; } catch (e) {} });
    },

    "style-guide"() {
      const g = W.styleGuide || {};
      subHeader("Style Guide", "dress", "story1", "What to wear");
      content.innerHTML = `
        <section class="section reveal"><p class="lede" style="margin-top:0">${esc(g.intro || "")}</p>
          <p class="caps" style="margin-top:14px">Dress code</p><p class="pill">${esc(g.dressCode || "Elegant")}</p></section>
        <section class="section reveal"><p class="caps" style="margin:8px 0 10px">Colours of the day</p>${swatches()}</section>
        ${(g.sections || []).map((x) => `${knot()}<section class="section reveal style-sec">
          <h2 class="italic-title">${esc(x.title)}</h2>${x.quote ? `<p class="lede" style="margin:4px auto 8px">“${esc(x.quote)}”</p>` : ""}
          <p class="soft" style="font-size:15.5px;max-width:340px;margin:0 auto">${esc(x.text || "")}</p>
          ${has(x.images) ? `<div class="insp">${x.images.map((u) => `<img loading="lazy" src="${esc(u)}" alt="">`).join("")}</div>` : ""}</section>`).join("")}
        ${backTop()}${foot()}`;
    },

    "bridal-party"() {
      subHeader("Meet the Bridal Party", "people", "story2", "Our people");
      content.innerHTML = has(W.bridalParty) ? `<section class="section reveal"><p class="lede" style="margin-top:0">Every love story has its loyal supporters. Meet the women walking beside ${esc(W.couple.partner2)} on her big day.</p></section>
        ${partyCards(W.bridalParty)}${backTop()}${foot()}`
        : `<div class="notice-card reveal"><p class="lede" style="margin:0">Our bridal party will be introduced here soon.</p></div>${foot()}`;
    },

    menu() {
      subHeader("Reception Menu", "dinner", "story2", "Dinner & refreshments");
      content.innerHTML = has(W.menu) ? W.menu.map((sec) => `<section class="section reveal menu-sec"><p class="caps gold">${esc(sec.title)}</p><i class="rule"></i>
        ${(sec.items || []).map((it) => `<div class="mi"><span>${esc(typeof it === "string" ? it : it.name)}</span>${it.note ? `<em>${esc(it.note)}</em>` : ""}</div>`).join("")}</section>`).join("") + backTop() + foot()
        : `<div class="notice-card reveal"><p class="lede" style="margin:0">The menu will be shared here closer to the day.</p></div>${foot()}`;
    },

    accommodation() {
      subHeader("Accommodation", "bed", "hero", "Places to stay");
      content.innerHTML = `<section class="section reveal"><p class="lede" style="margin-top:0">Options close to the venues. We recommend booking early enough to secure availability.</p></section>
        ${has(W.accommodation) ? W.accommodation.map((h) => `<div class="stay reveal"><h3>${esc(h.name)}</h3>
          ${h.phone ? `<p><span>Contact</span> <a href="tel:${esc(tel(h.phone))}">${esc(h.phone)}</a></p>` : ""}${h.price ? `<p><span>From</span> ${esc(h.price)}</p>` : ""}
          ${h.note ? `<p class="star">★ ${esc(h.note)}</p>` : ""}${h.mapQuery ? `<a class="link-arrow" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(h.mapQuery)}">Map</a>` : ""}</div>`).join("")
          : `<div class="notice-card reveal"><p class="faint" style="margin:0">Hotel suggestions will be added here soon.</p></div>`}
        ${backTop()}${foot()}`;
    },

    invitation() {
      const c = W.ceremony, r = W.reception;
      subHeader(null, null, "hero");
      content.innerHTML = `
        <div class="invite reveal">
          <div class="inv-in">
            <div class="script mono">${esc(W.couple.monogram)}</div>${sprig()}
            <p class="caps">Together with their families</p>
            <h1 class="script inv-names">${esc(W.couple.fullName1)}<span>&amp;</span>${esc(W.couple.fullName2)}</h1>
            <p class="inv-req">request the pleasure of your company<br>at the celebration of their marriage</p>
            <p class="inv-date">${esc(W.dateLong)}</p>
            <div class="inv-venues">
              <div><p class="caps">Ceremony</p><b>${esc(c.venue || "")}</b><span>${esc(c.address || "")}${c.time ? " · " + esc(c.time) : ""}</span></div>
              <div><p class="caps">Reception</p><b>${esc(r.venue || "")}</b><span>${esc(r.address || "")}${r.time ? " · " + esc(r.time) : ""}</span></div>
            </div>
            ${W.headcountNote ? `<p class="inv-note">${esc(W.headcountNote)}</p>` : ""}
            <p class="caps inv-rsvp">Kindly reserve your seat by ${esc(fmtShort(closesAt))}</p>
          </div>
        </div>
        <div class="section btn-stack reveal" style="padding:8px 0 14px">
          <a class="btn" href="rsvp.html">Reserve your seat</a>
          <button class="btn ghost" type="button" id="share">Share invitation</button>
          <button class="btn ghost" type="button" id="cal">Add to calendar</button>
        </div>${foot()}`;
      $("#cal").onclick = downloadICS;
      $("#share").onclick = async () => {
        const url = location.origin + "/invitation";
        try { if (navigator.share) await navigator.share({ title: document.title, text: `You're invited to ${W.couple.partner1} & ${W.couple.partner2}'s wedding`, url }); else { await navigator.clipboard.writeText(url); $("#share").textContent = "Link copied"; } } catch (e) {}
      };
    },

    photos() { subHeader("Share the love", "camera", "story2", "Chapter IV"); },
    gallery() { subHeader("Our photo book", "album", "hero", "Through your eyes"); },
    admin() { subHeader(null, null, "hero"); }
  };

  /* A table's own QR code lands here */
  async function tableWelcome(n) {
    subHeader(null, null, "story1");
    content.innerHTML = `
      <section class="section" style="padding-top:12px">
        <p class="caps faint" style="font-size:11px">Welcome to table</p>
        <div class="big-num">${n}</div>
        ${tableName(n) ? `<p class="italic-title" style="font-size:24px">${esc(tableName(n))}</p>` : ""}
        ${sprig()}
        <div id="who"><div class="shimmer" style="height:120px;margin:14px 0"></div></div>
        <div class="btn-stack" style="margin-top:8px">
          <a class="btn" href="photos.html">Share your photos</a>
          <a class="btn ghost" href="reception.html">Reception program</a>
        </div>
        <p style="margin-top:18px;font-size:15px"><a class="soft" href="tables.html">Not your table? Search your name</a></p>
      </section>${foot()}`;
    try {
      const res = await api("/api/seats?table=" + n);
      $("#who").innerHTML = res.guests && res.guests.length
        ? `<ul class="guest-list">${res.guests.map((g) => `<li>${esc(g)}</li>`).join("")}</ul>`
        : `<p class="lede" style="margin:16px auto 22px">We're so glad you're here. Enjoy the celebration!</p>`;
    } catch (e) { $("#who").innerHTML = `<p class="lede" style="margin:16px auto 22px">We're so glad you're here. Enjoy the celebration!</p>`; }
  }

  /* ---------- countdown ---------- */

  /* ---------- curved photo strip (home "How it all began") ---------- */
  const stripPhotos = () => (W.story.chapters || []).flatMap((c) => (c.photos || []).map((p) => ({ ...p, title: c.title })));
  function stripHTML() {
    const ph = stripPhotos();
    if (ph.length < 3) return photo("story1", "story tear-tb", `<span class="tear-top"></span>`, "data-parallax");
    return `<div class="strip" aria-label="Moments from our story"><div class="strip-track">${ph.map((p) =>
      `<a class="strip-card" href="story.html" aria-label="${esc(p.caption || p.title)}"><img src="${esc(p.src)}" alt="" loading="lazy" decoding="async" style="object-position:${esc(p.pos || "50% 40%")}"></a>`).join("")}</div></div>`;
  }
  function initStrip() {
    const wrap = $(".strip"); if (!wrap) return;
    const track = $(".strip-track", wrap), cards = [...track.children];
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const run = () => {
      raf = 0;
      const r = wrap.getBoundingClientRect(), vw = wrap.clientWidth;
      const max = Math.max(0, track.scrollWidth - vw);
      // as the strip travels up the screen, the photos glide sideways
      const p = reduce ? 0.5 : Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight + r.height)));
      const x = -p * max;
      track.style.transform = `translate3d(${x.toFixed(1)}px,0,0)`;
      cards.forEach((c) => {
        const cx = c.offsetLeft + c.offsetWidth / 2 + x, d = (cx - vw / 2) / (vw / 2); // -1 … 1 across the screen
        const a = Math.max(-1.4, Math.min(1.4, d));
        // concave curve: edges turn in and grow, the centre sits back
        c.style.transform = `perspective(700px) rotateY(${(-a * 42).toFixed(1)}deg) translateZ(${(Math.abs(a) * 40).toFixed(1)}px) scale(${(0.84 + Math.abs(a) * 0.12).toFixed(3)})`;
      });
    };
    const tick = () => { raf || (raf = requestAnimationFrame(run)); };
    addEventListener("scroll", tick, { passive: true }); addEventListener("resize", tick);
    run();
  }

  function startCountdown() {
    const target = new Date(W.dateTime).getTime();
    const el = $("#countdown");
    if (!el || isNaN(target)) return;
    const sub = $(".cd-s"), title = $(".cd-t");
    // the wedding day in Accra (GMT, no daylight saving)
    const dayKey = (t) => new Date(t).toISOString().slice(0, 10);
    const tick = () => {
      const now = Date.now(), d = Math.max(0, target - now);
      if (d === 0) {
        const today = dayKey(now) === dayKey(target);
        title && (title.textContent = today ? "Today's the day" : "Just married");
        sub && (sub.textContent = today ? "We can't wait to see you" : `${W.couple.partner1} & ${W.couple.partner2} · ${W.dateShort}`);
        el.innerHTML = ""; el.classList.add("done"); clearInterval(timer); return;
      }
      const v = { d: Math.floor(d / 864e5), h: Math.floor(d / 36e5) % 24, m: Math.floor(d / 6e4) % 60, s: Math.floor(d / 1e3) % 60 };
      el.querySelectorAll("b").forEach((b) => {
        const t = String(v[b.dataset.k]).padStart(b.dataset.k === "d" ? 1 : 2, "0");
        if (b.textContent !== t) { b.textContent = t; b.classList.remove("tick"); void b.offsetWidth; b.classList.add("tick"); }
      });
    };
    const timer = setInterval(tick, 1000);
    tick();
  }


  if (pages[page]) pages[page]();

  /* ---------- top bar: monogram + menu, solid once you scroll ---------- */
  if (!document.body.dataset.nomenu) {
    const bar = document.createElement("header");
    bar.className = "topnav"; bar.setAttribute("aria-label", "Site");
    const back = $(".shell > .topbtn.left, .topbtn.left"), menuBtn = $(".topbtn.right");
    const mono = `<a class="tn-mono" href="index.html" aria-label="Home">${esc(W.couple.monogram)}</a>`;
    bar.innerHTML = `<div class="tn-l"></div>${mono}<div class="tn-r"></div>`;
    back && $(".tn-l", bar).append(back);
    if (menuBtn) { menuBtn.innerHTML = `<span class="hb" aria-hidden="true"><i></i><i></i></span><span class="tn-lbl">Menu</span>`; $(".tn-r", bar).append(menuBtn); }
    shell.prepend(bar);
    const solid = () => bar.classList.toggle("solid", scrollY > (page === "home" ? innerHeight * 0.55 : 60));
    addEventListener("scroll", solid, { passive: true }); solid();
  }

  /* Mark photos that haven't been added yet */
  document.querySelectorAll(".photo[data-src]").forEach((el) => {
    const im = new Image();
    im.onerror = () => el.insertAdjacentHTML("beforeend", '<span class="ph-note">Add photo</span>');
    im.src = el.dataset.src;
  });

  /* Gentle fade-in while scrolling */
  const io = "IntersectionObserver" in window && new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  document.querySelectorAll(".reveal").forEach((el) => (io ? io.observe(el) : el.classList.add("in")));

  /* Scroll progress line + parallax photos */
  const bar = document.createElement("div");
  bar.className = "progress"; bar.innerHTML = "<i></i>";
  document.body.append(bar);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const layers = [...document.querySelectorAll("[data-parallax] > .ph-img")];
  let ticking = false;
  const onScroll = () => {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => {
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.firstChild.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
      if (!still) layers.forEach((l) => {
        const r = l.parentElement.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) return;
        const p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
        l.style.transform = `translate3d(0, ${(-p * 7).toFixed(2)}%, 0)`;
      });
      ticking = false;
    });
  };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  onScroll();

  /* Drifting smoke behind the dark directory */
  document.querySelectorAll("canvas.smoke-canvas").forEach((cv) => {
    const ctx = cv.getContext("2d");
    const puff = document.createElement("canvas"); puff.width = puff.height = 256;
    const pc = puff.getContext("2d"), g = pc.createRadialGradient(128, 128, 0, 128, 128, 128);
    g.addColorStop(0, "rgba(214,230,235,.55)"); g.addColorStop(.45, "rgba(170,200,212,.22)"); g.addColorStop(1, "rgba(170,200,212,0)");
    pc.fillStyle = g; pc.fillRect(0, 0, 256, 256);
    let W2 = 0, H2 = 0, run = false, raf = 0;
    const dpr = Math.min(2, devicePixelRatio || 1);
    const size = () => { W2 = cv.clientWidth; H2 = cv.clientHeight; cv.width = W2 * dpr; cv.height = H2 * dpr; };
    size(); addEventListener("resize", size);
    const P = Array.from({ length: 26 }, (_, i) => ({ x: Math.random(), y: Math.random(), r: 140 + Math.random() * 220, vx: (Math.random() - .5) * .00025,
      vy: -(.0002 + Math.random() * .0004), a: .25 + Math.random() * .45, rot: Math.random() * 6.3, vr: (Math.random() - .5) * .002, ph: i }));
    const draw = (t) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W2, H2); ctx.globalCompositeOperation = "lighter";
      P.forEach((p) => {
        if (!still) { p.x += p.vx; p.y += p.vy; p.rot += p.vr; if (p.y < -.25) { p.y = 1.2; p.x = Math.random(); } if (p.x < -.3) p.x = 1.3; if (p.x > 1.3) p.x = -.3; }
        ctx.save(); ctx.globalAlpha = p.a * (.75 + .25 * Math.sin(t / 2400 + p.ph)); ctx.translate(p.x * W2, p.y * H2); ctx.rotate(p.rot);
        ctx.drawImage(puff, -p.r, -p.r * .7, p.r * 2, p.r * 1.4); ctx.restore();
      });
      if (run && !still) raf = requestAnimationFrame(draw);
    };
    new IntersectionObserver(([e]) => { run = e.isIntersecting; cancelAnimationFrame(raf); if (run) raf = requestAnimationFrame(draw); }).observe(cv);
    draw(0);
  });

  /* Admin-only pages: send to the admin login if not signed in */
  async function requireAdmin() {
    try {
      const r = await fetch("/api/photos?check=1", { credentials: "same-origin" });
      if (r.status === 401) location.replace("admin.html?next=" + encodeURIComponent(here));
      return r.ok;
    } catch (e) { return false; }
  }

  window.WEDDING_UTIL = { esc, $, icon, sprig, knot, ICONS, photo, requireAdmin, api, confetti, fmtDate, fmtShort };
})();
