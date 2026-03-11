// ================= DATE & TIME =================
function updateDateTime() {
  const now = new Date();
  const el = document.getElementById("dateTime");
  if (!el) return;

  const timeEl = el.querySelector(".dateTime-time");
  const dateEl = el.querySelector(".dateTime-date");

  const timeText = now.toLocaleTimeString("en-PH", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  });

  const dateText = now.toLocaleDateString("en-PH", {
    weekday: "short",
    month: "long",
    day: "2-digit",
    year: "numeric"
  });

  if (timeEl) timeEl.textContent = timeText;
  if (dateEl) dateEl.textContent = dateText;
}
setInterval(updateDateTime, 1000);
updateDateTime();

// ================= LANGUAGE =================
const LANG_KEY = "kiosk_lang";

function getSavedLang() {
  return localStorage.getItem(LANG_KEY) || "en";
}

function saveLang(lang) {
  localStorage.setItem(LANG_KEY, lang);
}

function setActiveLanguageChip(lang) {
  document.querySelectorAll("#languageSwitch .lang-chip").forEach(btn => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
  });
}

function applyDeptLanguage(lang) {
  const selTitle = document.getElementById("selectDeptTitle");
  const selText = document.getElementById("selectDeptText");
  const hintText = document.getElementById("swipeHintText");

  if (lang === "tl") {
    if (selTitle) selTitle.textContent = "Pumili ng Departamento";
    if (selText) selText.textContent =
      "Mangyaring pumili ng departamento sa listahan upang makita ang tsarter ng mamamayan.";
    if (hintText) hintText.textContent = "I-drag pataas / pababa";
  } else {
    if (selTitle) selTitle.textContent = "Select a Department";
    if (selText) selText.textContent =
      "Please choose a department from the list to view its citizen’s charter.";
    if (hintText) hintText.textContent = "Drag up / down";
  }

  if (currentDeptIndex >= 0) {
    const dept = departments[currentDeptIndex];
    const desc = document.getElementById("deptDescription");
    if (desc) desc.textContent = getDeptDescriptionForLang(dept);
  }
}

function initDeptLanguageControl() {
  const switchWrap = document.getElementById("languageSwitch");
  if (!switchWrap) return;

  const saved = getSavedLang();
  applyDeptLanguage(saved);
  setActiveLanguageChip(saved);

  switchWrap.querySelectorAll(".lang-chip").forEach(btn => {
    btn.addEventListener("click", () => {
      const lang = btn.dataset.lang;
      saveLang(lang);
      applyDeptLanguage(lang);
      setActiveLanguageChip(lang);
    });
  });
}

