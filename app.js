/* ===== 1. Texts & Config ===== */
const CONFIG = {
  email: "hi.cheriet@gmail.com",
  branch: "main",
  repo: "hichemcher/teaching",
  requestApi: "https://snowy-feather-30f5.hicheriet.workers.dev/",
  supabaseUrl: "https://afjcosutkvjpoyhiskgc.supabase.co",
  supabaseKey: "sb_publishable_CAIFz_IeN1kZH5BIA8eRQw__jYNXYbO"
};

const sb = (typeof supabase !== "undefined" && CONFIG.supabaseUrl.startsWith("https://") && !CONFIG.supabaseUrl.includes("YOUR-PROJECT"))
  ? supabase.createClient(CONFIG.supabaseUrl, CONFIG.supabaseKey)
  : null;

const TYPES = ["cours","td","tp","test","exam","corr","resume","video"];
const T = {
  fr:{brand:"Dr. Hichem Cheriet",title:"Cours, TD, TP et Examens",
      subtitle:"ENS Relizane — Algorithmique et structures de données, Traitement du signal. Retrouvez chaque chapitre avec ses cours, TD, TP, tests, examens et corrigés.",
      cta:"Voir les chapitres",marksCta:"Espace Étudiants",school:"École Normale Supérieure de Relizane (ENS Relizane)",contact:"Contact",open:"Télécharger",link:"Ouvrir",
      none:"Aucun document dans ce chapitre.",nores:"Aucun résultat.",all:"Tout",nw:"Nouveau",search:"Rechercher un chapitre ou un document…",
      cours:"Cours",td:"TD",tp:"TP",test:"Tests / Interros",exam:"Examens",corr:"Corrigés",resume:"Fiches et résumés",video:"Vidéos et liens",
      k:{cours:"Cours",td:"TD",tp:"TP",test:"Test",exam:"Examen",corr:"Corrigé",resume:"Fiche",video:"Lien"},
      expand:"Tout ouvrir",collapse:"Tout fermer",copy:"Copier le lien du chapitre",prev:"Aperçu",avail:"Disponible le",
      marksTitle:"Espace Étudiants Sécurisé — Notes & Copies",
      marksSub:"Créez un compte avec votre matricule et confirmez votre adresse e-mail pour consulter vos notes, visualiser votre copie ou signaler une erreur.",
      tabLogin:"Se connecter",tabRegister:"Créer un compte étudiant",
      nomLabel:"Nom",prenomLabel:"Prénom",matriculeLabel:"Numéro d'inscription (Matricule)",anneeLabel:"Année d'étude",
      emailLabel:"Adresse e-mail",passLabel:"Mot de passe",
      loginBtn:"Connexion",registerBtn:"S'inscrire et recevoir l'e-mail de confirmation",stuLogout:"Déconnexion",
      regSuccess:"✓ Compte créé ! Un e-mail de confirmation vient d'être envoyé à votre boîte mail. Cliquez sur le lien reçu pour activer votre compte, puis connectez-vous.",
      emailNotConfirmed:"Veuillez d'abord confirmer votre adresse e-mail via le lien envoyé dans votre boîte de réception.",
      stuNotFound:"Aucune note enregistrée pour votre matricule pour le moment.",
      stuName:"Étudiant",stuGroup:"Groupe",colMod:"Module",colTd:"TD/20",colTest:"Test/12",colExam:"Examen/20",colAvg:"Moyenne/20",colCopy:"Copie & Révision",
      viewCopy:"Voir ma copie",reqCopy:"Demander ma copie",copyRequested:"Demande envoyée",copyClosed:"Demandes de copies fermées",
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
      cta:"عرض الفصول",marksCta:"فضاء الطلبة",school:"المدرسة العليا للأساتذة بغليزان",contact:"للتواصل",open:"تحميل",link:"فتح",
      none:"لا توجد وثائق في هذا الفصل.",nores:"لا توجد نتائج.",all:"الكل",nw:"جديد",search:"ابحث عن فصل أو وثيقة…",
      cours:"محاضرات",td:"أعمال موجهة",tp:"أعمال تطبيقية",test:"فروض / استجوابات",exam:"امتحانات",corr:"تصحيحات",resume:"ملخصات",video:"فيديوهات وروابط",
      k:{cours:"محاضرة",td:"أعمال موجهة",tp:"أعمال تطبيقية",test:"فرض",exam:"امتحان",corr:"تصحيح",resume:"ملخص",video:"رابط"},
      expand:"فتح الكل",collapse:"إغلاق الكل",copy:"نسخ رابط الفصل",prev:"معاينة",avail:"متاح بتاريخ",
      marksTitle:"فضاء الطلبة المحمي — النقاط وأوراق الإجابة",
      marksSub:"أنشئ حسابًا برقم تسجيلك وأكّد بريدك الإلكتروني للاطلاع على نقاطك، معاينة ورقة إجابتك، طلب الورقة أو التبليغ عن خطأ في التصحيح.",
      tabLogin:"تسجيل الدخول",tabRegister:"إنشاء حساب طالب جديد",
      nomLabel:"اللقب",prenomLabel:"الاسم",matriculeLabel:"رقم التسجيل",anneeLabel:"السنة الدراسية",
      emailLabel:"البريد الإلكتروني",passLabel:"كلمة السر",
      loginBtn:"دخول",registerBtn:"تسجيل",stuLogout:"تسجيل الخروج",
      regSuccess:"✓ تم إنشاء الحساب بنجاح! تم إرسال رسالة تأكيد إلى بريدك الإلكتروني. يرجى فتح بريدك والضغط على رابط التأكيد لتفعيل حسابك ثم تسجيل الدخول.",
      emailNotConfirmed:"يرجى تأكيد بريدك الإلكتروني أولاً عبر الرابط المرسل إليك.",
      stuNotFound:"لا توجد نقاط مسجلة برقم تسجيلك حالياً.",
      stuName:"الطالب(ة)",stuGroup:"الفوج",colMod:"المقياس",colTd:"أ.موجهة/20",colTest:"الاستجواب/12",colExam:"الامتحان/20",colAvg:"المعدل/20",colCopy:"ورقة الإجابة والمراجعة",
      viewCopy:"معاينة ورقتي",reqCopy:"طلب ورقتي",copyRequested:"تم إرسال طلب الورقة",copyClosed:"تم غلق طلبات معاينة الأوراق",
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
      cta:"Browse chapters",marksCta:"Student Space",school:"École Normale Supérieure of Relizane (ENS Relizane)",contact:"Contact",open:"Download",link:"Open",
      none:"No documents in this chapter.",nores:"No results.",all:"All",nw:"New",search:"Search a chapter or document…",
      cours:"Lectures",td:"Tutorials (TD)",tp:"Labs (TP)",test:"Tests / Quizzes",exam:"Exams",corr:"Solutions",resume:"Summaries",video:"Videos and links",
      k:{cours:"Lecture",td:"TD",tp:"Lab",test:"Test",exam:"Exam",corr:"Solution",resume:"Summary",video:"Link"},
      expand:"Expand all",collapse:"Collapse all",copy:"Copy chapter link",prev:"Preview",avail:"Available on",
      marksTitle:"Protected Student Space — Marks & Exam Copies",
      marksSub:"Register with your Student ID and confirm your email address to view your marks, inspect your scanned copy, or report a grading error.",
      tabLogin:"Sign in",tabRegister:"Create student account",
      nomLabel:"Last Name",prenomLabel:"First Name",matriculeLabel:"Student ID (Matricule)",anneeLabel:"Academic Year",
      emailLabel:"Email address",passLabel:"Password",
      loginBtn:"Sign in",registerBtn:"Register & Send Confirmation Email",stuLogout:"Sign out",
      regSuccess:"✓ Account created! A confirmation email has been sent to your inbox. Please click the verification link in your email, then sign in.",
      emailNotConfirmed:"Please confirm your email address first using the link sent to your inbox.",
      stuNotFound:"No marks recorded for your Student ID yet.",
      stuName:"Student",stuGroup:"Group",colMod:"Module",colTd:"TD/20",colTest:"Test/12",colExam:"Exam/20",colAvg:"Average/20",colCopy:"Exam Copy & Review",
      viewCopy:"View my copy",reqCopy:"Request my copy",copyRequested:"Copy requested",copyClosed:"Copy requests closed",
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
let lang = "fr", filter = "all", query = "", MODULES = [], STUDENTS = [], ANN = {}, ALLOW_COPY_REQ = true, editing = false, curM = 0, curC = 0;
let currentStudent = null, studentTickets = [], reqTarget = null, errTarget = null;
const OPEN = new Set();
try { lang = localStorage.getItem("lang") || "fr"; } catch(e){}
if (!T[lang]) lang = "fr";
const applyTheme = v => { document.documentElement.dataset.theme = v; };
let theme = "light";
try { theme = localStorage.getItem("theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"); } catch(e){}
applyTheme(theme);

/* ===== 3. GitHub API & Academic Auto-Translation ===== */
const repo = () => store.get("repo") || CONFIG.repo;
async function gh(path, opts = {}) {
  const r = await fetch("https://api.github.com" + path, {
    cache: "no-store",
    ...opts,
    headers: {
      Authorization: "Bearer " + store.get("token"),
      Accept: "application/vnd.github+json",
      "Content-Type": "application/json"
    }
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) {
    const err = new Error(j.message || ("Erreur " + r.status));
    err.status = r.status;
    throw err;
  }
  return j;
}

async function putFile(path, b64, message, retries = 2) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    let sha;
    try {
      sha = (await gh(`/repos/${repo()}/contents/${path}?ref=${CONFIG.branch}&_=${Date.now()}`)).sha;
    } catch (e) {}
    try {
      return await gh(`/repos/${repo()}/contents/${path}`, {
        method: "PUT",
        body: JSON.stringify({ message, content: b64, branch: CONFIG.branch, ...(sha ? { sha } : {}) })
      });
    } catch (err) {
      if ((err.status === 409 || /does not match/i.test(err.message)) && attempt < retries) {
        await new Promise(res => setTimeout(res, 600));
        continue;
      }
      throw err;
    }
  }
}

const utf8b64 = s => btoa(unescape(encodeURIComponent(s)));
const fileB64 = f => new Promise((ok, ko) => { const r = new FileReader(); r.onload = () => ok(r.result.split(",")[1]); r.onerror = ko; r.readAsDataURL(f); });
const safeName = n => n.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^\w.\-]+/g,"_");
const setStatus = m => { $("#status").textContent = m; };
async function saveData(msg) {
  setStatus("Enregistrement…");
  try {
    await putFile("data.json", utf8b64(JSON.stringify({ announcement: ANN, allowCopyRequests: ALLOW_COPY_REQ, modules: MODULES, students: STUDENTS }, null, 2)), msg);
    setStatus("Enregistré. GitHub Pages met le site à jour dans ~1 minute.");
  } catch(e) { setStatus("Échec : " + e.message); }
}

