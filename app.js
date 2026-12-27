{
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const poster = w => `media/poster/${w.id}.jpg`;
const thumb = w => `media/thumb/${w.id}.webp`;   // تتجهز من optimize.py
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const icon = n => `<svg aria-hidden="true"><use href="#i-${n}"/></svg>`;
const count = n => n === 1 ? "عمل واحد" : n === 2 ? "عملين" : n <= 10 ? `${n} أعمال` : `${n} عمل`;

/* الأرقام السعودية تتحول للصيغة الدولية تلقائيًا */
const intl = v => v.replace(/\D/g, "").replace(/^00/, "").replace(/^0?5(?=\d{8}$)/, "9665");
const wa = SITE.whatsapp || SITE.phone;
const chat = t => `https://wa.me/${intl(wa)}?text=${encodeURIComponent(t)}`;
const HELLO = `مرحبًا ${SITE.name}، شفت أعمالك وأبغى أستفسر`;

/* عدّاد الزوار: الزيارات، وأي عمل ينفتح، وضغطات واتساب والاتصال. بدون كوكيز.
   لاستثناء جهازك: افتح الموقع مرة وفي آخر الرابط #toggle-goatcounter */
const hits = [];
const track = (path, title) => {
  if (!SITE.goatcounter) return;
  const h = { path, title, event: true };
  window.goatcounter?.count ? goatcounter.count(h) : hits.push(h);
};
if (SITE.goatcounter) {
  const s = Object.assign(document.createElement("script"), { async: true, src: "https://gc.zgo.at/count.js" });
  s.dataset.goatcounter = `https://${SITE.goatcounter}.goatcounter.com/count`;
  s.onload = () => hits.splice(0).forEach(h => goatcounter.count(h));
  document.head.append(s);
}
const TAPS = { hwa: "واتساب: زر البداية", float: "واتساب: الزر العائم", send: "واتساب: نموذج التواصل", like: "واتساب: أبغى مثل هذا", phone: "اتصال" };
document.addEventListener("click", e => { const a = e.target.closest("a[id]"); if (a && TAPS[a.id]) track(`tap-${a.id}`, TAPS[a.id]); });

/* الواجهة */
$("name").textContent = $("brand").textContent = $("foot").textContent = SITE.name;
$("role").textContent = SITE.title;
$("lead").textContent = SITE.intro;
$("hwa").href = $("float").href = chat(HELLO);
$("stats").innerHTML = [[WORKS.length, "عمل في المعرض"], [PARTNERS.length, "شركاء نجاح"], [Object.keys(TYPES).length, "أنواع محتوى"]]
  .map(([n, t]) => `<div><dt>${t}</dt><dd>${n}</dd></div>`).join("");

/* الشريط العلوي */
const nav = $("nav"), burger = $("burger");
const menu = on => { $("bar").classList.toggle("open", on); burger.setAttribute("aria-expanded", on); };
burger.onclick = () => menu(!$("bar").classList.contains("open"));
nav.onclick = e => { if (e.target.closest("a")) menu(false); };
addEventListener("keydown", e => { if (e.key === "Escape") menu(false); });
const links = [...nav.querySelectorAll("a")], secs = links.map(a => document.querySelector(a.hash));
let tick = 0;
function spy() {
  tick = 0; $("bar").classList.toggle("on", scrollY > 12);
  $("float").classList.toggle("off", scrollY < innerHeight * .7 || $("contact").getBoundingClientRect().top < innerHeight * .7);
  let k = 0; secs.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * .4) k = i; });
  links.forEach((a, i) => i === k ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
}
addEventListener("scroll", () => { tick ||= requestAnimationFrame(spy); }, { passive: true });
spy();

/* بطاقة العمل: اسم الجهة فقط */
const card = (w, name = true) =>
  `<button class="card${w.round ? " round" : ""}${w.image ? "" : " vid"}" data-id="${esc(w.id)}" data-t="${w.type}" aria-label="${esc(w.client)}، ${esc(TYPES[w.type])}"><img loading="lazy" src="${esc(thumb(w))}" alt="">${w.image ? "" : `<i class="play">${icon("play")}</i>`}${name ? `<b>${esc(w.client)}</b>` : ""}</button>`;