// ================= DEPARTMENT DESCRIPTION TRANSLATIONS =================
const deptDescTL = {
  "MAYOR SECRETARIAT’S SERVICES":
    "Nagbibigay ng administratibong suporta at nag-aasikaso ng dokumentasyon para sa Opisina ng Alkalde.",

  "HUMAN RESOURCE MANAGEMENT OFFICE SERVICES":
    "Namamahala sa talaan ng empleyado, pagre-recruit, at iba pang serbisyong pang-personnel.",

  "INFORMATION COMMUNICATIONS AND TECHNOLOGY DIVISION SERVICES":
    "Nangangalaga sa IT infrastructure, mga sistema, at digital services ng munisipyo.",

  "MARKET ADMINISTRATION SERVICE":
    "Namamahala sa operasyon ng pampublikong pamilihan at pamamahala ng mga tindero.",

  "MUNICIPAL ACCOUNTING OFFICE CITIZEN'S CHARTER":
    "Nagbibigay ng malinaw, tumpak, at episyenteng serbisyong pampinansyal para sa responsable at tapat na pamamahala.",

  "MUNICIPAL AGRICULTURE'S OFFICE CITIZEN'S CHART":
    "Nagbibigay ng suporta sa agrikultura, tulong sa pagsasaka, at programang pangmatagalang kaunlaran para sa mga magsasaka at seguridad sa pagkain.",

  "MUNICIPAL ASSESSORS OFFICE’S SERVICES":
    "Tumutugon sa pagtatasa at pagpapahalaga ng ari-arian at pagpapanatili ng tamang rekord upang matiyak ang patas at malinaw na pagbubuwis.",

  "MUNICIPAL BUDGET OFFICE’S SERVICES":
    "Naghahanda at namamahala sa paglalaan ng badyet ng munisipyo.",

  "MUNICIPAL CIVIL REGISTRAR OFFICE’S SERVICES":
    "Nag-aasikaso ng rehistro ng kapanganakan, kasal, at kamatayan.",

  "MUNICIPAL DISASTER RISK REDUCTION MANAGEMENT OFFICE’S SERVICES":
    "Nagpapatupad ng mga programa sa paghahanda at pagbawas ng panganib sa sakuna.",

  "MUNICIPAL ENGINEERING OFFICE’S SERVICES":
    "Nangangasiwa sa mga proyekto sa imprastraktura at pagpapaunlad na may kaugnayan sa engineering.",

  "MUNICIPAL ENVIRONMENTAL & NATURAL RESOURCES OFFICE’S SERVICES":
    "Sumusuporta sa mga programa para sa pangangalaga ng kalikasan at likas-yaman.",

  "MUNICIPAL HEALTH OFFICE’S SERVICES":
    "Nagbibigay ng serbisyong pangkalusugan at mga programang pangkalusugan para sa komunidad.",

  "MUNICIPAL LIBRARY’S SERVICES":
    "Nagbibigay ng serbisyong aklatan at sumusuporta sa pagbabasa at pagkatuto.",

  "MUNICIPAL PLANNING AND DEVELOPMENT COORDINATOR OFFICE’S SERVICES":
    "Sumusuporta sa pagpaplano, mga inisyatiba sa kaunlaran, at koordinasyon ng mga programa ng munisipyo.",

  "MUNICIPAL SOCIAL WELFARE DEVELOPMENT OFFICE.S SERVICES":
    "Nagbibigay ng mga programang pangkalinga at tulong para sa mamamayan.",

  "MUNICIPAL TREASURER’S OFFICES’S SERVICES":
    "Namamahala sa koleksiyon, pagbabayad, at iba pang serbisyong pang-treasury ng munisipyo.",

  "OFFICE OF THE MAYOR – BUSINESS PERMITS & LICENSES OFFICE’S SERVICES":
    "Nag-aasikaso ng business permits, licensing, at kaugnay na proseso.",

  "OFFICE OF THE MAYOR – TOURISM DIVISION SERVICES":
    "Nagtataguyod ng turismo at nagbibigay ng impormasyon tungkol sa mga destinasyon at programa.",

  "PUBLIC EMPLOYMENT SERVICES OFFICE":
    "Nagbibigay ng tulong sa paghahanap ng trabaho at job matching services.",

  "SANGGUNIANG BAYAN SECRETARIAT":
    "Sumusuporta sa dokumentasyon ng mga ordinansa at serbisyong sekretaryat para sa konseho.",

  "TRAFFIC MANAGEMENT GROUP":
    "Sumusuporta sa koordinasyon ng trapiko at mga programang pangkaligtasan sa kalsada."
};

function getDeptDescriptionForLang(dept) {
  const lang = getSavedLang();
  if (lang === "tl") return deptDescTL[dept.name] || dept.description;
  return dept.description;
}