const ACAD_DICT = [
  { fr: "Algorithmique et structures de données", ar: "الخوارزميات وهياكل البيانات", en: "Algorithms and Data Structures" },
  { fr: "Traitement du signal", ar: "معالجة الإشارة", en: "Signal Processing" },
  { fr: "Architecture des ordinateurs", ar: "بنية الحاسوب", en: "Computer Architecture" },
  { fr: "Systèmes d'exploitation", ar: "أنظمة التشغيل", en: "Operating Systems" },
  { fr: "Bases de données", ar: "قواعد البيانات", en: "Databases" },
  { fr: "Réseaux informatiques", ar: "شبكات الحاسوب", en: "Computer Networks" },
  { fr: "Programmation orientée objet", ar: "البرمجة كائنية التوجه", en: "Object-Oriented Programming" },
  { fr: "Génie logiciel", ar: "هندسة البرمجيات", en: "Software Engineering" },
  { fr: "Intelligence artificielle", ar: "الذكاء الاصطناعي", en: "Artificial Intelligence" },
  { fr: "Analyse mathématique", ar: "التحليل الرياضي", en: "Mathematical Analysis" },
  { fr: "Algèbre linéaire", ar: "الجبر الخطي", en: "Linear Algebra" },
  { fr: "Probabilités et statistiques", ar: "الاحتمالات والإحصاء", en: "Probability and Statistics" },
  { fr: "Les pointeurs", ar: "المؤشرات", en: "Pointers" },
  { fr: "Les listes chaînées", ar: "القوائم المترابطة", en: "Linked Lists" },
  { fr: "Les piles et les files", ar: "المكدسات والأرتال", en: "Stacks and Queues" },
  { fr: "Les arbres binaires", ar: "الأشجار الثنائية", en: "Binary Trees" },
  { fr: "La récursivité", ar: "الاستدعاء الذاتي (التكرارية)", en: "Recursion" },
  { fr: "Les tableaux et matrices", ar: "المصفوفات والجداول", en: "Arrays and Matrices" },
  { fr: "Les enregistrements et fichiers", ar: "التسجيلات والملفات", en: "Records and Files" },
  { fr: "Complexité algorithmique", ar: "تعقيد الخوارزميات", en: "Algorithmic Complexity" },
  { fr: "Transformée de Fourier", ar: "تحويل فورييه", en: "Fourier Transform" },
  { fr: "Échantillonnage et quantification", ar: "أخذ العينات والتكميم", en: "Sampling and Quantization" },
  { fr: "Filtrage numérique", ar: "الترشيح الرقمي", en: "Digital Filtering" },
  { fr: "Corrigé type", ar: "التصحيح النموذجي", en: "Model Solution" },
  { fr: "Examen de rattrapage", ar: "امتحان استدراكي", en: "Make-up Exam" },
  { fr: "Examen final", ar: "الامتحان النهائي", en: "Final Exam" },
  { fr: "Interrogation écrite", ar: "استجواب كتابي", en: "Written Quiz" },
  { fr: "Série d'exercices", ar: "سلسلة تمارين", en: "Exercise Sheet" }
];

