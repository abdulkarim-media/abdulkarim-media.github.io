/* =====================================================
   كل محتوى الموقع هنا. عدّل النص بين علامات التنصيص فقط.
   ===================================================== */
const SITE = {
  name: "عبد الكريم",
  title: "مونتاج وموشن جرافيك للإعلانات والريلز",
  // نبذة عني
  intro: "من كتابة المحتوى إلى التصوير والمونتاج، أحوّل فكرتك أو لقطاتك الخام إلى مقطع جاهز للنشر. صانع محتوى ومصوّر فيديو وفوتوغرافي، اشتغلت مع أكاديميات رياضية وشركات ومدارس وكوفيهات.",

  // اترك الخانة فاضية وما يظهر زرها
  phone: "0538053907",           // رقم الجوال، مثال: "05XXXXXXXX". يظهر مكتوب ويتصل بالضغط
  whatsapp: "",        // اتركه فاضي لو نفس رقم الجوال. الزر يفتح محادثة واتساب مباشرة
  email: "",
  instagram: "",       // اسم الحساب بدون @
  tiktok: "",
  snapchat: "",
  x: "",

  // عدّاد الزوار: اسم حسابك (code) في goatcounter.com. لو فاضي ما يشتغل العدّاد
  goatcounter: "abdulkarim-media",
};

/* شركاء النجاح. logo: اسم الملف داخل media/partners، ولو فاضي يظهر الاسم مكتوب */
const PARTNERS = [
  { name: "أكاديمية خطوات كرة القدم", logo: "steps.webp" },
  { name: "أكاديمية الأولى الرياضية", logo: "aloula.webp" },
  { name: "أكاديمية الوصل الرياضية", logo: "wasl.webp" },
  { name: "أكاديمية الماهر الرياضية", logo: "maher.webp" },
  { name: "نادي الفيحاء", logo: "fayha.webp" },
  { name: "شركة سبيشل آي", logo: "specialeye.webp" },
  { name: "مؤسسة الحقيبة الشتوية", logo: "bag.webp" },
  { name: "مدارس الشرق الأوسط", logo: "meis.webp", note: "متعاون" },
  { name: "RULE Coffee", logo: "rule.webp" },
  { name: "مطعم كاري هاوس", logo: "curryhouse.webp" },
];

/* أقسام خانة "أعمالي" */
const TYPES = { ad: "إعلانات", motion: "موشن وأنيميشن", challenge: "تحديات", event: "تغطيات", photo: "تصوير", post: "بوستات" };