// ================= DEPARTMENT DATA =================
const departments = [
  {
    name: "MAYOR SECRETARIAT’S SERVICES",
    images: [
      "pics/mayors/1.jpg",
      "pics/mayors/2.jpg",
      "pics/mayors/3.jpg",
      "pics/mayors/4.jpg",
      "pics/mayors/5.jpg",
      "pics/mayors/6.jpg",
      "pics/mayors/7.jpg"
    ],
    description: "Handles administrative support and documentation for the Office of the Mayor."
  },
  {
    name: "HUMAN RESOURCE MANAGEMENT OFFICE SERVICES",
    images: [
      "pics/human/1.jpg",
      "pics/human/2.jpg",
      "pics/human/3.jpg",
      "pics/human/4.jpg",
      "pics/human/5.jpg",
      "pics/human/6.jpg",
      "pics/human/7.jpg"
    ],
    description: "Manages employee records, recruitment, and personnel services."
  },
  {
    name: "INFORMATION COMMUNICATIONS AND TECHNOLOGY DIVISION SERVICES",
    images: [
      "pics/info/1.jpg",
      "pics/info/2.jpg",
      "pics/info/3.jpg"
    ],
    description: "Maintains IT infrastructure, systems, and digital services of the municipality."
  },
  {
    name: "MARKET ADMINISTRATION SERVICE",
    images: [
      "pics/market/1.jpg",
      "pics/market/2.jpg",
      "pics/market/3.jpg",
      "pics/market/4.jpg",
      "pics/market/5.jpg",
      "pics/market/6.jpg",
      "pics/market/7.jpg",
      "pics/market/8.jpg",
      "pics/market/9.jpg",
      "pics/market/10.jpg",
      "pics/market/11.jpg",
      "pics/market/12.jpg",
      "pics/market/13.jpg",
      "pics/market/14.jpg",
      "pics/market/15.jpg",
      "pics/market/16.jpg",
      "pics/market/17.jpg",
      "pics/market/18.jpg",
      "pics/market/19.jpg",
      "pics/market/20.jpg"
    ],
    description: "Oversees public market operations and vendor management."
  },
  {
    name: "MUNICIPAL ACCOUNTING OFFICE CITIZEN'S CHARTER",
    images: [
      "pics/muni/1.jpg",
      "pics/muni/2.jpg",
      "pics/muni/3.jpg",
      "pics/muni/4.jpg",
      "pics/muni/5.jpg",
      "pics/muni/6.jpg",
      "pics/muni/7.jpg",
      "pics/muni/8.jpg",
      "pics/muni/9.jpg"
    ],
    description: "Providing transparent, accurate, and efficient financial services in support of accountable local governance."
  },
  {
    name: "MUNICIPAL AGRICULTURE'S OFFICE CITIZEN'S CHART",
    images: [
      "pics/agriculture/1.jpg",
      "pics/agriculture/2.jpg",
      "pics/agriculture/3.jpg",
      "pics/agriculture/4.jpg",
      "pics/agriculture/5.jpg",
      "pics/agriculture/6.jpg",
      "pics/agriculture/7.jpg",
      "pics/agriculture/8.jpg",
      "pics/agriculture/9.jpg",
      "pics/agriculture/10.jpg",
      "pics/agriculture/11.jpg",
      "pics/agriculture/12.jpg",
      "pics/agriculture/13.jpg",
      "pics/agriculture/14.jpg",
      "pics/agriculture/15.jpg"
    ],
    description: "Provides agricultural support services, farming assistance, and sustainable development programs to empower local farmers and strengthen food security in the community."
  },
  {
    name: "MUNICIPAL ASSESSORS OFFICE’S SERVICES",
    images: [
      "pics/assessors/1.jpg",
      "pics/assessors/2.jpg",
      "pics/assessors/3.jpg",
      "pics/assessors/4.jpg",
      "pics/assessors/5.jpg",
      "pics/assessors/6.jpg",
      "pics/assessors/7.jpg",
      "pics/assessors/8.jpg",
      "pics/assessors/9.jpg",
      "pics/assessors/10.jpg",
      "pics/assessors/11.jpg",
      "pics/assessors/12.jpg",
      "pics/assessors/13.jpg",
      "pics/assessors/14.jpg",
      "pics/assessors/15.jpg",
      "pics/assessors/16.jpg",
      "pics/assessors/17.jpg",
      "pics/assessors/18.jpg",
      "pics/assessors/19.jpg",
      "pics/assessors/20.jpg",
      "pics/assessors/21.jpg",
      "pics/assessors/22.jpg"
    ],
    description: "Responsible for property assessment, valuation, and maintaining accurate real property records to ensure fair and transparent taxation within the municipality."
  },
  {
    name: "MUNICIPAL BUDGET OFFICE’S SERVICES",
    images: [
      "pics/bud/1.jpg",
      "pics/bud/2.jpg",
      "pics/bud/3.jpg",
      "pics/bud/4.jpg"
    ],
    description: "Prepares and manages the municipal budget allocations."
  },
  {
    name: "MUNICIPAL CIVIL REGISTRAR OFFICE’S SERVICES",
    images: [
      "pics/civil/1.jpg",
      "pics/civil/2.jpg",
      "pics/civil/3.jpg",
      "pics/civil/4.jpg",
      "pics/civil/5.jpg",
      "pics/civil/6.jpg",
      "pics/civil/7.jpg",
      "pics/civil/8.jpg",
      "pics/civil/9.jpg",
      "pics/civil/10.jpg",
      "pics/civil/11.jpg",
      "pics/civil/12.jpg",
      "pics/civil/13.jpg",
      "pics/civil/14.jpg",
      "pics/civil/15.jpg",
      "pics/civil/16.jpg",
      "pics/civil/17.jpg",
      "pics/civil/18.jpg"
    ],
    description: "Handles birth, marriage, and death records registration."
  },
  {
    name: "MUNICIPAL DISASTER RISK REDUCTION MANAGEMENT OFFICE’S SERVICES",
    images: [
      "pics/disaster/1.jpg",
      "pics/disaster/2.jpg"
    ],
    description: "Implements disaster preparedness and risk reduction programs."
  },
  {
    name: "MUNICIPAL ENGINEERING OFFICE’S SERVICES",
    images: [
      "pics/engineering/1.jpg",
      "pics/engineering/2.jpg",
      "pics/engineering/3.jpg",
      "pics/engineering/4.jpg",
      "pics/engineering/5.jpg",
      "pics/engineering/6.jpg",
      "pics/engineering/7.jpg",
      "pics/engineering/8.jpg",
      "pics/engineering/9.jpg",
      "pics/engineering/10.jpg",
      "pics/engineering/11.jpg",
      "pics/engineering/12.jpg",
      "pics/engineering/13.jpg",
      "pics/engineering/14.jpg",
      "pics/engineering/15.jpg",
      "pics/engineering/16.jpg",
      "pics/engineering/17.jpg",
      "pics/engineering/18.jpg",
      "pics/engineering/19.jpg",
      "pics/engineering/20.jpg",
      "pics/engineering/21.jpg",
      "pics/engineering/22.jpg",
      "pics/engineering/23.jpg"
    ],
    description: "Supervises infrastructure and engineering development projects."
  },
  {
    name: "MUNICIPAL ENVIRONMENTAL & NATURAL RESOURCES OFFICE’S SERVICES",
    images: [
      "pics/environment/1.jpg",
      "pics/environment/2.jpg",
      "pics/environment/3.jpg"
    ],
    description: "Supports programs for environmental management and natural resources protection."
  },
  {
    name: "MUNICIPAL HEALTH OFFICE’S SERVICES",
    images: [
      "pics/health/1.jpg",
      "pics/health/2.jpg",
      "pics/health/3.jpg",
      "pics/health/4.jpg",
      "pics/health/5.jpg",
      "pics/health/6.jpg",
      "pics/health/7.jpg",
      "pics/health/8.jpg",
      "pics/health/9.jpg",
      "pics/health/10.jpg",
      "pics/health/11.jpg",
      "pics/health/12.jpg",
      "pics/health/13.jpg",
      "pics/health/14.jpg",
      "pics/health/15.jpg",
      "pics/health/16.jpg",
      "pics/health/17.jpg"
    ],
    description: "Provides public health services and supports community wellness programs."
  },
  {
    name: "MUNICIPAL LIBRARY’S SERVICES",
    image: "pics/library/1.jpg",
    description: "Offers library services and supports reading and learning programs."
  },
  {
    name: "MUNICIPAL PLANNING AND DEVELOPMENT COORDINATOR OFFICE’S SERVICES",
    images: [
      "pics/planning/1.jpg",
      "pics/planning/2.jpg",
      "pics/planning/3.jpg",
      "pics/planning/4.jpg",
      "pics/planning/5.jpg",
      "pics/planning/6.jpg",
      "pics/planning/7.jpg",
      "pics/planning/8.jpg",
      "pics/planning/9.jpg",
      "pics/planning/10.jpg",
      "pics/planning/11.jpg",
      "pics/planning/12.jpg",
      "pics/planning/13.jpg",
      "pics/planning/14.jpg",
      "pics/planning/15.jpg",
      "pics/planning/16.jpg",
      "pics/planning/17.jpg",
      "pics/planning/18.jpg",
      "pics/planning/19.jpg",
      "pics/planning/20.jpg"
    ],
    description: "Supports planning, development initiatives, and coordination of municipal programs."
  },
  {
    name: "MUNICIPAL SOCIAL WELFARE DEVELOPMENT OFFICE.S SERVICES",
    images: [
      "pics/social/1.jpg",
      "pics/social/2.jpg",
      "pics/social/3.jpg",
      "pics/social/4.jpg",
      "pics/social/5.jpg"
    ],
    description: "Delivers social welfare programs and public assistance services."
  },
  {
    name: "MUNICIPAL TREASURER’S OFFICES’S SERVICES",
    images: [
      "pics/treasurer/1.jpg",
      "pics/treasurer/2.jpg",
      "pics/treasurer/3.jpg",
      "pics/treasurer/4.jpg",
      "pics/treasurer/5.jpg",
      "pics/treasurer/6.jpg",
      "pics/treasurer/7.jpg",
      "pics/treasurer/8.jpg",
      "pics/treasurer/9.jpg",
      "pics/treasurer/10.jpg",
      "pics/treasurer/11.jpg",
      "pics/treasurer/12.jpg"
    ],
    description: "Manages municipal collections, payments, and treasury services."
  },
  {
    name: "OFFICE OF THE MAYOR – BUSINESS PERMITS & LICENSES OFFICE’S SERVICES",
    images: [
      "pics/bplo/1.jpg",
      "pics/bplo/2.jpg",
      "pics/bplo/3.jpg",
      "pics/bplo/4.jpg",
      "pics/bplo/5.jpg",
      "pics/bplo/6.jpg",
      "pics/bplo/7.jpg",
      "pics/bplo/8.jpg",
      "pics/bplo/9.jpg",
      "pics/bplo/10.jpg",
      "pics/bplo/11.jpg",
      "pics/bplo/12.jpg",
      "pics/bplo/13.jpg",
      "pics/bplo/14.jpg"
    ],
    description: "Handles business permits, licensing, and related processing services."
  },
  {
    name: "OFFICE OF THE MAYOR – TOURISM DIVISION SERVICES",
    images: [
      "pics/tourism/1.jpg",
      "pics/tourism/2.jpg",
      "pics/tourism/3.jpg",
      "pics/tourism/4.jpg",
      "pics/tourism/5.jpg"
    ],
    description: "Promotes local tourism programs and destination information services."
  },
  {
    name: "PUBLIC EMPLOYMENT SERVICES OFFICE",
    images: [
      "pics/poea/1.jpg",
      "pics/poea/2.jpg",
      "pics/poea/3.jpg",
      "pics/poea/4.jpg"
    ],
    description: "Provides employment assistance and job matching services."
  },
  {
    name: "SANGGUNIANG BAYAN SECRETARIAT",
    images: [
      "pics/sb/1.jpg",
      "pics/sb/2.jpg",
      "pics/sb/3.jpg",
      "pics/sb/4.jpg",
      "pics/sb/5.jpg",
      "pics/sb/6.jpg"
    ],
    description: "Supports legislative documentation and council secretariat services."
  },
  {
    name: "TRAFFIC MANAGEMENT GROUP",
    images: [
      "pics/traffic/1.jpg",
      "pics/traffic/2.jpg",
      "pics/traffic/3.jpg",
      "pics/traffic/4.jpg"
    ],
    description: "Supports traffic coordination and road safety management programs."
  }
];