/* معاينة الفيديو عند مرور الماوس */
if (!calm && matchMedia("(hover:hover)").matches) for (const root of [$("pj"), $("wall")]) {
  root.addEventListener("mouseover", e => {
    const c = e.target.closest(".vid"); if (!c || c.querySelector("video")) return;
    const v = Object.assign(document.createElement("video"), { muted: true, loop: true, playsInline: true, src: `media/preview/${c.dataset.id}.mp4` });
    c.firstChild.after(v); v.play().catch(() => {});
    c.addEventListener("mouseleave", () => v.remove(), { once: true });
  });
}

/* اختر جهة */
const CLIENTS = PARTNERS.map(p => ({ ...p, works: WORKS.filter(w => w.client === p.name) }))
  .filter(p => p.works.length).sort((a, b) => b.works.length - a.works.length);
$("tabs").innerHTML = CLIENTS.map((p, i) =>
  `<button role="tab" id="tab${i}" aria-controls="pj"><i><img src="media/partners/${esc(p.logo)}" alt=""></i><span>${esc(p.name)}</span></button>`).join("");
const tabs = [...$("tabs").children];
let client = 0;
function pick(i, focus) {
  client = i; const p = CLIENTS[i], kinds = [...new Set(p.works.map(w => w.type))], few = p.works.length < 5;
  tabs.forEach((t, k) => { t.setAttribute("aria-selected", k === i); t.tabIndex = k === i ? 0 : -1; });
  $("pj").setAttribute("aria-labelledby", `tab${i}`);
  $("pj").innerHTML = `<div class="about"><h3>${esc(p.name)}</h3><ul class="tags">${kinds.map(k => `<li>${esc(TYPES[k])}</li>`).join("")}</ul>
    <p class="num"><strong>${p.works.length}</strong><span>${p.works.length < 11 ? "أعمال معروضة" : "عمل معروض"}</span></p>
    <button class="btn line" data-all>شوفها كلها ${icon("go")}</button></div>
    <div class="mos${few ? " few" : ""}" style="--n:${Math.min(p.works.length, 4)}">${(few ? p.works : p.works.slice(0, 5)).map(w => card(w, false)).join("")}</div>`;
  if (focus) { tabs[i].focus({ preventScroll: true });
    const s = $("tabs"), a = tabs[i].getBoundingClientRect(), b = s.getBoundingClientRect();
    s.scrollBy({ left: a.left + a.width / 2 - b.left - b.width / 2, behavior: calm ? "auto" : "smooth" }); }
}
$("tabs").onclick = e => { const i = tabs.indexOf(e.target.closest("button")); if (i >= 0) pick(i, true); };
$("tabs").onkeydown = e => {
  const d = { ArrowLeft: 1, ArrowRight: -1 }[e.key]; if (!d) return;
  e.preventDefault(); pick((client + d + tabs.length) % tabs.length, true);
};
$("pj").onclick = e => {
  const c = e.target.closest(".card"), list = CLIENTS[client].works;
  if (c) open(list.find(w => w.id === c.dataset.id), list);
  else if (e.target.closest("[data-all]")) open(list[0], list);
};
pick(0);

/* المعرض: رف لكل نوع، والضغط على النوع يفتحه كامل */
const KINDS = Object.entries(TYPES).map(([k, t]) => ({ k, t, works: WORKS.filter(w => w.type === k) })).filter(s => s.works.length);
$("filters").innerHTML = [["all", "الكل", WORKS.length], ...KINDS.map(s => [s.k, s.t, s.works.length])]
  .map(([k, t, n]) => `<button data-t="${k}">${esc(t)} <small>${n}</small></button>`).join("");
$("wall").innerHTML = KINDS.map(s => `<section class="shelf" data-k="${s.k}" aria-label="${esc(s.t)}"><header><h3>${esc(s.t)}</h3>
  <button class="go" data-t="${s.k}"><span></span>${icon("go")}</button>
  <div class="arrows"><button data-d="-1" aria-label="السابق">${icon("go")}</button><button data-d="1" aria-label="التالي">${icon("go")}</button></div></header>
  <div class="rail">${s.works.map(w => card(w)).join("")}</div></section>`).join("");
