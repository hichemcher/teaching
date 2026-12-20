/* ===== 1. Texts & Config ===== */
const CONFIG = {
  email: "h.cheriet@ens-relizane.dz",
  branch: "main",
  repo: "hichemcher/teaching",
  requestApi: "https://teaching-requests.YOUR-SUBDOMAIN.workers.dev" // <-- ضع رابط Cloudflare Worker هنا
};

const TYPES = ["cours","td","tp","test","exam","corr","resume","video"];
const T = {
  fr:{brand:"Dr. Hichem Cheriet",title:"Cours, TD, TP et Examens",
      subtitle:"ENS Relizane — Algorithmique et structures de données, Traitement du signal. Retrouvez chaque chapitre avec ses cours, TD, TP, tests, examens et corrigés.",
      cta:"Voir les chapitres",marksCta:"Notes & Copies",school:"École Normale Supérieure de Relizane (ENS Relizane)",contact:"Contact",open:"Télécharger",link:"Ouvrir",
      none:"Aucun document dans ce chapitre.",nores:"Aucun résultat.",all:"Tout",nw:"Nouveau",search:"Rechercher un chapitre ou un document…",
      cours:"Cours",td:"TD",tp:"TP",test:"Tests / Interros",exam:"Examens",corr:"Corrigés",resume:"Fiches et résumés",video:"Vidéos et liens",
      k:{cours:"Cours",td:"TD",tp:"TP",test:"Test",exam:"Examen",corr:"Corrigé",resume:"Fiche",video:"Lien"},
      expand:"Tout ouvrir",collapse:"Tout fermer",copy:"Copier le lien du chapitre",prev:"Aperçu",avail:"Disponible le",
      marksTitle:"Espace Étudiants — Consultation des notes et copies",
      marksSub:"Entrez votre matricule pour consulter vos notes, visualiser votre copie scannée, demander votre copie ou signaler une erreur de correction.",
      marksPlaceholder:"Entrez votre matricule…",
      marksBtn:"Consulter mes notes",
      stuNotFound:"Aucun étudiant trouvé avec ce matricule.",
      stuName:"Étudiant",stuGroup:"Groupe",colMod:"Module",colTd:"TD / TP",colTest:"Test",colExam:"Examen",colAvg:"Moyenne",colCopy:"Copie & Révision",
      viewCopy:"Voir ma copie",reqCopy:"Demander ma copie",copyRequested:"Demande envoyée",
      reportErrBtn:"Signaler une erreur",errReported:"Erreur signalée",
      reqTitle:"Demander ma copie d'examen / test",
      reqMsgLabel:"Précisez votre demande (optionnel)",
      errTitle:"Signaler une erreur sur la copie",
      errLocLabel:"Où se situe l'erreur ? (Exercice / Question / Total)",
      errMsgLabel:"Explication de l'erreur",
      teacherReplyPrefix:"Réponse de l'enseignant : ",
      reqSending:"Envoi en cours…",reqSend:"Envoyer la demande",errSend:"Envoyer le signalement",cancel:"Annuler"},
  ar:{brand:"Dr. Hichem Cheriet",title:"المحاضرات والأعمال الموجهة والامتحانات",
      subtitle:"المدرسة العليا للأساتذة بغليزان — الخوارزميات وهياكل المعطيات، ومعالجة الإشارة. تجدون كل فصل مقسمًا إلى محاضرات، أعمال موجهة، تطبيقية، فروض، امتحانات وتصحيحات.",
      cta:"عرض الفصول",marksCta:"النقاط وأوراق الإجابة",school:"المدرسة العليا للأساتذة بغليزان",contact:"للتواصل",open:"تحميل",link:"فتح",
      none:"لا توجد وثائق في هذا الفصل.",nores:"لا توجد نتائج.",all:"الكل",nw:"جديد",search:"ابحث عن فصل أو وثيقة…",
      cours:"محاضرات",td:"أعمال موجهة",tp:"أعمال تطبيقية",test:"فروض / استجوابات",exam:"امتحانات",corr:"تصحيحات",resume:"ملخصات",video:"فيديوهات وروابط",
      k:{cours:"محاضرة",td:"أعمال موجهة",tp:"أعمال تطبيقية",test:"فرض",exam:"امتحان",corr:"تصحيح",resume:"ملخص",video:"رابط"},
      expand:"فتح الكل",collapse:"إغلاق الكل",copy:"نسخ رابط الفصل",prev:"معاينة",avail:"متاح بتاريخ",
      marksTitle:"فضاء الطلبة — الاطلاع على النقاط وأوراق الإجابة",
      marksSub:"أدخل رقم التسجيل للاطلاع على نقاطك، معاينة ورقة إجابتك، طلب الورقة أو التبليغ عن خطأ في التصحيح.",
      marksPlaceholder:"أدخل رقم التسجيل…",
      marksBtn:"عرض النقاط",
      stuNotFound:"لم يتم العثور على أي طالب بهذا الرقم.",
      stuName:"الطالب(ة)",stuGroup:"الفوج",colMod:"المقياس",colTd:"أ.م / أ.ت",colTest:"الفرض",colExam:"الامتحان",colAvg:"المعدل",colCopy:"ورقة الإجابة والمراجعة",
      viewCopy:"معاينة ورقتي",reqCopy:"طلب ورقتي",copyRequested:"تم إرسال طلب الورقة",
      reportErrBtn:"التبليغ عن خطأ",errReported:"تم التبليغ عن الخطأ",
      reqTitle:"طلب الاطلاع على ورقة الامتحان / الفرض",
      reqMsgLabel:"تفاصيل الطلب (اختياري)",
      errTitle:"التبليغ عن خطأ في تصحيح الورقة",
      errLocLabel:"أين يوجد الخطأ؟ (التمرين / السؤال / جمع النقاط)",
      errMsgLabel:"توضيح الخطأ",
      teacherReplyPrefix:"رد الأستاذ : ",
      reqSending:"جاري الإرسال…",reqSend:"إرسال الطلب",errSend:"إرسال البلاغ",cancel:"إلغاء"},
  en:{brand:"Dr. Hichem Cheriet",title:"Lectures, Tutorials, Labs & Exams",
      subtitle:"ENS Relizane — Algorithms and Data Structures, Signal Processing. Browse each chapter organized by lectures, tutorials (TD), labs (TP), tests, exams and solutions.",
      cta:"Browse chapters",marksCta:"Marks & Exam Copies",school:"École Normale Supérieure of Relizane (ENS Relizane)",contact:"Contact",open:"Download",link:"Open",
      none:"No documents in this chapter.",nores:"No results.",all:"All",nw:"New",search:"Search a chapter or document…",
      cours:"Lectures",td:"Tutorials (TD)",tp:"Labs (TP)",test:"Tests / Quizzes",exam:"Exams",corr:"Solutions",resume:"Summaries",video:"Videos and links",
      k:{cours:"Lecture",td:"TD",tp:"Lab",test:"Test",exam:"Exam",corr:"Solution",resume:"Summary",video:"Link"},
      expand:"Expand all",collapse:"Collapse all",copy:"Copy chapter link",prev:"Preview",avail:"Available on",
      marksTitle:"Student Space — Marks & Exam Copies",
      marksSub:"Enter your Student ID to view your marks, inspect your scanned copy, request your copy, or report a grading mistake.",
      marksPlaceholder:"Enter your Student ID…",
      marksBtn:"Check my marks",
      stuNotFound:"No student record found for this ID.",
      stuName:"Student",stuGroup:"Group",colMod:"Module",colTd:"TD / TP",colTest:"Test",colExam:"Exam",colAvg:"Average",colCopy:"Exam Copy & Review",
      viewCopy:"View my copy",reqCopy:"Request my copy",copyRequested:"Copy requested",
      reportErrBtn:"Report grading error",errReported:"Error reported",
      reqTitle:"Request Exam / Test Copy",
      reqMsgLabel:"Add a note or question (optional)",
      errTitle:"Report a Grading Error on Your Copy",
      errLocLabel:"Where is the error? (Exercise / Question / Total)",
      errMsgLabel:"Explain the mistake",
      teacherReplyPrefix:"Teacher's reply: ",
      reqSending:"Submitting…",reqSend:"Send request",errSend:"Submit error report",cancel:"Cancel"}
};

