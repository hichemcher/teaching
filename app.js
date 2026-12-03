/* ===== 1. Texts (edit here) ===== */
const CONFIG = { email: "", branch: "main", repo: "hichemcher/teaching" };   // put your email in CONFIG.email, e.g. "h.cheriet@ens-relizane.dz"
const T = {
  fr:{brand:"Dr. Hichem Cheriet",title:"Cours, TD et TP en ligne",
      subtitle:"ENS Relizane — Algorithmique et structures de données, Traitement du signal. Retrouvez les cours, les séries de TD, les TP et les corrigés.",
      cta:"Voir les documents",school:"École Normale Supérieure de Relizane (ENS Relizane)",contact:"Contact",open:"Télécharger",
      none:"Aucun document pour le moment.",all:"Tout",cours:"Cours",td:"TD",tp:"TP",
      corr:"Corrigés",exam:"Examens",resume:"Fiches et résumés",video:"Vidéos et liens",
      k:{cours:"Cours",td:"TD",tp:"TP",corr:"Corrigé",exam:"Examen",resume:"Fiche",video:"Lien"},
      search:"Rechercher un document…",nw:"Nouveau",link:"Ouvrir",nores:"Aucun résultat."},
  ar:{brand:"Dr. Hichem Cheriet",title:"المحاضرات والأعمال الموجهة والتطبيقية",
      subtitle:"المدرسة العليا للأساتذة بغليزان — الخوارزميات وهياكل المعطيات، ومعالجة الإشارة. تجدون هنا المحاضرات وسلاسل الأعمال الموجهة والأعمال التطبيقية والتصحيحات.",
      cta:"عرض الوثائق",school:"المدرسة العليا للأساتذة بغليزان",contact:"للتواصل",open:"تحميل",
      none:"لا توجد وثائق حاليًا.",all:"الكل",cours:"محاضرات",td:"أعمال موجهة",tp:"أعمال تطبيقية",
      corr:"تصحيحات",exam:"امتحانات",resume:"ملخصات",video:"فيديوهات وروابط",
      k:{cours:"محاضرة",td:"أعمال موجهة",tp:"أعمال تطبيقية",corr:"تصحيح",exam:"امتحان",resume:"ملخص",video:"رابط"},
      search:"ابحث عن وثيقة…",nw:"جديد",link:"فتح",nores:"لا توجد نتائج."},
  en:{brand:"Dr. Hichem Cheriet",title:"Lectures, tutorials and labs online",
      subtitle:"ENS Relizane — Algorithms and Data Structures, Signal Processing. Find lectures, tutorial (TD) sheets, labs (TP) and solutions.",
      cta:"Browse documents",school:"École Normale Supérieure of Relizane (ENS Relizane)",contact:"Contact",open:"Download",
      none:"No documents yet.",all:"All",cours:"Lectures",td:"Tutorials (TD)",tp:"Labs (TP)",
      corr:"Solutions",exam:"Exams",resume:"Summaries",video:"Videos and links",
      k:{cours:"Lecture",td:"TD",tp:"Lab",corr:"Solution",exam:"Exam",resume:"Summary",video:"Link"},
      search:"Search documents…",nw:"New",link:"Open",nores:"No results."}
};

/* Categories: add/remove/reorder here. Each key needs a label in T[lang] (plural) and T[lang].k (singular). */
const TYPES = ["cours","td","corr","tp","exam","resume","video"];

/* ===== 2. State ===== */
const $ = s => document.querySelector(s);
const store = {
  get:k => { try { return sessionStorage.getItem(k) || ""; } catch(e){ return ""; } },
  set:(k,v) => { try { sessionStorage.setItem(k,v); } catch(e){} },
  del:k => { try { sessionStorage.removeItem(k); } catch(e){} }
};
let lang = "fr", filter = "all", query = "", MODULES = [], editing = false;
try { lang = localStorage.getItem("lang") || "fr"; } catch(e){}
if (!T[lang]) lang = "fr";                       // French is the default