// ================= STATE =================
let currentDeptIndex = -1;
let hintTimer = null;
const HINT_HIDE_MS = 4500;

// ================= HELPERS =================
function isDepartmentScreen() {
  return !!document.getElementById("deptPanel");
}

function getDeptImages(dept) {
  if (Array.isArray(dept.images) && dept.images.length > 0) return dept.images;
  if (dept.image) return [dept.image];
  return [];
}

function showSwipeHint(images) {
  const hint = document.getElementById("swipeHint");
  if (!hint) return;

  if (images.length <= 1) {
    hint.style.display = "none";
    return;
  }

  hint.style.display = "flex";
  hint.classList.remove("hide");

  clearTimeout(hintTimer);
  hintTimer = setTimeout(() => hint.classList.add("hide"), HINT_HIDE_MS);
}

const decodeCache = new Map();

function decodeImage(src) {
  if (!src) return Promise.resolve();
  if (decodeCache.has(src)) return decodeCache.get(src);

  const p = new Promise((resolve) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = async () => {
      if (img.decode) {
        try { await img.decode(); } catch (e) {}
      }
      resolve();
    };
    img.onerror = () => resolve();
    img.src = src;
  });

  decodeCache.set(src, p);
  return p;
}

function idle(cb) {
  if ("requestIdleCallback" in window) {
    return requestIdleCallback(cb, { timeout: 1200 });
  }
  return setTimeout(() => cb({ timeRemaining: () => 0, didTimeout: true }), 300);
}

