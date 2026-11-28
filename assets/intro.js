/* Opening: the sealed envelope. Runs as early as possible (loaded at the top of <body>)
   so the envelope is the very first thing guests see. Artwork lives in assets/intro/:
   body.webp (envelope + lining), flap.webp, seal.webp, all drawn on a 470×850 stage. */
(function () {
  if (window.__introStarted) return;
  window.__introStarted = true;
  const W = window.WEDDING;
  if (!W || document.body.dataset.page !== "home") return;
  let seen = false;
  try { seen = sessionStorage.getItem("introSeen") === "1"; } catch (e) {}
  if (seen || new URLSearchParams(location.search).has("nointro")) return;

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const el = document.createElement("div");
  el.className = "intro";
  el.innerHTML = `
    <div class="env" role="dialog" aria-label="Wedding invitation">
      <div class="stage">
        <img class="body" src="assets/intro/body.webp" alt="" decoding="async" fetchpriority="high">
        <div class="flap">
          <img src="assets/intro/flap.webp" alt="" decoding="async" fetchpriority="high">
          <button class="seal" type="button" aria-label="Tap the seal to open the invitation">
            <span class="ripple"></span><span class="ripple r2"></span>
            <img src="assets/intro/seal.webp" alt="" decoding="async" fetchpriority="high">
          </button>
        </div>
        <div class="cue" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11.5V5.8a1.6 1.6 0 0 1 3.2 0v5.2"/><path d="M12.2 10.2V9a1.6 1.6 0 0 1 3.2 0v2"/><path d="M15.4 10.4a1.6 1.6 0 0 1 3.1.4v3.6c0 3.6-2.4 6.1-5.8 6.1h-.9c-2 0-3.3-.8-4.5-2.3L4.6 14.6a1.6 1.6 0 0 1 2.4-2.1L9 14.3"/></svg>
          <span>Tap the seal to open</span>
        </div>
      </div>
      <div class="words">
        <div class="k">Society News</div>
        <div class="k">An Unmissable Event</div>
        <div class="u">The Union of</div>
        <div class="n">${esc(W.couple.partner1)} <span>&amp;</span> ${esc(W.couple.partner2)}</div>
        <div class="d">${esc(W.dateShort)} &nbsp;·&nbsp; ${esc(W.city || "")}</div>
      </div>
    </div>`;
  document.body.prepend(el);
  document.body.classList.add("intro-on");

  // show the artwork only once all three pieces are decoded, so it never appears half-built
  const imgs = [...el.querySelectorAll("img")];
  Promise.all(imgs.map((i) => (i.decode ? i.decode().catch(() => {}) : Promise.resolve()))).then(() => el.classList.add("ready"));
  setTimeout(() => el.classList.add("ready"), 1500);

  let opened = false;
  const open = () => {
    if (opened) return;
    opened = true;
    try { sessionStorage.setItem("introSeen", "1"); } catch (e) {}
    el.classList.add("open");
    if (navigator.vibrate) navigator.vibrate(14);
    setTimeout(() => document.body.classList.remove("intro-on"), still ? 0 : 950);
    setTimeout(() => el.remove(), still ? 300 : 1550);
  };
  el.querySelector(".env").addEventListener("click", open);
  el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
})();
