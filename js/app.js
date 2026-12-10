/* Logique du site — pas besoin de modifier ce fichier. Tout le contenu est dans contenu.js */
{
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

/* Textes fixes de l'interface, dans les 3 langues */
const UI = {
  fr:{navGallery:"Coulisses",galTitle:"Dans les coulisses",galLead:"Studio, tournages et moments hors caméra.",navTalents:"Talents",navContact:"Contact",navSocial:"Réseaux",onAir:"EN STUDIO",talentsTitle:"Choisis un talent",
    talentsLead:"Clique sur un talent pour découvrir mes travaux : écoute, regarde, sans quitter le site.",see:"Voir les travaux",
    all:"Tout",none:"Bientôt de nouveaux travaux ici.",contactTitle:"Travaillons ensemble",
    contactLead:"Quatre étapes rapides : ton message arrive directement chez moi, sur l'appli que tu préfères.",
    step1:"Le service",step2:"Ton projet",step3:"Ton message",step4:"Envoyer via",prodPh:"Nom du produit ou de la marque (facultatif)",
    namePh:"Ton nom",msgPh:"Décris ton projet : durée, délai, budget…",socialTitle:"Retrouve-moi sur les réseaux",socialLead:"Mes derniers contenus, chaque semaine.",
    needSvc:"Choisis d'abord un service (étape 1).",needMsg:"Écris un petit message (étape 3).",call:"Appel direct",
    copied:"Message copié : colle-le dans Telegram.",opened:"La conversation s'ouvre…",
    hello:"Bonjour, je vous contacte depuis votre site.",lSvc:"Service",lProd:"Projet",lName:"Nom",close:"Fermer"},
  ar:{navGallery:"الكواليس",galTitle:"خلف الكواليس",galLead:"الاستوديو، التصوير، ولحظات خارج الكاميرا.",navTalents:"المواهب",navContact:"تواصل",navSocial:"الشبكات",onAir:"في الاستوديو",talentsTitle:"اختر موهبة",
    talentsLead:"اضغط على موهبة لاكتشاف أعمالي: استمع وشاهد دون مغادرة الموقع.",see:"عرض الأعمال",
    all:"الكل",none:"أعمال جديدة قريبًا هنا.",contactTitle:"لنعمل معًا",
    contactLead:"أربع خطوات سريعة: تصلني رسالتك مباشرة على التطبيق الذي تفضّله.",
    step1:"الخدمة",step2:"مشروعك",step3:"رسالتك",step4:"أرسل عبر",prodPh:"اسم المنتج أو العلامة (اختياري)",
    namePh:"اسمك",msgPh:"صف مشروعك: المدة، الموعد، الميزانية…",socialTitle:"تابعني على الشبكات",socialLead:"آخر محتوياتي، كل أسبوع.",
    needSvc:"اختر الخدمة أولًا (الخطوة 1).",needMsg:"اكتب رسالة قصيرة (الخطوة 3).",call:"اتصال مباشر",
    copied:"تم نسخ الرسالة: الصقها في تيليغرام.",opened:"جارٍ فتح المحادثة…",
    hello:"مرحبًا، أتواصل معك من موقعك.",lSvc:"الخدمة",lProd:"المشروع",lName:"الاسم",close:"إغلاق"},
  en:{navGallery:"Behind the scenes",galTitle:"Behind the scenes",galLead:"Studio, shoots and off-camera moments.",navTalents:"Talents",navContact:"Contact",navSocial:"Social",onAir:"ON AIR",talentsTitle:"Pick a talent",
    talentsLead:"Click a talent to explore my work: listen and watch without leaving the site.",see:"See the work",
    all:"All",none:"New work coming soon.",contactTitle:"Let's work together",
    contactLead:"Four quick steps: your message reaches me directly, on the app you prefer.",
    step1:"The service",step2:"Your project",step3:"Your message",step4:"Send via",prodPh:"Product or brand name (optional)",
    namePh:"Your name",msgPh:"Describe your project: length, deadline, budget…",socialTitle:"Find me online",socialLead:"My latest content, every week.",
    needSvc:"Pick a service first (step 1).",needMsg:"Write a short message (step 3).",call:"Direct call",
    copied:"Message copied: paste it in Telegram.",opened:"Opening the chat…",
    hello:"Hello, I'm reaching out from your website.",lSvc:"Service",lProd:"Project",lName:"Name",close:"Close"}
};

const ICON = {
  voixoff:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="9" y="2.5" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/></svg>',
  ugc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M10.5 9.5v5l4-2.5z" fill="currentColor"/></svg>',
  mediaface:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="9" r="4"/><path d="M4.5 21c1-4 4-6 7.5-6s6.5 2 7.5 6"/><path d="M19 3.5l1.5-1M20.5 6.5h1.5M5 3.5l-1.5-1M3.5 6.5H2"/></svg>',
  play:'<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>',
  pause:'<svg viewBox="0 0 24 24"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>',
  wa:'<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.5 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .6l-.4.6-.3.4c-.1.1-.2.3 0 .5.5.8 1.1 1.5 1.8 2.1.9.7 1.6 1 1.9 1.1.2.1.4.1.5-.1l.8-1c.2-.2.4-.2.6-.1l1.9.9c.3.1.4.2.5.3.1.2.1.8-.1 1.4z"/></svg>',
  tg:'<svg viewBox="0 0 24 24"><path d="M21.5 3.6 2.9 10.8c-1.3.5-1.2 1.2-.2 1.5l4.7 1.5 1.8 5.6c.2.6.4.8.9.8.4 0 .6-.2.9-.4l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.7c.3-1.3-.5-1.9-1.3-1.5zM9.3 13.4l8.6-5.4c.4-.3.8-.1.5.2l-7.1 6.4-.3 3.2z"/></svg>',
  em:'<svg viewBox="0 0 24 24"><path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm9 7.2L4 7v1.8l8 5 8-5V7z"/></svg>',
  tel:'<svg viewBox="0 0 24 24"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg>',
  instagram:'<svg viewBox="0 0 24 24"><path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3zm5 3.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM17.3 5.3a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4z"/></svg>',
  tiktok:'<svg viewBox="0 0 24 24"><path d="M16.6 2c.3 2.3 1.6 3.8 3.9 4v3.2c-1.4.1-2.7-.3-3.9-1.1v6.4c0 4.4-4.2 7-7.9 5.5A5.8 5.8 0 0 1 9.4 9v3.3a2.6 2.6 0 1 0 2 2.5V2z"/></svg>',
  youtube:'<svg viewBox="0 0 24 24"><path d="M23 7.2c-.3-1.1-1.1-1.9-2.1-2.2C19 4.5 12 4.5 12 4.5s-7 0-8.9.5C2.1 5.3 1.3 6.1 1 7.2.5 9.1.5 12 .5 12s0 2.9.5 4.8c.3 1.1 1.1 1.9 2.1 2.2 1.9.5 8.9.5 8.9.5s7 0 8.9-.5c1-.3 1.8-1.1 2.1-2.2.5-1.9.5-4.8.5-4.8s0-2.9-.5-4.8zM9.7 15.5v-7l6 3.5z"/></svg>',
  facebook:'<svg viewBox="0 0 24 24"><path d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.5 1.6-1.5h1.7V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2v2.3H7.6V14h2.7v8z"/></svg>',
  linkedin:'<svg viewBox="0 0 24 24"><path d="M4.5 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM3 8.5h3V21H3zm5.5 0h2.9v1.7c.4-.8 1.4-1.9 3.4-1.9 3.4 0 4.2 2.2 4.2 5.2V21h-3v-6.6c0-1.6 0-3.5-2.2-3.5s-2.4 1.7-2.4 3.4V21h-3z"/></svg>',
  x:'<svg viewBox="0 0 24 24"><path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.2-8.3L1.8 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z"/></svg>'
};
const NETS = {instagram:"Instagram",tiktok:"TikTok",youtube:"YouTube",facebook:"Facebook",linkedin:"LinkedIn",x:"X"};

let lang = SITE.langueParDefaut || "fr";
try { const s = localStorage.getItem("langue"); if (UI[s]) lang = s; } catch(e) {}
const t = v => v == null ? "" : typeof v === "string" ? v : (v[lang] || v.fr || v.en || v.ar || "");
const DATA = window.TRAVAUX || { travaux: [], galerie: [] };
const u = k => UI[lang][k];

/* ---------- Présentation ---------- */
function renderHero(){
  const p = SITE.profil;
  $("#brand").textContent = $("#nom").textContent = $("#footName").textContent = t(p.nom);
  $("#titre").textContent = t(p.titre);
  $("#bio").textContent = t(p.bio);
  $("#avatar").innerHTML = p.photo ? `<img src="${esc(p.photo)}" alt="${esc(t(p.nom))}">` : `<span>${esc(p.initiales||"")}</span>`;
  $("#stats").innerHTML = (p.stats||[]).map(s => `<div class="stat"><b data-v="${esc(s.valeur)}">${esc(s.valeur)}</b><span>${esc(t(s.texte))}</span></div>`).join("");
  countUp();
}
function countUp(){
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.querySelectorAll(".stat b").forEach(b => {
    const m = b.dataset.v.match(/^(\D*)(\d+)(.*)$/); if (!m) return;
    const end = +m[2], t0 = performance.now();
    const step = now => { const k = Math.min(1,(now-t0)/1200); b.textContent = m[1] + Math.round(end*(1-(1-k)**3)) + m[3]; if (k<1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
}
function drawRings(){
  // Anneaux de barres sonores autour du portrait
  let h = "";
  for (let r = 0; r < 3; r++) {
    const n = 64, rad = 128 + r*26;
    for (let i = 0; i < n; i++) {
      const a = i/n*Math.PI*2, len = 5 + Math.abs(Math.sin(i*0.7 + r*1.3))*12*(1 - r*0.25);
      const c = Math.cos(a), s = Math.sin(a), r1 = rad - len/2, r2 = rad + len/2;
      h += `<line x1="${(200+c*r1).toFixed(1)}" y1="${(200+s*r1).toFixed(1)}" x2="${(200+c*r2).toFixed(1)}" y2="${(200+s*r2).toFixed(1)}" opacity="${(0.8 - r*0.25).toFixed(2)}" style="animation-delay:${((i*0.13+r*0.4)%1.6).toFixed(2)}s"/>`;
    }
  }
  $("#rings").innerHTML = h;
}

/* ---------- Talents ---------- */
function renderTalents(){
  $("#talentGrid").innerHTML = SITE.talents.map(tl => `<button class="talent${tl.photo?" has-photo":""}" data-t="${esc(tl.id)}">
    ${tl.photo ? `<img src="${esc(tl.photo)}" alt="" loading="lazy" style="object-position:${esc(tl.position||"50% 50%")}">` : ""}
    <span class="ic">${ICON[tl.id]||ICON.mediaface}</span>
    <h3>${esc(t(tl.nom))}</h3><p>${esc(t(tl.description))}</p><span class="go">${esc(u("see"))} →</span></button>`).join("");
  const setImg = (el, src, pos) => { el.hidden = !src; if (src) { el.src = src; el.style.objectPosition = pos || "50% 50%"; el.alt = t(SITE.profil.nom); } };
  setImg($("#contactPhoto"), SITE.photoContact, "50% 40%");
  setImg($("#socialPhoto"), SITE.photoReseaux, "50% 35%");
}

/* ---------- Fenêtre des travaux ---------- */
let curTalent = null, curCat = "all", lastFocus = null;
function openModal(id){
  curTalent = SITE.talents.find(x => x.id === id); if (!curTalent) return;
  curCat = "all"; lastFocus = document.activeElement;
  $("#modal").hidden = false; document.body.style.overflow = "hidden";
  renderModal(); $("#mClose").focus();
}
function closeModal(){
  stopAll(); $("#modal").hidden = true; document.body.style.overflow = ""; curTalent = null;
  lastFocus && lastFocus.focus();
}
function renderModal(){
  if (!curTalent) return;
  $("#mTitle").textContent = t(curTalent.nom);
  const ban = curTalent.banniere || curTalent.photo, head = $("#mHead");
  head.classList.toggle("ban", !!ban);
  head.style.backgroundImage = ban ? `linear-gradient(to top, rgba(43,20,24,.82), rgba(43,20,24,.15)), url("${ban.replace(/"/g,"")}")` : "";
  head.style.backgroundPosition = curTalent.positionBanniere || "50% 40%";
  $("#mClose").setAttribute("aria-label", u("close"));
  const cats = [{id:"all", nom:u("all")}, ...curTalent.categories];
  $("#mCats").innerHTML = cats.map(c => `<button data-c="${esc(c.id)}" aria-pressed="${c.id===curCat}">${esc(t(c.nom))}</button>`).join("");
  const list = (DATA.travaux || []).filter(w => w.talent === curTalent.id && (curCat === "all" || w.categorie === curCat));
  stopAll();
  $("#mWorks").innerHTML = list.length ? list.map(workHTML).join("") : `<p class="empty">${esc(u("none"))}</p>`;
  $("#mWorks").querySelectorAll(".audio").forEach(initAudio);
}
function catName(w){ const c = curTalent.categories.find(c => c.id === w.categorie); return c ? t(c.nom) : ""; }
function ytInfo(url){
  const m = String(url).match(/(?:youtu\.be\/|v=|shorts\/|embed\/|live\/)([\w-]{11})/);
  return m ? { id: m[1], vert: /shorts\//.test(url) } : null;
}
function workHTML(w){
  const cap = `<div class="cap">${esc(t(w.titre))}<small>${esc(catName(w))}</small></div>`;
  if (w.type === "audio") return `<article class="work audio" data-src="${esc(w.fichier)}"><div class="player">
      <button class="play" aria-label="Play">${ICON.play}</button><canvas class="wave"></canvas><span class="time">0:00</span></div>${cap}</article>`;
  if (w.type === "youtube") { const y = ytInfo(w.lien); if (!y) return "";
    return `<article class="work"><div class="media${y.vert?" vert":""}"><img src="https://i.ytimg.com/vi/${y.id}/hqdefault.jpg" alt="" loading="lazy">
      <button class="yt" data-yt="${y.id}" aria-label="Play"></button></div>${cap}</article>`; }
  if (w.type === "video") return `<article class="work"><div class="media${w.vertical?" vert":""}"><video src="${esc(w.fichier)}" controls preload="metadata" playsinline></video></div>${cap}</article>`;
  if (w.type === "photo") return `<article class="work"><div class="media photo"><img src="${esc(w.fichier)}" alt="${esc(t(w.titre))}" loading="lazy" data-zoom></div>${cap}</article>`;
  return "";
}

/* ---------- Lecteur audio avec onde ---------- */
const css = getComputedStyle(document.documentElement);
const WAVE_ON = css.getPropertyValue("--wine").trim() || "#6e1a2c", WAVE_OFF = css.getPropertyValue("--sand").trim() || "#e3d2bc";
const peaksCache = {};
const players = [];
function fakePeaks(src){ let h = 0; for (const c of src) h = (h*31 + c.charCodeAt(0)) >>> 0;
  return Array.from({length:200}, (_, i) => { h = (h*1103515245 + 12345) >>> 0; return 0.25 + 0.75*Math.abs(Math.sin(i/7))*(h%1000)/1000; }); }
async function getPeaks(src){
  if (peaksCache[src]) return peaksCache[src];
  try {
    const buf = await (await fetch(src)).arrayBuffer();
    const ctx = new (window.AudioContext||window.webkitAudioContext)();
    const data = (await ctx.decodeAudioData(buf)).getChannelData(0); ctx.close();
    const n = 200, size = Math.floor(data.length/n), out = [];
    for (let i = 0; i < n; i++) { let m = 0; for (let j = i*size; j < (i+1)*size; j += 16) m = Math.max(m, Math.abs(data[j])); out.push(m); }
    const max = Math.max(...out) || 1;
    return peaksCache[src] = out.map(v => Math.max(0.06, v/max));
  } catch(e) { return peaksCache[src] = fakePeaks(src); }
}
function fmt(s){ s = Math.floor(s||0); return Math.floor(s/60) + ":" + String(s%60).padStart(2,"0"); }
function initAudio(card){
  const src = card.dataset.src, audio = new Audio(src), cv = card.querySelector("canvas"), btn = card.querySelector(".play"), tm = card.querySelector(".time");
  audio.preload = "metadata";
  let peaks = fakePeaks(src);
  const draw = () => {
    const dpr = devicePixelRatio || 1, W = cv.clientWidth, H = cv.clientHeight; if (!W) return;
    cv.width = W*dpr; cv.height = H*dpr; const g = cv.getContext("2d"); g.scale(dpr,dpr);
    const bars = Math.floor(W/5), prog = audio.duration ? audio.currentTime/audio.duration : 0;
    const rtl = document.dir === "rtl";
    for (let i = 0; i < bars; i++) {
      const v = peaks[Math.floor(i/bars*peaks.length)], h = Math.max(3, v*H), x = rtl ? W - (i+1)*5 + 2 : i*5;
      g.fillStyle = i/bars < prog ? WAVE_ON : WAVE_OFF;
      g.beginPath(); g.roundRect ? g.roundRect(x, (H-h)/2, 3, h, 1.5) : g.rect(x, (H-h)/2, 3, h); g.fill();
    }
  };
  const ro = new ResizeObserver(draw); ro.observe(cv);
  getPeaks(src).then(p => { peaks = p; draw(); });
  audio.addEventListener("loadedmetadata", () => { tm.textContent = fmt(audio.duration); });
  audio.addEventListener("timeupdate", () => { tm.textContent = fmt(audio.currentTime); draw(); });
  audio.addEventListener("ended", () => { btn.innerHTML = ICON.play; audio.currentTime = 0; draw(); });
  btn.onclick = () => {
    if (audio.paused) { stopAll(audio); audio.play().catch(()=>{}); btn.innerHTML = ICON.pause; }
    else { audio.pause(); btn.innerHTML = ICON.play; }
  };
  cv.onclick = e => {
    if (!audio.duration) return;
    const r = cv.getBoundingClientRect(); let k = (e.clientX - r.left)/r.width; if (document.dir === "rtl") k = 1-k;
    audio.currentTime = k*audio.duration; draw();
  };
  players.push({audio, btn, ro});
}
function stopAll(except){
  for (const p of players) if (p.audio !== except) { p.audio.pause(); p.btn.innerHTML = ICON.play; }
  if (!except) { players.forEach(p => p.ro.disconnect()); players.length = 0; }
}

/* ---------- Contact ---------- */
const form = { svc:null, prod:null };
function renderContact(){
  $("#svcChips").innerHTML = SITE.talents.map(tl => `<button type="button" data-svc="${esc(tl.id)}" aria-pressed="${form.svc===tl.id}">${esc(t(tl.nom))}</button>`).join("");
  $("#prodChips").innerHTML = SITE.produitsClient.map((p,i) => `<button type="button" data-prod="${i}" aria-pressed="${form.prod===i}">${esc(t(p))}</button>`).join("");
  const c = SITE.contact, ch = [];
  if (c.whatsapp) ch.push(`<button type="button" class="ch wa" data-ch="wa">${ICON.wa}<span>WhatsApp</span></button>`);
  if (c.telegram) ch.push(`<button type="button" class="ch tg" data-ch="tg">${ICON.tg}<span>Telegram</span></button>`);
  if (c.email) ch.push(`<button type="button" class="ch em" data-ch="em">${ICON.em}<span>Email<small>${esc(c.email)}</small></span></button>`);
  if (c.telephone) ch.push(`<a class="ch tel" href="tel:${esc(c.telephone)}">${ICON.tel}<span>${esc(u("call"))}<small dir="ltr">${esc(c.telephone)}</small></span></a>`);
  $("#channels").innerHTML = ch.join("");
}
function buildMessage(){
  const svc = SITE.talents.find(x => x.id === form.svc), lines = [u("hello"), ""];
  lines.push(`${u("lSvc")} : ${t(svc.nom)}`);
  const prod = [form.prod != null ? t(SITE.produitsClient[form.prod]) : "", $("#prodName").value.trim()].filter(Boolean).join(" – ");
  if (prod) lines.push(`${u("lProd")} : ${prod}`);
  if ($("#cName").value.trim()) lines.push(`${u("lName")} : ${$("#cName").value.trim()}`);
  lines.push("", $("#cMsg").value.trim());
  return lines.join("\n");
}
function note(msg, err){ const n = $("#formNote"); n.textContent = msg; n.classList.toggle("err", !!err); }
async function send(chan){
  if (!form.svc) return note(u("needSvc"), true);
  if (!$("#cMsg").value.trim()) { $("#cMsg").focus(); return note(u("needMsg"), true); }
  const msg = buildMessage(), c = SITE.contact, svc = t(SITE.talents.find(x => x.id === form.svc).nom);
  if (chan === "wa") { note(u("opened")); location.href = `https://wa.me/${c.whatsapp.replace(/\D/g,"")}?text=${encodeURIComponent(msg)}`; }
  if (chan === "tg") { try { await navigator.clipboard.writeText(msg); note(u("copied")); } catch(e) { note(u("opened")); }
    setTimeout(() => location.href = `https://t.me/${c.telegram.replace(/^@/,"")}`, 900); }
  if (chan === "em") { note(u("opened")); location.href = `mailto:${c.email}?subject=${encodeURIComponent(svc)}&body=${encodeURIComponent(msg)}`; }
}

/* ---------- Galerie ---------- */
function renderGallery(){
  const g = DATA.galerie || [];
  $("#galerie").hidden = !g.length;
  $("#gal").innerHTML = g.map(p => `<figure><img src="${esc(p.fichier)}" alt="${esc(t(p.legende))}" loading="lazy" data-zoom style="object-position:${esc(p.position||"50% 50%")}"><figcaption>${esc(t(p.legende))}</figcaption></figure>`).join("");
}
function galMove(dir){
  const gal = $("#gal"), card = gal.querySelector("figure"); if (!card) return;
  const step = (card.offsetWidth + 16) * dir * (document.dir === "rtl" ? -1 : 1);
  gal.scrollBy({ left: step, behavior: "smooth" });
}
$("#gPrev").onclick = () => galMove(-1);
$("#gNext").onclick = () => galMove(1);
$("#gal").addEventListener("keydown", e => { if (e.key === "ArrowRight") galMove(document.dir === "rtl" ? -1 : 1); if (e.key === "ArrowLeft") galMove(document.dir === "rtl" ? 1 : -1); });

/* ---------- Réseaux ---------- */
function renderSocial(){
  $("#socialList").innerHTML = Object.entries(SITE.reseaux).filter(([,v]) => v)
    .map(([k,v]) => `<a href="${esc(v)}" target="_blank" rel="noopener">${ICON[k]||""}<span>${NETS[k]||esc(k)}</span></a>`).join("");
  $("#reseaux").hidden = !$("#socialList").children.length;
}

/* ---------- Langue ---------- */
function applyLang(){
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  document.querySelectorAll("[data-i]").forEach(el => el.textContent = u(el.dataset.i));
  document.querySelectorAll("[data-ph]").forEach(el => el.placeholder = u(el.dataset.ph));
  renderHero(); renderTalents(); renderGallery(); renderContact(); renderSocial(); renderModal();
}

/* ---------- Événements ---------- */
document.addEventListener("click", e => {
  const el = e.target.closest("[data-lang],[data-t],[data-c],[data-svc],[data-prod],[data-ch],[data-yt],[data-zoom]");
  if (!el) return;
  const d = el.dataset;
  if (d.lang) { lang = d.lang; try { localStorage.setItem("langue", lang); } catch(e) {} applyLang(); }
  else if (d.t) openModal(d.t);
  else if (d.c) { curCat = d.c; renderModal(); }
  else if (d.svc) { form.svc = d.svc; note(""); renderContact(); }
  else if (d.prod) { form.prod = +d.prod; renderContact(); }
  else if (d.ch) send(d.ch);
  else if (d.yt) { stopAll(); el.parentElement.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${d.yt}?autoplay=1&rel=0&playsinline=1" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen title="YouTube"></iframe>`; }
  else if (d.zoom !== undefined) { $("#lbImg").src = el.src; $("#lightbox").hidden = false; }
});
$("#mClose").onclick = closeModal;
$("#modal").onclick = e => { if (e.target.id === "modal") closeModal(); };
$("#lightbox").onclick = () => { $("#lightbox").hidden = true; };
document.addEventListener("keydown", e => {
  if (e.key !== "Escape") return;
  if (!$("#lightbox").hidden) $("#lightbox").hidden = true; else if (!$("#modal").hidden) closeModal();
});
$("#contactForm").addEventListener("submit", e => e.preventDefault());
$("#year").textContent = new Date().getFullYear();

drawRings();
applyLang();
}