// ================= RENDER VERTICAL PAGES =================
function renderVertical(images) {
  const list = document.getElementById("deptImageList");
  const wrap = document.getElementById("deptImageWrap");
  if (!list || !wrap) return;

  list.innerHTML = "";

  images.forEach((src, i) => {
    const img = document.createElement("img");
    img.className = "dept-page";
    img.alt = `Page ${i + 1}`;
    img.loading = i < 2 ? "eager" : "lazy";
    img.decoding = "async";
    img.src = src;
    list.appendChild(img);

    if (i < 2) decodeImage(src);
    else idle(() => decodeImage(src));
  });

  wrap.scrollTop = 0;
  showSwipeHint(images);
}

// ================= SHOW DEPARTMENT =================
function showDepartment(index) {
  const dept = departments[index];
  currentDeptIndex = index;

  const selectBox = document.getElementById("selectDeptBox");
  const info = document.getElementById("deptInfo");
  const title = document.getElementById("deptTitle");
  const desc = document.getElementById("deptDescription");
  const wrap = document.getElementById("deptImageWrap");

  if (selectBox) selectBox.classList.add("hidden");
  if (info) info.classList.remove("hidden");
  if (title) title.innerText = dept.name;
  if (desc) desc.innerText = getDeptDescriptionForLang(dept);

  const images = getDeptImages(dept);
  if (!wrap) return;

  if (images.length === 0) {
    wrap.style.display = "none";
    return;
  }

  wrap.style.display = "block";
  renderVertical(images);
}