/* ===== 3. GitHub API (edit mode) ===== */
const repo = () => store.get("repo");
async function gh(path, opts = {}) {
  const r = await fetch("https://api.github.com" + path, { ...opts, headers: {
    Authorization: "Bearer " + store.get("token"), Accept: "application/vnd.github+json", "Content-Type": "application/json" }});
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.message || ("Erreur " + r.status));
  return j;
}
async function putFile(path, b64, message) {
  let sha; try { sha = (await gh(`/repos/${repo()}/contents/${path}?ref=${CONFIG.branch}`)).sha; } catch(e){}
  return gh(`/repos/${repo()}/contents/${path}`, { method:"PUT",
    body: JSON.stringify({ message, content: b64, branch: CONFIG.branch, ...(sha ? { sha } : {}) }) });
}
const utf8b64 = s => btoa(unescape(encodeURIComponent(s)));
const fileB64 = f => new Promise((ok, ko) => { const r = new FileReader(); r.onload = () => ok(r.result.split(",")[1]); r.onerror = ko; r.readAsDataURL(f); });
const safeName = n => n.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^\w.\-]+/g,"_");
async function saveData(msg) {
  setStatus("Enregistrement…");
  try {
    await putFile("data.json", utf8b64(JSON.stringify({ modules: MODULES }, null, 2)), msg);
    setStatus("Enregistré. Le site public se met à jour dans environ une minute.");
  } catch(e) { setStatus("Échec : " + e.message); }
}
const setStatus = m => { $("#status").textContent = m; };

