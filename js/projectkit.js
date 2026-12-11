
/* GitHub projects, classification, technology tags and artwork */
(function () {
  const S = window.SITE, ov = S.repoOverrides || {}, OWNER = S.github;
  const CACHE = "sn_repos_v4", ECACHE = "sn_enrich_v1";
  const jget = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
  const jset = (k,v) => { try { localStorage.setItem(k,JSON.stringify(v)); } catch {} };
  const key = s => String(s || "").toLowerCase().replace(/[^a-z0-9]/g,"");

  window.projectEscape = s => String(s || "").replace(/[&<>"']/g,c => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  })[c]);

  const excluded = new Set(["saloni1919","saloniportfolio","xorand","muxdmux","halfadderfulladder","ram8ram64register"]);
  const digital = /nand2tetris|halfadder|fulladder|muxdmux|logicgate|ram8|ram64|flipflop|digitallogic|^registers?$|^mux\d*$|^dmux\d*$/i;

  window.isPublicPortfolioProject = r =>
    !r.private && r.visibility !== "private" && !r.archived &&
    !(S.hideForks && r.fork) && !excluded.has(key(r.name)) &&
    !digital.test(key(r.name)) &&
    !/^(and|or|not|xor|xnor|nand|nor|hdl)$/i.test(key(r.name)) &&
    !/^(hdl|vhdl|verilog|systemverilog)$/i.test(r.language || "") &&
    !ov[r.name]?.hide;

  const validURL = raw => {
    if (!raw || !String(raw).trim()) return "";
    try {
      const u = new URL(/^https?:\/\//i.test(raw) ? raw : "https://" + raw);
      return /^https?:$/.test(u.protocol) && !["github.com","www.github.com"].includes(u.hostname) ? u.href : "";
    } catch { return ""; }
  };

  window.projectLiveURL = r => validURL(ov[r.name]?.live) ||
    validURL(r.homepage) ||
    (r.has_pages ? `https://${OWNER}.github.io/${encodeURIComponent(r.name)}/` : "");

  window.fetchRepos = async () => {
    const cached = jget(CACHE);
    if (cached && Date.now() - cached.t < 6e5) return cached.d.filter(isPublicPortfolioProject);
    try {
      let repos = [], page = 1;
      while (true) {
        const response = await fetch(`https://api.github.com/users/${OWNER}/repos?per_page=100&type=owner&sort=pushed&page=${page}`);
        if (!response.ok) throw new Error(`GitHub API: ${response.status}`);
        const batch = await response.json();
        repos.push(...batch);
        if (batch.length < 100) break;
        page++;
      }
      jset(CACHE,{t:Date.now(),d:repos});
      console.log("GitHub repositories:",repos.length);
      return repos.filter(isPublicPortfolioProject);
    } catch (e) {
      if (cached) return cached.d.filter(isPublicPortfolioProject);
      throw e;
    }
  };

  const toks = s => (s || "").toLowerCase().replace(/[^a-z0-9+#.]+/g," ").split(" ").filter(Boolean);
  const hasTok = (set,arr,k) => set.has(k) || (k.length >= 5 && arr.some(t => t.startsWith(k)));

  const LIBS = [["torch","PyTorch"],["pytorch","PyTorch"],["tensorflow","TensorFlow"],["keras","Keras"],["scikit-learn","scikit-learn"],["sklearn","scikit-learn"],["transformers","Transformers"],["spacy","spaCy"],["nltk","NLTK"],["opencv","OpenCV"],["cv2","OpenCV"],["mediapipe","MediaPipe"],["gym","Gym"],["openai","OpenAI"],["langchain","LangChain"],
    ["streamlit","Streamlit"],["flask","Flask"],["fastapi","FastAPI"],["django","Django"],["selenium","Selenium"],["scrapy","Scrapy"],["beautifulsoup4","BeautifulSoup"],["beautifulsoup","BeautifulSoup"],["bs4","BeautifulSoup"],["pyspark","PySpark"],["airflow","Airflow"],["sqlalchemy","SQLAlchemy"],
    ["pandas","Pandas"],["numpy","NumPy"],["matplotlib","Matplotlib"],["seaborn","Seaborn"],["plotly","Plotly"],["xlsxwriter","XlsxWriter"],["requests","Requests"],["pyttsx3","pyttsx3"],
    ["next","Next.js"],["react","React"],["vue","Vue"],["angular","Angular"],["svelte","Svelte"],["express","Express"],["tailwindcss","Tailwind CSS"],["tailwind","Tailwind CSS"],["bootstrap","Bootstrap"],["firebase","Firebase"],["supabase","Supabase"],["mongoose","MongoDB"],["mongodb","MongoDB"],["mysql","MySQL"],["postgres","PostgreSQL"],["axios","Axios"],["three","Three.js"],["gsap","GSAP"],["framer-motion","Framer Motion"],["typescript","TypeScript"],["docker","Docker"],["expo","React Native"],["react-native","React Native"],["jquery","jQuery"]];

  const LANGNAME = {"Jupyter Notebook":"Jupyter","HTML":"HTML","CSS":"CSS","C++":"C++"};
  const LANGICON = {Python:"python",JavaScript:"javascript",TypeScript:"typescript",Java:"java",HTML:"html5",CSS:"css3","Jupyter Notebook":"jupyter",R:"r",Shell:"bash",PHP:"php","C++":"cplusplus",C:"c",Go:"go",Dart:"dart",Kotlin:"kotlin",Swift:"swift"};

  const getText = (url,ms=6000) => {
    const c = new AbortController(), t = setTimeout(() => c.abort(),ms);
    return fetch(url,{signal:c.signal}).then(r => r.ok ? r.text() : "").catch(() => "").finally(() => clearTimeout(t));
  };
  const raw = (name,file) => getText(`https://raw.githubusercontent.com/${OWNER}/${name}/HEAD/${file}`);
  const firstOf = async (name,files) => { for (const f of files) { const t = await raw(name,f); if (t) return t; } return ""; };

  function readmeSummary(md) {
    const out = []; let para = [];
    const flush = () => { if (para.length) { out.push(para.join(" ")); para=[]; } };
    let inCode=false;
    for (let line of md.split(/\r?\n/)) {
      if (/^\s*```/.test(line)) { inCode=!inCode; flush(); continue; }
      if (inCode) continue;
      line=line.trim();
      if (!line) { flush(); continue; }
      if (/^(#|\||!\[|\[!\[|<|---|===|\*\*\*|>\s*\[!)/.test(line)) { flush(); continue; }
      line=line.replace(/\[([^\]]+)\]\([^)]*\)/g,"$1").replace(/[*_`>]+/g,"").replace(/\s+/g," ").trim();
      if (line) para.push(line);
    }
    flush();
    const p=out.find(x => x.length>=40 && /[a-z]{3}/i.test(x) && !/^(table of contents|installation|usage|getting started|how to run|license)/i.test(x));
    if (!p) return "";
    if (p.length<=170) return p;
    const cut=p.slice(0,170), dot=cut.lastIndexOf(". ");
    return dot>70 ? cut.slice(0,dot+1) : cut.slice(0,cut.lastIndexOf(" "))+"…";
  }

  const prettyTopic = t => t.length<=3 ? t.toUpperCase() : t.replace(/-/g," ").replace(/\b\w/g,c=>c.toUpperCase());

  const enrichOne = async r => {
    const cache=jget(ECACHE)||{};
    if (cache[r.name] && cache[r.name].p===r.pushed_at) return cache[r.name];
    const [readme,req,pkg]=await Promise.all([firstOf(r.name,["README.md","readme.md","Readme.md"]),raw(r.name,"requirements.txt"),raw(r.name,"package.json")]);
    const deps=new Set();
    req.split(/\r?\n/).forEach(l=>{const n=l.trim().toLowerCase().split(/[<>=!~\[; ]/)[0];if(n&&!n.startsWith("#"))deps.add(n);});
    try { const j=JSON.parse(pkg||"{}");Object.keys({...j.dependencies,...j.devDependencies}).forEach(d=>deps.add(d.toLowerCase())); } catch {}
    const depArr=[...deps],libs=[];
    LIBS.forEach(([k,label])=>{if(!libs.includes(label)&&depArr.some(d=>d===k||d.startsWith(k+"-")))libs.push(label);});
    const rt=toks(readme.slice(0,4000)),rs=new Set(rt);
    LIBS.forEach(([k,label])=>{if(!libs.includes(label)&&k.length>=4&&rs.has(k))libs.push(label);});
    let tech=[];
    if(r.language)tech.push(LANGNAME[r.language]||r.language);
    libs.forEach(l=>{if(!tech.includes(l))tech.push(l);});
    (r.topics||[]).forEach(t=>{const p=prettyTopic(t);if(!tech.some(x=>x.toLowerCase()===p.toLowerCase()))tech.push(p);});
    if(tech.length<3){
      try {const ls=await fetch(`https://api.github.com/repos/${OWNER}/${r.name}/languages`).then(x=>x.ok?x.json():{});Object.keys(ls).forEach(l=>{const n=LANGNAME[l]||l;if(!tech.includes(n))tech.push(n);});}catch{}
    }
    const demo=readme.match(/\[(?:live demo|live project|live website|live app|view live|deployment|try it live)[^\]]*\]\((https?:\/\/[^)\s]+)\)/i);
    const out={p:r.pushed_at,tech:tech.slice(0,4),desc:readmeSummary(readme),kw:readme.slice(0,700),live:demo?validURL(demo[1]):""};
    const c2=jget(ECACHE)||{};c2[r.name]=out;jset(ECACHE,c2);return out;
  };

  window.enrichRepos=async(repos,onEach)=>{
    const q=[...repos];
    await Promise.all(Array.from({length:5},async()=>{while(q.length){const r=q.shift();try{const x=await enrichOne(r);onEach&&onEach(r,x);}catch{}}}));
  };
  window.enrichRepo=enrichOne;

  const classify=(r,x)=>{
    const parts=[[toks(r.name),3],[(r.topics||[]).flatMap(t=>toks(t)),3],[toks(r.description),2],[toks((x&&x.tech||[]).join(" ")),2],[toks(r.language),1],[toks(x&&x.kw),1]];
    let best=null,top=0;
    S.genres.forEach(g=>{if(!g.match.length)return;let sc=0;
      parts.forEach(([arr,w])=>{const set=new Set(arr);g.match.forEach(k=>{if(set.has(k))sc+=w;else if(k.length>=5&&arr.some(t=>t.startsWith(k)))sc+=w*.6;});});
      if(sc>top){top=sc;best=g;}
    });
    return(top>=2&&best?best:S.genres[S.genres.length-1]).id;
  };

  const EMOJI=[["kpi","🎯"],["reinforcement","🕹️"],["agent","🤖"],["agents","🤖"],["sentiment","💬"],["nlp","📝"],["biosum","🧬"],["bio","🧬"],["health","🩺"],["medical","💊"],["trend","📈"],["scrape","🕷️"],["scraping","🕷️"],["scrapping","🕷️"],["crawler","🕸️"],["hacker","📰"],["etl","🔄"],["pipeline","🚰"],["airflow","🌬️"],["dashboard","📊"],["tableau","📊"],["forecast","🔮"],["sign","🤟"],["vision","👁️"],["image","🖼️"],["face","🙂"],["chat","💭"],["chatbot","🤖"],["llm","🧠"],["rag","📚"],["memory","🧩"],["game","🎮"],["quiz","❓"],["puzzle","🧩"],["weather","⛅"],["movie","🎬"],["music","🎵"],["spotify","🎧"],["foodie","🍕"],["food","🍕"],["recipe","🍳"],["travel","✈️"],["flight","✈️"],["shop","🛍️"],["ecommerce","🛒"],["bank","🏦"],["finance","💰"],["stock","💹"],["expense","💸"],["todo","✅"],["task","✅"],["blog","✍️"],["portfolio","🌸"],["fewd","🎨"],["password","🔐"],["secure","🛡️"],["api","🔌"],["flask","🧪"],["react","⚛️"],["web","🌐"],["website","🌐"],["app","📱"],["sql","🗄️"],["database","🗄️"],["cloud","☁️"],["aws","☁️"],["machine","🧠"],["learning","🧠"],["ml","🧠"],["ai","✨"],["data","📦"]];

  const PALETTES=[["#c5a3e6","#f6c1e8","#ffd166","#7bdcb5","#8ec5ff"],["#b1e5f9","#c9f2d9","#ff9ecb","#ffd166","#a78bfa"],["#ffd3b6","#dcafea","#7bdcb5","#8ec5ff","#ff7aa8"],["#9d7bd8","#7fa7e8","#ffd166","#ffb3d9","#a8f0c6"],["#bdeccb","#fff0a8","#c5a3e6","#ff9ecb","#8ec5ff"],["#ffc2d9","#c5a3e6","#fff1a8","#a8f0c6","#8ec5ff"]];

  const hash=s=>{let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}return h>>>0;};
  const prng=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};

  const SHAPES=[
    (x,y,c)=>`<circle cx="${x}" cy="${y}" r="9" fill="${c}"/>`,
    (x,y,c)=>`<circle cx="${x}" cy="${y}" r="11" fill="none" stroke="${c}" stroke-width="4"/>`,
    (x,y,c)=>`<path d="M${x-10} ${y}h20M${x} ${y-10}v20" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`,
    (x,y,c)=>`<path d="M${x} ${y-13}l4 9 10 1-8 7 3 10-9-6-9 6 3-10-8-7 10-1z" fill="${c}"/>`,
    (x,y,c)=>`<path d="M${x-16} ${y}q5-10 10 0t10 0t10 0" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`,
    (x,y,c)=>`<path d="M${x} ${y-11}l11 19h-22z" fill="${c}"/>`,
    (x,y,c)=>`<rect x="${x-9}" y="${y-9}" width="18" height="18" rx="5" fill="${c}"/>`
  ];

  window.projectArt=p=>{
    const seed=hash(p.name||p.title||"x"),R=prng(seed),pal=PALETTES[seed%PALETTES.length];
    const arr=toks([p.title,p.name,(p.tags||[]).join(" "),p.text].join(" ")),set=new Set(arr);
    const hit=EMOJI.find(([k])=>hasTok(set,arr,k)),g=genreOf(p.genre);
    const emoji=p.emoji||(hit?hit[1]:g.emoji||"🚀");
    let shapes="";for(let i=0;i<9;i++){let x,y,n=0;do{x=20+R()*360;y=18+R()*204;n++;}while(n<12&&x>125&&x<275&&y>45&&y<195);
      const c=pal[2+Math.floor(R()*3)],sh=SHAPES[Math.floor(R()*SHAPES.length)];shapes+=`<g class="fl" style="animation-delay:${(-R()*6).toFixed(1)}s;animation-duration:${(5+R()*4).toFixed(1)}s">${sh(x.toFixed(0),y.toFixed(0),c)}</g>`;}
    const tilt=((R()*14)-7).toFixed(1),icon=p.icon;
    return `<div class="art" style="--c1:${pal[0]};--c2:${pal[1]}"><svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><circle cx="${40+R()*80}" cy="${30+R()*40}" r="${70+R()*30}" fill="#fff" opacity=".28"/><circle cx="${280+R()*90}" cy="${170+R()*50}" r="${60+R()*40}" fill="#fff" opacity=".22"/>${shapes}</svg><div class="art__st" style="--tilt:${tilt}deg"><span class="art__em">${emoji}</span>${icon?`<span class="art__badge"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${icon}/${icon}-original.svg" alt="" onerror="this.parentNode.remove()"></span>`:""}</div></div>`;
  };

  const pretty=n=>n.replace(/[-_]+/g," ").replace(/([a-z])([A-Z])/g,"$1 $2").replace(/\b\w/g,c=>c.toUpperCase()).replace(/\bCa(?=\s?\d)/g,"CA");

  window.repoToProject=(r,x)=>{
    x=x||(jget(ECACHE)||{})[r.name]||null;
    const o=ov[r.name]||{},gid=o.genre||classify(r,x),g=genreOf(gid);
    const tags=(o.tags||(x&&x.tech&&x.tech.length?x.tech:[LANGNAME[r.language]||r.language,...(r.topics||[]).map(prettyTopic)].filter(Boolean))).slice(0,4);
    const text=o.text||((r.description&&r.description.length>=25)?r.description:(x&&x.desc)||r.description)||`A ${g.noun} built with ${tags.slice(0,3).join(", ")||"code"} — open the repo for details.`;
    return {name:r.name,title:o.title||pretty(r.name),text,tags,genre:gid,icon:o.icon||LANGICON[r.language]||"",emoji:o.emoji,url:r.html_url,live:projectLiveURL(r)||x?.live||"",hide:o.hide,pushed:r.pushed_at};
  };

  window.genreOf=id=>S.genres.find(g=>g.id===id)||S.genres[S.genres.length-1];

  window.selectFeaturedProjects=repos=>{
    const preferred=[
      [/nexusos|nexuserp/,"Software Engineering"],
      [/atlasagent/,"AI & Software Engineering"],
      [/hackernews|trendintelligence/,"Data Analytics & Engineering"],
      [/kpi/,"Business Intelligence & Machine Learning"],
      [/biosum/,"Biomedical NLP"]
    ];
    const projects=repos.filter(isPublicPortfolioProject).map(r=>repoToProject(r)).filter(p=>!p.hide&&!key(p.name).includes("sentinelstream"));
    const selected=[];
    preferred.forEach(([pattern,kind])=>{
      const p=projects.find(x=>pattern.test(key(x.name))&&!selected.some(y=>y.name===x.name));
      if(p)selected.push({...p,kind});
    });
    return selected;
  };
})();
