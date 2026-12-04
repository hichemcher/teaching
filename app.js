/* ===== 1. Texts (edit here) ===== */
const CONFIG = { email: "", branch: "main", repo: "hichemcher/teaching" };   // e.g. email: "h.cheriet@ens-relizane.dz"
/* Categories shown inside each chapter. Add a key here + labels in T (plural) and T.k (singular). */
const TYPES = ["cours","td","corr","tp","exam","resume","video"];
const T = {
  fr:{brand:"Dr. Hichem Cheriet",title:"Cours, TD et TP en ligne",
      subtitle:"ENS Relizane — Algorithmique et structures de données, Traitement du signal. Retrouvez les cours, les séries de TD, les TP et les corrigés.",
      cta:"Voir les documents",school:"École Normale Supérieure de Relizane (ENS Relizane)",contact:"Contact",open:"Télécharger",link:"Ouvrir",
      none:"Aucun document pour le moment.",nores:"Aucun résultat.",all:"Tout",nw:"Nouveau",search:"Rechercher un chapitre ou un document…",
      cours:"Cours",td:"TD",tp:"TP",corr:"Corrigés",exam:"Examens",resume:"Fiches et résumés",video:"Vidéos et liens",
      k:{cours:"Cours",td:"TD",tp:"TP",corr:"Corrigé",exam:"Examen",resume:"Fiche",video:"Lien"},
      expand:"Tout ouvrir",collapse:"Tout fermer",copy:"Copier le lien du chapitre",prev:"Aperçu",avail:"Disponible le"},
  ar:{brand:"Dr. Hichem Cheriet",title:"المحاضرات والأعمال الموجهة والتطبيقية",
      subtitle:"المدرسة العليا للأساتذة بغليزان — الخوارزميات وهياكل المعطيات، ومعالجة الإشارة. تجدون هنا المحاضرات وسلاسل الأعمال الموجهة والأعمال التطبيقية والتصحيحات.",
      cta:"عرض الوثائق",school:"المدرسة العليا للأساتذة بغليزان",contact:"للتواصل",open:"تحميل",link:"فتح",
      none:"لا توجد وثائق حاليًا.",nores:"لا توجد نتائج.",all:"الكل",nw:"جديد",search:"ابحث عن فصل أو وثيقة…",
      cours:"محاضرات",td:"أعمال موجهة",tp:"أعمال تطبيقية",corr:"تصحيحات",exam:"امتحانات",resume:"ملخصات",video:"فيديوهات وروابط",
      k:{cours:"محاضرة",td:"أعمال موجهة",tp:"أعمال تطبيقية",corr:"تصحيح",exam:"امتحان",resume:"ملخص",video:"رابط"},
      expand:"فتح الكل",collapse:"إغلاق الكل",copy:"نسخ رابط الفصل",prev:"معاينة",avail:"متاح بتاريخ"},
  en:{brand:"Dr. Hichem Cheriet",title:"Lectures, tutorials and labs online",
      subtitle:"ENS Relizane — Algorithms and Data Structures, Signal Processing. Find lectures, tutorial (TD) sheets, labs (TP) and solutions.",
      cta:"Browse documents",school:"École Normale Supérieure of Relizane (ENS Relizane)",contact:"Contact",open:"Download",link:"Open",
      none:"No documents yet.",nores:"No results.",all:"All",nw:"New",search:"Search a chapter or document…",
      cours:"Lectures",td:"Tutorials (TD)",tp:"Labs (TP)",corr:"Solutions",exam:"Exams",resume:"Summaries",video:"Videos and links",
      k:{cours:"Lecture",td:"TD",tp:"Lab",corr:"Solution",exam:"Exam",resume:"Summary",video:"Link"},
      expand:"Expand all",collapse:"Collapse all",copy:"Copy chapter link",prev:"Preview",avail:"Available on"}
};

/* ===== 2. State ===== */
const $ = s => document.querySelector(s);
const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
const btn = (label, cls, fn) => { const b = el("button", cls, label); b.onclick = fn; return b; };
const store = {
  get:k => { try { return sessionStorage.getItem(k) || ""; } catch(e){ return ""; } },
  set:(k,v) => { try { sessionStorage.setItem(k,v); } catch(e){} },
  del:k => { try { sessionStorage.removeItem(k); } catch(e){} }
};
let lang = "fr", filter = "all", query = "", MODULES = [], ANN = {}, editing = false, curM = 0, curC = 0;
const OPEN = new Set();                                   // ids of opened chapters
try { lang = localStorage.getItem("lang") || "fr"; } catch(e){}
if (!T[lang]) lang = "fr";
const applyTheme = v => { document.documentElement.dataset.theme = v; };
let theme = "light";
try { theme = localStorage.getItem("theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"); } catch(e){}
applyTheme(theme);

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
const setStatus = m => { $("#status").textContent = m; };
async function saveData(msg) {
  setStatus("Enregistrement…");
  try {
    await putFile("data.json", utf8b64(JSON.stringify({ announcement: ANN, modules: MODULES }, null, 2)), msg);
    setStatus("Enregistré. Le site public se met à jour dans environ une minute.");
  } catch(e) { setStatus("Échec : " + e.message); }
}
const ask3 = (label, d = {}) => {
  const fr = prompt(label + " en français :", d.fr || ""); if (fr == null) return null;
  const ar = prompt(label + " en arabe (facultatif) :", d.ar || "") || fr;
  const en = prompt(label + " en anglais (facultatif) :", d.en || "") || fr;
  return { fr, ar, en };
};

