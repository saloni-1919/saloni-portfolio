/* Home page: rendering + scroll-driven project stack + skill rows + interactions */
(function () {
  const S = window.SITE, clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const esc = s => String(s || "").replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;",
    '"': "&quot;", "'": "&#39;"
  })[c]);

  /* Stats */
  $("#stats").innerHTML = S.stats.map(s => `<div class="stat reveal"><b data-n="${s.n}" data-d="${s.d}" data-s="${s.suffix || ""}">0</b><span>${s.label}</span></div>`).join("");

  /* Project stack */
  let cards = [], N = 0, dots = [];
  const work = $(".work");

  const cardHTML = p => `<article class="card3">
    <div class="card3__t">
      <div class="k">${esc(p.kind)}</div>
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.text)}</p>
      <div class="tags">${(p.tags || []).map(t => `<span>${esc(t)}</span>`).join("")}</div>
      <div style="display:flex;flex-direction:column;align-items:flex-start;gap:.5rem">
        <a class="btn btn--white btn--sm link" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">View on GitHub ↗</a>
        ${p.live ? `<a class="btn btn--white btn--sm link" href="${esc(p.live)}" target="_blank" rel="noopener noreferrer">View Live Project ↗</a>` : ""}
      </div>
    </div>
    ${projectArt(p)}
  </article>`;

  const moreHTML = `<article class="card3 card3--more"><div class="card3__t"><div class="k">Keep exploring</div><h3>There are more interesting projects — explore.</h3><p>AI agents, data pipelines, analytics and web builds — each with its stack and a link to the repo.</p><a class="btn btn--white magnetic" href="projects.html">View all projects →</a></div></article>`;

  function buildDeck(list) {
    $("#deck").innerHTML = list.map(cardHTML).join("") + moreHTML;
    cards = $$("#deck .card3");
    N = cards.length;
    work.style.setProperty("--n", N);
    $("#dots").innerHTML = cards.map(() => "<i></i>").join("");
    dots = $$("#dots i");
    deck();
  }

  function deck() {
    if (!cards.length) return;
    const r = work.getBoundingClientRect(), total = Math.max(work.offsetHeight - innerHeight, 1), t = clamp(-r.top / total, 0, 1) * (N - 1) * 1.04;
    cards.forEach((c, i) => {
      const d = i - t;
      if (d >= 0) { const k = clamp(d, 0, 1); c.style.transform = `translate3d(0,${k * 108}vh,0) scale(${1 - k * .08}) rotateX(${k * 20}deg)`; c.style.opacity = d > 1.25 ? 0 : 1; }
      else { c.style.transform = `translate3d(0,${d * 34}px,0) scale(${1 + d * .045})`; c.style.opacity = clamp(1 + d * .6, 0, 1); }
      c.style.zIndex = d < 0 ? 40 + Math.round(d) : 100 - Math.round(d);
      c.style.pointerEvents = Math.abs(d) < .5 ? "auto" : "none";
    });
    const cur = clamp(Math.round(t), 0, N - 1);
    dots.forEach((x, i) => x.classList.toggle("on", i === cur));
  }

  const featured = [
    [/nexusos|nexuserp/i, "Software Engineering"],
    [/atlasagent/i, "AI & Software Engineering"],
    [/hackernews|trendintelligence/i, "Data Analytics & Engineering"],
    [/kpidecision|kpirl|kpireinforcement/i, "Business Intelligence & Machine Learning"],
    [/biosum/i, "Natural Language Processing"]
  ];

  const selectProjects = rs => {
    const projects = rs.map(repoToProject).filter(p => !p.hide);
    const selected = [];
    featured.forEach(([pattern, kind]) => {
      const p = projects.find(x => pattern.test(String(x.name).replace(/[^a-z0-9]/gi, "")) && !selected.some(y => y.name === x.name));
      if (p) selected.push({ ...p, kind });
    });
    return selected;
  };

  buildDeck([]);
  fetchRepos().then(rs => {
    const chosen = selectProjects(rs);
    buildDeck(chosen);
    const names = new Set(chosen.map(p => p.name));
    return enrichRepos(rs.filter(r => names.has(r.name)), () => {}).then(() => buildDeck(selectProjects(rs)));
  }).catch(e => console.warn("Featured projects:", e));

  /* Experience */
  $("#xp").innerHTML = `<div class="xp__line"><i id="xpFill"></i></div>` + S.experience.map((x, i) => `<div class="xi reveal${i === 0 ? " open" : ""}"><button aria-expanded="${i === 0}"><div><h3>${x.role}</h3><small>${x.org}</small></div><span class="d">${x.dates}</span><span class="plus">+</span></button><div class="xi__b"><div><ul>${x.points.map(p => `<li>${p}</li>`).join("")}</ul></div></div></div>`).join("");
  $$(".xi > button").forEach(b => b.addEventListener("click", () => { const it = b.parentElement, o = !it.classList.contains("open"); $$(".xi").forEach(x => { x.classList.remove("open"); x.firstElementChild.setAttribute("aria-expanded", false); }); if (o) { it.classList.add("open"); b.setAttribute("aria-expanded", true); } }));
  const xpFill = () => { const r = $("#xp").getBoundingClientRect(); $("#xpFill").style.height = clamp((innerHeight * .7 - r.top) / r.height, 0, 1) * 100 + "%"; };

  /* Skills */
  const tile = s => `<div class="sk">${iconTag(s.d, s.e, s.n)}<span>${s.n}</span></div>`;
  $("#skills-grid").innerHTML = Object.entries(S.skills).map(([c, list], i) => `<div class="srow reveal" style="--i:${i}"><div class="srow__h"><h3>${c}</h3><div class="srow__nav"><button data-d="-1" aria-label="Scroll left">‹</button><button data-d="1" aria-label="Scroll right">›</button></div></div><div class="srow__t"><div class="srow__in">${list.map(tile).join("")}</div></div></div>`).join("");
  $$(".srow").forEach(row => {
    const el = row.querySelector(".srow__t"), nav = row.querySelector(".srow__nav"); let down = false, sx = 0, sl = 0, moved = 0;
    const upd = () => { const max = el.scrollWidth - el.clientWidth; nav.style.display = max > 4 ? "flex" : "none";
      el.style.setProperty("--fl", el.scrollLeft > 4 ? "56px" : "0px"); el.style.setProperty("--fr", el.scrollLeft < max - 4 ? "56px" : "0px"); };
    nav.addEventListener("click", e => { const b = e.target.closest("button"); if (b) el.scrollBy({ left: +b.dataset.d * el.clientWidth * .75, behavior: "smooth" }); });
    el.addEventListener("scroll", upd, { passive: true }); addEventListener("resize", upd); setTimeout(upd, 60); setTimeout(upd, 900);
    el.addEventListener("pointerdown", e => { if (e.pointerType !== "mouse") return; down = true; moved = 0; sx = e.clientX; sl = el.scrollLeft; el.classList.add("drag"); });
    addEventListener("pointerup", () => { down = false; el.classList.remove("drag"); });
    el.addEventListener("pointermove", e => { if (down) { moved = Math.abs(e.clientX - sx); el.scrollLeft = sl - (e.clientX - sx); } });
  });
  $("#learn").innerHTML = `<p>${S.learning.line}</p><small>${S.learning.sub}</small><div class="learn__bar"><i></i></div>`;

  /* Dashboards */
  const viz = v => v === "bars" ? `<div class="chart">${[40, 62, 48, 80, 56, 90, 70, 100].map(h => `<i style="--h:${h}%"></i>`).join("")}</div>`
    : v === "line" ? `<div class="chart chart--line"><svg class="ln" viewBox="0 0 300 150" preserveAspectRatio="none"><path d="M0 120 C40 100 60 130 100 90 S160 70 190 80 S250 30 300 20"/></svg><div class="chart" style="opacity:.55">${[30, 45, 38, 60, 52, 75, 66, 88].map(h => `<i style="--h:${h}%"></i>`).join("")}</div></div>`
    : `<div class="ring"><svg viewBox="0 0 120 120"><circle class="bg" cx="60" cy="60" r="50"/><circle class="fg" cx="60" cy="60" r="50"/></svg><div><b>72%</b><small>on-time rate</small></div></div>`;
  const dashHTML = arr => arr.map(d => `<a class="dc reveal" data-tilt href="${d.url || S.tableau}" target="_blank" rel="noopener"><div class="dc__v">${viz(d.viz)}</div><div class="dc__t"><h4>${d.title}</h4><p>${d.desc}</p><span class="btn btn--plum btn--sm">View this on Tableau ↗</span></div></a>`).join("");
  $("#dash").innerHTML = dashHTML(S.dashboards);
  fetch("data/dashboards.json", { cache: "no-store" }).then(r => r.ok ? r.json() : null).then(j => { if (!j || !j.items || !j.items.length) return;
    $("#dash").innerHTML = dashHTML(S.dashboards.map(d => { const m = j.items.find(x => (x.title + " " + x.url).toLowerCase().includes(d.match || "~~")); return m ? { ...d, url: m.url } : d; })); observeReveal(); }).catch(() => {});

  /* Recognition and credentials */
  $("#ach").innerHTML = S.achievements.map((a, i) => `<div class="ac reveal" data-doc="ach:${i}" role="button" tabindex="0" style="cursor:pointer"><div class="em">${a.e}</div><h4>${a.t}</h4><small style="color:var(--orchid);font-weight:700">${a.s}</small><p style="margin-top:.5rem">${a.d}</p> ${a.pdf ? '<span style="display:inline-block;margin-top:1rem;color:var(--orchid);font-weight:700">View certificate ↗</span>' : ""}</div>`).join("");
  const list = a => a.map(i => `<div class="ci reveal"><b>${i.t}</b><span>${i.s}</span>${i.d ? `<i>${i.d}</i>` : ""}</div>`).join("");
  const docList = (arr, kind) => arr.map((d, i) => `<button class="ci ci--btn reveal" data-doc="${kind}:${i}"><b>${d.t}</b><span>${d.s}</span><i class="${d.status === "inprocess" ? "warn" : ""}">${d.d}</i><em>${kind === "pub" ? "View paper" : "View credential"} <u>→</u></em></button>`).join("");
  $("#edu").innerHTML = list(S.education); $("#pubs").innerHTML = docList(S.publications, "pub"); $("#certs").innerHTML = docList(S.certifications, "cert");
  $("#about-sum").innerHTML = S.aboutSummary.slice(0, 2).map(p => `<p class="reveal">${p}</p>`).join("");
  renderStory($("#story"));

  requestAnimationFrame(() => setTimeout(() => document.body.classList.add("go"), 120));
  observeReveal();
  addEventListener("scroll", () => requestAnimationFrame(() => { deck(); xpFill(); }), { passive: true }); deck(); xpFill();

  /* Hero */
  const reduce2 = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const nameEl = $("#name"); let li = 0;
  nameEl.innerHTML = ["Saloni", "Nathani"].map((w, wi) => `<span class="nw${wi ? " g" : ""}">${[...w].map(ch => `<span class="l" style="--i:${li++};--r:${(Math.random() * 90 - 45).toFixed(0)}deg;--c:hsl(${285 - li * 7} 78% ${84 - li % 3 * 3}%)">${ch}</span>`).join("")}</span>`).join("");
  $("#tag").innerHTML = ["Ideas", "into", "intelligence."].map((w, i) => `<span class="tw" style="--i:${i}">${i === 2 ? `<span class="gi">${w}</span>` : w}</span>`).join(" ");
  const stars = $("#stars"); for (let i = 0; i < 38; i++) { const s = document.createElement("i"); s.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;--d:${(2 + Math.random() * 4).toFixed(1)}s;--s:${(1 + Math.random() * 2.6).toFixed(1)}px;animation-delay:${(-Math.random() * 5).toFixed(1)}s`; stars.appendChild(s); }
  const hero = $("#top"), stage = $("#stage3d"), letters = $$(".l");
  if (!reduce2 && matchMedia("(pointer:fine)").matches) {
    hero.addEventListener("mousemove", e => {
      const r = hero.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      stage.style.transform = `rotateY(${x * 9}deg) rotateX(${-y * 6}deg)`; nameEl.style.transform = `rotateY(${x * 6}deg) rotateX(${-y * 5}deg)`;
      letters.forEach(l => { const b = l.getBoundingClientRect(), dx = e.clientX - (b.left + b.width / 2), dy = e.clientY - (b.top + b.height / 2), k = Math.max(0, 1 - Math.hypot(dx, dy) / 220);
        l.style.translate = k > .02 ? `0 ${(-k * 14).toFixed(1)}px ${(k * 70).toFixed(0)}px` : ""; l.style.scale = k > .02 ? (1 + k * .08).toFixed(3) : ""; });
    });
    hero.addEventListener("mouseleave", () => { stage.style.transform = ""; nameEl.style.transform = ""; letters.forEach(l => { l.style.translate = ""; l.style.scale = ""; }); });
  }
  addEventListener("scroll", () => { if (scrollY < innerHeight * 1.2) $("#scene").style.translate = `0 ${scrollY * .12}px`; }, { passive: true });

  /* Contact */
  $("#form").addEventListener("submit", e => { e.preventDefault(); const f = new FormData(e.target); location.href = `mailto:${S.email}?subject=${encodeURIComponent("Portfolio message from " + f.get("name"))}&body=${encodeURIComponent(f.get("msg") + "\n\n— " + f.get("name") + " (" + f.get("email") + ")")}`; });
})();