function detectLang(text) {
  if (/[\u0600-\u06FF]/.test(text)) return "ar";
  if (/\b(the|and|of|for|with|chapter|lecture|exam|lab|tutorial|pointers|trees|arrays|signal)\b/i.test(text)) return "en";
  return "fr";
}

function applyAcademicGlossary(text, srcLang, targetLang) {
  let out = text;
  for (const entry of ACAD_DICT) {
    const srcVal = entry[srcLang];
    const tgtVal = entry[targetLang];
    if (!srcVal || !tgtVal) continue;
    const escaped = srcVal.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const rx = new RegExp(escaped, "gi");
    if (rx.test(out)) out = out.replace(rx, tgtVal);
  }
  out = out
    .replace(/\bChapitre\s*(\d+)/gi, targetLang === "ar" ? "الفصل $1" : "Chapter $1")
    .replace(/الفصل\s*(\d+)/g, targetLang === "fr" ? "Chapitre $1" : "Chapter $1")
    .replace(/\bChapter\s*(\d+)/gi, targetLang === "ar" ? "الفصل $1" : "Chapitre $1")
    .replace(/\bSérie\s*TD\s*(\d+)/gi, targetLang === "ar" ? "سلسلة الأعمال الموجهة $1" : "TD Sheet $1")
    .replace(/\bFiche\s*TP\s*(\d+)/gi, targetLang === "ar" ? "بطاقة الأعمال التطبيقية $1" : "Lab Sheet $1");
  return out;
}

async function translateOne(text, srcLang, targetLang) {
  const clean = (text || "").trim();
  if (!clean) return "";
  if (srcLang === targetLang) return clean;

  const exact = ACAD_DICT.find(e => e[srcLang] && e[srcLang].toLowerCase() === clean.toLowerCase());
  if (exact && exact[targetLang]) return exact[targetLang];

  const pre = applyAcademicGlossary(clean, srcLang, targetLang);

  // 1) Try MyMemory API (reliable CORS support on GitHub Pages)
  try {
    const mmUrl = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(clean)}&langpair=${srcLang}|${targetLang}`;
    const res = await fetch(mmUrl);
    const data = await res.json();
    const tr = data && data.responseData && data.responseData.translatedText;
    if (tr && !/MYMEMORY WARNING/i.test(tr) && tr.toLowerCase() !== clean.toLowerCase()) {
      return applyAcademicGlossary(tr, srcLang, targetLang);
    }
  } catch (e) {}

  // 2) Fallback: Google GTX endpoint
  try {
    const gUrl = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${srcLang}&tl=${targetLang}&dt=t&q=${encodeURIComponent(clean)}`;
    const res = await fetch(gUrl);
    const data = await res.json();
    const tr = (data && data[0]) ? data[0].map(p => p[0]).join("") : "";
    if (tr) return applyAcademicGlossary(tr, srcLang, targetLang);
  } catch (e) {}

  return pre;
}