const WORKS = [
 {
  "id": "athr",
  "client": "أثر للمقاولات",
  "type": "ad"
 },
 {
  "id": "bag1",
  "client": "مؤسسة الحقيبة الشتوية",
  "type": "motion"
 },
 {
  "id": "camp",
  "client": "نادي الفيحاء",
  "type": "event"
 },
 {
  "id": "p1",
  "client": "RULE Coffee",
  "type": "post",
  "image": "media/posts/p1.jpg"
 },
 {
  "id": "ad",
  "client": "أكاديمية الماهر الرياضية",
  "type": "ad"
 },
 {
  "id": "p3",
  "client": "مطعم كاري هاوس",
  "type": "post",
  "image": "media/posts/p3.jpg"
 },
 {
  "id": "ph1",
  "client": "أكاديمية الماهر الرياضية",
  "type": "photo",
  "image": "media/photos/ph1.jpg"
 },
 {
  "id": "bag7",
  "client": "مؤسسة الحقيبة الشتوية",
  "type": "motion"
 },
 {
  "id": "fayhaad",
  "client": "نادي الفيحاء",
  "type": "ad"
 },
 {
  "id": "squares",
  "client": "أكاديمية الماهر الرياضية",
  "type": "challenge"
 },
 {
  "id": "p2",
  "client": "RULE Coffee",
  "type": "post",
  "image": "media/posts/p2.jpg"
 },
 {
  "id": "doha",
  "client": "أكاديمية الماهر الرياضية",
  "type": "event"
 },
 {
  "id": "ph2",
  "client": "أكاديمية الماهر الرياضية",
  "type": "photo",
  "image": "media/photos/ph2.jpg"
 },
 {
  "id": "bag6",
  "client": "مؤسسة الحقيبة الشتوية",
  "type": "motion"
 },
 {
  "id": "p4",
  "client": "مطعم كاري هاوس",
  "type": "post",
  "image": "media/posts/p4.webp",
  "round": true
 },
 {
  "id": "ad2",
  "client": "أكاديمية الماهر الرياضية",
  "type": "ad"
 },
 {
  "id": "festmod",
  "client": "أكاديمية الماهر الرياضية",
  "type": "event"
 },
 {
  "id": "ph11",
  "client": "أكاديمية الماهر الرياضية",
  "type": "photo",
  "image": "media/photos/ph11.jpg"
 },
 {
  "id": "p5",
  "client": "مطعم كاري هاوس",
  "type": "post",
  "image": "media/posts/p5.webp",
  "round": true
 },
 {
  "id": "recapA",
  "client": "أكاديمية الماهر الرياضية",
  "type": "event"
 },
 {
  "id": "p6",
  "client": "أكاديمية الماهر الرياضية",
  "type": "post",
  "image": "media/posts/p6.jpg"
 },
 {
  "id": "ph3",
  "client": "أكاديمية الماهر الرياضية",
  "type": "photo",
  "image": "media/photos/ph3.jpg"
 },
 {
  "id": "ph4",
  "client": "أكاديمية الماهر الرياضية",
  "type": "photo",
  "image": "media/photos/ph4.jpg"
 },
 {
  "id": "ph9",
  "client": "أكاديمية الماهر الرياضية",
  "type": "photo",
  "image": "media/photos/ph9.jpg"
 },
 {
  "id": "one",
  "client": "أكاديمية الماهر الرياضية",
  "type": "challenge"
 },
 {
  "id": "career",
  "client": "أكاديمية الماهر الرياضية",
  "type": "challenge"
 },
 {
  "id": "reverse",
  "client": "أكاديمية الماهر الرياضية",
  "type": "challenge"
 },
 {
  "id": "letters",
  "client": "أكاديمية الماهر الرياضية",
  "type": "challenge"
 },
 {
  "id": "aloula12",
  "client": "أكاديمية الأولى الرياضية",
  "type": "ad"
 },
 {
  "id": "aloula45",
  "client": "أكاديمية الأولى الرياضية",
  "type": "challenge"
 },
 {
  "id": "aloula20",
  "client": "أكاديمية الأولى الرياضية",
  "type": "event"
 },
 {
  "id": "aloula42",
  "client": "أكاديمية الأولى الرياضية",
  "type": "challenge"
 },
 {
  "id": "aloula52",
  "client": "أكاديمية الأولى الرياضية",
  "type": "challenge"
 },
 {
  "id": "aloula55",
  "client": "أكاديمية الأولى الرياضية",
  "type": "challenge"
 },
 {
  "id": "aloula54",
  "client": "أكاديمية الأولى الرياضية",
  "type": "challenge"
 },
 {
  "id": "aloula51",
  "client": "أكاديمية الأولى الرياضية",
  "type": "challenge"
 }
];

/* الخدمات */
const SERVICES = [
  ["إعلانات قصيرة", "من الفكرة إلى مقطع جاهز للنشر.", "ad"],
  ["موشن وأنيميشن", "قصص ونصوص متحركة بدون تصوير.", "motion"],
  ["سلاسل وتحديات", "قالب ثابت بهوية جهتك.", "challenge"],
  ["تغطية وملخصات", "أهم لحظات الحدث في دقيقة.", "event"],
  ["تصوير فوتوغرافي", "لقطات للمباريات واللاعبين والفعاليات.", "photo"],
  ["تصميم بوستات", "بوستات وهايلايت بهوية جهتك.", "post"],
];

/* أسئلة خانة التواصل: السؤال، عنوانه في الرسالة، الاختيارات */
const ASK = [
  ["وش تحتاج؟", "أحتاج", ["إعلان", "موشن وأنيميشن", "تحديات", "تغطية", "تصوير", "كتابة محتوى", "بوستات"]],
  ["وش نشاطك؟", "نشاطي", ["أكاديمية أو نادي", "مطعم أو كوفي", "شركة أو مؤسسة", "مدرسة", "شي ثاني"]],
  ["متى تبغاه؟", "الموعد", ["هالأسبوع", "هالشهر", "ما هو مستعجل"]],
];
