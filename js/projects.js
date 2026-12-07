/* All-projects page: your public GitHub repos, grouped by what they do. New repos appear automatically.
   Each card gets real tech tags (from requirements.txt / package.json / README) and a 1–2 line description. */
(function () {
  const S = window.SITE;
  let repos = [], items = [], active = "all", timer;
  const fallback = () => S.projects.map(p => ({ name: p.search, title: p.title, text: p.text, tags: p.tags, genre: p.genre, icon: p.icon, emoji: p.emoji, url: p.repo ? `https://github.com/${S.github}/${p.repo}` : `https://github.com/${S.github}?tab=repositories&q=${p.search}` }));
  const build = () => { items = repos.map(r => repoToProject(r)).filter(p => !p.hide); };
  function render() {
    const gs = S.genres.filter(g => items.some(p => p.genre === g.id));
    if (active !== "all" && !gs.some(g => g.id === active)) active = "all";
    $("#filters").innerHTML = `<button class="fb ${active === "all" ? "on" : ""}" data-g="all">All (${items.length})</button>` + gs.map(g => `<button class="fb ${active === g.id ? "on" : ""}" data-g="${g.id}">${g.emoji} ${g.name} (${items.filter(p => p.genre === g.id).length})</button>`).join("");
    $("#genres").innerHTML = gs.filter(g => active === "all" || active === g.id).map(g => `<section class="genre"><div class="genre__h"><h2>${g.emoji} ${g.name}</h2><span>${g.blurb}</span></div><div class="pg">${items.filter(p => p.genre === g.id).sort((a, b) => new Date(b.pushed || 0) - new Date(a.pushed || 0)).map(p => `<a class="pc in" data-tilt href="${p.url}" target="_blank" rel="noopener">${projectArt(p)}<div class="pc__b"><h3>${p.title}</h3><p>${p.text}</p><div class="tags">${p.tags.map(t => `<span>${t}</span>`).join("")}</div><span class="pc__go">View on GitHub <b>↗</b></span></div></a>`).join("")}</div></section>`).join("") || `<div class="empty">No projects yet.</div>`;
  }
  const later = () => { clearTimeout(timer); timer = setTimeout(() => { build(); render(); }, 350); };   // re-render as details arrive
  $("#filters").addEventListener("click", e => { const b = e.target.closest(".fb"); if (b) { active = b.dataset.g; render(); } });
  $("#genres").innerHTML = `<div class="pg">${"<div class='skel'></div>".repeat(6)}</div>`;
  fetchRepos().then(rs => { repos = rs.filter(r => !(S.hideForks && r.fork) && !r.archived); if (!repos.length) throw 0; build(); render();
      $("#note").textContent = "Reading each repository to add its tech stack and a short description…";
      return enrichRepos(repos, later).then(() => { later(); setTimeout(() => $("#note").textContent = "", 800); }); })
    .catch(() => { items = fallback(); render(); $("#note").textContent = "Showing featured projects (the live GitHub list couldn't be loaded right now)."; });
  requestAnimationFrame(() => setTimeout(() => document.body.classList.add("go"), 100));
})();