async function autoTranslate3(text) {
  const clean = (text || "").trim();
  if (!clean) return { fr: "", ar: "", en: "" };
  const src = detectLang(clean);
  const [fr, ar, en] = await Promise.all([
    translateOne(clean, src, "fr"),
    translateOne(clean, src, "ar"),
    translateOne(clean, src, "en")
  ]);
  return { fr: fr || clean, ar: ar || clean, en: en || clean };
}

/* ===== 4. Student Authentication (Registration + Email Confirmation + Login) ===== */
$("#tabLoginBtn").onclick = () => {
  $("#tabLoginBtn").setAttribute("aria-pressed", "true");
  $("#tabRegBtn").setAttribute("aria-pressed", "false");
  $("#stuLoginForm").hidden = false;
  $("#stuRegisterForm").hidden = true;
};
$("#tabRegBtn").onclick = () => {
  $("#tabLoginBtn").setAttribute("aria-pressed", "false");
  $("#tabRegBtn").setAttribute("aria-pressed", "true");
  $("#stuLoginForm").hidden = true;
  $("#stuRegisterForm").hidden = false;
};

$("#stuRegisterForm").onsubmit = async e => {
  e.preventDefault();
  const t = T[lang];
  if (!sb) { $("#stuRegMsg").textContent = "Configurez CONFIG.supabaseUrl et CONFIG.supabaseKey."; return; }
  const nom = $("#regNom").value.trim().toUpperCase();
  const prenom = $("#regPrenom").value.trim();
  const matricule = normalizeId($("#regMatricule").value);
  const annee = $("#regAnnee").value;
  const email = $("#regEmail").value.trim();
  const password = $("#regPass").value;

  $("#stuRegMsg").style.color = "var(--teal)";
  $("#stuRegMsg").textContent = t.reqSending;

  const { data, error } = await sb.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: window.location.origin + window.location.pathname,
      data: { nom, prenom, matricule, annee }
    }
  });

  if (error) {
    $("#stuRegMsg").style.color = "#b3261e";
    $("#stuRegMsg").textContent = error.message;
    return;
  }

  if (data.user) {
    await sb.from("student_profiles").upsert({
      user_id: data.user.id,
      matricule,
      nom,
      prenom,
      annee,
      email
    });
  }

  $("#stuRegisterForm").reset();
  $("#stuRegMsg").style.color = "var(--teal)";
  $("#stuRegMsg").textContent = t.regSuccess;
};

$("#stuLoginForm").onsubmit = async e => {
  e.preventDefault();
  const t = T[lang];
  if (!sb) { $("#stuLoginMsg").textContent = "Configurez CONFIG.supabaseUrl et CONFIG.supabaseKey."; return; }
  const email = $("#loginEmail").value.trim();
  const password = $("#loginPass").value;

  $("#stuLoginMsg").textContent = t.reqSending;
  const { data, error } = await sb.auth.signInWithPassword({ email, password });
  if (error) {
    $("#stuLoginMsg").textContent = error.message.includes("Email not confirmed") ? t.emailNotConfirmed : error.message;
    return;
  }
  $("#stuLoginForm").reset();
  $("#stuLoginMsg").textContent = "";
  await loadStudentSession(data.user);
};

$("#stuLogoutBtn").onclick = async () => {
  if (sb) await sb.auth.signOut();
  currentStudent = null;
  studentTickets = [];
  render();
};

async function loadStudentSession(user) {
  if (!user || !sb) { currentStudent = null; return; }
  const meta = user.user_metadata || {};
  let { data: prof } = await sb.from("student_profiles").select("*").eq("user_id", user.id).maybeSingle();
  if (!prof && meta.matricule) {
    const newProf = {
      user_id: user.id,
      matricule: meta.matricule,
      nom: meta.nom || "",
      prenom: meta.prenom || "",
      annee: meta.annee || "",
      email: user.email
    };
    await sb.from("student_profiles").upsert(newProf);
    prof = newProf;
  }
  currentStudent = {
    userId: user.id,
    email: user.email,
    matricule: (prof && prof.matricule) || meta.matricule || "",
    nom: (prof && prof.nom) || meta.nom || "",
    prenom: (prof && prof.prenom) || meta.prenom || "",
    annee: (prof && prof.annee) || meta.annee || ""
  };
  const { data: tickets } = await sb.from("student_tickets").select("*").eq("user_id", user.id).order("created_at", { ascending: false });
  studentTickets = tickets || [];
  render();
}

