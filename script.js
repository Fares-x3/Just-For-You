/* =========================================================
   عدّل البيانات دي عشان الموقع يبقى بتاعكم أنتم
   ========================================================= */
const CONFIG = {
  password: "love",                 // كلمة السر لفتح الموقع
  previewMode: true,                // true للمعاينة الآن، false قبل نشر الموقع لحبيبتك
  startDate: "2025-01-01",          // تاريخ بداية علاقتكم: سنة-شهر-يوم
  herName: "يا أجمل إنسانة",        // اسمها أو الدلع اللي بتناديها بيه
  letter: `مش عارف أبدأ كلامي منين، بس عارف إن وجودك في حياتي فرق معايا كتير.
في تفاصيل صغيرة منك بتخلّي يومي أحلى، وفي ضحكة منك قادرة تغيّر مزاجي كله.
عملتلك الموقع ده عشان أقولك إنك غالية عندي، وإن كل ذكرى بينا ليها مكان جميل في قلبي.
أتمنى نفضل نعمل ذكريات حلوة كتير، ونفضل نختار بعض كل يوم. ♥`,
  secretMessage: `وسط كل الناس وكل الصدف، أنا ممتن إن طريقنا اتقابل. نفسي أفضل سبب صغير من أسباب ابتسامتك، وأكون جنبك في الأيام الحلوة والصعبة. إنتِ مش مجرد شخص بحبه.. إنتِ حكاية نفسي تكمل. ♥`
};

const $ = (id) => document.getElementById(id);

// شاشة الدخول
function unlock() {
  const entered = $("passwordInput").value;
  if (entered === CONFIG.password) {
    $("lockScreen").classList.add("hidden");
    document.body.style.background = "#3b0d1d";
    // وضع المعاينة يسمح لك بمشاهدة كل المحتوى الآن. اقفله قبل النشر.
    if (CONFIG.previewMode) {
      revealTheSurprise();
    } else if (new Date() < NEW_YEAR_MOMENT) {
      $("countdownScreen").classList.remove("hidden");
      updateNewYearCountdown();
      countdownTimer = setInterval(updateNewYearCountdown, 250);
    } else {
      revealTheSurprise();
    }
  } else {
    $("errorMessage").textContent = "مش دي كلمة السر.. جربي تاني يا قمر ♥";
    $("passwordInput").value = "";
    $("passwordInput").focus();
  }
}
$("unlockButton").addEventListener("click", unlock);
$("passwordInput").addEventListener("keydown", (event) => {
  if (event.key === "Enter") unlock();
});

// موعد فتح المفاجأة: منتصف الليل مع بداية 1 يناير 2027 (بتوقيت جهازها).
const NEW_YEAR_MOMENT = new Date(2027, 0, 1, 0, 0, 0, 0);
let countdownTimer = null;

function updateNewYearCountdown() {
  const remaining = NEW_YEAR_MOMENT.getTime() - Date.now();
  if (remaining <= 0) {
    if (countdownTimer) clearInterval(countdownTimer);
    revealTheSurprise();
    return;
  }
  let time = remaining;
  const days = Math.floor(time / 86400000); time %= 86400000;
  const hours = Math.floor(time / 3600000); time %= 3600000;
  const minutes = Math.floor(time / 60000);
  const seconds = Math.floor((time % 60000) / 1000);
  $("countDays").textContent = String(days).padStart(2, "0");
  $("countHours").textContent = String(hours).padStart(2, "0");
  $("countMinutes").textContent = String(minutes).padStart(2, "0");
  $("countSeconds").textContent = String(seconds).padStart(2, "0");
}

// إظهار كل أقسام الموقع عند حلول الموعد فقط.
function revealTheSurprise() {
  $("countdownScreen").classList.add("hidden");
  $("siteContent").classList.remove("hidden");
  $("siteContent").classList.add("reveal-celebration");
  document.body.style.background = "#f8e9e8";
  initializeSite();
  launchConfetti();
  setTimeout(() => $("siteContent").classList.remove("reveal-celebration"), 1500);
}

function launchConfetti() {
  const holder = $("floatingHearts");
  const symbols = ["♥", "♡", "✦", "✧", "🎉"];
  for (let i = 0; i < 55; i++) {
    const piece = document.createElement("span");
    piece.className = "float-heart";
    piece.textContent = symbols[i % symbols.length];
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.fontSize = `${14 + Math.random() * 20}px`;
    piece.style.animationDuration = `${3 + Math.random() * 4}s`;
    piece.style.animationDelay = `${Math.random() * .8}s`;
    holder.appendChild(piece);
    setTimeout(() => piece.remove(), 8000);
  }
}

// تهيئة المحتوى بعد فتح الموقع
function initializeSite() {
  $("letterText").textContent = CONFIG.letter;
  $("secretMessage").textContent = CONFIG.secretMessage;
  $("todayDate").textContent = new Date().toLocaleDateString("ar-EG", {
    year: "numeric", month: "long", day: "numeric"
  });
  document.title = `Just For ${CONFIG.herName}`;
  updateCounter();
  setInterval(updateCounter, 1000);
  startFloatingHearts();
}