/* ===== 2. State ===== */
const $ = s => document.querySelector(s);
const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
const btn = (label, cls, fn) => { const b = el("button", cls, label); b.type = "button"; b.onclick = fn; return b; };
const store = {
  get:k => { try { return sessionStorage.getItem(k) || ""; } catch(e){ return ""; } },
  set:(k,v) => { try { sessionStorage.setItem(k,v); } catch(e){} },
  del:k => { try { sessionStorage.removeItem(k); } catch(e){} }
};
let lang = "fr", filter = "all", query = "", MODULES = [], STUDENTS = [], ANN = {}, editing = false, curM = 0, curC = 0;
let activeStudentId = "", reqTarget = null, errTarget = null;
const OPEN = new Set();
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
    await putFile("data.json", utf8b64(JSON.stringify({ announcement: ANN, modules: MODULES, students: STUDENTS }, null, 2)), msg);
    setStatus("Enregistré. GitHub Pages met le site à jour dans ~1 minute.");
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
  document.querySelectorAll("[data-i18n]").forEach(e => { if (t[e.dataset.i18n]) e.textContent = t[e.dataset.i18n]; });
  document.querySelectorAll("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  $("#q").placeholder = t.search; $("#expAll").textContent = t.expand; $("#colAll").textContent = t.collapse;
  $("#studentIdInput").placeholder = t.marksPlaceholder;
  const c = $("#contact"); c.textContent = "";
  if (CONFIG.email) { c.append(t.contact + " : "); const a = el("a", null, CONFIG.email); a.href = "mailto:" + CONFIG.email; c.append(a); }
  $("#bar").hidden = !editing; $("#editLink").hidden = editing;
  const ann = $("#ann"), at = ANN[lang] || ANN.fr || ""; ann.textContent = at; ann.hidden = !at;

  /* Count incoming copy requests + error reports for teacher badge */
  const pendingAlerts = STUDENTS.reduce((acc, s) => acc + (s.records || []).filter(r => r.status === "requested" || r.errorStatus === "reported").length, 0);
  const badge = $("#reqBadge");
  if (badge) { badge.textContent = pendingAlerts; badge.hidden = pendingAlerts === 0; }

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
        btn("+ Ajouter un chapitre", "mini add-cat", () => openChap(mi)),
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
      const id = `m${mi}c${ci}`, open = OPEN.has(id) || !!q || editing;
      const box = el("div", "chap"); box.id = id;
      const hb = el("button", "chead"); hb.type = "button"; hb.setAttribute("aria-expanded", open);
      const chips = el("span", "chips");
      TYPES.forEach(ty => { const n = its.filter(x => x.it.type === ty).length; if (n) { const ch2 = el("span", "chip", t.k[ty] + " " + n); ch2.dataset.k = ty; chips.append(ch2); } });
      if (ch.items.some(isNew)) chips.append(el("span", "new", t.nw));
      hb.append(el("span", "plus"), el("span", "ctitle", tx(ch.title)), chips);
      const body = el("div", "cbody"); body.hidden = !open;
      hb.onclick = () => { const o = hb.getAttribute("aria-expanded") === "true"; hb.setAttribute("aria-expanded", !o); body.hidden = o; o ? OPEN.delete(id) : OPEN.add(id); };

      if (editing) {
        const qbar = el("div", "quick-add");
        qbar.append(el("span", null, "Ajouter dans ce chapitre :"));
        TYPES.forEach(ty => {
          qbar.append(btn("+ " + T.fr.k[ty], "mini add-cat", () => openDoc(mi, ci, ty)));
        });
        body.append(qbar);
      }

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
        btn("Renommer le chapitre", "mini", async () => {
          const newName = prompt("Nouveau nom du chapitre :", ch.title.fr || "");
          if (!newName || !newName.trim()) return;
          const clean = newName.trim();
          ch.title = { fr: clean, ar: clean, en: clean };
          render();
          await saveData("Rename chapter");
        }),
        btn("Supprimer le chapitre", "mini danger", async () => { if (confirm("Supprimer ce chapitre et ses documents ?")) { m.chapters.splice(ci, 1); render(); await saveData("Remove chapter"); } }));
      body.append(foot);
      box.append(hb, body); sec.append(box);
    });
    if (!shown) { if (filter !== "all" || q) return; sec.append(el("p", "empty", t.none)); }
    root.append(sec);
  });
  if (!root.children.length) root.append(el("p", "empty", t.nores));

  if (activeStudentId) renderStudentCard(activeStudentId);
}

