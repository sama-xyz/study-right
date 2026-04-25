const gpaForm = document.getElementById("gpa-form");
const gpaResult = document.getElementById("gpa-result");
const studyForm = document.getElementById("study-form");
const studyList = document.getElementById("study-list");
const progressInput = document.getElementById("progress-input");
const progressFill = document.getElementById("progress-fill");
const progressValue = document.getElementById("progress-value");
const progressWrap = document.querySelector(".progress-wrap");
const langToggle = document.getElementById("lang-toggle");

const translations = {
  en: {
    brand: "GradePilot",
    tag: "Study smarter, score higher",
    heroTitle: "Study tips, GPA tools, and progress tracking in one place.",
    heroText: "Create better habits and monitor your academic improvement every week.",
    tip1Title: "Break tasks into blocks",
    tip1Text: "Split hard chapters into small goals you can finish daily.",
    tip2Title: "Practice with past papers",
    tip2Text: "Solve old exam questions to improve speed and confidence.",
    tip3Title: "Review before sleep",
    tip3Text: "Quick night revision helps your memory retention.",
    gpaTitle: "GPA Calculator",
    gpaBtn: "Calculate GPA",
    trackerTitle: "Study Tracking System",
    trackBtn: "Add Session",
    progressTitle: "Improvement Progress",
    progressText: "Move the slider to update your study improvement progress."
  },
  ar: {
    brand: "مسار الدرجات",
    tag: "ادرس بذكاء وحقق درجات أعلى",
    heroTitle: "نصائح دراسية وأداة GPA وتتبع للتقدم في مكان واحد.",
    heroText: "ابن عادات أفضل وتابع تطورك الأكاديمي كل أسبوع.",
    tip1Title: "قسم المهام إلى أجزاء",
    tip1Text: "حوّل الفصول الصعبة إلى أهداف يومية صغيرة.",
    tip2Title: "تدرب على اختبارات سابقة",
    tip2Text: "حل الأسئلة القديمة لتحسين السرعة والثقة.",
    tip3Title: "راجع قبل النوم",
    tip3Text: "مراجعة قصيرة ليلًا تساعد على تثبيت المعلومات.",
    gpaTitle: "حاسبة المعدل التراكمي",
    gpaBtn: "احسب المعدل",
    trackerTitle: "نظام تتبع الدراسة",
    trackBtn: "إضافة جلسة",
    progressTitle: "مؤشر التحسن",
    progressText: "حرّك الشريط لتحديث نسبة تحسنك في الدراسة."
  }
};

let currentLang = "en";

function applyLanguage(lang) {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.body.classList.toggle("ar", lang === "ar");
  langToggle.textContent = lang === "ar" ? "EN" : "AR";

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    node.textContent = translations[lang][key] || "";
  });

  const taskInput = document.getElementById("task-name");
  const hourInput = document.getElementById("hours");
  taskInput.placeholder = lang === "ar" ? "مهمة دراسية" : "Study task";
  hourInput.placeholder = lang === "ar" ? "عدد الساعات" : "Hours";
}

langToggle.addEventListener("click", () => {
  currentLang = currentLang === "en" ? "ar" : "en";
  applyLanguage(currentLang);
});

applyLanguage(currentLang);

gpaForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const ids = ["g1", "g2", "g3", "g4"];
  const grades = ids.map((id) => Number(document.getElementById(id).value));
  const gpa = grades.reduce((sum, num) => sum + num, 0) / grades.length;

  gpaResult.textContent =
    currentLang === "ar"
      ? `معدلك الحالي هو ${gpa.toFixed(2)} من 4.00`
      : `Your current GPA is ${gpa.toFixed(2)} / 4.00`;
});

studyForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const task = document.getElementById("task-name").value.trim();
  const hours = Number(document.getElementById("hours").value);

  if (!task || Number.isNaN(hours)) {
    return;
  }

  const item = document.createElement("li");
  item.textContent =
    currentLang === "ar"
      ? `${task} - ${hours.toFixed(1)} ساعة`
      : `${task} - ${hours.toFixed(1)} hour(s)`;

  studyList.appendChild(item);
  studyForm.reset();
});

progressInput.addEventListener("input", (event) => {
  const value = Number(event.target.value);
  progressFill.style.width = `${value}%`;
  progressValue.textContent = `${value}%`;
  progressWrap.setAttribute("aria-valuenow", String(value));
});
