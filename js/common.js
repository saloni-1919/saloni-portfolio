/* Shared on every page: nav, resume preview/download, toast, reveal, botanical plants, cursor glimmer, video-with-break. */
(function () {
  const S = window.SITE, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  window.$ = $; window.$$ = $$;
  const state = { resumeUrl: S.defaultResume, resumeName: "Saloni_Nathani_CV.pdf" };

  /* ---------- public API used by admin.js ---------- */
  window.Portfolio = {
    setResume(url, name) { state.resumeUrl = url; state.resumeName = name || "Saloni_Nathani_CV.pdf"; },
    setPhoto(url) { $$(".js-photo").forEach(i => i.src = url || S.defaultPhoto); },
    toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove("show"), 4200); }
  };

  /* ---------- devicon helper (used by skills + project covers) ---------- */
  window.iconTag = (d, e, n) => {
    const fb = e || (n || "?").trim().slice(0, 2);
    if (!d) return `<span class="ic">${fb}</span>`;
    const alt = `https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${d}/${d}-original.svg`;
    return `<span class="ic"><img src="${alt}" alt="${n || d}" loading="lazy" onerror="this.parentNode.textContent='${fb.replace(/'/g, "")}'"></span>`;
  };

  /* ---------- botanical plants (from original portfolio) ---------- */
  let pid = 0;
  window.plant = (cls, style) => { const i = ++pid; return `<div class="bot ${cls || ""}" style="${style || ""}" aria-hidden="true"><svg viewBox="0 0 330 460" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="lf${i}" x1=".1" y1=".2" x2=".9" y2="1"><stop stop-color="#d3e7b3"/><stop offset=".38" stop-color="#83b78c"/><stop offset="1" stop-color="#315f4b"/></linearGradient><linearGradient id="pt${i}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fffefb"/><stop offset=".62" stop-color="#e9e0eb"/><stop offset="1" stop-color="#bcb0c3"/></linearGradient></defs><g fill="none" stroke="#557b62" stroke-width="3.8" stroke-linecap="round"><path d="M164 383Q155 240 146 104Q132 67 92 45"/><path d="M166 377Q190 260 229 133Q252 82 284 62"/><path d="M164 373Q109 250 54 204"/><path d="M165 371Q219 276 277 235"/><path d="M159 328Q119 202 114 151"/></g><g fill="url(#lf${i})" stroke="#dceccc" stroke-width="1.5"><path d="M146 130Q99 112 84 64Q126 68 146 130Z"/><path d="M151 158Q189 116 186 76Q144 105 151 158Z"/><path d="M139 218Q95 180 89 137Q136 151 139 218Z"/><path d="M150 245Q201 220 207 171Q156 187 150 245Z"/><path d="M226 154Q186 134 192 90Q229 99 226 154Z"/><path d="M240 118Q272 113 295 76Q255 69 240 118Z"/><path d="M214 208Q266 199 282 161Q233 164 214 208Z"/><path d="M198 267Q243 279 278 250Q238 230 198 267Z"/><path d="M91 244Q44 236 32 196Q77 200 91 244Z"/><path d="M112 287Q65 299 36 270Q81 246 112 287Z"/><path d="M130 328Q88 343 58 320Q98 291 130 328Z"/><path d="M177 309Q222 299 257 321Q213 344 177 309Z"/><path d="M155 101Q168 48 196 29Q198 74 155 101Z"/><path d="M107 74Q79 36 48 30Q51 77 107 74Z"/></g><path d="M114 356H222L209 434Q165 449 127 434Z" fill="url(#pt${i})" stroke="#fff" stroke-width="4"/><ellipse cx="168" cy="357" rx="58" ry="12" fill="#eee3ee" stroke="#fff" stroke-width="4"/></svg></div>`; };
  $$("[data-plant]").forEach(el => { el.outerHTML = plant("", el.dataset.plant); });

  /* ---------- resume buttons + modals ---------- */
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-resume]");
    if (b) {
      if (b.dataset.resume === "preview") { $("#resumeFrame").src = state.resumeUrl; $("#resumeName").textContent = state.resumeName; $("#resumeModal").hidden = false; document.body.classList.add("lock"); }
      else { const a = document.createElement("a"); a.href = state.resumeUrl; a.download = state.resumeName; document.body.appendChild(a); a.click(); a.remove(); }
    }
    if (e.target.matches("[data-close]") || e.target.classList.contains("modal")) closeModals();
  });
  function closeModals() { $$(".modal").forEach(m => m.hidden = true); document.body.classList.remove("lock"); }
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeModals(); });

  /* ---------- nav ---------- */
  const nav = $("#nav"), links = $(".nav__links");
  $("#menu").addEventListener("click", () => links.classList.toggle("open"));
  links.addEventListener("click", e => { if (e.target.tagName === "A") links.classList.remove("open"); });

  /* ---------- scroll progress, reveal, glimmer ---------- */
  addEventListener("scroll", () => requestAnimationFrame(() => {
    const h = document.documentElement.scrollHeight - innerHeight;
    $("#progress").style.width = (scrollY / h * 100) + "%"; nav.classList.toggle("solid", scrollY > 40);
    $$(".bot[data-par]").forEach(p => p.style.translate = `0 ${(scrollY * +p.dataset.par) % 60}px`);
  }), { passive: true });
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); const b = e.target.querySelector("b[data-n]"); if (b) countUp(b); } }), { threshold: .12 });
  window.observeReveal = root => $$(".reveal", root || document).forEach(el => io.observe(el));
  function countUp(el) { const n = +el.dataset.n, d = +el.dataset.d, s = el.dataset.s, t0 = performance.now(); (function f(t) { const p = Math.min(1, (t - t0) / 1400), e = 1 - Math.pow(1 - p, 3); el.textContent = (n * e).toFixed(d) + (p === 1 ? s : ""); if (p < 1) requestAnimationFrame(f); })(t0); }
  if (matchMedia("(pointer:fine)").matches) {
    const g = $("#glimmer"); addEventListener("mousemove", e => { g.style.opacity = 1; g.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; });
    document.addEventListener("mousemove", e => { const t = e.target.closest("[data-tilt]"); $$("[data-tilt]").forEach(x => { if (x !== t) x.style.transform = ""; }); if (!t) return;
      const r = t.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5; t.style.transform = `rotateY(${px * 10}deg) rotateX(${-py * 10}deg) translateZ(6px)`; });
    document.addEventListener("mouseleave", () => $$("[data-tilt]").forEach(x => x.style.transform = ""));
    document.addEventListener("mousemove", e => { const m = e.target.closest(".magnetic"); if (m) { const r = m.getBoundingClientRect(); m.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .22}px,${(e.clientY - r.top - r.height / 2) * .3}px)`; } });
    $$(".magnetic").forEach(m => m.addEventListener("mouseleave", () => m.style.transform = ""));
  }

  /* ---------- videos: play once, wait 10 s, replay (only while visible) ---------- */
  window.videoWithBreak = v => {
    let timer = null, visible = false;
    v.loop = false;
    v.addEventListener("ended", () => { clearTimeout(timer); timer = setTimeout(() => { if (visible) { v.currentTime = 0; v.play().catch(() => {}); } }, S.videoBreakMs); });
    new IntersectionObserver(es => es.forEach(e => { visible = e.isIntersecting; if (visible && v.paused && v.ended === false) v.play().catch(() => {}); else if (!visible) v.pause(); }), { threshold: .3 }).observe(v);
    v.addEventListener("play", () => clearTimeout(timer));
    v.addEventListener("pause", () => { if (v.ended && visible) { /* waiting out the break */ } });
  };
  $$("[data-snd]").forEach(b => b.addEventListener("click", () => { const v = document.getElementById(b.dataset.snd); v.muted = !v.muted; b.textContent = v.muted ? "🔇" : "🔊"; if (v.ended) { v.currentTime = 0; } v.play().catch(() => {}); }));
  $$("video[data-break]").forEach(window.videoWithBreak);

  /* ---------- scrollspy, ripple, back-to-top ---------- */
  const spy = $$(".nav__links a[href*='#']").map(a => ({ a, el: document.getElementById(a.getAttribute("href").split("#")[1]) })).filter(x => x.el);
  const spyUpdate = () => { let cur = null; spy.forEach(x => { if (x.el.getBoundingClientRect().top < innerHeight * .4) cur = x; }); spy.forEach(x => x.a.classList.toggle("on", x === cur)); };
  addEventListener("scroll", () => requestAnimationFrame(spyUpdate), { passive: true }); spyUpdate();
  document.addEventListener("pointerdown", e => { const b = e.target.closest(".btn"); if (!b) return; const r = b.getBoundingClientRect(), s = document.createElement("span"); s.className = "ripple"; s.style.cssText = `left:${e.clientX - r.left}px;top:${e.clientY - r.top}px`; b.appendChild(s); setTimeout(() => s.remove(), 700); });
  const up = document.createElement("button"); up.className = "totop"; up.setAttribute("aria-label", "Back to top"); up.textContent = "↑"; document.body.appendChild(up);
  up.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" })); addEventListener("scroll", () => up.classList.toggle("show", scrollY > 900), { passive: true });

  /* ---------- paper + credential viewer (opens only when a title is clicked) ---------- */
  const esc = t => String(t || "");
  window.openDoc = d => {
    const rows = [];
    if (d.status) rows.push(`<span class="dbadge ${d.status === "inprocess" ? "warn" : "ok"}">${d.status === "inprocess" ? "● In process — to be published soon" : "✓ Published"}</span>`);
    const links = [];
    if (d.doi) { rows.push(`<div class="dm"><b>DOI</b><a href="https://doi.org/${d.doi}" target="_blank" rel="noopener">${d.doi} ↗</a></div>`); links.push(`<a class="btn btn--plum btn--sm" href="https://doi.org/${d.doi}" target="_blank" rel="noopener">Open DOI ↗</a>`); }
    if (d.authors) rows.push(`<div class="dm"><b>Authors</b><span>${esc(d.authors)}</span></div>`);
    if (d.venue) rows.push(`<div class="dm"><b>Venue</b><span>${esc(d.venue)}</span></div>`);
    if (d.issuer) rows.push(`<div class="dm"><b>Issued by</b><span>${esc(d.issuer)}</span></div>`);
    if (d.credly) { rows.push(`<div class="dm"><b>Verify</b><a href="${d.credly}" target="_blank" rel="noopener">View verified badge on Credly ↗</a></div>`); links.push(`<a class="btn btn--plum btn--sm" href="${d.credly}" target="_blank" rel="noopener">Verify on Credly ↗</a>`); }
    $("#docBody").innerHTML = `<aside class="doc__info"><p class="eyebrow">${d.kind === "pub" ? "Research paper" : "Credential"}</p><h3>${esc(d.t)}</h3><p class="muted">${esc(d.s)}</p>${rows.join("")}<p class="doc__blurb">${esc(d.blurb)}</p><div class="row">${links.join("")}</div></aside>
      <div class="doc__view">${d.pdf ? `<iframe title="${esc(d.t)}" src="${d.pdf}#toolbar=0&navpanes=0&scrollbar=1&view=FitH"></iframe><p class="doc__fallback">Can't see the PDF here? Use “Open PDF in new tab”.</p>` : `<div class="doc__badge">${d.img ? `<img src="${d.img}" alt="${esc(d.t)} badge" onerror="this.remove()">` : ""}<p>Digital credential — verify it on Credly with the button.</p></div>`}</div>`;
    $("#docModal").hidden = false; document.body.classList.add("lock");
  }; 
  const openSelectedDoc = b => {
  const [kind, index] = b.dataset.doc.split(":");
  const source = {
    pub: S.publications,
    cert: S.certifications,
    ach: S.achievements
  }[kind];

  const doc = source?.[Number(index)];
  if (doc) openDoc({ ...doc, kind });
};

document.addEventListener("click", e => {
  const button = e.target.closest("[data-doc]");
  if (button) openSelectedDoc(button);
});

document.addEventListener("keydown", e => {
  const button = e.target.closest('[data-doc][role="button"]');
  if (button && (e.key === "Enter" || e.key === " ")) {
    e.preventDefault();
    openSelectedDoc(button);
  }
});
})();
