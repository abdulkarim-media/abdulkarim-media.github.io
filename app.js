{
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const poster = w => w.image || `media/poster/${w.id}.jpg`;
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* النصوص */
$("name").textContent = SITE.name || "اسمك هنا";
if (SITE.name) document.title = `أعمال ${SITE.name}`;
$("role").textContent = SITE.title;
$("lead").textContent = SITE.intro;

/* الأعمال والتصفية */
$("filters").innerHTML = [["all", "الكل"], ...Object.entries(TYPES)]
  .map(([k, t]) => `<button data-t="${k}" aria-pressed="${k === "all"}">${esc(t)}</button>`).join("");
$("grid").innerHTML = WORKS.map((w, i) =>
  `<button class="card${w.round ? " round" : ""}" data-i="${i}" data-t="${w.type}" aria-label="${esc(w.client)}، ${esc(TYPES[w.type])}"><span class="pic"><img loading="lazy" src="${esc(poster(w))}" alt=""></span><b>${esc(w.client)}</b></button>`).join("");
const cards = [...$("grid").children];
function filter(t) {
  for (const b of $("filters").children) b.setAttribute("aria-pressed", b.dataset.t === t);
  for (const c of cards) c.hidden = t !== "all" && c.dataset.t !== t;
  $("empty").hidden = cards.some(c => !c.hidden);
}
$("filters").onclick = e => { if (e.target.dataset.t) filter(e.target.dataset.t); };
filter("all");
for (const c of cards) {
  const w = WORKS[c.dataset.i];
  c.onclick = () => open(+c.dataset.i);
  if (w.image || calm || !matchMedia("(hover:hover)").matches) continue;
  c.onmouseenter = () => {
    const v = Object.assign(document.createElement("video"), { muted: true, loop: true, playsInline: true, src: `media/preview/${w.id}.mp4` });
    c.firstChild.append(v); v.play().catch(() => {});
  };
  c.onmouseleave = () => c.querySelector("video")?.remove();
}

/* شركاء النجاح */
$("logos").innerHTML = PARTNERS.map(p =>
  `<li><div class="mark">${p.logo ? `<img src="media/partners/${esc(p.logo)}" alt="">` : `<b>${esc(p.name)}</b>`}</div>${p.logo ? `<span>${esc(p.name)}</span>` : ""}${p.note ? `<small>${esc(p.note)}</small>` : ""}</li>`).join("");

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
    img.addEventListener("load", fit);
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

$("svc").innerHTML = SERVICES.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("");

/* التواصل: الأرقام السعودية تتحول للصيغة الدولية تلقائيًا */
const intl = v => v.replace(/\D/g, "").replace(/^00/, "").replace(/^0?5(?=\d{8}$)/, "9665");
const wa = SITE.whatsapp || SITE.phone;
if (SITE.phone) { $("phone").textContent = SITE.phone; $("phone").href = `tel:+${intl(SITE.phone)}`; }
const L = [
  ["راسلني على واتساب", wa, v => `https://wa.me/${intl(v)}`],
  ["الإيميل", SITE.email, v => `mailto:${v}`],
  ["إنستقرام", SITE.instagram, v => `https://instagram.com/${v}`],
  ["تيك توك", SITE.tiktok, v => `https://tiktok.com/@${v}`],
  ["سناب شات", SITE.snapchat, v => `https://snapchat.com/add/${v}`],
  ["إكس", SITE.x, v => `https://x.com/${v}`],
].filter(l => l[1]);
$("links").innerHTML = L.map(([t, v, f], i) =>
  `<a class="btn${i ? " line" : ""}" href="${esc(f(v))}" target="_blank" rel="noopener">${t}</a>`).join("");
if (!wa) {
  $("phone").textContent = "05X XXX XXXX"; $("phone").style.display = "inline-block";
  $("links").insertAdjacentHTML("afterbegin", `<span class="btn">راسلني على واتساب</span>`);
}

/* تصعيب حفظ الأعمال: بدون قائمة كليك يمين ولا سحب للصور والفيديو (لا يمنع تصوير الشاشة) */
for (const ev of ["contextmenu", "dragstart"])
  document.addEventListener(ev, e => { if (e.target.closest(".card, .mark, dialog")) e.preventDefault(); });

/* نافذة العرض، ولكل عمل رابط خاص */
const box = $("box"), full = $("full"), still = $("still");
let at = 0;
function open(i) {
  at = i; const w = WORKS[i];
  full.pause(); full.hidden = !!w.image; still.hidden = !w.image;
  if (w.image) { full.removeAttribute("src"); still.src = w.image; still.alt = `صورة، ${w.client}`; }
  else { full.poster = poster(w); full.src = `media/full/${w.id}.mp4`; }
  $("bt").textContent = w.client;
  $("copy").textContent = "انسخ الرابط";
  history.replaceState(null, "", `#work-${w.id}`);
  if (!box.open) box.showModal();
  if (!w.image) full.play().catch(() => {});
}
$("next").onclick = () => {
  let i = at; do i = (i + 1) % WORKS.length; while (cards[i].hidden && i !== at);
  open(i);
};
$("close").onclick = () => box.close();
box.onclick = e => { if (e.target === box) box.close(); };
box.addEventListener("close", () => {
  if (box.open) return;
  full.pause(); full.removeAttribute("src"); full.load();
  history.replaceState(null, "", location.pathname + location.search);
});
$("copy").onclick = async () => {
  try { await navigator.clipboard.writeText(location.href); $("copy").textContent = "تم النسخ"; }
  catch { $("copy").textContent = "انسخه من شريط العنوان"; }
};
const linked = WORKS.findIndex(w => location.hash === `#work-${w.id}`);
if (linked >= 0) open(linked);
}
