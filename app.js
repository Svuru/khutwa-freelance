// khutwa-freelance — بيانات تجريبية للعرض فقط.
// ⚠️ استبدل WHATSAPP_NUMBER برقم واتساب الحقيقي، وبدّل مصفوفة SERVICES
// بخدمات ومستقلين حقيقيين. التفاصيل في README.md.
var WHATSAPP_NUMBER = "201000000000"; // رقم تجريبي — ضع رقمك بصيغة دولية بدون + أو مسافات

var SERVICES = [
  {
    id: 1, name: "سارة أحمد", service: "تصميم هوية وشعارات", category: "تصميم",
    description: "تصميم شعار وهوية بصرية كاملة لعلامتك التجارية، مع ملفات جاهزة للطباعة والسوشيال ميديا.",
    priceFrom: 500, currency: "جنيه", deliveryDays: 3, rating: 4.9, reviews: 12,
    features: ["3 مقترحات للشعار", "ملفات PNG و SVG", "دليل ألوان وخطوط"]
  },
  {
    id: 2, name: "أحمد علي", service: "تطوير مواقع", category: "برمجة",
    description: "بناء موقع سريع ومتجاوب مع الموبايل، صفحة تعريفية أو متجر بسيط، مع ربط النماذج والتحليلات.",
    priceFrom: 1500, currency: "جنيه", deliveryDays: 7, rating: 5.0, reviews: 21,
    features: ["تصميم متجاوب مع الموبايل", "تحسين سرعة و SEO أساسي", "تسليم مع شرح تشغيل"]
  },
  {
    id: 3, name: "ليلى حسن", service: "كتابة محتوى ومقالات", category: "كتابة",
    description: "مقالات ومنشورات عربية واضحة ومقنعة، متوافقة مع محركات البحث ومناسبة لجمهورك.",
    priceFrom: 300, currency: "جنيه", deliveryDays: 2, rating: 4.8, reviews: 9,
    features: ["مراجعة لغوية كاملة", "كلمات مفتاحية SEO", "تسليم خلال 48 ساعة"]
  },
  {
    id: 4, name: "عمر خالد", service: "إدارة حملات تسويق", category: "تسويق",
    description: "إدارة حملات إعلانية على فيسبوك وإنستجرام، مع تقرير أسبوعي واضح بالنتائج والتكلفة.",
    priceFrom: 800, currency: "جنيه", deliveryDays: 5, rating: 4.9, reviews: 15,
    features: ["خطة إعلانية شهرية", "تقرير أسبوعي بالنتائج", "إدارة ميزانية الإعلانات"]
  },
  {
    id: 5, name: "مريم سامي", service: "ترجمة إنجليزي – عربي", category: "ترجمة",
    description: "ترجمة دقيقة لوثائق ومقالات ومحتوى مواقع، بأسلوب عربي سليم وطبيعي مش حرفي.",
    priceFrom: 200, currency: "جنيه", deliveryDays: 1, rating: 4.7, reviews: 8,
    features: ["مراجعة لغوية بعد الترجمة", "تسليم في نفس اليوم للنصوص القصيرة", "سرية كاملة للملفات"]
  },
  {
    id: 6, name: "كريم محمد", service: "تطوير تطبيقات موبايل", category: "برمجة",
    description: "تطبيق موبايل بسيط وسريع لنظامي أندرويد و iOS من كود واحد، مع واجهة عربية.",
    priceFrom: 2000, currency: "جنيه", deliveryDays: 10, rating: 4.9, reviews: 6,
    features: ["يعمل على أندرويد و iOS", "ربط مع واجهات API", "دعم بعد التسليم لمدة أسبوعين"]
  }
];

var state = { query: "", category: "all" };

function whatsappLink(service, freelancer, extra) {
  var lines = ["مرحبًا، أنا مهتم بخدمة: " + service, "المستقل: " + freelancer];
  if (extra) { lines.push(extra); }
  lines.push("ممكن نبدأ؟");
  return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(lines.join("\n"));
}