const shelves = [...$("wall").children];
function arrows(s) {
  const r = s.querySelector(".rail"), m = r.scrollWidth - r.clientWidth, x = Math.abs(r.scrollLeft), box = s.querySelector(".arrows");
  box.hidden = s.classList.contains("open") || m < 8;
  box.children[0].disabled = x < 8; box.children[1].disabled = x > m - 8;
}
let kind = "all";
function filter(t) {
  kind = t;
  for (const b of $("filters").children) b.setAttribute("aria-pressed", b.dataset.t === t);
  for (const s of shelves) {
    const on = s.dataset.k === t;
    s.hidden = t !== "all" && !on; s.classList.toggle("open", on);
    s.querySelector(".go").dataset.t = on ? "all" : s.dataset.k;
    s.querySelector(".go span").textContent = on ? "ارجع لكل الأنواع" : `عرض الكل (${s.querySelectorAll(".card").length})`;
    arrows(s);
  }
}
$("filters").onclick = e => { const b = e.target.closest("button"); if (b) filter(b.dataset.t); };
$("wall").onclick = e => {
  const c = e.target.closest(".card"), g = e.target.closest(".go"), d = e.target.closest("[data-d]");
  if (c) { const list = KINDS.find(s => s.k === c.dataset.t).works; open(list.find(w => w.id === c.dataset.id), list); }
  else if (g) { filter(g.dataset.t); $("gallery").scrollIntoView(); }
  else if (d) { const r = d.closest(".shelf").querySelector(".rail"); r.scrollBy({ left: -d.dataset.d * r.clientWidth * .9, behavior: calm ? "auto" : "smooth" }); }
};
for (const s of shelves) s.querySelector(".rail").addEventListener("scroll", () => arrows(s), { passive: true });
addEventListener("resize", () => shelves.forEach(arrows));
filter("all");

/* شركاء النجاح */
$("logos").innerHTML = PARTNERS.map(p =>
  `<li><div class="mark">${p.logo ? `<img loading="lazy" src="media/partners/${esc(p.logo)}" alt="">` : `<b>${esc(p.name)}</b>`}</div>${p.logo ? `<span>${esc(p.name)}</span>` : ""}${p.note ? `<small>${esc(p.note)}</small>` : ""}</li>`).join("");

/* تموّج الشعارات: موجة لحظة ظهور الشعار، ثم يثبت تمامًا.
   كل شعار يُرسم شرائح عمودية تتحرك مثل العلم */
if (!calm) {
  const PAD = 26, STRIP = 2, WAVE = 2.8;   // WAVE: مدة الموجة بالثواني
  const flags = [...document.querySelectorAll(".mark img")].map((img, i) => {
    const cv = document.createElement("canvas"), src = document.createElement("canvas");
    const f = { img, i, cv, src, began: Infinity, on: false };
    const fit = () => {
      const w = img.offsetWidth, h = img.offsetHeight;
      if (!img.complete || !img.naturalWidth || !w || !h) return;
      const d = f.d = Math.min(devicePixelRatio || 1, 2);
      src.width = Math.round(w * d); src.height = Math.round(h * d);
      const s = src.getContext("2d"); s.imageSmoothingQuality = "high"; s.drawImage(img, 0, 0, src.width, src.height);
      cv.width = src.width; cv.height = src.height + 2 * PAD * d;
      cv.style.cssText = `left:${img.offsetLeft}px;top:${img.offsetTop - PAD}px;width:${w}px;height:${h + 2 * PAD}px`;
      if (!cv.isConnected) { img.after(cv); img.parentNode.classList.add("wave"); }
      draw(f, performance.now() / 1000);
    };
    img.addEventListener("load", () => { fit(); if (f.on) { f.began = performance.now() / 1000; run(); } });
    const sizes = new ResizeObserver(fit); sizes.observe(img); sizes.observe(img.parentNode);
    return f;
  });
  let raf = 0;
  function draw(f, t) {
    const g = f.cv.getContext("2d"), { width: W, height: H } = f.src, d = f.d;
    const age = t - f.began;
    const amp = 13 * Math.max(0, 1 - Math.max(age, 0) / WAVE) ** 2;   // تنزل إلى صفر
    const rise = age < 0 ? 0 : 1 - (1 - Math.min(age / .7, 1)) ** 3;
    const bob = (1 - rise) * 8;
    g.clearRect(0, 0, f.cv.width, f.cv.height);
    g.globalAlpha = rise;
    for (let x = 0; x < W; x += STRIP) {
      const n = Math.min(STRIP, W - x);
      const y = amp * Math.sin(x / W * 6 - t * 3.4 - f.i * .8) + bob;
      g.drawImage(f.src, x, 0, n, H, x, (PAD + y) * d, n, H);
    }
  }
  function loop(ms) {
    const t = ms / 1000; let moving = false;
    for (const f of flags) if (f.d && f.on) { draw(f, t); moving ||= t - f.began < WAVE; }
    raf = moving ? requestAnimationFrame(loop) : 0;
  }
  function run() { cancelAnimationFrame(raf); raf = requestAnimationFrame(loop); }
  const seen = new IntersectionObserver(es => {
    let n = 0;
    for (const e of es) {
      const f = flags.find(f => f.img.parentNode === e.target);
      if (e.isIntersecting && !f.on) f.began = performance.now() / 1000 + n++ * .13;   // كل شعار يتأخر شوي عن اللي قبله
      f.on = e.isIntersecting;
    }
    if (flags.some(f => f.on)) run();
  }, { threshold: .2 });
  for (const f of flags) seen.observe(f.img.parentNode);
}