/* ===== 5. Render ===== */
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
        btn("+ Ajouter un chapitre", "mini add-cat", () => openChap(mi)),
        btn("🌐 FR/AR/EN", "mini", async () => {
          const fr = prompt("Titre du module (Français) :", m.title.fr || ""); if (fr == null) return;
          const ar = prompt("عنوان المقياس (العربية) :", m.title.ar || fr); if (ar == null) return;
          const en = prompt("Module title (English) :", m.title.en || fr); if (en == null) return;
          m.title = { fr: fr.trim(), ar: ar.trim(), en: en.trim() };
          render();
          await saveData("Edit module translations");
        }),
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
          const newName = prompt("Nouveau nom du chapitre (FR / AR / EN) :", ch.title[lang] || ch.title.fr || "");
          if (!newName || !newName.trim()) return;
          setStatus("Traduction automatique en cours…");
          ch.title = await autoTranslate3(newName);
          render();
          await saveData("Rename chapter");
        }),
        btn("🌐 FR/AR/EN", "mini", async () => {
          const fr = prompt("Chapitre (Français) :", ch.title.fr || ""); if (fr == null) return;
          const ar = prompt("الفصل (العربية) :", ch.title.ar || fr); if (ar == null) return;
          const en = prompt("Chapter (English) :", ch.title.en || fr); if (en == null) return;
          ch.title = { fr: fr.trim(), ar: ar.trim(), en: en.trim() };
          render();
          await saveData("Edit chapter translations");
        }),
        btn("Supprimer le chapitre", "mini danger", async () => { if (confirm("Supprimer ce chapitre et ses documents ?")) { m.chapters.splice(ci, 1); render(); await saveData("Remove chapter"); } }));
      body.append(foot);
      box.append(hb, body); sec.append(box);
    });
    if (!shown) { if (filter !== "all" || q) return; sec.append(el("p", "empty", t.none)); }
    root.append(sec);
  });
  if (!root.children.length) root.append(el("p", "empty", t.nores));

  renderAuthenticatedStudentArea();
}

/* ===== 6. Authenticated Student Card, Copy Request & Error Report ===== */
function renderAuthenticatedStudentArea() {
  const t = T[lang];
  const authBox = $("#stuAuthBox");
  const authBar = $("#stuAuthBar");
  const res = $("#studentResult");
  res.innerHTML = "";

  if (!currentStudent) {
    authBox.hidden = false;
    authBar.hidden = true;
    return;
  }

  authBox.hidden = true;
  authBar.hidden = false;
  $("#stuLoggedBadge").textContent = `✓ ${currentStudent.nom} ${currentStudent.prenom} (${currentStudent.matricule} • ${currentStudent.annee})`;

  const cleanId = currentStudent.matricule.trim().toLowerCase();
  const stu = STUDENTS.find(s => String(s.id).trim().toLowerCase() === cleanId);

  if (!stu) {
    res.append(el("p", "empty", t.stuNotFound));
    return;
  }

  const card = el("div", "stu-card");
  const head = el("div", "stu-header");
  head.append(
    el("strong", null, `${t.stuName} : ${currentStudent.nom} ${currentStudent.prenom} (${stu.id})`),
    el("span", "chip", `${currentStudent.annee}${stu.group ? " • " + t.stuGroup + " " + stu.group : ""}`)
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
    const modTickets = studentTickets.filter(tk => tk.module.toLowerCase() === rec.module.toLowerCase());
    const reqTicket = modTickets.find(tk => tk.ticket_type === "copy_request");
    const errTicket = modTickets.find(tk => tk.ticket_type === "error_report");
    const wrap = el("div", "acts");

    if (rec.copyFile) {
      if (/\.pdf$/i.test(rec.copyFile)) {
        wrap.append(btn(t.viewCopy, "mini add-cat", () => { $("#pvFrame").src = rec.copyFile; $("#pvDlg").showModal(); }));
      }
      const a = el("a", "mini", t.open);
      a.href = rec.copyFile; a.target = "_blank"; a.rel = "noopener";
      wrap.append(a);

      if (errTicket) {
        if (errTicket.status === "resolved" || errTicket.teacher_reply) {
          const doneBtn = btn("✓ " + t.errReported, "mini", () => {});
          doneBtn.disabled = true;
          doneBtn.style.opacity = "0.6";
          doneBtn.style.cursor = "not-allowed";
          wrap.append(doneBtn);
        } else {
          wrap.append(el("span", "badge-req", "⏳ " + t.errReported));
        }
      } else {
        wrap.append(btn(t.reportErrBtn, "mini danger", () => {
          errTarget = { stu, rec, ri };
          $("#errReportInfo").textContent = `${currentStudent.nom} ${currentStudent.prenom} (${stu.id}) — ${rec.module}`;
          $("#errLocInput").value = "";
          $("#errMsgInput").value = "";
          $("#errReportStatus").textContent = "";
          $("#errReportDlg").showModal();
        }));
      }

    } else if (reqTicket && reqTicket.status === "pending") {
      wrap.append(el("span", "badge-req", "✓ " + t.copyRequested));
    } else if (!ALLOW_COPY_REQ) {
      const closedBtn = btn("🔒 " + t.copyClosed, "mini", () => {});
      closedBtn.disabled = true;
      closedBtn.style.opacity = "0.55";
      closedBtn.style.cursor = "not-allowed";
      wrap.append(closedBtn);
    } else {
      wrap.append(btn(t.reqCopy, "mini", () => {
        reqTarget = { stu, rec, ri };
        $("#reqCopyInfo").textContent = `${currentStudent.nom} ${currentStudent.prenom} (${stu.id}) — ${rec.module}`;
        $("#reqMsgInput").value = "";
        $("#reqErr").textContent = "";
        $("#reqCopyDlg").showModal();
      }));
    }
    tdCopy.append(wrap);

    const replyText = (errTicket && errTicket.teacher_reply) || (reqTicket && reqTicket.teacher_reply) || rec.teacherReply || rec.note;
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

$("#reqCopyForm").onsubmit = async e => {
  e.preventDefault();
  if (!ALLOW_COPY_REQ) {
    $("#reqErr").textContent = T[lang].copyClosed;
    return;
  }
  if (!reqTarget || !currentStudent || !sb) return;
  const t = T[lang];
  const { stu, rec } = reqTarget;
  const msg = $("#reqMsgInput").value.trim();

  $("#reqErr").textContent = t.reqSending;
  const { data, error } = await sb.from("student_tickets").insert({
    user_id: currentStudent.userId,
    matricule: stu.id,
    full_name: `${currentStudent.nom} ${currentStudent.prenom}`,
    annee: currentStudent.annee,
    email: currentStudent.email,
    module: rec.module,
    ticket_type: "copy_request",
    message: msg
  }).select().single();

  if (error) {
    $("#reqErr").textContent = error.message;
    return;
  }
  if (data) studentTickets.unshift(data);
  $("#reqCopyDlg").close();
  renderAuthenticatedStudentArea();
};

$("#errReportForm").onsubmit = async e => {
  e.preventDefault();
  if (!errTarget || !currentStudent || !sb) return;
  const t = T[lang];
  const { stu, rec } = errTarget;
  const loc = $("#errLocInput").value.trim();
  const msg = $("#errMsgInput").value.trim();

  $("#errReportStatus").textContent = t.reqSending;
  const { data, error } = await sb.from("student_tickets").insert({
    user_id: currentStudent.userId,
    matricule: stu.id,
    full_name: `${currentStudent.nom} ${currentStudent.prenom}`,
    annee: currentStudent.annee,
    email: currentStudent.email,
    module: rec.module,
    ticket_type: "error_report",
    error_location: loc,
    message: msg
  }).select().single();

  if (error) {
    $("#errReportStatus").textContent = error.message;
    return;
  }
  if (data) studentTickets.unshift(data);
  $("#errReportDlg").close();
  renderAuthenticatedStudentArea();
};

/* ===== 7. Teacher Excel Upload, Ticket Inbox & Student Grades Management ===== */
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
    $("#xlsErr").textContent = "Bibliothèque Excel non chargée.";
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
    await renderTeacherStudents();
    await saveData(`Import ${imported.length} student grades from Excel (${mod})`);
    $("#xlsErr").textContent = `✓ ${imported.length} étudiants importés et publiés !`;
  } catch (err) {
    $("#xlsErr").textContent = "Erreur d'importation : " + err.message;
  }
};

