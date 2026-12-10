// khutwa-freelance — تسجيل الدخول عبر Supabase.
// ============================================================
// ⚠️ إعداد مطلوب قبل أن يعمل تسجيل الدخول:
// 1) أنشئ مشروعًا مجانيًا على https://supabase.com
// 2) فعّل Email OTP من Authentication ← Providers ← Email
// 3) فعّل Google من Authentication ← Providers ← Google
// 4) ضع Site URL و Redirect URL = https://svuru.github.io/khutwa-freelance/
// 5) انسخ Project URL و anon key من Settings ← API والصقهما هنا.
// ⚠️ لا تضع مفتاح service_role هنا أبدًا — هو مفتاح إداري سري.
// طالما بقيت القيم الافتراضية أدناه، سيعرض الموقع رسالة
// "لم يتم إعداد تسجيل الدخول بعد" بدلًا من أن يتعطل.
// ============================================================
var SUPABASE_URL = "https://YOUR-PROJECT.supabase.co"; // ضع رابط مشروع Supabase هنا
var SUPABASE_ANON_KEY = "YOUR-ANON-KEY"; // ضع مفتاح anon هنا (المفتاح العام، وليس service_role)

var CONFIGURED = SUPABASE_URL.indexOf("YOUR-PROJECT") === -1 &&
  SUPABASE_ANON_KEY.indexOf("YOUR-ANON-KEY") === -1;

var supabaseClient = null;
var currentUser = null;
var pendingEmail = "";

function authConfigured() { return CONFIGURED && typeof window.supabase !== "undefined"; }

function initSupabase() {
  if (!authConfigured()) { return; }
  try {
    supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    supabaseClient.auth.getSession().then(function (res) {
      currentUser = res.data && res.data.session ? res.data.session.user : null;
      renderAuthArea();
    });
    supabaseClient.auth.onAuthStateChange(function (_event, session) {
      currentUser = session ? session.user : null;
      renderAuthArea();
    });
  } catch (err) {
    supabaseClient = null;
  }
}

function renderAuthArea() {
  var area = document.getElementById("auth-area");
  if (!area) { return; }
  if (currentUser) {
    area.innerHTML =
      '<span class="auth-email">' + escapeHtml(currentUser.email || "") + '</span>' +
      '<button class="btn btn-ghost-dark" type="button" id="auth-logout">تسجيل الخروج</button>';
    var out = document.getElementById("auth-logout");
    if (out) { out.addEventListener("click", signOut); }
  } else {
    area.innerHTML =
      '<button class="btn btn-auth" type="button" id="auth-login-btn">تسجيل الدخول</button>';
    var btn = document.getElementById("auth-login-btn");
    if (btn) { btn.addEventListener("click", function () { openLogin(); }); }
  }
}

function setAuthMsg(text, kind) {
  var el = document.getElementById("auth-msg");
  if (!el) { return; }
  el.textContent = text || "";
  el.className = "auth-msg" + (kind ? " " + kind : "");
}

function openLogin(message) {
  var modal = document.getElementById("auth-modal");
  if (!modal) { return; }
  modal.hidden = false;
  if (message) { setAuthMsg(message, ""); }
  else if (!authConfigured()) { setAuthMsg("لم يتم إعداد تسجيل الدخول بعد — على صاحب الموقع إدخال بيانات Supabase في ملف auth.js.", "error"); }
  else { setAuthMsg("", ""); }
}

function closeLogin() {
  var modal = document.getElementById("auth-modal");
  if (modal) { modal.hidden = true; }
}

function signOut() {
  if (supabaseClient) {
    supabaseClient.auth.signOut().then(function () {
      currentUser = null;
      renderAuthArea();
    });
  }
}

function signInWithGoogle() {
  if (!authConfigured()) {
    setAuthMsg("لم يتم إعداد تسجيل الدخول بعد — على صاحب الموقع إدخال بيانات Supabase في ملف auth.js.", "error");
    return;
  }
  supabaseClient.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: window.location.origin + window.location.pathname }
  }).then(function (res) {
    if (res.error) { setAuthMsg("تعذر تسجيل الدخول بجوجل: " + res.error.message, "error"); }
  });
}

function sendCode() {
  var email = document.getElementById("auth-email").value.trim();
  if (!email) { setAuthMsg("اكتب بريدك الإلكتروني أولًا.", "error"); return; }
  if (!authConfigured()) {
    setAuthMsg("لم يتم إعداد تسجيل الدخول بعد — على صاحب الموقع إدخال بيانات Supabase في ملف auth.js.", "error");
    return;
  }
  setAuthMsg("جارٍ إرسال الكود…", "");
  supabaseClient.auth.signInWithOtp({ email: email }).then(function (res) {
    if (res.error) { setAuthMsg("تعذر إرسال الكود: " + res.error.message, "error"); return; }
    pendingEmail = email;
    document.getElementById("auth-code-step").hidden = false;
    setAuthMsg("تم إرسال كود من 6 أرقام إلى بريدك — اكتبه هنا.", "ok");
  });
}

function verifyCode() {
  var code = document.getElementById("auth-code").value.trim();
  if (!pendingEmail || !code) { setAuthMsg("اكتب الكود الذي وصلك على البريد.", "error"); return; }
  if (!authConfigured()) {
    setAuthMsg("لم يتم إعداد تسجيل الدخول بعد — على صاحب الموقع إدخال بيانات Supabase في ملف auth.js.", "error");
    return;
  }
  setAuthMsg("جارٍ تأكيد الكود…", "");
  supabaseClient.auth.verifyOtp({ email: pendingEmail, token: code, type: "email" }).then(function (res) {
    if (res.error) { setAuthMsg("الكود غير صحيح أو منتهي — جرّب إرسال كود جديد.", "error"); return; }
    currentUser = res.data && res.data.user ? res.data.user : null;
    setAuthMsg("تم تسجيل الدخول بنجاح.", "ok");
    renderAuthArea();
    setTimeout(closeLogin, 800);
  });
}

// واجهة يستخدمها app.js للتحقق قبل فتح واتساب.
window.KhutwaAuth = {
  isSignedIn: function () { return !!currentUser; },
  openLogin: openLogin,
  signOut: signOut
};

document.addEventListener("DOMContentLoaded", function () {
  initSupabase();
  renderAuthArea();

  var closeBtn = document.getElementById("auth-close");
  if (closeBtn) { closeBtn.addEventListener("click", closeLogin); }
  var backdrop = document.getElementById("auth-backdrop");
  if (backdrop) { backdrop.addEventListener("click", closeLogin); }
  var googleBtn = document.getElementById("auth-google");
  if (googleBtn) { googleBtn.addEventListener("click", signInWithGoogle); }
  var sendBtn = document.getElementById("auth-send-code");
  if (sendBtn) { sendBtn.addEventListener("click", sendCode); }
  var verifyBtn = document.getElementById("auth-verify-code");
  if (verifyBtn) { verifyBtn.addEventListener("click", verifyCode); }
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { closeLogin(); } });

  // منع فتح واتساب قبل تسجيل الدخول: أي رابط wa.me يفتح نافذة الدخول أولًا.
  document.addEventListener("click", function (e) {
    var link = e.target.closest ? e.target.closest('a[href^="https://wa.me"]') : null;
    if (!link) { return; }
    if (!currentUser) {
      e.preventDefault();
      openLogin("سجّل الدخول أولًا عشان تطلب عبر واتساب.");
    }
  });
});
