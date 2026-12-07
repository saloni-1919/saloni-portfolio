/* Hiring story: scroll-driven chapters. Images are never cropped and are shown ~1.5x smaller than before. */
window.renderStory = function (root) {
  const S = window.SITE.story, n = S.chapters.length;
  const media = c => c.img.map((f, i) => `<figure class="chap__fig f${i}" data-tilt><img src="assets/images/${f}" alt="${c.t}" loading="lazy"></figure>`).join("");
  root.innerHTML = `<div class="wrap"><p class="eyebrow reveal">${S.eyebrow}</p><h2 class="h2 reveal">${S.title}</h2><p class="lead reveal">${S.lead}</p>
    <div class="story"><div class="story__spine"><i id="spineFill"></i></div>
    ${S.chapters.map((c, i) => `<article class="chap ${i % 2 ? "chap--r" : ""}" data-i="${i}"><span class="chap__no">0${i + 1}</span>
      <div class="chap__media ${c.img.length > 1 ? "duo" : ""}">${media(c)}<span class="chap__chip">Chapter ${i + 1} / ${n}</span></div>
      <div class="chap__text"><h3>${c.t}</h3><p>${c.text}</p><span class="chap__why"><b>✓</b> ${c.why}</span></div></article>`).join("")}
    <div class="chap chap--end reveal sheen"><span class="chap__no">✦</span><h3>${S.outro.title}</h3><p>${S.outro.text}</p><div class="hero__btns" style="justify-content:center"><a class="btn btn--plum magnetic" href="${location.pathname.endsWith("about.html") ? "index.html" : ""}#contact">Let's talk →</a><button class="btn btn--ghost magnetic" data-resume="download">Download resume</button></div></div></div></div>`;
  const chaps = [...root.querySelectorAll(".chap[data-i]")], spine = root.querySelector(".story__spine"), fill = root.querySelector("#spineFill");
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) e.target.classList.add("in"); }), { threshold: .25 }); chaps.forEach(c => io.observe(c));
  let tick = false;
  const update = () => { tick = false; const sr = spine.getBoundingClientRect(), mid = innerHeight * .55;
    fill.style.height = Math.max(0, Math.min(sr.height, mid - sr.top)) + "px";
    chaps.forEach(c => { const r = c.getBoundingClientRect(), off = (r.top + r.height / 2 - innerHeight / 2) / innerHeight; c.style.setProperty("--p", off.toFixed(3)); c.classList.toggle("active", r.top < mid && r.bottom > mid); }); };
  addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(update); } }, { passive: true }); update(); addEventListener("resize", update);
};