// عداد الوقت منذ بداية العلاقة
function updateCounter() {
  const start = new Date(`${CONFIG.startDate}T00:00:00`);
  const now = new Date();
  if (Number.isNaN(start.getTime())) return;
  let diff = Math.max(0, now - start);
  const days = Math.floor(diff / 86400000);
  diff %= 86400000;
  const hours = Math.floor(diff / 3600000);
  diff %= 3600000;
  const minutes = Math.floor(diff / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  $("days").textContent = days;
  $("hours").textContent = String(hours).padStart(2, "0");
  $("minutes").textContent = String(minutes).padStart(2, "0");
  $("seconds").textContent = String(seconds).padStart(2, "0");
}

// أسباب الحب
const reasons = [
  "عشان ضحكتك بتخلّي الدنيا أخف ♥",
  "عشان وجودك لوحده بيطمنّي.",
  "عشان تفاصيلك الصغيرة عندي كبيرة.",
  "عشان بعرف أكون على طبيعتي معاكي.",
  "عشان قلبك وروحك الحلوة.",
  "عشان كل يوم بلاقي سبب جديد أحبك.",
  "عشان إنتِ إنتِ.. وده كفاية جدًا."
];
let reasonIndex = -1;
$("reasonButton").addEventListener("click", () => {
  reasonIndex = (reasonIndex + 1) % reasons.length;
  $("reasonText").textContent = reasons[reasonIndex];
});

// الرسالة السرية
$("secretButton").addEventListener("click", () => {
  $("secretMessage").classList.toggle("hidden");
  $("secretButton").textContent = $("secretMessage").classList.contains("hidden")
    ? "افتحي رسالتي السرية ♥" : "اقفلي الرسالة";
});

// معرض الصور وتكبيرها
document.querySelectorAll(".photo-card").forEach(card => {
  card.addEventListener("click", () => {
    const img = card.querySelector("img");
    if (!img || img.style.display === "none" || !img.complete || img.naturalWidth === 0) {
      alert("ضيف الصورة الأول داخل مجلد photos بنفس الاسم المكتوب في الكارت.");
      return;
    }
    $("lightboxImage").src = card.dataset.photo;
    $("lightboxCaption").textContent = card.dataset.caption;
    $("lightbox").classList.remove("hidden");
  });
});
function closeLightbox() {
  $("lightbox").classList.add("hidden");
  $("lightboxImage").src = "";
}
$("closeLightbox").addEventListener("click", closeLightbox);
$("lightbox").addEventListener("click", e => {
  if (e.target === $("lightbox")) closeLightbox();
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeLightbox();
});

// مشغل الأغنية: اختار ملف صوتي من جهازك
const audio = $("audioPlayer");
const record = $("record");
$("songFile").addEventListener("change", event => {
  const file = event.target.files[0];
  if (!file) return;
  audio.src = URL.createObjectURL(file);
  $("songTitle").textContent = file.name.replace(/\.[^/.]+$/, "");
  $("audioStatus").textContent = "الأغنية جاهزة للتشغيل";
  $("playButton").textContent = "▶";
});
async function toggleAudio() {
  if (!audio.src) {
    $("songFile").click();
    return;
  }
  if (audio.paused) {
    try {
      await audio.play();
      $("playButton").textContent = "Ⅱ";
      $("audioStatus").textContent = "شغالة.. ♥";
      record.classList.add("playing");
    } catch {
      $("audioStatus").textContent = "اختار الأغنية وجرب تاني";
    }
  } else {
    audio.pause();
    $("playButton").textContent = "▶";
    $("audioStatus").textContent = "متوقفة مؤقتًا";
    record.classList.remove("playing");
  }
}
$("playButton").addEventListener("click", toggleAudio);
$("musicToggle").addEventListener("click", toggleAudio);
audio.addEventListener("ended", () => {
  $("playButton").textContent = "▶";
  $("audioStatus").textContent = "خلصت الأغنية ♥";
  record.classList.remove("playing");
});

// قلوب متحركة خفيفة
function startFloatingHearts() {
  const holder = $("floatingHearts");
  setInterval(() => {
    const heart = document.createElement("span");
    heart.className = "float-heart";
    heart.textContent = Math.random() > .5 ? "♥" : "♡";
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.fontSize = `${12 + Math.random() * 18}px`;
    heart.style.animationDuration = `${6 + Math.random() * 5}s`;
    holder.appendChild(heart);
    setTimeout(() => heart.remove(), 11500);
  }, 1500);
}

// فتح الموقع تلقائيًا أثناء المعاينة: بدون كلمة سر وبدون انتظار العد التنازلي.
if (CONFIG.previewMode) {
  $("lockScreen").classList.add("hidden");
  revealTheSurprise();
}