function escapeHtml(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function renderCards() {
  var container = document.getElementById("cards");
  var empty = document.getElementById("empty");
  var count = document.getElementById("results-count");
  var q = state.query.trim();
  var list = SERVICES.filter(function (s) {
    var inCategory = state.category === "all" || s.category === state.category;
    var inQuery = !q || (s.service + " " + s.name + " " + s.category + " " + s.description).indexOf(q) !== -1;
    return inCategory && inQuery;
  });
  count.textContent = "معروض " + list.length + " من " + SERVICES.length + " خدمات (أمثلة تجريبية).";
  empty.hidden = list.length !== 0;
  container.innerHTML = list.map(function (s) {
    return '' +
      '<article class="card">' +
        '<div class="card-top"><div class="avatar">' + escapeHtml(s.name.charAt(0)) + '</div>' +
        '<span class="badge">' + escapeHtml(s.category) + '</span></div>' +
        '<h3>' + escapeHtml(s.service) + '</h3>' +
        '<p class="freelancer">مع ' + escapeHtml(s.name) + ' <span class="sample-tag">مثال</span></p>' +
        '<p class="desc">' + escapeHtml(s.description) + '</p>' +
        '<div class="meta"><span>يبدأ من <strong>' + s.priceFrom + ' ' + escapeHtml(s.currency) + '</strong> *</span>' +
        '<span>التسليم: <strong>' + s.deliveryDays + ' أيام</strong></span>' +
        '<span>التقييم: <strong>★ ' + s.rating.toFixed(1) + '</strong> (' + s.reviews + ')</span></div>' +
        '<div class="card-actions">' +
          '<button class="btn btn-outline" type="button" data-details="' + s.id + '">شوف التفاصيل</button>' +
          '<a class="btn btn-whatsapp" href="' + whatsappLink(s.service, s.name) + '" target="_blank" rel="noopener">اطلب عبر واتساب</a>' +
        '</div>' +
        '<small class="freelancer">* سعر توضيحي للعرض فقط.</small>' +
      '</article>';
  }).join("");
}

function openDetails(id) {
  var s = null;
  for (var i = 0; i < SERVICES.length; i++) { if (SERVICES[i].id === id) { s = SERVICES[i]; } }
  if (!s) { return; }
  var body = document.getElementById("modal-body");
  body.innerHTML =
    '<span class="badge">' + escapeHtml(s.category) + '</span>' +
    '<h3 id="modal-title">' + escapeHtml(s.service) + '</h3>' +
    '<p class="freelancer">مع ' + escapeHtml(s.name) + ' — التقييم ★ ' + s.rating.toFixed(1) + ' (' + s.reviews + ' تقييمات) — مثال تجريبي</p>' +
    '<p>' + escapeHtml(s.description) + '</p>' +
    '<div class="meta"><span>يبدأ من <strong>' + s.priceFrom + ' ' + escapeHtml(s.currency) + '</strong> *</span>' +
    '<span>التسليم: <strong>' + s.deliveryDays + ' أيام</strong></span></div>' +
    '<h4>تشمل الخدمة:</h4><ul>' +
    s.features.map(function (f) { return "<li>" + escapeHtml(f) + "</li>"; }).join("") +
    '</ul>' +
    '<p><small>* السعر والمميزات توضيحية للعرض فقط.</small></p>' +
    '<a class="btn btn-whatsapp" href="' + whatsappLink(s.service, s.name) + '" target="_blank" rel="noopener">اطلب الخدمة دي عبر واتساب</a>';
  document.getElementById("modal").hidden = false;
}

function closeModal() { document.getElementById("modal").hidden = true; }

function fillServiceSelect() {
  var select = document.getElementById("request-service");
  select.innerHTML = SERVICES.map(function (s) {
    return '<option value="' + s.id + '">' + escapeHtml(s.service) + ' — ' + escapeHtml(s.name) + '</option>';
  }).join("");
}

document.addEventListener("DOMContentLoaded", function () {
  fillServiceSelect();
  renderCards();

  document.getElementById("search").addEventListener("input", function (e) {
    state.query = e.target.value;
    renderCards();
  });

  document.getElementById("filters").addEventListener("click", function (e) {
    var btn = e.target.closest(".filter-btn");
    if (!btn) { return; }
    state.category = btn.getAttribute("data-category");
    var buttons = document.querySelectorAll(".filter-btn");
    for (var i = 0; i < buttons.length; i++) { buttons[i].classList.toggle("active", buttons[i] === btn); }
    renderCards();
  });

  document.getElementById("cards").addEventListener("click", function (e) {
    var btn = e.target.closest("[data-details]");
    if (btn) { openDetails(Number(btn.getAttribute("data-details"))); }
  });

  document.getElementById("modal-close").addEventListener("click", closeModal);
  document.getElementById("modal-backdrop").addEventListener("click", closeModal);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { closeModal(); } });

  document.getElementById("request-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var consent = document.getElementById("consent");
    if (consent && !consent.checked) {
      alert("من فضلك وافق على شروط الاستخدام وسياسة الخصوصية أولًا.");
      return;
    }
    if (!window.KhutwaAuth || !window.KhutwaAuth.isSignedIn()) {
      if (window.KhutwaAuth) { window.KhutwaAuth.openLogin("سجّل الدخول أولًا عشان تبعت الطلب."); }
      return;
    }
    var select = document.getElementById("request-service");
    var s = null;
    for (var i = 0; i < SERVICES.length; i++) { if (String(SERVICES[i].id) === select.value) { s = SERVICES[i]; } }
    if (!s) { return; }
    var name = document.getElementById("request-name").value.trim();
    var details = document.getElementById("request-details").value.trim();
    var extra = "اسم العميل: " + name + "\nتفاصيل الطلب: " + details;
    window.open(whatsappLink(s.service, s.name, extra), "_blank", "noopener");
  });
});
