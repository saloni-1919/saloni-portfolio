/* Public-site behaviour: rendering, scroll motion, interactions, resume buttons. */
(function () {
  const S = window.SITE, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const html = (el, h) => { el.innerHTML = h; };

  /* ---------- Resume + photo state (admin.js swaps these for the live versions) ---------- */
  const state = { resumeUrl: S.defaultResume, resumeName: "Saloni_Nathani_CV.pdf" };
  window.Portfolio = {
    setResume(url, name) { state.resumeUrl = url; state.resumeName = name || "Saloni_Nathani_CV.pdf"; },
    setPhoto(url) { $("#aboutPhoto").src = url || S.defaultPhoto; },
    toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove("show"), 3200); }
  };
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-resume]"); if (!b) return;
    if (b.dataset.resume === "preview") {
      $("#resumeFrame").src = state.resumeUrl; $("#resumeName").textContent = state.resumeName;
      $("#resumeModal").hidden = false; document.body.classList.add("lock");
    } else {
      const a = document.createElement("a"); a.href = state.resumeUrl; a.download = state.resumeName; document.body.appendChild(a); a.click(); a.remove();
    }
  });
  document.addEventListener("click", e => {
    if (e.target.matches("[data-close]") || e.target.classList.contains("modal")) { $$(".modal").forEach(m => m.hidden = true); document.body.classList.remove("lock"); }
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") $$(".modal").forEach(m => m.hidden = true); document.body.classList.remove("lock"); });

  /* ---------- Render content ---------- */
  html($("#marquee"), [...S.marquee, ...S.marquee].map(m => `<span>${m}</span>`).join(""));
  html($("#stats"), S.stats.map(s => `<div class="stat reveal"><b data-n="${s.n}" data-d="${s.d}" data-s="${s.suffix || ""}">0</b><span>${s.label}</span></div>`).join(""));
  html($("#deck"), S.projects.map((p, i) => `<article class="card3"><span class="no">0${i + 1}</span><div><div class="k">${p.kind}</div><h3>${p.title}</h3><p>${p.text}</p></div>
    <div><div class="tags">${p.tags.map(t => `<span>${t}</span>`).join("")}</div><a class="btn btn--green btn--sm" href="${p.url}" target="_blank" rel="noopener">View project ↗</a></div></article>`).join(""));
  html($("#deckDots"), S.projects.map(() => "<i></i>").join(""));
  document.querySelector(".work").style.setProperty("--n", S.projects.length);
  html($("#xp"), S.experience.map((x, i) => `<div class="xi reveal${i === 0 ? " open" : ""}"><button aria-expanded="${i === 0}"><div><h3>${x.role}</h3><small>${x.org}</small></div><span class="d">${x.dates}</span><span class="plus">+</span></button>
    <div class="xi__body"><div><ul>${x.points.map(p => `<li>${p}</li>`).join("")}</ul></div></div></div>`).join(""));
  $$(".xi button").forEach(b => b.addEventListener("click", () => {
    const it = b.parentElement, open = !it.classList.contains("open");
    $$(".xi").forEach(o => { o.classList.remove("open"); $("button", o).setAttribute("aria-expanded", false); });
    if (open) { it.classList.add("open"); b.setAttribute("aria-expanded", true); }
  }));
  const cats = Object.keys(S.toolkit);
  html($("#tabs"), cats.map((c, i) => `<button class="tab${i ? "" : " on"}" data-c="${c}">${c}</button>`).join(""));
  const showChips = c => html($("#chips"), S.toolkit[c].map((t, i) => `<span class="chip2" style="animation-delay:${i * 45}ms">${t}</span>`).join(""));
  showChips(cats[0]);
  $("#tabs").addEventListener("click", e => { const t = e.target.closest(".tab"); if (!t) return; $$(".tab").forEach(x => x.classList.remove("on")); t.classList.add("on"); showChips(t.dataset.c); });
  html($("#soft"), S.soft.map(s => `<div class="sc reveal"><img src="assets/images/${s.img}" alt="${s.t}" loading="lazy"><div><h4>${s.t}</h4><p>${s.d}</p></div></div>`).join(""));
  html($("#momentsStrip"), S.moments.map(m => `<figure class="mm"><img src="assets/images/${m.img}" alt="${m.cap}" loading="lazy"><span>${m.cap}</span></figure>`).join(""));
  html($("#dash"), S.dashboards.map(d => `<a class="dc reveal" href="${S.dashboardUrl}" target="_blank" rel="noopener"><h4>${d.title}</h4><p>${d.desc}</p><em>Open on Tableau Public ↗</em></a>`).join(""));
  html($("#edu"), S.education.map(e => `<div class="ci reveal"><b>${e.t}</b><span>${e.s}</span><i>${e.d}</i></div>`).join(""));
  html($("#pubs"), S.pubs.map(p => `<div class="ci reveal"><b>${p.t}</b><span>${p.s}</span></div>`).join(""));

  /* ---------- Loader → single orchestrated hero entrance ---------- */
  const ln = $("#loaderNum"), lb = $("#loaderBar"); let v = 0;
  const tick = setInterval(() => {
    v = Math.min(100, v + 2 + Math.random() * 5); ln.textContent = Math.floor(v); lb.style.width = v + "%";
    if (v >= 100) { clearInterval(tick); setTimeout(() => { $("#loader").classList.add("done"); $("#hero").classList.add("go"); }, 250); }
  }, 40);

  /* ---------- Role word rotator ---------- */
  let ri = 0; setInterval(() => { ri = (ri + 1) % S.roles.length; const w = $("#roleWord"); w.style.opacity = 0; setTimeout(() => { w.textContent = S.roles[ri]; w.style.opacity = 1; }, 250); }, 2400);
  $("#roleWord").style.transition = "opacity .25s";

  /* ---------- Reveal + count-up ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; e.target.classList.add("in"); io.unobserve(e.target);
    const b = $("b[data-n]", e.target); if (b) countUp(b);
  }), { threshold: .15 });
  $$(".reveal").forEach(el => io.observe(el));
  function countUp(el) {
    const n = +el.dataset.n, d = +el.dataset.d, s = el.dataset.s, t0 = performance.now();
    (function f(t) { const p = Math.min(1, (t - t0) / 1400), e = 1 - Math.pow(1 - p, 3); el.textContent = (n * e).toFixed(d) + (p === 1 ? s : ""); if (p < 1) requestAnimationFrame(f); })(t0);
  }

  /* ---------- Scroll: progress bar, nav, 3D project deck ---------- */
  const cards = $$(".card3"), dots = $$("#deckDots i"), work = $(".work");
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  function onScroll() {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    $("#progress").style.width = (y / h * 100) + "%"; $("#nav").classList.toggle("solid", y > 60);
    const r = work.getBoundingClientRect(), total = work.offsetHeight - innerHeight;
    const prog = clamp(-r.top / total, 0, 1), t = prog * (cards.length - 1) * 1.08;
    cards.forEach((c, i) => {
      const d = i - t;
      if (d >= 0) { const k = clamp(d, 0, 1); c.style.transform = `translate3d(0,${k * 105}vh,${-k * 200}px) rotateX(${k * 24}deg)`; c.style.opacity = d > 1.2 ? 0 : 1; }
      else { c.style.transform = `translate3d(0,${d * 46}px,${d * 150}px) scale(${1 + d * .02}) rotateX(${-d * 1.5}deg)`; c.style.opacity = clamp(1 + d * .55, 0, 1); }
      c.style.zIndex = 100 - Math.abs(Math.round(d)) + (d < 0 ? -50 : 0); c.style.pointerEvents = Math.abs(d) < .5 ? "auto" : "none";
    });
    const cur = clamp(Math.round(t), 0, cards.length - 1); dots.forEach((d, i) => d.classList.toggle("on", i === cur));
  }
  addEventListener("scroll", () => requestAnimationFrame(onScroll), { passive: true }); onScroll();

  /* ---------- Hero parallax, cursor glow, magnetic buttons ---------- */
  const fig = $("#heroFig"), glow = $("#cursor"), fine = matchMedia("(pointer:fine)").matches;
  if (fine) {
    addEventListener("mousemove", e => {
      glow.style.opacity = 1; glow.style.left = e.clientX + "px"; glow.style.top = e.clientY + "px";
      const x = (e.clientX / innerWidth - .5), y = (e.clientY / innerHeight - .5);
      fig.style.transform = `translate(${x * -22}px,${y * -10}px)`;
    });
    $$(".magnetic").forEach(b => { b.addEventListener("mousemove", e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px,${(e.clientY - r.top - r.height / 2) * .35}px)`; }); b.addEventListener("mouseleave", () => b.style.transform = ""); });
  }

  /* ---------- Drag-scroll strip, video sound, contact form ---------- */
  const st = $("#momentsStrip"); let down = false, sx = 0, sl = 0;
  st.addEventListener("mousedown", e => { down = true; sx = e.pageX; sl = st.scrollLeft; st.style.scrollSnapType = "none"; });
  addEventListener("mouseup", () => { down = false; st.style.scrollSnapType = ""; });
  st.addEventListener("mousemove", e => { if (down) st.scrollLeft = sl - (e.pageX - sx); });
  const vio = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause()), { threshold: .4 });
  $$("video").forEach(v => vio.observe(v));
  $$("[data-snd]").forEach(b => b.addEventListener("click", () => { const v = document.getElementById(b.dataset.snd); v.muted = !v.muted; b.textContent = v.muted ? "🔇" : "🔊"; }));
  $("#form").addEventListener("submit", e => { e.preventDefault(); const f = new FormData(e.target);
    location.href = `mailto:saloninathani19@gmail.com?subject=${encodeURIComponent("Portfolio message from " + f.get("name"))}&body=${encodeURIComponent(f.get("msg") + "\n\n— " + f.get("name") + " (" + f.get("email") + ")")}`; });
})();
