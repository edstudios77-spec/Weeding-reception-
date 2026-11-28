/* Opening: a sealed paper envelope. Guests tap the wax seal, the flap lifts and the site appears.
   Everything is drawn with SVG lighting filters (embossed paper, fibre grain, glossy wax),
   sized to the real screen so the seal always sits exactly on the flap's tip. */
window.WeddingIntro = function (W, esc) {
  let seen = false;
  try { seen = sessionStorage.getItem("introSeen") === "1"; } catch (e) {}
  if (seen || new URLSearchParams(location.search).has("nointro")) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const [m1, m2] = (W.couple.monogram || "").split("&").map((x) => x.trim());
  const WAX = "M185.9 100.0 C186.8 103.8 187.5 107.6 188.5 111.6 C189.4 115.7 192.5 120.8 191.5 124.5 C190.4 128.2 185.5 131.2 182.3 134.1 C179.0 136.9 174.7 138.8 172.0 141.6 C169.2 144.3 168.0 147.6 165.8 150.5 C163.6 153.4 161.2 156.0 158.9 158.9 C156.7 161.9 155.0 165.6 152.4 168.3 C149.8 170.9 146.5 173.1 143.2 174.8 C139.9 176.6 136.4 178.4 132.7 178.9 C129.0 179.5 124.7 178.1 121.0 178.3 C117.3 178.5 114.1 179.9 110.6 180.4 C107.1 180.9 103.7 180.4 100.0 181.4 C96.3 182.5 92.6 185.3 88.6 186.6 C84.6 188.0 79.9 190.1 76.0 189.5 C72.2 188.9 68.8 185.6 65.5 183.3 C62.2 181.0 59.1 178.5 56.3 175.7 C53.5 173.0 51.2 169.6 48.8 166.7 C46.4 163.8 44.2 160.9 41.7 158.3 C39.2 155.6 36.2 153.5 33.8 150.8 C31.4 148.1 29.4 145.0 27.4 141.9 C25.5 138.8 23.7 135.6 22.0 132.3 C20.3 129.0 17.8 125.8 17.2 122.2 C16.6 118.6 18.3 114.4 18.4 110.7 C18.6 107.0 18.9 103.7 18.2 100.0 C17.4 96.3 15.2 92.7 13.9 88.7 C12.6 84.7 10.1 79.9 10.5 76.0 C10.9 72.1 13.9 68.6 16.3 65.3 C18.7 62.1 22.4 59.7 24.9 56.7 C27.4 53.6 28.6 49.9 31.2 47.2 C33.9 44.6 37.8 43.0 40.9 40.9 C44.0 38.8 46.8 36.5 49.8 34.5 C52.8 32.5 56.0 31.0 59.0 28.9 C62.0 26.9 64.6 24.1 67.8 22.2 C70.9 20.3 74.4 18.7 77.9 17.6 C81.4 16.4 85.2 16.2 88.8 15.2 C92.5 14.2 96.2 12.3 100.0 11.5 C103.8 10.7 108.0 9.9 111.8 10.4 C115.6 11.0 119.4 13.1 122.8 15.0 C126.2 17.0 129.0 20.2 132.2 22.3 C135.3 24.4 138.4 26.1 141.7 27.9 C144.9 29.6 148.4 30.8 151.6 32.8 C154.7 34.8 157.9 36.9 160.4 39.6 C162.8 42.4 164.1 46.2 166.2 49.2 C168.2 52.3 171.2 54.8 172.7 58.0 C174.2 61.3 173.9 65.4 175.3 68.8 C176.6 72.2 179.5 75.0 180.8 78.4 C182.1 81.7 182.2 85.5 183.1 89.1 C183.9 92.7 185.0 96.2 185.9 100.0Z";

  /* A tile of small damask-style motifs, used as the relief of the paper */
  const motifs = `
    <pattern id="mot" width="132" height="132" patternUnits="userSpaceOnUse">
      <g transform="translate(33 33)">
        <ellipse rx="3.2" ry="9" transform="rotate(0)"/><ellipse rx="3.2" ry="9" transform="rotate(60)"/><ellipse rx="3.2" ry="9" transform="rotate(120)"/>
        <circle r="3.6"/><circle cy="-15" r="1.6"/><circle cy="15" r="1.6"/>
      </g>
      <g transform="translate(99 99) rotate(-30)">
        <path d="M-16 0Q0-3 16 0Q0 3-16 0z"/>
        <path d="M-9-1c2-6 7-8 10-7-1 4-5 7-10 7zM-1 1c2 6 7 8 10 7-1-4-5-7-10-7zM5-1c2-5 6-6 8-5-1 3-4 5-8 5z"/>
      </g>
      <g transform="translate(99 30) scale(.9)">
        <path d="M0 8C-9 1-8-6-3-7c1.5 0 2.6 1 3 2.3C.4-6 1.5-7 3-7c5 1 6 8-3 15z"/>
      </g>
      <g transform="translate(32 100)">
        <ellipse cx="-5" cy="-3" rx="5" ry="3.4" transform="rotate(-25 -5 -3)"/><ellipse cx="5" cy="-3" rx="5" ry="3.4" transform="rotate(25 5 -3)"/>
        <ellipse cx="-4" cy="3" rx="3.4" ry="2.4" transform="rotate(20 -4 3)"/><ellipse cx="4" cy="3" rx="3.4" ry="2.4" transform="rotate(-20 4 3)"/>
        <rect x="-.8" y="-6" width="1.6" height="12" rx=".8"/>
      </g>
      <circle cx="66" cy="66" r="1.5"/><circle cx="0" cy="66" r="1.1"/><circle cx="66" cy="0" r="1.1"/><circle cx="132" cy="66" r="1.1"/><circle cx="66" cy="132" r="1.1"/>
    </pattern>
<pattern id="mot2" width="132" height="132" patternUnits="userSpaceOnUse" patternTransform="translate(66 66) rotate(180) scale(.78)">
      <g transform="translate(33 33)">
        <ellipse rx="3.2" ry="9" transform="rotate(0)"/><ellipse rx="3.2" ry="9" transform="rotate(60)"/><ellipse rx="3.2" ry="9" transform="rotate(120)"/>
        <circle r="3.6"/><circle cy="-15" r="1.6"/><circle cy="15" r="1.6"/>
      </g>
      <g transform="translate(99 99) rotate(-30)">
        <path d="M-16 0Q0-3 16 0Q0 3-16 0z"/>
        <path d="M-9-1c2-6 7-8 10-7-1 4-5 7-10 7zM-1 1c2 6 7 8 10 7-1-4-5-7-10-7zM5-1c2-5 6-6 8-5-1 3-4 5-8 5z"/>
      </g>
      <g transform="translate(99 30) scale(.9)">
        <path d="M0 8C-9 1-8-6-3-7c1.5 0 2.6 1 3 2.3C.4-6 1.5-7 3-7c5 1 6 8-3 15z"/>
      </g>
      <g transform="translate(32 100)">
        <ellipse cx="-5" cy="-3" rx="5" ry="3.4" transform="rotate(-25 -5 -3)"/><ellipse cx="5" cy="-3" rx="5" ry="3.4" transform="rotate(25 5 -3)"/>
        <ellipse cx="-4" cy="3" rx="3.4" ry="2.4" transform="rotate(20 -4 3)"/><ellipse cx="4" cy="3" rx="3.4" ry="2.4" transform="rotate(-20 4 3)"/>
        <rect x="-.8" y="-6" width="1.6" height="12" rx=".8"/>
      </g>
      <circle cx="66" cy="66" r="1.5"/><circle cx="0" cy="66" r="1.1"/><circle cx="66" cy="0" r="1.1"/><circle cx="132" cy="66" r="1.1"/><circle cx="66" cy="132" r="1.1"/>
    </pattern>`;

  /* raised relief: light from the top-left */
  const filters = `
    <filter id="emb" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
      <feGaussianBlur in="SourceAlpha" stdDeviation=".55" result="a"/>
      <feOffset in="a" dx="-1" dy="-1" result="up"/><feOffset in="a" dx="1.1" dy="1.1" result="dn"/>
      <feComposite in="a" in2="dn" operator="out" result="eHi"/><feComposite in="a" in2="up" operator="out" result="eSh"/>
      <feFlood flood-color="#ffffff"/><feComposite in2="eHi" operator="in" result="hi"/>
      <feFlood flood-color="#6f5a66" flood-opacity=".42"/><feComposite in2="eSh" operator="in" result="sh"/>
      <feFlood flood-color="#ffffff" flood-opacity=".28"/><feComposite in2="a" operator="in" result="face"/>
      <feMerge><feMergeNode in="face"/><feMergeNode in="sh"/><feMergeNode in="hi"/></feMerge>
    </filter>
    <filter id="grain" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="3" seed="7"/>
      <feColorMatrix values="0 0 0 0 .42  0 0 0 0 .36  0 0 0 0 .36  0 0 0 .085 0"/>
    </filter>
    <filter id="fibre" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency=".012 .05" numOctaves="3" seed="3"/>
      <feColorMatrix values="0 0 0 0 .55  0 0 0 0 .45  0 0 0 0 .5  0 0 0 .07 0"/>
    </filter>
    <filter id="soft" x="-20%" y="-20%" width="140%" height="160%"><feGaussianBlur stdDeviation="7"/></filter>
    <linearGradient id="paperG" x1="0" y1="0" x2=".35" y2="1"><stop offset="0" stop-color="#fdfaf6"/><stop offset=".6" stop-color="#f7f0ec"/><stop offset="1" stop-color="#efe5e4"/></linearGradient>
    <linearGradient id="flapG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fefcf9"/><stop offset="1" stop-color="#f8f2ee"/></linearGradient>
    <radialGradient id="lightG" cx=".18" cy=".1" r="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <radialGradient id="vigG" cx=".5" cy=".45" r=".75"><stop offset=".6" stop-color="#3b2152" stop-opacity="0"/><stop offset="1" stop-color="#3b2152" stop-opacity=".16"/></radialGradient>
    <linearGradient id="linG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a76bf"/><stop offset="1" stop-color="#c9b0e0"/></linearGradient>
    <pattern id="linP" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="10" height="10" fill="none"/><path d="M0 0v10" stroke="#e8cf95" stroke-opacity=".35" stroke-width="1"/></pattern>`;

  const seal = `
    <svg viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        <radialGradient id="wG" cx="34%" cy="28%" r="80%"><stop offset="0" stop-color="#fbe9b0"/><stop offset=".28" stop-color="#e2bf6e"/><stop offset=".62" stop-color="#bf9445"/><stop offset="1" stop-color="#7e5c22"/></radialGradient>
        <radialGradient id="dG" cx="60%" cy="66%" r="75%"><stop offset="0" stop-color="#e6c679"/><stop offset=".55" stop-color="#cfa95a"/><stop offset="1" stop-color="#a7823a"/></radialGradient>
        <filter id="wL" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB">
          <feGaussianBlur in="SourceAlpha" stdDeviation="7" result="h"/>
          <feSpecularLighting in="h" surfaceScale="6" specularConstant=".72" specularExponent="22" lighting-color="#fff4d0" result="s"><fePointLight x="30" y="10" z="210"/></feSpecularLighting>
          <feComposite in="s" in2="SourceAlpha" operator="in" result="s2"/>
          <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4" result="n"/>
          <feColorMatrix in="n" values="0 0 0 0 .3  0 0 0 0 .2  0 0 0 0 .05  0 0 0 .14 0" result="n2"/>
          <feComposite in="n2" in2="SourceAlpha" operator="in" result="n3"/>
          <feComposite in="SourceGraphic" in2="s2" operator="arithmetic" k2="1" k3=".55" result="lit"/>
          <feMerge><feMergeNode in="lit"/><feMergeNode in="n3"/></feMerge>
        </filter>
        <filter id="raise" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur in="SourceAlpha" stdDeviation=".9" result="b"/>
          <feOffset in="b" dx="1.6" dy="1.8" result="o"/><feFlood flood-color="#5e4216" flood-opacity=".75"/><feComposite in2="o" operator="in" result="sh"/>
          <feOffset in="b" dx="-1" dy="-1.1" result="o2"/><feFlood flood-color="#fff3cc" flood-opacity=".85"/><feComposite in2="o2" operator="in" result="hi"/>
          <feMerge><feMergeNode in="sh"/><feMergeNode in="hi"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <filter id="press" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="2.2"/></filter>
        <clipPath id="disc"><circle cx="100" cy="100" r="60"/></clipPath>
      </defs>
      <path d="${WAX}" fill="url(#wG)" filter="url(#wL)"/>
      <circle cx="100" cy="100" r="61" fill="url(#dG)"/>
      <g clip-path="url(#disc)">
        <circle cx="96" cy="96" r="62" fill="none" stroke="#6b4c1a" stroke-opacity=".55" stroke-width="7" filter="url(#press)"/>
        <circle cx="105" cy="105" r="62" fill="none" stroke="#fff1c4" stroke-opacity=".7" stroke-width="5" filter="url(#press)"/>
      </g>
      <circle cx="100" cy="100" r="52" fill="none" stroke="#7e5c22" stroke-opacity=".45" stroke-width="1" stroke-dasharray="1.2 4"/>
      <g filter="url(#raise)" font-family="Pinyon Script, cursive" text-anchor="middle" fill="#b38b40">
        <text x="80" y="122" font-size="66">${esc(m1 || "")}</text>
        <text x="124" y="128" font-size="64">${esc(m2 || "")}</text>
        <text x="102" y="96" font-size="22">&amp;</text>
      </g>
      <ellipse cx="66" cy="52" rx="20" ry="8" transform="rotate(-38 66 52)" fill="#fffbe8" opacity=".16"/>
    </svg>`;

  const el = document.createElement("div");
  el.className = "intro";
  el.innerHTML = `
    <div class="env" role="dialog" aria-label="Wedding invitation">
      <svg class="paper" aria-hidden="true"></svg>
      <div class="flap"><svg class="flap-svg" aria-hidden="true"></svg>
        <button class="seal" type="button" aria-label="Open the invitation">${seal}</button></div>
      <div class="hint">Tap the seal to open</div>
      <div class="words">
        <div class="k">An unmissable event</div>
        <div class="rule"></div>
        <div class="u">The union of</div>
        <div class="n">${esc(W.couple.partner1)} <span>&amp;</span> ${esc(W.couple.partner2)}</div>
        <div class="d">${esc(W.dateShort)} · ${esc(W.city || "")}</div>
      </div>
    </div>`;
  document.body.append(el);
  document.body.classList.add("intro-on");

  const env = el.querySelector(".env");
  function draw() {
    const w = Math.round(env.clientWidth), h = Math.round(env.clientHeight);
    const ay = Math.round(h * 0.46);              // flap tip
    const tip = `M0 0H${w}V5L${w / 2 + 16} ${ay - 9}Q${w / 2} ${ay + 3} ${w / 2 - 16} ${ay - 9}L0 5Z`;
    env.style.setProperty("--ay", ay + "px");
    el.querySelector(".paper").setAttribute("viewBox", `0 0 ${w} ${h}`);
    el.querySelector(".paper").innerHTML = `<defs>${filters}${motifs}</defs>
      <rect width="${w}" height="${h}" fill="url(#paperG)"/>
      <rect width="${w}" height="${h}" fill="url(#mot)" filter="url(#emb)" opacity=".9"/>
      <rect width="${w}" height="${h}" fill="url(#mot2)" filter="url(#emb)" opacity=".6"/>
      <path d="${tip}" fill="url(#linG)"/><path d="${tip}" fill="url(#linP)"/>
      <path d="M0 0H${w}V18H0Z" fill="#3b2152" opacity=".18" filter="url(#soft)"/>
      <path class="cast" d="${tip}" transform="translate(0 7)" fill="#3b2152" opacity=".2" filter="url(#soft)"/>
      <rect width="${w}" height="${h}" filter="url(#fibre)"/>
      <rect width="${w}" height="${h}" filter="url(#grain)"/>
      <rect width="${w}" height="${h}" fill="url(#lightG)"/>
      <rect width="${w}" height="${h}" fill="url(#vigG)"/>`;
    const f = el.querySelector(".flap-svg");
    f.setAttribute("viewBox", `0 0 ${w} ${ay + 6}`);
    f.style.height = ay + 6 + "px";
    f.innerHTML = `<defs><clipPath id="fc"><path d="${tip}"/></clipPath></defs>
      <g clip-path="url(#fc)">
        <rect width="${w}" height="${ay + 6}" fill="url(#flapG)"/>
        <rect width="${w}" height="${ay + 6}" fill="url(#mot)" filter="url(#emb)" opacity=".95"/>
        <rect width="${w}" height="${ay + 6}" fill="url(#mot2)" filter="url(#emb)" opacity=".6"/>
        <rect width="${w}" height="${ay + 6}" filter="url(#fibre)"/>
        <rect width="${w}" height="${ay + 6}" filter="url(#grain)"/>
        <rect width="${w}" height="${ay + 6}" fill="url(#lightG)"/>
        <path d="M0 5L${w / 2 - 16} ${ay - 9}M${w} 5L${w / 2 + 16} ${ay - 9}" stroke="#fff" stroke-width="5" stroke-opacity=".9" transform="translate(0 -3)"/>
      </g>
      <path d="M0 5L${w / 2 - 16} ${ay - 9}Q${w / 2} ${ay + 3} ${w / 2 + 16} ${ay - 9}L${w} 5" fill="none" stroke="#a48a7e" stroke-opacity=".38" stroke-width="1"/>
      <path d="M0 4L${w / 2 - 16} ${ay - 10}Q${w / 2} ${ay + 2} ${w / 2 + 16} ${ay - 10}L${w} 4" fill="none" stroke="#c9a764" stroke-opacity=".5" stroke-width=".8" transform="translate(0 -6)"/>`;
  }
  draw();
  addEventListener("resize", draw);

  let opened = false;
  const open = () => {
    if (opened) return; opened = true;
    removeEventListener("resize", draw);
    try { sessionStorage.setItem("introSeen", "1"); } catch (e) {}
    el.classList.add("open");
    if (navigator.vibrate) navigator.vibrate(14);
    setTimeout(() => document.body.classList.remove("intro-on"), 900);
    setTimeout(() => el.remove(), 1500);
  };
  el.querySelector(".seal").addEventListener("click", open);
  env.addEventListener("click", open);
};