async function renderTeacherStudents() {
  const errList = $("#teacherErrorsList");
  const reqList = $("#teacherRequestsList");
  const list = $("#teacherStudentsList");
  errList.innerHTML = "";
  reqList.innerHTML = "";
  list.innerHTML = "";

  // Bouton de contrôle global pour activer / désactiver l'envoi des demandes de copies
  const existingToggle = document.getElementById("copyReqToggleBar");
  if (existingToggle) existingToggle.remove();
  const toggleBar = el("div");
  toggleBar.id = "copyReqToggleBar";
  toggleBar.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:.75rem;flex-wrap:wrap;padding:.65rem .9rem;margin-bottom:1rem;border-radius:8px;border:1px solid var(--border, #cbd5e1);background:var(--card, #f8fafc);";
  const toggleTxt = el("span");
  toggleTxt.innerHTML = ALLOW_COPY_REQ
    ? "🟢 <strong>Demandes de copies activées</strong> <small>(les étudiants peuvent demander leurs copies)</small>"
    : "🔴 <strong>Demandes de copies désactivées</strong> <small>(bouton fermé côté étudiant)</small>";
  const toggleBtn = btn(
    ALLOW_COPY_REQ ? "Désactiver les demandes" : "Activer les demandes",
    ALLOW_COPY_REQ ? "mini danger" : "mini add-cat",
    async () => {
      toggleBtn.disabled = true;
      ALLOW_COPY_REQ = !ALLOW_COPY_REQ;
      render();
      await renderTeacherStudents();
      await saveData(ALLOW_COPY_REQ ? "Enable copy requests" : "Disable copy requests");
    }
  );
  toggleBar.append(toggleTxt, toggleBtn);
  errList.parentNode.insertBefore(toggleBar, errList);

  let tickets = [];
  if (sb) {
    const { data, error } = await sb
      .from("student_tickets")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) {
      reqList.append(el("p", "empty", "Erreur Supabase : " + error.message));
    } else if (data) {
      tickets = data;
    }
  }

  const errors = tickets.filter(t => t.ticket_type === "error_report" && t.status !== "resolved");
  const requests = tickets.filter(t => t.ticket_type === "copy_request" && t.status !== "resolved");

  if ($("#errCount")) $("#errCount").textContent = errors.length;
  if (!errors.length) {
    errList.append(el("p", "empty", "Aucun signalement d'erreur en attente."));
  } else {
    errors.forEach(tk => {
      const row = el("div", "stu-admin-row");
      const stu = STUDENTS.find(s => String(s.id).trim().toLowerCase() === String(tk.matricule).trim().toLowerCase());
      const rec = stu && (stu.records || []).find(r => r.module.toLowerCase() === tk.module.toLowerCase());

      const info = el("div");
      info.innerHTML = `<strong>${tk.matricule}</strong> — ${tk.full_name || ""} (${tk.annee || ""}) | <em>${tk.module}</em>` +
        (rec ? ` <small>(TD=${rec.td||"-"}, Test=${rec.test||"-"}, Exam=${rec.exam||"-"}, Moy=${rec.avg||"-"})</small>` : "") +
        `<br><small>Lieu : ${tk.error_location || "-"} | Message : ${tk.message || "-"}</small>`;

      const acts = el("div", "acts");

      if (rec && rec.copyFile) {
        acts.append(
          btn("📄 Voir la copie", "mini add-cat", () => {
            if (/\.pdf$/i.test(rec.copyFile)) {
              $("#pvFrame").src = rec.copyFile;
              $("#pvDlg").showModal();
            } else {
              window.open(rec.copyFile, "_blank", "noopener");
            }
          })
        );
      }

      if (stu && rec) {
        acts.append(
          btn("✏️ Modifier note", "mini", () => {
            $("#gId").value = stu.id;
            $("#gName").value = stu.name;
            $("#gGroup").value = stu.group || "";
            $("#gMod").value = rec.module;
            $("#gTd").value = rec.td || "";
            $("#gTest").value = rec.test || "";
            $("#gExam").value = rec.exam || "";
            $("#gAvg").value = rec.avg || "";
            $("#gNote").value = rec.teacherReply || rec.note || "";
            $("#gId").scrollIntoView({ behavior: "smooth" });
          })
        );
      }

      acts.append(
        btn("Répondre / Traiter", "mini", () => {
          if (row.querySelector(".inline-reply-box")) return;
          const box = el("div", "inline-reply-box");
          box.style.cssText = "display:flex;gap:.4rem;margin-top:.5rem;width:100%;flex-wrap:wrap;";
          const inp = el("input");
          inp.type = "text";
          inp.placeholder = "Écrivez votre réponse à l'étudiant…";
          inp.value = tk.teacher_reply || "";
          inp.style.cssText = "flex:1;min-width:200px;padding:.35rem .5rem;border:1px solid #ccc;border-radius:6px;";
          const sendBtn = btn("Envoyer", "mini add-cat", async () => {
            if (!sb) return;
            sendBtn.disabled = true;
            sendBtn.textContent = "…";
            const { error } = await sb.from("student_tickets").update({
              teacher_reply: inp.value.trim(),
              status: "resolved"
            }).eq("id", tk.id);
            if (error) {
              alert("Erreur Supabase : " + error.message);
              sendBtn.disabled = false;
              sendBtn.textContent = "Envoyer";
              return;
            }
            await renderTeacherStudents();
          });
          box.append(inp, sendBtn);
          row.append(box);
          inp.focus();
        })
      );

      row.append(info, acts);
      errList.append(row);
    });
  }

  if ($("#reqCount")) $("#reqCount").textContent = requests.length;
  if (!requests.length) {
    reqList.append(el("p", "empty", "Aucune demande de copie en attente."));
  } else {
    requests.forEach(tk => {
      const row = el("div", "stu-admin-row");
      const info = el("div");
      info.innerHTML = `<strong>${tk.matricule}</strong> — ${tk.full_name || ""} (${tk.annee || ""}) | <em>${tk.module}</em>` +
        (tk.message ? `<br><small>Note : ${tk.message}</small>` : "");
      const acts = el("div", "acts");
      acts.append(
        btn("Joindre la copie", "mini add-cat", () => {
          const stu = STUDENTS.find(s => String(s.id).trim().toLowerCase() === String(tk.matricule).trim().toLowerCase());
          $("#gId").value = tk.matricule;
          $("#gName").value = (stu && stu.name) || tk.full_name || "";
          $("#gGroup").value = (stu && stu.group) || "";
          $("#gMod").value = tk.module;
          if (stu) {
            const rec = (stu.records || []).find(r => r.module.toLowerCase() === tk.module.toLowerCase());
            if (rec) {
              $("#gTd").value = rec.td || "";
              $("#gTest").value = rec.test || "";
              $("#gExam").value = rec.exam || "";
              $("#gAvg").value = rec.avg || "";
            }
          }
          $("#gId").scrollIntoView({ behavior: "smooth" });
        }),
        btn("Marquer traité", "mini", async () => {
          if (sb) {
            await sb.from("student_tickets").update({ status: "resolved" }).eq("id", tk.id);
          }
          await renderTeacherStudents();
        })
      );
      row.append(info, acts);
      reqList.append(row);
    });
  }

  if ($("#stuCount")) $("#stuCount").textContent = STUDENTS.length;
  if (!STUDENTS.length) { list.append(el("p", "empty", "Aucun étudiant enregistré.")); return; }
  STUDENTS.forEach((s, si) => {
    (s.records || []).forEach((r, ri) => {
      const row = el("div", "stu-admin-row");
      const info = el("div");
      info.innerHTML = `<strong>${s.id}</strong> — ${s.name} (${s.group || "-"}) | <em>${r.module}</em> : TD=${r.td||"-"}, Test=${r.test||"-"}, Exam=${r.exam||"-"}, Moy=${r.avg||"-"} ` +
        (r.copyFile ? `<span class="badge-ok">Copie jointe</span>` : "");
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
          await renderTeacherStudents();
          render();
          await saveData("Remove student grade");
        })
      );
      row.append(info, acts);
      list.append(row);
    });
  });
}