/* ===== 4. Render ===== */
function render() {
  const t = T[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = t.brand + " — ENS Relizane";
  document.querySelectorAll("[data-i18n]").forEach(e => e.textContent = t[e.dataset.i18n]);
  document.querySelectorAll("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  $("#q").placeholder = t.search;
  const count = ty => MODULES.reduce((n, m) => n + m.items.filter(i => ty === "all" || i.type === ty).length, 0);
  const nav = $("#filters"); nav.innerHTML = "";
  ["all", ...TYPES].forEach(ty => {
    if (ty !== "all" && !count(ty) && !editing) return;          // hide empty categories for visitors
    const b = document.createElement("button"); b.dataset.type = ty;
    b.textContent = t[ty] + " (" + count(ty) + ")";
    b.setAttribute("aria-pressed", ty === filter);
    b.onclick = () => { filter = ty; render(); };
    nav.append(b);
  });
  const c = $("#contact"); c.textContent = ""; 
  if (CONFIG.email) { c.append(t.contact + " : "); const a = document.createElement("a"); a.href = "mailto:" + CONFIG.email; a.textContent = CONFIG.email; c.append(a); }
  $("#bar").hidden = !editing;
  $("#editLink").hidden = editing;

  const root = $("#modules"); root.innerHTML = "";
  MODULES.forEach((m, mi) => {
    const q = query.trim().toLowerCase();
    const items = m.items.map((it, ii) => ({ it, ii }))
      .filter(x => filter === "all" || x.it.type === filter)
      .filter(x => !q || [x.it.title.fr, x.it.title.ar, x.it.title.en].join(" ").toLowerCase().includes(q));
    if (!items.length && (filter !== "all" || q)) return;
    const sec = document.createElement("section"); sec.className = "module";
    const head = document.createElement("div"); head.className = "modhead";
    const h = document.createElement("h2"); h.textContent = m.title[lang] || m.title.fr; head.append(h);
    if (editing) {
      const acts = document.createElement("div"); acts.className = "acts";
      acts.append(btn("Ajouter un document", "mini", () => openDoc(mi)),
                  btn("Supprimer le module", "mini danger", async () => {
                    if (confirm("Supprimer ce module et la liste de ses documents ?")) { MODULES.splice(mi,1); render(); await saveData("Remove module"); } }));
      head.append(acts);
    }
    sec.append(head);
    if (!items.length) { const p = document.createElement("p"); p.className = "empty"; p.textContent = t.none; sec.append(p); }
    const addRow = ({ it, ii }) => {
      const row = document.createElement("div"); row.className = "item";
      const left = document.createElement("div");
      const k = document.createElement("span"); k.className = "kind"; k.dataset.k = it.type; k.textContent = t.k[it.type] || it.type;
      left.append(k, it.title[lang] || it.title.fr);
      if (it.date && Date.now() - new Date(it.date) < 14 * 864e5) {
        const n = document.createElement("span"); n.className = "new"; n.textContent = t.nw; left.append(n); }
      const right = document.createElement("div"); right.className = "right";
      const a = document.createElement("a"); a.href = it.file; a.target = "_blank"; a.rel = "noopener";
      a.textContent = /^https?:/.test(it.file) ? t.link : t.open;
      right.append(a);
      if (editing) right.append(btn("Supprimer", "mini danger", async () => {
        if (confirm("Retirer ce document de la liste ?")) { m.items.splice(ii,1); render(); await saveData("Remove document"); } }));
      row.append(left, right); return row;
    };
    if (filter === "all") {                                       // group by category inside each module
      TYPES.forEach(ty => {
        const g = items.filter(x => x.it.type === ty); if (!g.length) return;
        const h3 = document.createElement("h3"); h3.className = "cat"; h3.textContent = t[ty] + " (" + g.length + ")"; sec.append(h3);
        g.forEach(x => sec.append(addRow(x)));
      });
      items.filter(x => !TYPES.includes(x.it.type)).forEach(x => sec.append(addRow(x)));   // unknown types
    } else items.forEach(x => sec.append(addRow(x)));
    root.append(sec);
  });
  if (!root.children.length) { const p = document.createElement("p"); p.className = "empty"; p.textContent = t.nores; root.append(p); }
}
function btn(label, cls, fn) { const b = document.createElement("button"); b.className = cls; b.textContent = label; b.onclick = fn; return b; }

/* ===== 5. Events ===== */
document.querySelectorAll("[data-lang]").forEach(b => b.onclick = () => { lang = b.dataset.lang; try { localStorage.setItem("lang", lang); } catch(e){} render(); });
$("#q").oninput = e => { query = e.target.value; render(); };
document.querySelectorAll("[data-close]").forEach(b => b.onclick = () => b.closest("dialog").close());

function guessRepo() {
  const h = location.hostname, p = location.pathname.split("/")[1];
  return h.endsWith(".github.io") ? h.split(".")[0] + "/" + (p || h) : CONFIG.repo;
}
$("#editLink").onclick = () => { $("#repoIn").value = repo() || guessRepo(); $("#tokenIn").value = ""; $("#loginErr").textContent = ""; $("#loginDlg").showModal(); };
$("#loginForm").onsubmit = async e => {
  e.preventDefault();
  store.set("repo", $("#repoIn").value.trim()); store.set("token", $("#tokenIn").value.trim());
  try {
    const r = await gh(`/repos/${repo()}`);
    if (!r.permissions || !r.permissions.push) throw new Error("Ce jeton n'a pas le droit d'écriture sur ce dépôt.");
    editing = true; $("#loginDlg").close(); setStatus("Mode édition activé"); render();
  } catch(err) { store.del("token"); $("#loginErr").textContent = "Connexion refusée : " + err.message; }
};
$("#logout").onclick = () => { store.del("token"); editing = false; render(); };
$("#addModule").onclick = async () => {
  const fr = prompt("Nom du module en français :"); if (!fr) return;
  const ar = prompt("Nom du module en arabe (facultatif) :") || fr;
  const en = prompt("Nom du module en anglais (facultatif) :") || fr;
  MODULES.push({ title: { fr, ar, en }, items: [] }); render(); await saveData("Add module");
};

let curModule = 0;
function fillTypes() { $("#dType").innerHTML = TYPES.map(ty => `<option value="${ty}">${T.fr[ty]}</option>`).join(""); }
fillTypes();
function openDoc(mi) { curModule = mi; $("#docForm").reset(); $("#docErr").textContent = ""; $("#docDlg").showModal(); }
$("#docForm").onsubmit = async e => {
  e.preventDefault();
  const f = $("#dFile").files[0], url = $("#dUrl").value.trim(), fr = $("#dFr").value.trim();
  if (!f && !/^https?:\/\//.test(url)) { $("#docErr").textContent = "Choisissez un fichier ou entrez un lien (https://…)."; return; }
  $("#docErr").textContent = "Envoi en cours…";
  try {
    let path = url;
    if (f) { const name = Date.now().toString(36) + "-" + safeName(f.name);
      await putFile("files/" + name, await fileB64(f), "Add " + name); path = "files/" + name; }
    MODULES[curModule].items.push({ type: $("#dType").value, file: path, date: new Date().toISOString().slice(0,10),
      title: { fr, ar: $("#dAr").value.trim() || fr, en: $("#dEn").value.trim() || fr } });
    $("#docDlg").close(); render(); await saveData("Add document");
  } catch(err) { $("#docErr").textContent = "Échec : " + err.message; }
};

/* ===== 6. Start ===== */
fetch("data.json?" + Date.now()).then(r => r.json()).then(d => { MODULES = d.modules || []; })
  .catch(() => { MODULES = []; })
  .finally(async () => {
    if (store.get("token") && repo()) { try { const r = await gh(`/repos/${repo()}`); editing = !!(r.permissions && r.permissions.push); } catch(e){} }
    render();
  });