/* ===== 4. Render ===== */
function render() {
  const t = T[lang], tx = o => (o && (o[lang] || o.fr)) || "";
  const today = new Date().toISOString().slice(0, 10), q = query.trim().toLowerCase();
  const isNew = it => it.date && Date.now() - new Date(it.date) < 14 * 864e5;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = t.brand + " — ENS Relizane";
  document.querySelectorAll("[data-i18n]").forEach(e => e.textContent = t[e.dataset.i18n]);
  document.querySelectorAll("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  $("#q").placeholder = t.search; $("#expAll").textContent = t.expand; $("#colAll").textContent = t.collapse;
  const c = $("#contact"); c.textContent = "";
  if (CONFIG.email) { c.append(t.contact + " : "); const a = el("a", null, CONFIG.email); a.href = "mailto:" + CONFIG.email; c.append(a); }
  $("#bar").hidden = !editing; $("#editLink").hidden = editing;
  const ann = $("#ann"), at = ANN[lang] || ANN.fr || ""; ann.textContent = at; ann.hidden = !at;

  const all = MODULES.flatMap(m => m.chapters.flatMap(ch => ch.items));
  const nav = $("#filters"); nav.innerHTML = "";
  ["all", ...TYPES].forEach(ty => {
    const n = all.filter(i => ty === "all" || i.type === ty).length;
    if (ty !== "all" && !n && !editing) return;
    const b = el("button", null, t[ty] + " (" + n + ")"); b.setAttribute("aria-pressed", ty === filter);
    b.onclick = () => { filter = ty; render(); }; nav.append(b);
  });

  const root = $("#modules"); root.innerHTML = "";
  MODULES.forEach((m, mi) => {
    const sec = el("section", "module"), head = el("div", "modhead");
    head.append(el("h2", null, tx(m.title)));
    if (editing) {
      const acts = el("div", "acts");
      acts.append(
        btn("Ajouter un chapitre", "mini", async () => { const ti = ask3("Titre du chapitre"); if (!ti) return;
          m.chapters.push({ title: ti, items: [] }); render(); await saveData("Add chapter"); }),
        btn("Supprimer le module", "mini danger", async () => { if (confirm("Supprimer ce module ?")) { MODULES.splice(mi, 1); render(); await saveData("Remove module"); } }));
      head.append(acts);
    }
    sec.append(head);
    let shown = 0;
    m.chapters.forEach((ch, ci) => {
      const its = ch.items.map((it, ii) => ({ it, ii })).filter(x =>
        (filter === "all" || x.it.type === filter) &&
        (!q || [x.it.title, ch.title].map(o => [o.fr, o.ar, o.en].join(" ")).join(" ").toLowerCase().includes(q)));
      if (!its.length && (filter !== "all" || q)) return;
      shown++;
      const id = `m${mi}c${ci}`, open = OPEN.has(id) || !!q;
      const box = el("div", "chap"); box.id = id;
      const hb = el("button", "chead"); hb.setAttribute("aria-expanded", open);
      const chips = el("span", "chips");
      TYPES.forEach(ty => { const n = its.filter(x => x.it.type === ty).length; if (n) { const ch2 = el("span", "chip", t.k[ty] + " " + n); ch2.dataset.k = ty; chips.append(ch2); } });
      if (ch.items.some(isNew)) chips.append(el("span", "new", t.nw));
      hb.append(el("span", "plus"), el("span", "ctitle", tx(ch.title)), chips);
      const body = el("div", "cbody"); body.hidden = !open;
      hb.onclick = () => { const o = hb.getAttribute("aria-expanded") === "true"; hb.setAttribute("aria-expanded", !o); body.hidden = o; o ? OPEN.delete(id) : OPEN.add(id); };

      TYPES.forEach(ty => {
        const g = its.filter(x => x.it.type === ty); if (!g.length) return;
        body.append(el("h3", "cat", t[ty] + " (" + g.length + ")"));
        g.forEach(({ it, ii }) => {
          const row = el("div", "item"), left = el("div"), right = el("div", "right");
          left.append(tx(it.title)); if (isNew(it)) left.append(el("span", "new", t.nw));
          const locked = it.available && it.available > today;
          if (locked && !editing) right.append(el("span", "lock", "🔒 " + t.avail + " " + new Date(it.available).toLocaleDateString(lang)));
          else {
            if (/\.pdf$/i.test(it.file)) right.append(btn(t.prev, "mini", () => { $("#pvFrame").src = it.file; $("#pvDlg").showModal(); }));
            const a = el("a", null, /^https?:/.test(it.file) ? t.link : t.open); a.href = it.file; a.target = "_blank"; a.rel = "noopener"; right.append(a);
            if (locked) right.append(el("span", "lock", "🔒 " + it.available));
          }
          if (editing) right.append(btn("Supprimer", "mini danger", async () => {
            if (confirm("Retirer ce document de la liste ?")) { ch.items.splice(ii, 1); render(); await saveData("Remove document"); } }));
          row.append(left, right); body.append(row);
        });
      });
      if (!its.length) body.append(el("p", "empty", t.none));
      const foot = el("div", "acts foot");
      foot.append(btn("🔗 " + t.copy, "mini", e => { try { navigator.clipboard.writeText(location.href.split("#")[0] + "#" + id); e.target.textContent = "✓"; } catch(x){} }));
      if (editing) foot.append(
        btn("Ajouter un document", "mini", () => openDoc(mi, ci)),
        btn("Supprimer le chapitre", "mini danger", async () => { if (confirm("Supprimer ce chapitre et ses documents ?")) { m.chapters.splice(ci, 1); render(); await saveData("Remove chapter"); } }));
      body.append(foot);
      box.append(hb, body); sec.append(box);
    });
    if (!shown) { if (filter !== "all" || q) return; sec.append(el("p", "empty", t.none)); }
    root.append(sec);
  });
  if (!root.children.length) root.append(el("p", "empty", t.nores));
}

/* ===== 5. Events ===== */
document.querySelectorAll("[data-lang]").forEach(b => b.onclick = () => { lang = b.dataset.lang; try { localStorage.setItem("lang", lang); } catch(e){} render(); });
document.querySelectorAll("[data-close]").forEach(b => b.onclick = () => b.closest("dialog").close());
$("#pvDlg").onclose = () => $("#pvFrame").removeAttribute("src");
$("#q").oninput = e => { query = e.target.value; render(); };
$("#expAll").onclick = () => { MODULES.forEach((m, mi) => m.chapters.forEach((c, ci) => OPEN.add(`m${mi}c${ci}`))); render(); };
$("#colAll").onclick = () => { OPEN.clear(); render(); };
$("#theme").onclick = () => { theme = theme === "dark" ? "light" : "dark"; applyTheme(theme); try { localStorage.setItem("theme", theme); } catch(e){} };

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
$("#addModule").onclick = async () => { const ti = ask3("Nom du module"); if (!ti) return; MODULES.push({ title: ti, chapters: [] }); render(); await saveData("Add module"); };
$("#editAnn").onclick = async () => { const a = ask3("Annonce (vide = aucune)", ANN); if (!a) return; ANN = a.fr ? a : {}; render(); await saveData("Update announcement"); };

$("#dType").innerHTML = TYPES.map(ty => `<option value="${ty}">${T.fr[ty]}</option>`).join("");
function openDoc(mi, ci) { curM = mi; curC = ci; $("#docForm").reset(); $("#docErr").textContent = ""; $("#docDlg").showModal(); }
$("#docForm").onsubmit = async e => {
  e.preventDefault();
  const f = $("#dFile").files[0], url = $("#dUrl").value.trim(), fr = $("#dFr").value.trim();
  if (!f && !/^https?:\/\//.test(url)) { $("#docErr").textContent = "Choisissez un fichier ou entrez un lien (https://…)."; return; }
  $("#docErr").textContent = "Envoi en cours…";
  try {
    let path = url;
    if (f) { const name = Date.now().toString(36) + "-" + safeName(f.name); await putFile("files/" + name, await fileB64(f), "Add " + name); path = "files/" + name; }
    const it = { type: $("#dType").value, file: path, date: new Date().toISOString().slice(0, 10),
      title: { fr, ar: $("#dAr").value.trim() || fr, en: $("#dEn").value.trim() || fr } };
    if ($("#dAvail").value) it.available = $("#dAvail").value;
    MODULES[curM].chapters[curC].items.push(it);
    $("#docDlg").close(); render(); await saveData("Add document");
  } catch(err) { $("#docErr").textContent = "Échec : " + err.message; }
};

/* ===== 6. Start ===== */
fetch("data.json?" + Date.now()).then(r => r.json()).then(d => {
  MODULES = (d.modules || []).map(m => ({ ...m, chapters: m.chapters || [] })); ANN = d.announcement || {};
}).catch(() => { MODULES = []; })
  .finally(async () => {
    if (store.get("token") && repo()) { try { const r = await gh(`/repos/${repo()}`); editing = !!(r.permissions && r.permissions.push); } catch(e){} }
    const hs = location.hash.slice(1); if (/^m\d+c\d+$/.test(hs)) OPEN.add(hs);
    render();
    const target = hs && document.getElementById(hs); if (target) target.scrollIntoView();
  });