$("#manageGrades").onclick = async () => {
  $("#gradeForm").reset();
  $("#gradeErr").textContent = "";
  $("#xlsErr").textContent = "";
  if (MODULES.length && !$("#xlsMod").value) $("#xlsMod").value = MODULES[0].title.fr || "";
  if (MODULES.length && !$("#gMod").value) $("#gMod").value = MODULES[0].title.fr || "";
  $("#gradeDlg").showModal();
  await renderTeacherStudents();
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
      if (sb) {
        await sb.from("student_tickets")
          .update({ status: "resolved", teacher_reply: replyVal || "Copie scannée disponible." })
          .eq("matricule", id)
          .eq("module", mod)
          .eq("ticket_type", "copy_request");
      }
    }

    $("#gradeForm").reset();
    $("#gradeErr").textContent = "";
    await renderTeacherStudents();
    render();
    await saveData(`Update grades & reply for ${id}`);
  } catch (err) {
    $("#gradeErr").textContent = "Échec : " + err.message;
  }
};

/* ===== 8. Events ===== */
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
    editing = true; $("#loginDlg").close(); setStatus("Mode édition activé");
    render();
  } catch(err) { store.del("token"); $("#loginErr").textContent = "Connexion refusée : " + err.message; }
};
$("#logout").onclick = () => { store.del("token"); editing = false; render(); };