// ================= DRAG-TO-SCROLL =================
function setupVerticalDragScroll() {
  const wrap = document.getElementById("deptImageWrap");
  if (!wrap) return;

  let isDragging = false;
  let startY = 0;
  let startScrollTop = 0;
  let lastY = 0;
  let lastT = 0;
  let vy = 0;
  let rafScroll = null;
  let rafInertia = null;
  let nextTop = 0;

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function stopInertia() {
    if (rafInertia) cancelAnimationFrame(rafInertia);
    rafInertia = null;
  }

  function scheduleScroll(top) {
    const maxTop = wrap.scrollHeight - wrap.clientHeight;
    nextTop = clamp(top, 0, Math.max(0, maxTop));

    if (rafScroll) return;
    rafScroll = requestAnimationFrame(() => {
      rafScroll = null;
      wrap.scrollTop = nextTop;
    });
  }

  wrap.addEventListener("pointerdown", (e) => {
    if (e.button !== undefined && e.button !== 0) return;

    stopInertia();

    isDragging = true;
    startY = e.clientY;
    startScrollTop = wrap.scrollTop;

    lastY = e.clientY;
    lastT = performance.now();
    vy = 0;

    wrap.setPointerCapture?.(e.pointerId);
    document.body.style.userSelect = "none";
  });

  wrap.addEventListener("pointermove", (e) => {
    if (!isDragging) return;

    const nowT = performance.now();
    const y = e.clientY;

    const dy = y - startY;
    scheduleScroll(startScrollTop - dy);

    const dt = Math.max(1, nowT - lastT);
    const ddy = y - lastY;
    vy = ddy / dt;
    lastY = y;
    lastT = nowT;
  });

  function endDrag() {
    if (!isDragging) return;
    isDragging = false;
    document.body.style.userSelect = "";

    let v = -vy * 28;
    const minV = 0.02;
    const friction = 0.92;

    stopInertia();

    const maxTop = wrap.scrollHeight - wrap.clientHeight;

    function step() {
      const next = wrap.scrollTop + v;

      if (next < 0) {
        wrap.scrollTop = 0;
        v *= -0.35;
      } else if (next > maxTop) {
        wrap.scrollTop = maxTop;
        v *= -0.35;
      } else {
        wrap.scrollTop = next;
      }

      v *= friction;

      if (Math.abs(v) < minV) {
        rafInertia = null;
        return;
      }

      rafInertia = requestAnimationFrame(step);
    }

    if (Math.abs(v) > 0.6) rafInertia = requestAnimationFrame(step);
  }

  wrap.addEventListener("pointerup", endDrag);
  wrap.addEventListener("pointercancel", endDrag);
  wrap.addEventListener("dragstart", (e) => e.preventDefault());
}

