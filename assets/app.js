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
    dots: `<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5.5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="18.5" cy="12" r="1.6"/></svg>`,
    close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>`,
    heart: S(`<path d="M24 39S8.5 29.6 8.5 19.2A8 8 0 0 1 24 15.6a8 8 0 0 1 15.5 3.6C39.5 29.6 24 39 24 39z"/><path d="M17 19.5a3.6 3.6 0 0 1 3.4-2.8" opacity=".55"/>`),
    qr: S(`<rect x="9" y="9" width="11" height="11" rx="1"/><rect x="28" y="9" width="11" height="11" rx="1"/><rect x="9" y="28" width="11" height="11" rx="1"/>
      <path d="M13 13h3v3h-3zM32 13h3v3h-3zM13 32h3v3h-3z"/><path d="M28 28h4v4M36 28h3M28 36v3h4M35 33v6h4v-4"/>`),
    album: S(`<rect x="8" y="12" width="26" height="26" rx="1.5"/><path d="M14 8h26v26" opacity=".6"/><path d="M8 32l7.5-7.5 5.5 5.5 4.5-4.5L34 34"/><circle cx="26" cy="19.5" r="2.4"/>`),
    sheet: S(`<path d="M13 6.5h16l7 7V41.5H13z"/><path d="M29 6.5v7h7"/><path d="M18 22h13M18 27.5h13M18 33h9" opacity=".7"/>`)
  });

  /* ---------- helpers ---------- */
  const abs = (u) => new URL(u, location.href).href; // CSS variables resolve paths from the stylesheet, so use full URLs
  const img = (k) => { const v = W.images[k] || W.images.hero; return typeof v === "string" ? { src: v, pos: "50% 40%" } : v; };
  document.documentElement.style.setProperty("--hero-url", `url("${abs(img("hero").src)}")`);
  const photo = (k, cls, inner = "") => { const i = img(k);
    return `<div class="photo ${cls}" style='--img:url("${esc(abs(i.src))}");background-position:${esc(i.pos || "50% 40%")}' data-src="${esc(i.src)}">${inner}</div>`; };
  const names = () => `${esc(W.couple.partner1)}<span class="amp">&amp;</span>${esc(W.couple.partner2)}`;
  const tableName = (n) => (W.tableNames && W.tableNames[n]) || "";
  const byTable = () => {
    const t = {};
    W.guests.forEach((g) => (t[g.table] = t[g.table] || []).push(g.name));
    return t;
  };
  const timeline = (items, withIcons) => `<ol class="timeline">${items.map((i) => `
      <li>${withIcons ? icon(i.icon || "church", "") : ""}
        <div style="${withIcons ? "" : "grid-column:2 / 4"}">${i.time ? `<div class="t">${esc(i.time)}</div>` : ""}<div class="what">${esc(i.title)}</div>${i.detail ? `<div class="detail">${esc(i.detail)}</div>` : ""}</div></li>`).join("")}</ol>`;
  const timeRule = (t) => (t ? `<div class="time-rule">${esc(t)}</div>` : `<div class="time-rule">${esc(W.dateShort)}</div>`);
  const venue = (v) => v.venue
    ? `<p class="caps venue-name">${esc(v.venue)}</p><p class="addr">${esc(v.address)}${v.dressCode ? `<br>Dress code · ${esc(v.dressCode)}` : ""}</p>`
    : `<p class="caps venue-name">Venue details</p><p class="addr" style="font-style:italic">To be announced soon</p>`;

  const shell = $(".shell");
  const content = $("#content");

  /* ---------- menu (all pages) ---------- */
  const MENU = [["index.html", "Home"], ["story.html", "Our Story"], ["program.html", "Ceremony"], ["reception.html", "Reception"],
    ["tables.html", "Find Your Table"], ["rsvp.html", "RSVP"], ["photos.html", "Share Photos"]];
  const here = location.pathname.split("/").pop() || "index.html";
  if (!document.body.dataset.nomenu) {
    const menu = document.createElement("div");
    menu.className = "menu"; menu.id = "menu";
    menu.innerHTML = `
      <button class="topbtn close" type="button" aria-label="Close menu">${ICONS.close}</button>
      <div class="script mono">${esc(W.couple.monogram)}</div>
      ${sprig()}
      <nav>${MENU.map(([h, l], i) => `<a href="${h}" class="${h === here ? "here" : ""}" style="transition-delay:${60 + i * 40}ms">${l}</a>`).join("")}</nav>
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
  function subHeader(title, iconName, photoKey = "story1") {
    const head = document.createElement("div");
    head.innerHTML = `
      <a class="topbtn left" href="index.html" aria-label="Back to home">${ICONS.back}</a>
      ${photo(photoKey, "sub-hero tear-b", `<div class="inner"><div class="script names">${names()}</div><div class="caps">${esc(W.dateShort)}</div></div>`)}
      ${title != null ? `<div class="page-head reveal">${iconName ? icon(iconName, "ico-lg") : ""}<h1 class="italic-title">${esc(title)}</h1>${sprig()}</div>` : ""}`;
    shell.prepend(...head.childNodes);
  }

  const foot = () => `<div class="foot"><div class="caps">${esc(W.couple.partner1)} &amp; ${esc(W.couple.partner2)} · ${esc(W.dateShort)}</div></div>`;

  /* ---------- pages ---------- */
  const pages = {
    home() {
      const c = W.ceremony, r = W.reception;
      content.innerHTML = `
        ${photo("hero", "hero tear-b", `
          <div class="caps">We're getting married</div>
          <div class="script names">${names()}</div>
          <div class="when">${esc(W.dateShort)}</div>
          ${sprig()}`)}

        <div class="countdown reveal" id="countdown">
          <div><b data-k="d">0</b><span>Days</span></div><div><b data-k="h">0</b><span>Hours</span></div>
          <div><b data-k="m">0</b><span>Minutes</span></div><div><b data-k="s">0</b><span>Seconds</span></div>
        </div>
        ${knot()}

        <section class="section reveal">
          ${icon("heart", "ico-lg")}
          <h2 class="italic-title">Our Story</h2>
          <p class="quote" style="font-size:19px;margin-bottom:18px">${esc(W.story.intro)}</p>
          <a class="btn" href="story.html">Read our story</a>
        </section>
        ${knot()}

        <section class="section reveal">
          ${icon("church", "ico-lg")}
          <h2 class="italic-title">Ceremony</h2>
          ${timeRule(c.time)}
          ${venue(c)}
          <a class="btn" href="program.html">View program</a>
        </section>
        ${knot()}

        <section class="section reveal">
          ${icon("glasses", "ico-lg")}
          <h2 class="italic-title">Reception</h2>
          ${timeRule(r.time)}
          ${venue(r)}
          <a class="btn" href="reception.html">View details</a>
        </section>

        <div style="height:40px"></div>
        ${photo("story1", "story tear-tb", `<span class="tear-top"></span>`)}

        <div class="day-head reveal">
          <div class="script mono">${esc(W.couple.monogram)}</div>
          <div class="row">${sprig("flip")}<span class="caps">The wedding day</span>${sprig()}</div>
        </div>
        <div class="reveal">${timeline(W.day, true)}</div>

        <section class="section reveal">
          ${icon("seat", "ico-lg")}
          <h2 class="italic-title">Find your table</h2>
          <p class="soft" style="font-size:15px;margin-bottom:18px">Type your name to see where you're seated.</p>
          <a class="btn" href="tables.html">Seating chart</a>
        </section>

        <div style="height:46px"></div>
        ${photo("story2", "story tear-tb to-mist", `<span class="tear-top"></span>`)}

        <section class="mist tear-b">
          <div class="reveal">
            ${icon("camera", "ico-md")}
            <p class="caps" style="color:var(--ink);font-size:11px;margin:10px auto 0;max-width:none">Share the love</p>
            <p>${esc(W.photos.intro)}</p>
            <a class="btn tag" href="photos.html">${esc(W.couple.hashtag || "Upload photos")}</a>
          </div>
        </section>

        <section class="section reveal" style="padding-top:44px">
          ${icon("envelope", "ico-md")}
          <p class="caps" style="font-size:11px;margin-top:10px">Kindly reply</p>
          <p class="soft" style="font-size:15px;margin-bottom:18px">${esc(W.rsvp.deadline)}</p>
          <a class="btn" href="rsvp.html">RSVP</a>
        </section>

        <div class="closing reveal">
          <div class="script mono">${esc(W.couple.monogram)}</div>
          ${sprig()}
          <div class="caps">With love · ${esc(W.dateShort)}</div>
        </div>`;
      startCountdown();
    },

    story() {
      const s = W.story;
      const chapters = s.chapters.filter((c) => c.text && c.text.trim());
      subHeader("Our Story", "heart", "story1");
      const chapter = (c) => `<section class="chapter reveal">${c.when ? `<div class="when">${esc(c.when)}</div>` : ""}<h2 class="italic-title">${esc(c.title)}</h2>${sprig()}${c.text.split(/\n\n+/).map((p) => `<p class="body">${esc(p)}</p>`).join("")}</section>`;
      const half = Math.ceil(chapters.length / 2);
      content.innerHTML = `
        <section class="section reveal"><p class="quote">“${esc(s.intro)}”</p></section>
        ${knot()}
        ${chapters.slice(0, half).map(chapter).join(knot())}
        ${chapters.length ? `<div style="height:28px"></div>` : ""}
        <div class="duo reveal">${photo("hero", "")}${photo("story2", "")}</div>
        <div style="height:30px"></div>
        ${chapters.slice(half).map(chapter).join(knot())}
        ${chapters.length > half ? knot() : ""}
        <section class="chapter reveal">
          <div class="when">${esc(W.dateLong)}</div>
          <h2 class="italic-title">Forever begins</h2>
          ${sprig()}
          <p class="body">And now we can't wait to celebrate the start of our forever with the people we love most.</p>
          <p class="full-names" style="margin-top:22px">${esc(W.couple.fullName1)}<br>&amp;<br>${esc(W.couple.fullName2)}</p>
        </section>
        <div class="section btn-stack reveal" style="padding:18px 0 26px"><a class="btn" href="rsvp.html">RSVP</a></div>
        ${foot()}`;
    },

    program() {
      const c = W.ceremony;
      subHeader("Order of Service", "church", "hero");
      content.innerHTML = `
        <section class="section reveal">
          ${timeRule(c.time)}
          ${venue(c)}
          ${c.mapUrl ? `<a class="btn ghost" href="${esc(c.mapUrl)}" target="_blank" rel="noopener">Directions</a>` : ""}
        </section>
        ${knot()}
        <div class="reveal">${timeline(c.program, false)}</div>
        <div class="section reveal" style="padding-bottom:20px"><a class="btn" href="reception.html">Reception</a></div>
        ${foot()}`;
    },

    reception() {
      const r = W.reception;
      subHeader("Reception", "glasses", "story2");
      content.innerHTML = `
        <section class="section reveal">
          ${timeRule(r.time)}
          ${venue(r)}
          ${r.mapUrl ? `<a class="btn ghost" href="${esc(r.mapUrl)}" target="_blank" rel="noopener">Directions</a>` : ""}
        </section>
        ${knot()}
        <div class="reveal">${timeline(r.program, false)}</div>
        ${r.menu && r.menu.length ? `
          <section class="section reveal">
            ${icon("dinner", "ico-md")}
            <p class="caps" style="font-size:11px;margin:10px 0 14px">Menu</p>
            ${r.menu.map((m) => `<div class="menu-item">${esc(m)}</div>`).join("")}
          </section>${knot()}` : ""}
        <div class="section btn-stack reveal" style="padding-bottom:22px">
          <a class="btn" href="tables.html">Find your table</a>
          <a class="btn ghost" href="photos.html">Share photos</a>
        </div>
        ${foot()}`;
    },

    tables() {
      const t = byTable();
      const nums = Object.keys(t).map(Number).sort((a, b) => a - b);
      const q = new URLSearchParams(location.search).get("table");

      if (q && /^\d+$/.test(q)) {
        const who = t[q] || [];
        subHeader(null, null, "story1");
        content.innerHTML = `
          <section class="section reveal" style="padding-top:18px">
            <p class="caps faint" style="font-size:11px">Welcome to table</p>
            <div class="big-num">${esc(q)}</div>
            ${tableName(q) ? `<p class="italic-title" style="font-size:24px">${esc(tableName(q))}</p>` : ""}
            ${sprig()}
            ${who.length ? `<ul class="guest-list">${who.map((n) => `<li>${esc(n)}</li>`).join("")}</ul>`
              : `<p class="quote" style="font-size:19px;margin:18px auto 28px">We're so glad you're here. Enjoy the celebration!</p>`}
            <div class="btn-stack">
              <a class="btn" href="photos.html">Share your photos</a>
              <a class="btn ghost" href="reception.html">Reception program</a>
            </div>
            <p style="margin-top:22px;font-size:15px"><a class="soft" href="tables.html">Not your table?</a></p>
          </section>
          ${foot()}`;
        return;
      }

      subHeader("Find your table", "seat", "story1");
      if (!W.guests.length) {
        content.innerHTML = `
          <section class="section reveal">
            <p class="quote" style="font-size:20px">The seating chart will be shared here closer to the day.</p>
            <p class="soft" style="font-size:15px;margin-top:14px">On the day, scan the card on your table or ask an usher.</p>
          </section>${knot()}${foot()}`;
        return;
      }
      content.innerHTML = `
        <section class="section reveal">
          <div class="field"><label for="q">Your name</label><input id="q" type="search" placeholder="Start typing…" autocomplete="off"></div>
          <div class="results" id="results"></div>
        </section>
        ${knot()}
        <section class="section reveal">
          <div class="tables">${nums.map((n) => `
            <a href="tables.html?table=${n}">
              <div class="num">${n}</div>
              <div class="caps tn">${esc(tableName(n) || "Table")}</div>
              <div class="who">${t[n].map(esc).join("<br>")}</div>
            </a>`).join("")}</div>
        </section>
        ${foot()}`;

      const input = $("#q"), out = $("#results");
      input.addEventListener("input", () => {
        const term = input.value.trim().toLowerCase();
        if (term.length < 2) { out.innerHTML = ""; return; }
        const hits = W.guests.filter((g) => g.name.toLowerCase().includes(term));
        out.innerHTML = hits.length
          ? hits.map((g) => `<a class="res" href="tables.html?table=${g.table}"><span class="n">${esc(g.name)}</span><span class="tb">Table ${esc(g.table)}</span></a>`).join("")
          : `<p class="soft" style="font-size:15px;font-style:italic">We couldn't find that name. An usher will be happy to help.</p>`;
      });
    },

    rsvp() {
      const url = W.rsvp.googleFormUrl;
      subHeader("Kindly reply", "envelope", "story2");
      const canEmbed = /docs\.google\.com\/forms/.test(url);
      const embed = url.replace(/[?#].*$/, "") + "?embedded=true";
      content.innerHTML = `
        <section class="section reveal">
          <p class="soft">${esc(W.rsvp.deadline)}</p>
          ${!url ? `<p class="faint" style="font-style:italic;margin-top:16px">The RSVP form will open here soon.</p>`
            : `<div style="margin-top:16px"><a class="btn ${canEmbed ? "ghost" : ""}" href="${esc(url)}" target="_blank" rel="noopener">${canEmbed ? "Open in new tab" : "Reply now"}</a></div>`}
        </section>
        ${url && canEmbed ? `<iframe class="rsvp-frame" src="${esc(embed)}" title="RSVP form">Loading…</iframe>` : ""}
        ${foot()}`;
    },

    photos() { subHeader("Share the love", "camera", "story2"); },
    gallery() { subHeader("Our album", "album", "hero"); },
    admin() { subHeader(null, null, "hero"); }
  };

  /* ---------- countdown ---------- */
  function startCountdown() {
    const target = new Date(W.dateTime).getTime();
    const el = $("#countdown");
    if (!el || isNaN(target)) return;
    const tick = () => {
      const d = Math.max(0, target - Date.now());
      const v = { d: Math.floor(d / 864e5), h: Math.floor(d / 36e5) % 24, m: Math.floor(d / 6e4) % 60, s: Math.floor(d / 1e3) % 60 };
      el.querySelectorAll("b").forEach((b) => (b.textContent = v[b.dataset.k]));
      if (d === 0) { el.innerHTML = `<div style="grid-column:1/-1" class="italic-title">Just married</div>`; clearInterval(timer); }
    };
    const timer = setInterval(tick, 1000);
    tick();
  }

  if (pages[page]) pages[page]();

  /* Mark photos that haven't been added yet */
  document.querySelectorAll(".photo[data-src]").forEach((el) => {
    const im = new Image();
    im.onerror = () => el.insertAdjacentHTML("beforeend", '<span class="ph-note">Add photo</span>');
    im.src = el.dataset.src;
  });

  /* Gentle fade-in while scrolling */
  const io = "IntersectionObserver" in window && new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => (io ? io.observe(el) : el.classList.add("in")));

  /* Admin-only pages: send to the admin login if not signed in */
  async function requireAdmin() {
    try {
      const r = await fetch("/api/photos?check=1", { credentials: "same-origin" });
      if (r.status === 401) location.replace("admin.html?next=" + encodeURIComponent(here));
      return r.ok;
    } catch (e) { return false; }
  }

  window.WEDDING_UTIL = { esc, $, icon, sprig, knot, ICONS, photo, requireAdmin };
})();