$("#addModule").onclick = async () => {
  const raw = prompt("Nom du module (en français, arabe ou anglais) :");
  if (!raw || !raw.trim()) return;
  setStatus("Traduction automatique du module…");
  const ti = await autoTranslate3(raw);
  MODULES.push({ title: ti, chapters: [] });
  render();
  await saveData("Add module");
};

$("#editAnn").onclick = async () => {
  const raw = prompt("Annonce (FR / AR / EN — laisser vide pour supprimer) :", ANN[lang] || ANN.fr || "");
  if (raw == null) return;
  if (!raw.trim()) {
    ANN = {};
  } else {
    setStatus("Traduction automatique de l'annonce…");
    ANN = await autoTranslate3(raw);
  }
  render();
  await saveData("Update announcement");
};

function openChap(mi) {
  curM = mi;
  $("#chapForm").reset();
  $("#chapErr").textContent = "";
  $("#chapModTarget").textContent = "Module : " + (MODULES[mi].title[lang] || MODULES[mi].title.fr || "");
  $("#chapDlg").showModal();
}
$("#chapForm").onsubmit = async e => {
  e.preventDefault();
  const name = $("#cName").value.trim();
  if (!name) return;
  $("#chapErr").textContent = "Traduction automatique en cours…";
  const title3 = await autoTranslate3(name);
  const newIdx = MODULES[curM].chapters.length;
  MODULES[curM].chapters.push({ title: title3, items: [] });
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
  const modName = MODULES[mi].title[lang] || MODULES[mi].title.fr || "";
  const chapName = MODULES[mi].chapters[ci].title[lang] || MODULES[mi].chapters[ci].title.fr || "";
  $("#docChapTarget").textContent = `Destination : ${modName} → ${chapName}`;
  $("#docDlg").showModal();
}

$("#dFr").addEventListener("blur", async () => {
  const raw = $("#dFr").value.trim();
  if (!raw) return;
  if ($("#dAr").value.trim() && $("#dEn").value.trim()) return;
  $("#docErr").textContent = "Traduction automatique…";
  const tr = await autoTranslate3(raw);
  $("#dFr").value = tr.fr;
  if (!$("#dAr").value.trim()) $("#dAr").value = tr.ar;
  if (!$("#dEn").value.trim()) $("#dEn").value = tr.en;
  $("#docErr").textContent = "";
});

$("#docForm").onsubmit = async e => {
  e.preventDefault();
  const f = $("#dFile").files[0], url = $("#dUrl").value.trim(), rawTitle = $("#dFr").value.trim();
  if (!f && !/^https?:\/\//.test(url)) { $("#docErr").textContent = "Choisissez un fichier ou entrez un lien (https://…)."; return; }
  $("#docErr").textContent = "Traduction et envoi en cours…";
  try {
    let path = url;
    if (f) { const name = Date.now().toString(36) + "-" + safeName(f.name); await putFile("files/" + name, await fileB64(f), "Add " + name); path = "files/" + name; }
    const autoTitle = await autoTranslate3(rawTitle);
    const it = {
      type: $("#dType").value,
      file: path,
      date: new Date().toISOString().slice(0, 10),
      title: {
        fr: autoTitle.fr,
        ar: $("#dAr").value.trim() || autoTitle.ar,
        en: $("#dEn").value.trim() || autoTitle.en
      }
    };
    if ($("#dAvail").value) it.available = $("#dAvail").value;
    MODULES[curM].chapters[curC].items.push(it);
    OPEN.add(`m${curM}c${curC}`);
    $("#docDlg").close();
    render();
    await saveData("Add document");
  } catch(err) { $("#docErr").textContent = "Échec : " + err.message; }
};

/* ===== 9. Start ===== */
fetch("data.json?" + Date.now()).then(r => r.json()).then(d => {
  MODULES = (d.modules || []).map(m => ({ ...m, chapters: m.chapters || [] }));
  ANN = d.announcement || {};
  ALLOW_COPY_REQ = d.allowCopyRequests !== false;
  STUDENTS = d.students || [];
}).catch(() => { MODULES = []; STUDENTS = []; })
  .finally(async () => {
    if (store.get("token") && repo()) {
      try {
        const r = await gh(`/repos/${repo()}`);
        editing = !!(r.permissions && r.permissions.push);
      } catch(e){}
    }
    if (sb) {
      const { data } = await sb.auth.getSession();
      if (data && data.session && data.session.user) {
        await loadStudentSession(data.session.user);
      }
    }
    const hs = location.hash.slice(1); if (/^m\d+c\d+$/.test(hs)) OPEN.add(hs);
    render();
    const target = hs && document.getElementById(hs); if (target) target.scrollIntoView();
  });
