/* Live content layer.
   - EVERYONE: loads the latest resume + about photo from Firestore (read-only).
   - OWNER ONLY: open  yoursite/#admin , sign in, and an edit bar appears.
   Writes are enforced by firebase/firestore.rules, so nobody else can change anything even if they read this file. */
const firebaseConfig = window.FIREBASE_CONFIG;

const P = window.Portfolio, S = window.SITE;
const MAX_PDF = 700 * 1024;               // Firestore docs are capped near 1 MB; base64 adds ~33%
const configured = !firebaseConfig.apiKey.startsWith("PASTE");
let fb = null, blobUrl = null;

const dataUrlToBlobUrl = async (d) => { const b = await (await fetch(d)).blob(); return URL.createObjectURL(b); };
const fileToDataUrl = f => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsDataURL(f); });

async function applyResume(data) {
  if (blobUrl) URL.revokeObjectURL(blobUrl);
  if (data && data.dataUrl) { blobUrl = await dataUrlToBlobUrl(data.dataUrl); P.setResume(blobUrl, data.name); }
  else { blobUrl = null; P.setResume(S.defaultResume, "Saloni_Nathani_CV.pdf"); }
}
async function loadPublic() {
  try {
    const [r, a] = await Promise.all([fb.getDoc(fb.doc(fb.db, "site", "resume")), fb.getDoc(fb.doc(fb.db, "site", "about"))]);
    if (r.exists()) await applyResume(r.data());
    if (a.exists() && a.data().photo) P.setPhoto(a.data().photo);
  } catch (e) { console.warn("Live content unavailable, using bundled files.", e); }
}

/* Downscale a photo in the browser so it stays well under Firestore's size limit. */
async function shrinkImage(file, max = 1100) {
  const img = await createImageBitmap(file), k = Math.min(1, max / Math.max(img.width, img.height));
  const c = document.createElement("canvas"); c.width = img.width * k; c.height = img.height * k;
  c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); return c.toDataURL("image/jpeg", .82);
}
const pick = accept => new Promise(res => { const i = document.createElement("input"); i.type = "file"; i.accept = accept; i.onchange = () => res(i.files[0]); i.click(); });

function buildBar() {
  if ($(".admin")) return;
  const bar = document.createElement("div"); bar.className = "admin";
  bar.innerHTML = `<b>Owner mode</b><button data-a="cv">Upload new resume</button><button data-a="cvx">Remove resume</button><button data-a="ph">Change about photo</button><button data-a="phx">Reset photo</button><button data-a="out">Sign out</button>`;
  document.body.appendChild(bar);
  bar.addEventListener("click", async e => {
    const a = e.target.dataset.a; if (!a) return;
    try {
      if (a === "cv") {
        const f = await pick("application/pdf"); if (!f) return;
        if (f.size > MAX_PDF) return P.toast("PDF is over 700 KB — compress it and try again.");
        const dataUrl = await fileToDataUrl(f);
        await fb.setDoc(fb.doc(fb.db, "site", "resume"), { name: f.name, dataUrl, updatedAt: Date.now() });
        await applyResume({ dataUrl, name: f.name }); P.toast("Resume updated for everyone ✓");
      } else if (a === "cvx") {
        if (!confirm("Remove the uploaded resume? Visitors will get the bundled default file.")) return;
        await fb.deleteDoc(fb.doc(fb.db, "site", "resume")); await applyResume(null); P.toast("Uploaded resume removed");
      } else if (a === "ph") {
        const f = await pick("image/*"); if (!f) return;
        const photo = await shrinkImage(f);
        await fb.setDoc(fb.doc(fb.db, "site", "about"), { photo, updatedAt: Date.now() }); P.setPhoto(photo); P.toast("About photo updated ✓");
      } else if (a === "phx") {
        await fb.deleteDoc(fb.doc(fb.db, "site", "about")); P.setPhoto(null); P.toast("Photo reset to default");
      } else if (a === "out") { await fb.signOut(fb.auth); }
    } catch (err) { console.error(err); P.toast("Not allowed or failed: " + (err.code || err.message)); }
  });
}

const ownerBtns = () => document.querySelectorAll(".js-owner");
async function init() {
  if (!configured) return;
  const V = "10.12.2", base = `https://www.gstatic.com/firebasejs/${V}/`;
  const [{ initializeApp }, A, F] = await Promise.all([import(base + "firebase-app.js"), import(base + "firebase-auth.js"), import(base + "firebase-firestore.js")]);
  const app = initializeApp(firebaseConfig);
  fb = { db: F.getFirestore(app), auth: A.getAuth(app), doc: F.doc, getDoc: F.getDoc, setDoc: F.setDoc, deleteDoc: F.deleteDoc, signOut: A.signOut };
  loadPublic();

  A.onAuthStateChanged(fb.auth, user => { const bar = $(".admin"); ownerBtns().forEach(b => b.textContent = user ? "🔓" : "🔒"); if (user) buildBar(); else if (bar) bar.remove(); });
  const openLogin = () => { if (fb.auth.currentUser) return P.toast("You're already in owner mode — use the bar at the bottom."); $("#loginModal").hidden = false; document.body.classList.add("lock"); };
  ownerBtns().forEach(b => b.addEventListener("click", openLogin));
  if (location.hash === "#admin") openLogin();

  $("#loginForm").addEventListener("submit", async e => {
    e.preventDefault(); $("#loginMsg").textContent = "Signing in…";
    try { await A.signInWithEmailAndPassword(fb.auth, $("#adminEmail").value, $("#adminPass").value);
      $("#loginModal").hidden = true; document.body.classList.remove("lock"); history.replaceState(null, "", location.pathname); P.toast("Owner mode on"); }
    catch { $("#loginMsg").textContent = "Wrong email or password."; }
  });
}
init();
