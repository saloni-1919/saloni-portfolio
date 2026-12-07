(function () {
  const S = window.SITE;
  $("#sum").innerHTML = S.aboutSummary.map(p => `<p class="reveal">${p}</p>`).join("");
  $("#facts").innerHTML = S.facts.map(f => `<div class="fact reveal"><b>${f[0]}</b><span>${f[1]}</span></div>`).join("");
  $("#ach").innerHTML = S.achievements.map(a => `<div class="ac reveal"><div class="em">${a.e}</div><h4>${a.t}</h4><small style="color:var(--orchid);font-weight:700">${a.s}</small><p style="margin-top:.5rem">${a.d}</p></div>`).join("");
  renderStory($("#story")); observeReveal(); requestAnimationFrame(() => setTimeout(() => document.body.classList.add("go"), 100));
})();
