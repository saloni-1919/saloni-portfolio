/* All projects */
(function () {
  const S = window.SITE;
  let repos = [], items = [], active = "all", timer;

  const esc = s => String(s || "").replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;",
    '"': "&quot;", "'": "&#39;"
  })[c]);

  const build = () => {
    items = repos.map(repoToProject).filter(p => !p.hide);
  };

  const card = p => `<article class="pc in" data-tilt data-repo-url="${esc(p.url)}" style="cursor:pointer">
    ${projectArt(p)}
    <div class="pc__b">
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.text)}</p>
      <div class="tags">${(p.tags || []).map(t => `<span>${esc(t)}</span>`).join("")}</div>
      <a class="pc__go" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">View on GitHub <b>↗</b></a>
      ${p.live ? `<a class="pc__go" href="${esc(p.live)}" target="_blank" rel="noopener noreferrer" style="margin-top:0">View Live Project <b>↗</b></a>` : ""}
    </div>
  </article>`;

  function render() {
    const gs = S.genres.filter(g => items.some(p => p.genre === g.id));
    if (active !== "all" && !gs.some(g => g.id === active)) active = "all";

    $("#filters").innerHTML = `<button class="fb ${active === "all" ? "on" : ""}" data-g="all">All (${items.length})</button>` +
      gs.map(g => `<button class="fb ${active === g.id ? "on" : ""}" data-g="${g.id}">${g.emoji} ${g.name} (${items.filter(p => p.genre === g.id).length})</button>`).join("");

    $("#genres").innerHTML = gs.filter(g => active === "all" || active === g.id).map(g => `<section class="genre">
      <div class="genre__h"><h2>${g.emoji} ${g.name}</h2><span>${g.blurb}</span></div>
      <div class="pg">${items.filter(p => p.genre === g.id).sort((a,b) => new Date(b.pushed || 0) - new Date(a.pushed || 0)).map(card).join("")}</div>
    </section>`).join("") || `<div class="empty">No projects available.</div>`;
  }

  const later = () => {
    clearTimeout(timer);
    timer = setTimeout(() => { build(); render(); }, 350);
  };

  $("#filters").addEventListener("click", e => {
    const b = e.target.closest(".fb");
    if (b) { active = b.dataset.g; render(); }
  });

  $("#genres").addEventListener("click", e => {
    if (e.target.closest("a, button") || window.getSelection()?.toString()) return;
    const c = e.target.closest("[data-repo-url]");
    if (c) window.open(c.dataset.repoUrl, "_blank", "noopener,noreferrer");
  });

  $("#genres").innerHTML = `<div class="pg">${"<div class='skel'></div>".repeat(6)}</div>`;

  fetchRepos().then(rs => {
    repos = rs;
    build(); render();
    console.log("Repositories received:", repos.length);
    console.log("Projects displayed:", items.length);
    $("#note").textContent = "Reading each repository to add its tech stack and a short description…";
    return enrichRepos(repos, later).then(() => {
      later();
      setTimeout(() => $("#note").textContent = "", 800);
    });
  }).catch(e => {
    console.warn(e);
    $("#note").textContent = "GitHub is temporarily unavailable. Please refresh.";
    render();
  });

  requestAnimationFrame(() => setTimeout(() => document.body.classList.add("go"), 100));
})();