/* الخدمات، وكل خدمة لها زر يفتح أمثلتها */
$("svc").innerHTML = SERVICES.map(([a, b, k]) => `<article class="glass"><h3>${esc(a)}</h3><p>${esc(b)}</p>${k ? `<a class="go" href="#gallery" data-t="${k}">شوف ${count(WORKS.filter(w => w.type === k).length)} ${icon("go")}</a>` : ""}</article>`).join("");
$("svc").onclick = e => { const a = e.target.closest("[data-t]"); if (a) filter(a.dataset.t); };

/* التواصل */
if (SITE.phone) { $("phone").textContent = SITE.phone; $("phone").href = `tel:+${intl(SITE.phone)}`; }
$("links").innerHTML = [
  ["الإيميل", SITE.email, v => `mailto:${v}`],
  ["إنستقرام", SITE.instagram, v => `https://instagram.com/${v}`],
  ["تيك توك", SITE.tiktok, v => `https://tiktok.com/@${v}`],
  ["سناب شات", SITE.snapchat, v => `https://snapchat.com/add/${v}`],
  ["إكس", SITE.x, v => `https://x.com/${v}`],
].filter(l => l[1]).map(([t, v, f]) => `<a class="btn line" href="${esc(f(v))}" target="_blank" rel="noopener">${t}</a>`).join("");
/* الاختيارات تتحول لرسالة واتساب، والزائر هو اللي يرسلها */
$("form").innerHTML = ASK.map(([q, , opts], i) => `<fieldset><legend>${esc(q)}</legend><div class="chips">${opts.map(o => `<button type="button" data-q="${i}" aria-pressed="false">${esc(o)}</button>`).join("")}</div></fieldset>`).join("")
  + `<p class="msg" id="msg" aria-live="polite"></p><a class="btn" id="send" target="_blank" rel="noopener">${icon("wa")}أرسلها على واتساب</a>`;
function compose() {
  const lines = ASK.map(([, label], i) => [label, [...$("form").querySelectorAll(`[data-q="${i}"][aria-pressed=true]`)].map(b => b.textContent)])
    .filter(l => l[1].length).map(([l, v]) => `${l}: ${v.join("، ")}`);
  const text = lines.length ? `مرحبًا ${SITE.name}، شفت أعمالك.\n${lines.join("\n")}` : HELLO;
  $("msg").textContent = text; $("send").href = chat(text);
}
$("form").onclick = e => {
  const b = e.target.closest("[data-q]"); if (!b) return;
  const on = b.getAttribute("aria-pressed") !== "true";
  if (b.dataset.q !== "0") for (const o of $("form").querySelectorAll(`[data-q="${b.dataset.q}"]`)) o.setAttribute("aria-pressed", false);
  b.setAttribute("aria-pressed", on); compose();
};
compose();

