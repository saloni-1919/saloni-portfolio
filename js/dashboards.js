/* Dashboards page: lists EVERY workbook on your Tableau Public profile and updates itself.
   Order of sources: 1) live Tableau Public API  2) data/dashboards.json (kept fresh by the GitHub Action)  3) the three in content.js */
(function () {
  const S = window.SITE, P = S.tableauProfile;
  const norm = c => { const wb = c.workbookRepoUrl, sheet = ((c.defaultViewRepoUrl || "").split("/sheets/")[1]) || "";
    return { title: c.title, desc: c.description || "", url: `https://public.tableau.com/app/profile/${P}/viz/${wb}/${sheet}`, thumb: `https://public.tableau.com/static/images/${wb.slice(0, 2)}/${wb}/${sheet}/1.png`, views: c.viewCount || 0 }; };
  const mock = v => v === "bars" ? `<div class="chart">${[40, 62, 48, 80, 56, 90, 70, 100].map(h => `<i style="--h:${h}%"></i>`).join("")}</div>` : v === "line" ? `<div class="chart chart--line"><svg class="ln" viewBox="0 0 300 150" preserveAspectRatio="none"><path d="M0 120 C40 100 60 130 100 90 S160 70 190 80 S250 30 300 20"/></svg></div>` : `<div class="ring"><svg viewBox="0 0 120 120"><circle class="bg" cx="60" cy="60" r="50"/><circle class="fg" cx="60" cy="60" r="50"/></svg></div>`;
  const vizKinds = ["bars", "ring", "line"];
  const card = (d, i) => `<a class="dc reveal" data-tilt href="${d.url || S.tableau}" target="_blank" rel="noopener"><div class="dc__v dc__v--t">${d.thumb ? `<img src="${d.thumb}" alt="${d.title}" loading="lazy" onerror="this.remove()">` : ""}<div class="dc__mock">${mock(d.viz || vizKinds[i % 3])}</div></div><div class="dc__t"><h4>${d.title}</h4><p>${d.desc ? d.desc.slice(0, 140) : "Interactive dashboard on Tableau Public."}</p><span class="btn btn--plum btn--sm">View this on Tableau ↗</span></div></a>`;
  const show = (list, note) => { $("#dgrid").innerHTML = list.map(card).join("") || `<div class="empty">No dashboards found yet.</div>`; $("#dnote").textContent = note || ""; observeReveal(); };
  const curated = S.dashboards.map(d => ({ title: d.title, desc: d.desc, url: d.url || S.tableau, viz: d.viz }));
  show(curated, "Loading your latest dashboards from Tableau Public…");
  const fromJson = () => fetch("data/dashboards.json", { cache: "no-store" }).then(r => r.ok ? r.json() : null).then(j => j && j.items && j.items.length ? j.items : null).catch(() => null);
  fetch(`https://public.tableau.com/public/apis/workbooks?profileName=${P}&start=0&count=50&visibility=NON_HIDDEN`).then(r => { if (!r.ok) throw 0; return r.json(); })
    .then(j => (j.contents || []).filter(c => c.showInProfile !== false).map(norm)).then(l => { if (!l.length) throw 0; show(l, `${l.length} dashboards · updated live from Tableau Public`); })
    .catch(() => fromJson().then(l => l ? show(l, `${l.length} dashboards · refreshed automatically from Tableau Public`) : show(curated, "Showing featured dashboards.")));
  requestAnimationFrame(() => setTimeout(() => document.body.classList.add("go"), 100));
})();
