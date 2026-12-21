/* Opening: carved plaster gates tied with a satin bow. Tap → the bow slips away, the gates swing
   open onto the plaster arch (the same arch that opens the home page), then the site appears.
   Artwork in assets/gate/ (stage.webp, door-l.webp, door-r.webp, bow.webp), drawn on a 470×850 stage. */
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
  el.className = "gate-intro";
  el.innerHTML = `
    <div class="gi-stage">
      <img class="gi-back" src="assets/gate/stage.webp" alt="" decoding="async" fetchpriority="high">
      <div class="gi-niche">
        <div class="k">We're getting married</div>
        <div class="n">${esc(W.couple.partner1)}<span>&amp;</span>${esc(W.couple.partner2)}</div>
        <div class="d">${esc(W.dateShort)}</div>
      </div>
      <div class="gi-doors">
        <img class="gi-door l" src="assets/gate/door-l.webp" alt="" decoding="async" fetchpriority="high">
        <img class="gi-door r" src="assets/gate/door-r.webp" alt="" decoding="async" fetchpriority="high">
      </div>
      <img class="gi-bow" src="assets/gate/bow.webp" alt="" decoding="async" fetchpriority="high">
      <button class="gi-tap" type="button" aria-label="Tap to open the invitation"><span>Tap to open</span></button>
    </div>`;
  document.body.prepend(el);
  document.body.classList.add("intro-on");

  const imgs = [...el.querySelectorAll("img")];
  Promise.all(imgs.map((i) => (i.decode ? i.decode().catch(() => {}) : Promise.resolve()))).then(() => el.classList.add("ready"));
  setTimeout(() => el.classList.add("ready"), 1500);

  let opened = false;
  const open = () => {
    if (opened) return;
    opened = true;
    try { sessionStorage.setItem("introSeen", "1"); } catch (e) {}
    el.classList.add("open");
    if (navigator.vibrate) navigator.vibrate(12);
    setTimeout(() => { document.body.classList.remove("intro-on"); document.body.classList.add("site-in"); }, still ? 0 : 700);
    setTimeout(() => el.remove(), still ? 200 : 1150);
    setTimeout(() => document.body.classList.remove("site-in"), 1800);
  };
  el.addEventListener("click", open);
  el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
})();