/* ===== 5. Student Marks, Copy Request & Error Report ===== */
function renderStudentCard(idInput) {
  const t = T[lang];
  const res = $("#studentResult");
  res.innerHTML = "";
  const cleanId = idInput.trim().toLowerCase();
  if (!cleanId) return;

  const stu = STUDENTS.find(s => String(s.id).trim().toLowerCase() === cleanId);
  if (!stu) {
    res.append(el("p", "err", t.stuNotFound));
    return;
  }

  const card = el("div", "stu-card");
  const head = el("div", "stu-header");
  head.append(
    el("strong", null, `${t.stuName} : ${stu.name} (${stu.id})`),
    stu.group ? el("span", "chip", `${t.stuGroup} : ${stu.group}`) : el("span")
  );
  card.append(head);

  const table = el("table", "grades-table");
  const thead = el("thead");
  const trH = el("tr");
  [t.colMod, t.colTd, t.colTest, t.colExam, t.colAvg, t.colCopy].forEach(h => trH.append(el("th", null, h)));
  thead.append(trH);
  table.append(thead);

  const tbody = el("tbody");
  (stu.records || []).forEach((rec, ri) => {
    const tr = el("tr");
    tr.append(
      el("td", null, rec.module || "-"),
      el("td", null, rec.td || "-"),
      el("td", null, rec.test || "-"),
      el("td", null, rec.exam || "-"),
      el("td", null, rec.avg || "-")
    );

    const tdCopy = el("td");
    const localReqKey = `copy_req_${stu.id}_${ri}`;
    const isRequested = rec.status === "requested" || localStorage.getItem(localReqKey);
    const wrap = el("div", "acts");

    if (rec.copyFile) {
      if (/\.pdf$/i.test(rec.copyFile)) {
        wrap.append(btn(t.viewCopy, "mini add-cat", () => { $("#pvFrame").src = rec.copyFile; $("#pvDlg").showModal(); }));
      }
      const a = el("a", "mini", t.open);
      a.href = rec.copyFile; a.target = "_blank"; a.rel = "noopener";
      wrap.append(a);

      /* After viewing the copy, student can report where a grading mistake is */
      if (rec.errorStatus === "reported") {
        wrap.append(el("span", "badge-req", "⏳ " + t.errReported));
      } else {
        wrap.append(btn(t.reportErrBtn, "mini danger", () => {
          errTarget = { stu, rec, ri };
          $("#errReportInfo").textContent = `${stu.name} (${stu.id}) — ${rec.module}`;
          $("#errLocInput").value = "";
          $("#errMsgInput").value = "";
          $("#errReportStatus").textContent = "";
          $("#errReportDlg").showModal();
        }));
      }
    } else if (isRequested) {
      wrap.append(el("span", "badge-req", "✓ " + t.copyRequested));
    } else {
      wrap.append(btn(t.reqCopy, "mini", () => {
        reqTarget = { stu, rec, ri, localReqKey };
        $("#reqCopyInfo").textContent = `${stu.name} (${stu.id}) — ${rec.module}`;
        $("#reqMsgInput").value = "";
        $("#reqErr").textContent = "";
        $("#reqCopyDlg").showModal();
      }));
    }
    tdCopy.append(wrap);

    /* Display teacher's reply ("Tem la correction" or other notes) */
    const replyText = rec.teacherReply || rec.note;
    if (replyText) {
      const replyBadge = el("div", "badge-ok", t.teacherReplyPrefix + replyText);
      replyBadge.style.marginTop = ".4rem";
      tdCopy.append(replyBadge);
    }

    tr.append(tdCopy);
    tbody.append(tr);
  });
  table.append(tbody);
  card.append(table);
  res.append(card);
}