// ================= LOAD DEPARTMENT BUTTONS =================
function loadDepartments() {
  const panel = document.getElementById("deptPanel");
  if (!panel) return;

  panel.innerHTML = "";

  departments.forEach((dept, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.innerText = dept.name;

    btn.addEventListener("click", () => {
      panel.querySelectorAll("button").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      showDepartment(index);
      closeDeptMenuIfMobile();
    });

    panel.appendChild(btn);
  });
}

function closeDeptMenuIfMobile() {
  if (window.matchMedia("(max-width: 700px)").matches) {
    const panel = document.getElementById("deptPanel");
    panel?.classList.remove("open");
    document.body.classList.remove("lock-scroll");
  }
}

function toggleDeptMenu() {
  const panel = document.getElementById("deptPanel");
  if (!panel) return;

  const willOpen = !panel.classList.contains("open");
  panel.classList.toggle("open", willOpen);
  document.body.classList.toggle("lock-scroll", willOpen);
}

// ================= NAVIGATION =================
function goBack() {
  window.location.href = "mainScreen.html";
}

function goHome() {
  window.location.href = "enterScreen.html";
}

function initNavigationButtons() {
  document.getElementById("backBtn")?.addEventListener("click", goBack);
  document.getElementById("homeBtn")?.addEventListener("click", goHome);
}

// ================= INIT =================
window.addEventListener("load", () => {
  initNavigationButtons();

  if (!isDepartmentScreen()) return;

  initDeptLanguageControl();
  loadDepartments();
  setupVerticalDragScroll();

  const info = document.getElementById("deptInfo");
  const wrap = document.getElementById("deptImageWrap");
  if (info) info.classList.add("hidden");
  if (wrap) wrap.style.display = "none";

  applyDeptLanguage(getSavedLang());
});

window.addEventListener("resize", () => {
  if (!window.matchMedia("(max-width: 700px)").matches) {
    const panel = document.getElementById("deptPanel");
    panel?.classList.remove("open");
    document.body.classList.remove("lock-scroll");
  }
});

// ================= KIOSK AUTO RESET =================
let kioskTimer;

function resetKioskTimer() {
  clearTimeout(kioskTimer);

  kioskTimer = setTimeout(() => {
    window.location.href = "enterScreen.html";
  }, 60000);
}

["click", "touchstart", "mousemove", "keydown"].forEach(event => {
  document.addEventListener(event, resetKioskTimer);
});

resetKioskTimer();

// ================= PAGE FADE =================
(function () {
  const FADE_MS = 150;

  const fade = document.createElement("div");
  fade.className = "page-fade on";
  document.body.appendChild(fade);

  document.body.classList.add("page-scale");

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      fade.classList.remove("on");
      document.body.classList.remove("page-scale");
    });
  });

  let navigating = false;

  const originalBack = window.goBack;
  const originalHome = window.goHome;

  window.goBack = function () {
    if (navigating) return;
    navigating = true;
    fade.classList.add("on");
    document.body.classList.add("page-scale");
    setTimeout(() => {
      originalBack();
    }, Math.max(90, FADE_MS - 40));
  };

  window.goHome = function () {
    if (navigating) return;
    navigating = true;
    fade.classList.add("on");
    document.body.classList.add("page-scale");
    setTimeout(() => {
      originalHome();
    }, Math.max(90, FADE_MS - 40));
  };
})();