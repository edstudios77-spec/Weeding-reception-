/* Shared layout + page logic. Content comes from assets/config.js */
(function () {
  const W = window.WEDDING;
  const page = document.body.dataset.page;
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const $ = (sel) => document.querySelector(sel);

  const NAV = [
    ["home", "index.html", "Home"],
    ["program", "program.html", "Program"],
    ["reception", "reception.html", "Reception"],
    ["tables", "tables.html", "Seating"],
    ["rsvp", "rsvp.html", "RSVP"],
    ["photos", "photos.html", "Share Photos"]
  ];

  // ---------- header, nav, footer ----------
  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML = `
    <p class="names"><a href="index.html">${esc(W.couple.partner1)} <span class="amp">&amp;</span> ${esc(W.couple.partner2)}</a></p>
    <div class="date">${esc(W.date)}</div>`;
  const nav = document.createElement("nav");
  nav.className = "site-nav";
  nav.innerHTML = NAV.map(([k, href, label]) => `<a href="${href}" class="${k === page ? "active" : ""}">${label}</a>`).join("");
  document.body.prepend(header, nav);

  const footer = document.createElement("footer");
  footer.innerHTML = `With love, ${esc(W.couple.partner1)} &amp; ${esc(W.couple.partner2)}${W.couple.hashtag ? " · " + esc(W.couple.hashtag) : ""}`;
  document.body.append(footer);

  const timeline = (items) =>
    `<ol class="timeline">${items.map((i) => `
      <li><div class="t">${esc(i.time)}</div>
      <div><div class="what">${esc(i.title)}</div>${i.detail ? `<div class="detail">${esc(i.detail)}</div>` : ""}</div></li>`).join("")}</ol>`;

  const venueCard = (v, label) => `
    <div class="card venue">
      <div class="muted small" style="letter-spacing:2px;text-transform:uppercase">${label}</div>
      <div class="name">${esc(v.venue)}</div>
      <div class="meta">${esc(v.address)}</div>
      <div class="meta">Starts at ${esc(v.time)}${v.dressCode ? " · Dress code: " + esc(v.dressCode) : ""}</div>
      ${v.mapUrl ? `<p style="margin:12px 0 0"><a class="btn secondary" href="${esc(v.mapUrl)}" target="_blank" rel="noopener">Open in Maps</a></p>` : ""}
    </div>`;

  const tableLabel = (n) => (W.tableNames && W.tableNames[n] ? `${W.tableNames[n]} (Table ${n})` : `Table ${n}`);

  // ---------- pages ----------
  const pages = {
    home() {
      $("#content").innerHTML = `
        <p class="center muted" style="max-width:520px;margin:0 auto 22px">${esc(W.welcome)}</p>
        <div class="tiles">
          <a class="tile" href="program.html"><span class="icon">💍</span><span class="label">Program</span><span class="hint">Ceremony order of service</span></a>
          <a class="tile" href="reception.html"><span class="icon">🥂</span><span class="label">Reception</span><span class="hint">Schedule &amp; menu</span></a>
          <a class="tile" href="tables.html"><span class="icon">🪑</span><span class="label">Find your seat</span><span class="hint">Table numbers</span></a>
          <a class="tile" href="rsvp.html"><span class="icon">✉️</span><span class="label">RSVP</span><span class="hint">Confirm attendance</span></a>
          <a class="tile" href="photos.html"><span class="icon">📸</span><span class="label">Share photos</span><span class="hint">Upload your pictures</span></a>
        </div>`;
    },

    program() {
      $("#content").innerHTML = venueCard(W.ceremony, "Ceremony") +
        `<div class="card"><h2 style="margin-top:0;text-align:center">Order of Service</h2>${timeline(W.ceremony.program)}</div>`;
    },

    reception() {
      const r = W.reception;
      $("#content").innerHTML = venueCard(r, "Reception") +
        `<div class="card"><h2 style="margin-top:0;text-align:center">Reception Program</h2>${timeline(r.program)}</div>` +
        (r.menu && r.menu.length ? `<div class="card center"><h2 style="margin-top:0">Menu</h2>${r.menu.map((m) => `<div>${esc(m)}</div>`).join("")}</div>` : "") +
        `<p class="center"><a class="btn" href="tables.html">Find your table</a></p>`;
    },

    tables() {
      const byTable = {};
      W.guests.forEach((g) => (byTable[g.table] = byTable[g.table] || []).push(g.name));
      const nums = Object.keys(byTable).map(Number).sort((a, b) => a - b);
      const params = new URLSearchParams(location.search);
      const t = params.get("table");

      if (t && byTable[t]) {
        // Reached from a table's QR code
        $("#content").innerHTML = `
          <div class="card big-table">
            <div class="muted small" style="letter-spacing:2px;text-transform:uppercase">Welcome to</div>
            <div class="num">${esc(t)}</div>
            <h2 style="margin:6px 0 0">${esc(tableLabel(t))}</h2>
            <ul class="guest-names">${byTable[t].map((n) => `<li>${esc(n)}</li>`).join("")}</ul>
          </div>
          <div class="btn-row">
            <a class="btn" href="photos.html">📸 Share your photos</a>
            <a class="btn secondary" href="reception.html">Reception program</a>
          </div>
          <p class="center"><a href="tables.html">Not your table? Search for your name</a></p>`;
        return;
      }

      $("#content").innerHTML = `
        <div class="card">
          <label for="q">Type your name to find your table</label>
          <input id="q" type="search" placeholder="e.g. Jane" autocomplete="off">
          <div id="results"></div>
        </div>
        <h2 class="center">All tables</h2>
        <div class="table-grid">${nums.map((n) => `
          <a class="card" href="tables.html?table=${n}" style="text-decoration:none;color:inherit">
            <h3>${esc(tableLabel(n))}</h3>
            <ul>${byTable[n].map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
          </a>`).join("")}</div>`;

      const q = $("#q"), out = $("#results");
      q.addEventListener("input", () => {
        const term = q.value.trim().toLowerCase();
        if (term.length < 2) { out.innerHTML = ""; return; }
        const hits = W.guests.filter((g) => g.name.toLowerCase().includes(term));
        out.innerHTML = hits.length
          ? hits.map((g) => `<div class="result"><span>${esc(g.name)}</span><a class="table-badge" href="tables.html?table=${g.table}">${esc(tableLabel(g.table))}</a></div>`).join("")
          : `<p class="muted">No match found. Please ask an usher for help.</p>`;
      });
    },

    rsvp() {
      const url = W.rsvp.googleFormUrl;
      if (!url) {
        $("#content").innerHTML = `<div class="card center"><p>The RSVP form will be available here soon.</p><p class="muted small">${esc(W.rsvp.deadline)}</p></div>`;
        return;
      }
      // Full docs.google.com links can be embedded; short forms.gle links just get a button.
      const canEmbed = /docs\.google\.com\/forms/.test(url);
      const embed = url.replace(/[?#].*$/, "") + "?embedded=true";
      $("#content").innerHTML = `
        <p class="center muted">${esc(W.rsvp.deadline)}</p>
        <p class="center"><a class="btn ${canEmbed ? "secondary" : ""}" href="${esc(url)}" target="_blank" rel="noopener">${canEmbed ? "Open form in a new tab" : "Open the RSVP form"}</a></p>
        ${canEmbed ? `<iframe class="rsvp-frame" src="${esc(embed)}" title="RSVP form">Loading…</iframe>` : ""}`;
    }
  };

  if (pages[page]) pages[page]();
  window.WEDDING_UTIL = { esc, $ };
})();