$("#idLookupForm").onsubmit = e => {
  e.preventDefault();
  activeStudentId = $("#studentIdInput").value.trim();
  renderStudentCard(activeStudentId);
};

async function submitPlatformTicket(payload) {
  if (editing && store.get("token")) {
    return true;
  }
  if (!CONFIG.requestApi || CONFIG.requestApi.includes("YOUR-SUBDOMAIN")) {
    throw new Error("Configurez CONFIG.requestApi pour envoyer directement dans la plateforme.");
  }
  const resp = await fetch(CONFIG.requestApi, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  if (!resp.ok) throw new Error("Erreur serveur (" + resp.status + ")");
  return true;
}

$("#reqCopyForm").onsubmit = async e => {
  e.preventDefault();
  if (!reqTarget) return;
  const t = T[lang];
  const { stu, rec, localReqKey } = reqTarget;
  const msg = $("#reqMsgInput").value.trim();

  $("#reqErr").textContent = t.reqSending;
  try {
    await submitPlatformTicket({ type: "request", studentId: stu.id, module: rec.module, message: msg });
    rec.status = "requested";
    rec.studentRequestNote = msg;
    rec.requestedAt = new Date().toISOString().slice(0, 16).replace("T", " ");
    if (editing && store.get("token")) await saveData(`Copy request from ${stu.id}`);
    try { localStorage.setItem(localReqKey, new Date().toISOString()); } catch(err){}
    $("#reqCopyDlg").close();
    render();
  } catch (err) {
    $("#reqErr").textContent = err.message;
  }
};

$("#errReportForm").onsubmit = async e => {
  e.preventDefault();
  if (!errTarget) return;
  const t = T[lang];
  const { stu, rec } = errTarget;
  const loc = $("#errLocInput").value.trim();
  const msg = $("#errMsgInput").value.trim();

  $("#errReportStatus").textContent = t.reqSending;
  try {
    await submitPlatformTicket({ type: "error", studentId: stu.id, module: rec.module, location: loc, message: msg });
    rec.errorStatus = "reported";
    rec.errorLocation = loc;
    rec.errorMessage = msg;
    rec.errorReportedAt = new Date().toISOString().slice(0, 16).replace("T", " ");
    rec.teacherReply = "";
    if (editing && store.get("token")) await saveData(`Grading error report from ${stu.id}`);
    $("#errReportDlg").close();
    render();
  } catch (err) {
    $("#errReportStatus").textContent = err.message;
  }
};

/* ===== 6. Teacher Grade, Requests & Errors Inbox + Excel Upload ===== */
function normalizeId(val) {
  if (val == null) return "";
  if (typeof val === "number") return Math.round(val).toString();
  const s = String(val).trim().replace(/\s+/g, "");
  if (/^\d+(\.\d+)?[eE]\+?\d+$/.test(s)) return Number(s).toFixed(0);
  return s;
}

function parseSheetRows(rows) {
  if (!rows || !rows.length) return [];
  const norm = h => String(h || "").trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const firstRow = rows[0].map(norm);
  const hasHeader = firstRow.some(h => /matricule|id|code|nom|name|prenom|note|exam|test|td|moy/.test(h));

  let startIdx = hasHeader ? 1 : 0;
  let colMap = { id: 0, nom: 1, prenom: 2, group: -1, td: -1, test: -1, exam: -1, avg: -1 };

  if (hasHeader) {
    colMap = { id: -1, nom: -1, prenom: -1, group: -1, td: -1, test: -1, exam: -1, avg: -1 };
    firstRow.forEach((h, idx) => {
      if (colMap.id === -1 && /matricule|student.?id|code|numero|num|رقم/.test(h)) colMap.id = idx;
      else if (colMap.nom === -1 && /^(nom|last.?name|family|اللقب)$/.test(h)) colMap.nom = idx;
      else if (colMap.prenom === -1 && /(prenom|first.?name|given|الاسم)/.test(h)) colMap.prenom = idx;
      else if (colMap.nom === -1 && /nom.?et.?prenom|full.?name|etudiant|student/.test(h)) colMap.nom = idx;
      else if (colMap.group === -1 && /groupe|group|grp|section|فوج/.test(h)) colMap.group = idx;
      else if (colMap.td === -1 && /^(td|tp|td.?tp|cc|note.?td)$/.test(h)) colMap.td = idx;
      else if (colMap.test === -1 && /test|interro|quiz|devoir|فرض/.test(h)) colMap.test = idx;
      else if (colMap.exam === -1 && /exam|emd|final|امتحان/.test(h)) colMap.exam = idx;
      else if (colMap.avg === -1 && /moy|average|total|note|معدل/.test(h)) colMap.avg = idx;
    });
    if (colMap.id === -1) colMap.id = 0;
    if (colMap.nom === -1) colMap.nom = 1;
  }

  const parsed = [];
  for (let i = startIdx; i < rows.length; i++) {
    const r = rows[i];
    if (!r || !r.length) continue;
    const id = normalizeId(r[colMap.id]);
    if (!id) continue;
    const nom = colMap.nom >= 0 ? String(r[colMap.nom] || "").trim() : "";
    const prenom = colMap.prenom >= 0 ? String(r[colMap.prenom] || "").trim() : "";
    const fullName = [nom, prenom].filter(Boolean).join(" ").trim() || id;
    parsed.push({
      id,
      name: fullName,
      group: colMap.group >= 0 ? String(r[colMap.group] || "").trim() : "",
      td: colMap.td >= 0 && r[colMap.td] != null ? String(r[colMap.td]).trim() : "",
      test: colMap.test >= 0 && r[colMap.test] != null ? String(r[colMap.test]).trim() : "",
      exam: colMap.exam >= 0 && r[colMap.exam] != null ? String(r[colMap.exam]).trim() : "",
      avg: colMap.avg >= 0 && r[colMap.avg] != null ? String(r[colMap.avg]).trim() : ""
    });
  }
  return parsed;
}

$("#xlsImportForm").onsubmit = async e => {
  e.preventDefault();
  const file = $("#xlsFile").files[0];
  const mod = $("#xlsMod").value.trim();
  if (!file || !mod) return;
  if (typeof XLSX === "undefined") {
    $("#xlsErr").textContent = "Bibliothèque Excel non chargée. Vérifiez votre connexion Internet.";
    return;
  }

  $("#xlsErr").textContent = "Lecture du fichier Excel…";
  try {
    const buf = await file.arrayBuffer();
    const wb = XLSX.read(buf, { type: "array" });
    const sheet = wb.Sheets[wb.SheetNames[0]];
    const rows = XLSX.utils.sheet_to_json(sheet, { header: 1, raw: true });
    const imported = parseSheetRows(rows);

    if (!imported.length) {
      $("#xlsErr").textContent = "Aucun étudiant détecté dans ce fichier.";
      return;
    }

    imported.forEach(item => {
      let stu = STUDENTS.find(s => String(s.id).trim().toLowerCase() === item.id.toLowerCase());
      if (!stu) {
        stu = { id: item.id, name: item.name, group: item.group, records: [] };
        STUDENTS.push(stu);
      } else {
        if (item.name && item.name !== item.id) stu.name = item.name;
        if (item.group) stu.group = item.group;
      }

      let rec = stu.records.find(r => r.module.toLowerCase() === mod.toLowerCase());
      if (!rec) {
        rec = { module: mod, td: "", test: "", exam: "", avg: "", copyFile: "", status: "none", note: "" };
        stu.records.push(rec);
      }
      if (item.td !== "") rec.td = item.td;
      if (item.test !== "") rec.test = item.test;
      if (item.exam !== "") rec.exam = item.exam;
      if (item.avg !== "") rec.avg = item.avg;
    });

    $("#xlsFile").value = "";
    $("#xlsErr").textContent = `✓ ${imported.length} étudiants importés pour "${mod}". Enregistrement sur GitHub…`;
    renderTeacherStudents();
    await saveData(`Import ${imported.length} student grades from Excel (${mod})`);
    $("#xlsErr").textContent = `✓ ${imported.length} étudiants importés et publiés !`;
  } catch (err) {
    $("#xlsErr").textContent = "Erreur d'importation : " + err.message;
  }
};

function renderTeacherStudents() {
  const errList = $("#teacherErrorsList");
  const reqList = $("#teacherRequestsList");
  const list = $("#teacherStudentsList");
  errList.innerHTML = "";
  reqList.innerHTML = "";
  list.innerHTML = "";

  let errCount = 0;
  let reqCount = 0;

  STUDENTS.forEach(s => {
    (s.records || []).forEach(r => {
      /* 1. Grading error reports after copy inspection */
      if (r.errorStatus === "reported") {
        errCount++;
        const row = el("div", "stu-admin-row");
        const info = el("div");
        info.innerHTML = `<strong>${s.id}</strong> — ${s.name} (${s.group || "-"}) | <em>${r.module}</em>` +
          (r.errorReportedAt ? ` <span class="hint">[${r.errorReportedAt}]</span>` : "") +
          `<div><strong>Endroit :</strong> ${r.errorLocation || "-"} — <strong>Détail :</strong> ${r.errorMessage || "-"}</div>`;
        const acts = el("div", "acts");
        acts.append(
          btn("✓ تم التصحيح (Corrigé)", "mini add-cat", async () => {
            r.errorStatus = "resolved";
            r.teacherReply = "تم التصحيح (Correction effectuée)";
            renderTeacherStudents();
            render();
            await saveData(`Resolve grading error for ${s.id}`);
          }),
          btn("Modifier note & Répondre", "mini", () => {
            $("#gId").value = s.id; $("#gName").value = s.name; $("#gGroup").value = s.group || "";
            $("#gMod").value = r.module; $("#gTd").value = r.td || ""; $("#gTest").value = r.test || "";
            $("#gExam").value = r.exam || ""; $("#gAvg").value = r.avg || "";
            $("#gNote").value = "تم التصحيح : ";
            $("#gId").scrollIntoView({ behavior: "smooth" });
          }),
          btn("Autre ملاحظة", "mini", async () => {
            const rep = prompt("Réponse / ملاحظة الأستاذ للطالب :", r.teacherReply || "");
            if (rep == null) return;
            r.errorStatus = "resolved";
            r.teacherReply = rep.trim();
            renderTeacherStudents();
            render();
            await saveData(`Reply to grading error for ${s.id}`);
          })
        );
        row.append(info, acts);
        errList.append(row);
      }

      /* 2. Copy scan requests */
      if (r.status === "requested") {
        reqCount++;
        const row = el("div", "stu-admin-row");
        const info = el("div");
        info.innerHTML = `<strong>${s.id}</strong> — ${s.name} (${s.group || "-"}) | <em>${r.module}</em>` +
          (r.requestedAt ? ` <span class="hint">[${r.requestedAt}]</span>` : "") +
          (r.studentRequestNote ? `<div class="hint">Message : « ${r.studentRequestNote} »</div>` : "");
        const acts = el("div", "acts");
        acts.append(
          btn("Joindre la copie / Répondre", "mini add-cat", () => {
            $("#gId").value = s.id; $("#gName").value = s.name; $("#gGroup").value = s.group || "";
            $("#gMod").value = r.module; $("#gTd").value = r.td || ""; $("#gTest").value = r.test || "";
            $("#gExam").value = r.exam || ""; $("#gAvg").value = r.avg || ""; $("#gNote").value = r.teacherReply || r.note || "";
            $("#gId").scrollIntoView({ behavior: "smooth" });
          }),
          btn("Marquer comme traité", "mini", async () => {
            r.status = "reviewed";
            renderTeacherStudents();
            render();
            await saveData(`Mark copy request reviewed for ${s.id}`);
          })
        );
        row.append(info, acts);
        reqList.append(row);
      }
    });
  });

  if ($("#errCount")) $("#errCount").textContent = errCount;
  if (!errCount) errList.append(el("p", "empty", "Aucun signalement d'erreur en attente."));

  if ($("#reqCount")) $("#reqCount").textContent = reqCount;
  if (!reqCount) reqList.append(el("p", "empty", "Aucune demande de copie en attente."));

  if ($("#stuCount")) $("#stuCount").textContent = STUDENTS.length;
  if (!STUDENTS.length) { list.append(el("p", "empty", "Aucun étudiant enregistré.")); return; }
  STUDENTS.forEach((s, si) => {
    (s.records || []).forEach((r, ri) => {
      const row = el("div", "stu-admin-row");
      const info = el("div");
      info.innerHTML = `<strong>${s.id}</strong> — ${s.name} (${s.group || "-"}) | <em>${r.module}</em> : TD=${r.td||"-"}, Test=${r.test||"-"}, Exam=${r.exam||"-"}, Moy=${r.avg||"-"} ` +
        (r.copyFile ? `<span class="badge-ok">Copie jointe</span>` : "") +
        (r.status === "requested" ? ` <span class="badge-req">Demande copie</span>` : "") +
        (r.errorStatus === "reported" ? ` <span class="badge-req">Erreur signalée</span>` : "");
      const acts = el("div", "acts");
      acts.append(
        btn("Modifier / Joindre copie", "mini", () => {
          $("#gId").value = s.id; $("#gName").value = s.name; $("#gGroup").value = s.group || "";
          $("#gMod").value = r.module; $("#gTd").value = r.td || ""; $("#gTest").value = r.test || "";
          $("#gExam").value = r.exam || ""; $("#gAvg").value = r.avg || ""; $("#gNote").value = r.teacherReply || r.note || "";
          $("#gId").scrollIntoView({ behavior: "smooth" });
        }),
        btn("Supprimer", "mini danger", async () => {
          if (!confirm("Supprimer cette ligne ?")) return;
          s.records.splice(ri, 1);
          if (!s.records.length) STUDENTS.splice(si, 1);
          renderTeacherStudents();
          render();
          await saveData("Remove student grade");
        })
      );
      row.append(info, acts);
      list.append(row);
    });
  });
}

$("#manageGrades").onclick = () => {
  $("#gradeForm").reset();
  $("#gradeErr").textContent = "";
  $("#xlsErr").textContent = "";
  if (MODULES.length && !$("#xlsMod").value) $("#xlsMod").value = MODULES[0].title.fr || "";
  if (MODULES.length && !$("#gMod").value) $("#gMod").value = MODULES[0].title.fr || "";
  renderTeacherStudents();
  $("#gradeDlg").showModal();
};

$("#gradeForm").onsubmit = async e => {
  e.preventDefault();
  const id = normalizeId($("#gId").value);
  const name = $("#gName").value.trim();
  const group = $("#gGroup").value.trim();
  const mod = $("#gMod").value.trim();
  const file = $("#gCopyFile").files[0];

  $("#gradeErr").textContent = "Enregistrement en cours…";
  try {
    let copyPath = "";
    if (file) {
      const fname = `copy_${safeName(id)}_${Date.now().toString(36)}_${safeName(file.name)}`;
      await putFile("copies/" + fname, await fileB64(file), "Upload copy " + fname);
      copyPath = "copies/" + fname;
    }

    let stu = STUDENTS.find(s => String(s.id).trim().toLowerCase() === id.toLowerCase());
    if (!stu) {
      stu = { id, name, group, records: [] };
      STUDENTS.push(stu);
    } else {
      stu.name = name;
      stu.group = group;
    }

    let rec = stu.records.find(r => r.module.toLowerCase() === mod.toLowerCase());
    if (!rec) {
      rec = { module: mod };
      stu.records.push(rec);
    }
    rec.td = $("#gTd").value.trim();
    rec.test = $("#gTest").value.trim();
    rec.exam = $("#gExam").value.trim();
    rec.avg = $("#gAvg").value.trim();
    const replyVal = $("#gNote").value.trim();
    rec.note = replyVal;
    if (replyVal) rec.teacherReply = replyVal;
    if (copyPath) {
      rec.copyFile = copyPath;
      rec.status = "uploaded";
    } else if (rec.status === "requested") {
      rec.status = "reviewed";
    }
    if (rec.errorStatus === "reported") {
      rec.errorStatus = "resolved";
    }

    $("#gradeForm").reset();
    $("#gradeErr").textContent = "";
    renderTeacherStudents();
    render();
    await saveData(`Update grades & reply for ${id}`);
  } catch (err) {
    $("#gradeErr").textContent = "Échec : " + err.message;
  }
};

/* ===== 7. Events ===== */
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

function openChap(mi) {
  curM = mi;
  $("#chapForm").reset();
  $("#chapErr").textContent = "";
  $("#chapModTarget").textContent = "Module : " + (MODULES[mi].title.fr || "");
  $("#chapDlg").showModal();
}
$("#chapForm").onsubmit = async e => {
  e.preventDefault();
  const name = $("#cName").value.trim();
  if (!name) return;
  const newIdx = MODULES[curM].chapters.length;
  MODULES[curM].chapters.push({ title: { fr: name, ar: name, en: name }, items: [] });
  OPEN.add(`m${curM}c${newIdx}`);
  $("#chapDlg").close();
  render();
  await saveData("Add chapter");
};

$("#dType").innerHTML = TYPES.map(ty => `<option value="${ty}">${T.fr[ty]}</option>`).join("");
function openDoc(mi, ci, preselectedType = "cours") {
  curM = mi;
  curC = ci;
  $("#docForm").reset();
  $("#docErr").textContent = "";
  $("#dType").value = preselectedType;
  const modName = MODULES[mi].title.fr || "";
  const chapName = MODULES[mi].chapters[ci].title.fr || "";
  $("#docChapTarget").textContent = `Destination : ${modName} → ${chapName}`;
  $("#docDlg").showModal();
}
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
    OPEN.add(`m${curM}c${curC}`);
    $("#docDlg").close();
    render();
    await saveData("Add document");
  } catch(err) { $("#docErr").textContent = "Échec : " + err.message; }
};

/* ===== 8. Start ===== */
fetch("data.json?" + Date.now()).then(r => r.json()).then(d => {
  MODULES = (d.modules || []).map(m => ({ ...m, chapters: m.chapters || [] }));
  ANN = d.announcement || {};
  STUDENTS = d.students || [];
}).catch(() => { MODULES = []; STUDENTS = []; })
  .finally(async () => {
    if (store.get("token") && repo()) { try { const r = await gh(`/repos/${repo()}`); editing = !!(r.permissions && r.permissions.push); } catch(e){} }
    const hs = location.hash.slice(1); if (/^m\d+c\d+$/.test(hs)) OPEN.add(hs);
    render();
    const target = hs && document.getElementById(hs); if (target) target.scrollIntoView();
  });