/* تصعيب حفظ الأعمال: بدون قائمة كليك يمين ولا سحب للصور والفيديو (لا يمنع تصوير الشاشة) */
for (const ev of ["contextmenu", "dragstart"])
  document.addEventListener(ev, e => { if (e.target.closest(".card, .mark, dialog")) e.preventDefault(); });

/* نافذة العرض، ولكل عمل رابط خاص، وزر الرجوع يقفلها */
const box = $("box"), full = $("full"), still = $("still");
const clean = () => location.pathname + location.search;
const linked = () => WORKS.find(w => location.hash === `#work-${w.id}`);
let now, queue = WORKS;
function show(w, list) {
  now = w; queue = list;
  full.pause(); full.hidden = !!w.image; still.hidden = !w.image;
  $("note").textContent = "";
  if (w.image) { full.removeAttribute("src"); still.src = w.image; still.alt = `صورة، ${w.client}`; }
  else { full.poster = poster(w); full.src = `media/full/${w.id}.mp4`; }
  $("bt").textContent = w.client;
  $("copy").textContent = "نسخ الرابط";
  $("next").hidden = $("prev").hidden = list.length < 2;
  $("like").href = chat(`مرحبًا ${SITE.name}، شفت هذا العمل وأبغى مثله:\n${location.origin + location.pathname}#work-${w.id}`);
  if (!box.open) { box.showModal(); box.focus(); }
  box.scrollTop = 0;
  if (!w.image) full.play().catch(() => {});
  track(`work-${w.id}`, `عمل: ${w.client} (${TYPES[w.type]})`);
}
function open(w, list = WORKS) {
  if (box.open) history.replaceState(history.state, "", `#work-${w.id}`);
  else history.pushState({ work: true }, "", `#work-${w.id}`);
  show(w, list);
}
const step = d => { if (queue.length > 1) open(queue[(queue.indexOf(now) + d + queue.length) % queue.length], queue); };
$("next").onclick = () => step(1);
$("prev").onclick = () => step(-1);
$("close").onclick = () => box.close();
box.onclick = e => { if (e.target === box) box.close(); };
box.addEventListener("close", () => {
  if (box.open) return;
  full.pause(); full.removeAttribute("src"); full.load();
  if (!location.hash.startsWith("#work-")) return;          // انقفلت بزر الرجوع
  if (history.state?.work) history.back();
  else history.replaceState(null, "", clean());             // دخل من رابط مباشر، يبقى في الموقع
});
addEventListener("popstate", () => {
  const w = linked();
  if (w) { if (!box.open || w !== now) show(w, queue.includes(w) ? queue : WORKS); }
  else if (box.open) box.close();
});
/* الأسهم للتنقل، والمسافة للتشغيل. لو التركيز على الفيديو نفسه تبقى أزراره كما هي */
box.addEventListener("keydown", e => {
  if (e.target === full) return;
  if (e.key === "ArrowLeft") step(1);
  else if (e.key === "ArrowRight") step(-1);
  else if (e.key === " " && e.target === box && !now.image) { e.preventDefault(); full.paused ? full.play().catch(() => {}) : full.pause(); }
});
/* السحب على الصور فقط، حتى ما يتعارض مع شريط الفيديو */
let from;
still.addEventListener("touchstart", e => { from = e.touches.length === 1 ? e.touches[0] : null; }, { passive: true });
still.addEventListener("touchend", e => {
  if (!from) return;
  const t = e.changedTouches[0], x = t.clientX - from.clientX, y = t.clientY - from.clientY;
  from = null;
  if (Math.abs(x) > 50 && Math.abs(x) > Math.abs(y) * 1.5) step(x > 0 ? 1 : -1);
}, { passive: true });
full.onerror = () => { if (full.hasAttribute("src")) $("note").textContent = "تعذّر تشغيل المقطع. تأكد من الاتصال وجرّب مرة ثانية."; };
$("copy").onclick = async () => {
  try { await navigator.clipboard.writeText(location.href); $("copy").textContent = "تم النسخ"; }
  catch { $("note").textContent = "ما قدرت أنسخه، انسخه من شريط العنوان."; }
};
if (linked()) show(linked(), WORKS);
}
