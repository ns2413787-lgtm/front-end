const STORAGE_KEY = "siyana_tech_requests_v1";
const USER_SESSION_KEY = "siyana_user_session_v1";
const THEME_STORAGE_KEY = "siyana_theme_mode_v1";
const LANG_STORAGE_KEY = "siyana_lang_mode_v1";
const LOGIN_PAGE_URL = "login.html";

const DEFAULT_IMAGE =
  "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=500&q=80";

const INITIAL_REQUESTS = [
  {
    id: 101,
    itemName: "ثلاجة توشيبا 14 قدم - التبريد متوقف",
    category: "أجهزة كهربائية",
    issueDetails:
      "الفريزر شغال تمام لكن الثلاجة من تحت مش بتبرد خالص، وفي صوت بسيط من الخلف.",
    location: "القاهرة - مدينة نصر",
    imageUrl:
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=500&q=80",
    status: "بانتظار اختيار عرض",
    offers: [
      {
        id: 1,
        techName: "م. شريف حسن — مركز الأمل للصيانة",
        price: 300,
        note: "متاح للمعاينة اليوم من 4 إلى 6 مساءً، والسعر شامل الكشف.",
        status: "معلق"
      }
    ]
  }
];

const CATEGORY_MAP = {
  "أجهزة كهربائية": {
    en: "Electrical Appliances",
    subAr: "شاشات، غسالات، ثلاجات",
    subEn: "TVs, washers, refrigerators"
  },
  "أثاث منزل وتجارة": {
    en: "Home Furniture & Carpentry",
    subAr: "تفكيك، تركيب، إصلاح، تلميع/دهان",
    subEn: "Disassembly, assembly, repair, polishing/painting"
  },
  "تكييفات وتبريد": {
    en: "HVAC & Cooling",
    subAr: "تنظيف، شحن فريون، صيانة",
    subEn: "Cleaning, refrigerant recharge, maintenance"
  },
  "سباكة وصحي": {
    en: "Plumbing & Sanitary",
    subAr: "تسريبات، تركيبات، صيانة",
    subEn: "Leaks, fixtures, maintenance"
  },
  "كهرباء وتأسيس": {
    en: "Electrical & Wiring",
    subAr: "إضاءة، لوحات توزيع، أعطال",
    subEn: "Lighting, panels, faults"
  }
};

const STATUS_MAP = {
  "بانتظار العروض": { ar: "بانتظار العروض", en: "Awaiting Quotes" },
  "بانتظار اختيار عرض": { ar: "بانتظار اختيار عرض", en: "Awaiting Quote Selection" },
  "تمت الموافقة على عرض": { ar: "تمت الموافقة على عرض", en: "Quote Accepted" }
};

const BRAND_NAME_MAP = {
  ar: {
    partOne: "صيانة",
    partTwo: "تك",
    ariaLabel: "صيانة تك"
  },
  en: {
    partOne: "Siyana",
    partTwo: "Tech",
    ariaLabel: "Siyana Tech"
  }
};

const TRANSLATIONS = {
  ar: {
    pageTitle: "صيانة تك - منصة الصيانة المنزلية",
    brandTag: "FixIt Solutions",
    darkModeBtn: "Dark Mode",
    lightModeBtn: "Light Mode",
    langBtn: "EN",
    loginBtn: "تسجيل الدخول",
    switchAccountBtn: "تبديل الحساب",
    roleClient: "عميل",
    roleTech: "فني صيانة",
    heroBadge: "أفضل الفنيين المعتمدين لخدمتك",
    heroTitlePrefix: "عندك حاجة باظت في البيت؟",
    heroHighlight: "صور العطل وسيب الباقي علينا!",
    heroDesc:
      'منصة "صيانة تك" بتوصلك بـ أشطر الفنيين المعتمدين لصيانة الأجهزة الكهربائية، الأثاث، السباكة والتكييفات. ارفع صورة المشكلة واستقبل عروض أسعار فورية.',
    heroOrderBtn: "اطلب صيانة الآن",
    howItWorksBtn: "كيف تعمل المنصة؟",
    categoriesHeading: "مجالات الصيانة المتاحة",
    ratingCardTitle: "تقييم المنصة",
    ratingCardSub: "4.9 ★ (أكثر من 5,000 تقييم)",
    ratingModalTitle: "تقييم المنصة",
    ratingModalScore: "4.9 / 5 ★ — بناءً على أكثر من 5,000 تقييم من العملاء.",
    ratingPoint1: "<strong>سرعة الاستجابة:</strong> وصول عروض الفنيين في وقت قصير.",
    ratingPoint2: "<strong>شفافية الأسعار:</strong> مقارنة العروض والمواعيد قبل تأكيد الحجز.",
    ratingPoint3: "<strong>فنيون معتمدون:</strong> جودة تنفيذ ومتابعة مستمرة للطلبات.",
    ratingCloseBtn: "حسناً",
    formHeading: "إنشاء طلب صيانه جديد",
    formDesc: "ادخل تفاصيل العطل وصور المنتج ليصل لجميع الفنيين المتخصصين القريبين منك.",
    categoryLabel: "نوع المنتج / فئة الصيانة *",
    selectCategoryDefault: "اختر نوع الصيانة...",
    itemNameLabel: "اسم الجهاز أو المنتج",
    itemNamePlaceholder: "مثال: غسالة أوتوماتيك، تكييف، ثلاجة...",
    locationLabel: "العنوان / المنطقة *",
    locationPlaceholder: "مثال: القاهرة - المعادي - شارع 9",
    issueDetailsLabel: "وصف العطل بالتفصيل *",
    issueDetailsPlaceholder: "اشرح لفني إيه هي المشكلة بالضبط (مثلاً: الغسالة مش بتعصر بتطلع صوت عالي)...",
    issueImageLabel: "ترافق صورة العطل / الجهاز (يوصى بها لتحديد العطل بدقة)",
    submitRequestBtn: "إرسال الطلب للفنيين",
    requestsHeading: "طلباتي وعروض الفنيين",
    filterAllStatuses: "كل الحالات",
    statusWaitingOffers: "بانتظار العروض",
    statusWaitingChoice: "بانتظار اختيار عرض",
    statusAccepted: "تمت الموافقة على عرض",
    techAccountTitle: "لوحة فني الصيانة",
    techAccountSub: 'اضغط على زر "تسجيل الدخول" واختر "أنا فني صيانة" وحدّد حرفتك لتخصيص الطلبات.',
    techSectionLoginBtn: "تسجيل الدخول كفني",
    editTechProfileBtn: "تعديل الحرفة والبيانات",
    logoutTechBtn: "تسجيل خروج",
    techBannerTitle: "الطلبات المتاحة للصيانة",
    techBannerDesc: "افحص صور الأعطال والتفاصيل وقدّم عرض السعر المناسب للعميل.",
    techFilterLabel: "التصنيف:",
    techFilterAll: "كل التصنيفات",
    techSearchPlaceholder: "ابحث بالمنطقة أو نوع العطل (مثلاً: المعادي، غسالة)...",
    loginModalTitle: "تسجيل الدخول",
    loginModalSummary: "اكتب بياناتك أولاً، ثم اختر من الأسفل: أنا عميل أو أنا فني صيانة.",
    loginNameLabel: "الاسم الكامل *",
    loginNamePlaceholder: "مثال: ندى صلاح أو م. شريف حسن",
    loginPhoneLabel: "رقم الموبايل *",
    loginAreaLabel: "المنطقة / العنوان *",
    loginCraftLabel: "الحرفة / التخصص *",
    loginCraftDefault: "اختر حرفتك...",
    roleChoiceLabel: "اختر نوع الحساب:",
    chooseClientBtn: "أنا عميل",
    chooseTechBtn: "أنا فني صيانة",
    confirmLoginBtn: "تأكيد الدخول",
    offerModalTitle: "تقديم عرض سعر",
    techNameLabel: "اسم الفني أو مركز الصيانة",
    techNamePlaceholder: "مثال: فني أحمد - صيانة منزلية",
    offerPriceLabel: "التكلفة التقديرية (بالجنيه)",
    offerNoteLabel: "ملاحظات وموعد المعاينة",
    offerNotePlaceholder: "اكتب تفاصيل العرض أو الموعد المناسب للمعاينة...",
    submitOfferBtn: "إرسال العرض للعميل",
    howModalTitle: "كيف تعمل منصة صيانة تك؟",
    step1: "<strong>اختر الفئة وصوّر العطل:</strong> حدّد نوع الصيانة، اكتب العنوان وتفاصيل المشكلة، وأرفق صورة واضحة للعطل.",
    step2: "<strong>استقبل عروض الفنيين:</strong> يطّلع الفنيون المتخصصون على طلبك ويرسلون عروض الأسعار والمواعيد.",
    step3: "<strong>اقبل العرض الأنسب:</strong> قارن بين العروض واختر الفني المناسب لبدء الصيانة.",
    startFromHowBtn: "ابدأ طلب صيانة الآن",
    footerText: "منصة صيانة تك © 2026 — ربط العملاء بفنيي الصيانة الموثوقين"
  },
  en: {
    pageTitle: "Siyana Tech - Home Maintenance Platform",
    brandTag: "FixIt Solutions",
    darkModeBtn: "Dark Mode",
    lightModeBtn: "Light Mode",
    langBtn: "عربي",
    loginBtn: "Sign In",
    switchAccountBtn: "Switch Account",
    roleClient: "Client",
    roleTech: "Technician",
    heroBadge: "Trusted Certified Technicians at Your Service",
    heroTitlePrefix: "Something broken at home?",
    heroHighlight: "Snap the issue and leave the rest to us!",
    heroDesc:
      '"Siyana Tech" connects you with skilled certified technicians for appliances, furniture, plumbing, and HVAC. Upload a photo of the issue and receive instant quotes.',
    heroOrderBtn: "Request Maintenance Now",
    howItWorksBtn: "How It Works?",
    categoriesHeading: "Available Maintenance Categories",
    ratingCardTitle: "Platform Rating",
    ratingCardSub: "4.9 ★ (5,000+ reviews)",
    ratingModalTitle: "Platform Rating",
    ratingModalScore: "4.9 / 5 ★ — Based on 5,000+ customer reviews.",
    ratingPoint1: "<strong>Fast Response:</strong> Receive technician quotes quickly.",
    ratingPoint2: "<strong>Price Transparency:</strong> Compare quotes and schedules before confirming.",
    ratingPoint3: "<strong>Certified Technicians:</strong> Quality workmanship and ongoing follow-up.",
    ratingCloseBtn: "Got it",
    formHeading: "Create New Maintenance Request",
    formDesc: "Enter the fault details and product photos to reach nearby specialized technicians.",
    categoryLabel: "Product Type / Maintenance Category *",
    selectCategoryDefault: "Select maintenance category...",
    itemNameLabel: "Appliance or Item Name",
    itemNamePlaceholder: "e.g., Washing machine, AC, refrigerator...",
    locationLabel: "Address / Area *",
    locationPlaceholder: "e.g., Cairo - Maadi - Street 9",
    issueDetailsLabel: "Detailed Issue Description *",
    issueDetailsPlaceholder: "Describe the issue clearly (e.g., washing machine doesn't spin and makes a loud noise)...",
    issueImageLabel: "Attach Issue / Item Photo (Recommended for accurate diagnosis)",
    submitRequestBtn: "Send Request to Technicians",
    requestsHeading: "My Requests & Technician Offers",
    filterAllStatuses: "All Statuses",
    statusWaitingOffers: "Awaiting Quotes",
    statusWaitingChoice: "Awaiting Quote Selection",
    statusAccepted: "Quote Accepted",
    techAccountTitle: "Technician Dashboard",
    techAccountSub: 'Click "Sign In", choose "I\'m a Technician", and select your craft to filter requests.',
    techSectionLoginBtn: "Sign In as Technician",
    editTechProfileBtn: "Edit Craft & Details",
    logoutTechBtn: "Sign Out",
    techBannerTitle: "Available Maintenance Requests",
    techBannerDesc: "Inspect issue photos and details, then submit a suitable price quote to the client.",
    techFilterLabel: "Category:",
    techFilterAll: "All Categories",
    techSearchPlaceholder: "Search by area or issue (e.g., Maadi, washer)...",
    loginModalTitle: "Sign In",
    loginModalSummary: "Enter your details first, then choose below: I'm a Client or I'm a Technician.",
    loginNameLabel: "Full Name *",
    loginNamePlaceholder: "e.g., Nada Salah or Eng. Sherif Hassan",
    loginPhoneLabel: "Mobile Number *",
    loginAreaLabel: "Area / Address *",
    loginCraftLabel: "Craft / Specialty *",
    loginCraftDefault: "Select your craft...",
    roleChoiceLabel: "Select Account Type:",
    chooseClientBtn: "I'm a Client",
    chooseTechBtn: "I'm a Technician",
    confirmLoginBtn: "Confirm Sign In",
    offerModalTitle: "Submit Price Quote",
    techNameLabel: "Technician or Service Center Name",
    techNamePlaceholder: "e.g., Ahmed Tech - Home Maintenance",
    offerPriceLabel: "Estimated Cost (EGP)",
    offerNoteLabel: "Notes & Inspection Time",
    offerNotePlaceholder: "Write quote details or suitable inspection time...",
    submitOfferBtn: "Send Quote to Client",
    howModalTitle: "How Siyana Tech Works?",
    step1: "<strong>Choose Category & Snap Issue:</strong> Select the maintenance type, enter your address and fault details, and attach a clear photo.",
    step2: "<strong>Receive Technician Quotes:</strong> Specialized technicians review your request and send price quotes and times.",
    step3: "<strong>Accept the Best Quote:</strong> Compare quotes and pick the right technician to start maintenance.",
    startFromHowBtn: "Start Maintenance Request Now",
    footerText: "Siyana Tech Platform © 2026 — Connecting Clients with Trusted Technicians"
  }
};

function loadRequests() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (err) {
    console.error("تعذر قراءة البيانات المحفوظة:", err);
  }
  return INITIAL_REQUESTS;
}

function loadUserSession() {
  try {
    const saved = localStorage.getItem(USER_SESSION_KEY);
    if (saved) return JSON.parse(saved);
  } catch (err) {
    console.error("تعذر قراءة بيانات الحساب:", err);
  }
  return null;
}

function loadSavedTheme() {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    return saved === "light" ? "light" : "dark";
  } catch (err) {
    return "dark";
  }
}

function loadSavedLang() {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    return saved === "en" ? "en" : "ar";
  } catch (err) {
    return "ar";
  }
}

let requests = loadRequests();
let currentSession = loadUserSession();
let selectedLoginRole = currentSession?.role || "client";
let currentTheme = loadSavedTheme();
let currentLang = loadSavedLang();
let uploadedImageDataUrl = "";

// عناصر الواجهة
const brandResetLink = document.getElementById("brandResetLink");
const brandNameTitle = document.getElementById("brandNameTitle");
const brandPartOne = document.getElementById("brandPartOne");
const brandPartTwo = document.getElementById("brandPartTwo");
const themeToggleBtn = document.getElementById("themeToggleBtn");
const themeToggleIcon = document.getElementById("themeToggleIcon");
const themeToggleText = document.getElementById("themeToggleText");
const langToggleBtn = document.getElementById("langToggleBtn");
const langToggleText = document.getElementById("langToggleText");
const openLoginBtn = document.getElementById("openLoginBtn");
const loginBtnText = document.getElementById("loginBtnText");
const currentUserBadge = document.getElementById("currentUserBadge");

const clientSection = document.getElementById("clientSection");
const techSection = document.getElementById("techSection");

const heroOrderBtn = document.getElementById("heroOrderBtn");
const howItWorksBtn = document.getElementById("howItWorksBtn");
const howModal = document.getElementById("howModal");
const closeHowModalBtn = document.getElementById("closeHowModalBtn");
const startFromHowBtn = document.getElementById("startFromHowBtn");

const platformRatingCardBtn = document.getElementById("platformRatingCardBtn");
const ratingCardTitle = document.getElementById("ratingCardTitle");
const ratingCardSub = document.getElementById("ratingCardSub");
const platformRatingModal = document.getElementById("platformRatingModal");
const closeRatingModalBtn = document.getElementById("closeRatingModalBtn");
const closeRatingActionBtn = document.getElementById("closeRatingActionBtn");

const categoryCards = document.querySelectorAll(".cat-card");
const formCard = document.getElementById("formCard");
const maintenanceForm = document.getElementById("maintenanceForm");
const categoryInput = document.getElementById("category");
const itemNameInput = document.getElementById("itemName");
const locationInput = document.getElementById("location");
const issueDetailsInput = document.getElementById("issueDetails");
const issueImageInput = document.getElementById("issueImage");
const imagePreviewBox = document.getElementById("imagePreviewBox");
const imagePreview = document.getElementById("imagePreview");

const clientStatusFilter = document.getElementById("clientStatusFilter");
const clientRequestsList = document.getElementById("clientRequestsList");
const clientReqCount = document.getElementById("clientReqCount");
const techCategoryFilter = document.getElementById("techCategoryFilter");
const techSearchInput = document.getElementById("techSearchInput");
const techRequestsList = document.getElementById("techRequestsList");
const techReqCount = document.getElementById("techReqCount");

// عناصر حساب الفني ونافذة تسجيل الدخول
const techGuestBox = document.getElementById("techGuestBox");
const techProfileBox = document.getElementById("techProfileBox");
const techProfileName = document.getElementById("techProfileName");
const techProfileCraft = document.getElementById("techProfileCraft");
const techProfileMeta = document.getElementById("techProfileMeta");
const techSectionLoginBtn = document.getElementById("techSectionLoginBtn");
const editTechProfileBtn = document.getElementById("editTechProfileBtn");
const logoutTechBtn = document.getElementById("logoutTechBtn");

const loginModal = document.getElementById("loginModal");
const closeLoginModalBtn = document.getElementById("closeLoginModalBtn");
const unifiedLoginForm = document.getElementById("unifiedLoginForm");
const loginUserNameInput = document.getElementById("loginUserName");
const loginUserPhoneInput = document.getElementById("loginUserPhone");
const loginUserAreaInput = document.getElementById("loginUserArea");
const craftFieldWrapper = document.getElementById("craftFieldWrapper");
const loginTechCraftInput = document.getElementById("loginTechCraft");
const chooseClientRoleBtn = document.getElementById("chooseClientRoleBtn");
const chooseTechRoleBtn = document.getElementById("chooseTechRoleBtn");

// نافذة تقديم عرض سعر
const offerModal = document.getElementById("offerModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const modalTargetInfo = document.getElementById("modalTargetInfo");
const targetRequestIdInput = document.getElementById("targetRequestId");
const offerForm = document.getElementById("offerForm");
const techNameInput = document.getElementById("techNameInput");
const offerPriceInput = document.getElementById("offerPriceInput");
const offerNoteInput = document.getElementById("offerNoteInput");

function t(key) {
  return TRANSLATIONS[currentLang]?.[key] ?? TRANSLATIONS.ar[key] ?? "";
}

function applyBrandTranslation(lang) {
  const brandInfo = BRAND_NAME_MAP[lang] || BRAND_NAME_MAP.ar;
  if (brandPartOne) brandPartOne.textContent = brandInfo.partOne;
  if (brandPartTwo) brandPartTwo.textContent = brandInfo.partTwo;
  if (brandNameTitle) brandNameTitle.setAttribute("aria-label", brandInfo.ariaLabel);
}

function getCategoryText(catValue) {
  if (!catValue) return "";
  if (currentLang === "en" && CATEGORY_MAP[catValue]) {
    return CATEGORY_MAP[catValue].en;
  }
  return catValue;
}

function getStatusText(statusValue) {
  if (!statusValue) return "";
  if (STATUS_MAP[statusValue]) {
    return STATUS_MAP[statusValue][currentLang] || statusValue;
  }
  return statusValue;
}

function translateSelectOptions() {
  const selects = [categoryInput, techCategoryFilter, loginTechCraftInput];
  selects.forEach((selectEl) => {
    if (!selectEl) return;
    Array.from(selectEl.options).forEach((opt) => {
      if (CATEGORY_MAP[opt.value]) {
        if (!opt.dataset.enLabel) {
          opt.dataset.enLabel = CATEGORY_MAP[opt.value].en;
        }
        if (!opt.dataset.arLabel) {
          opt.dataset.arLabel = opt.value;
        }
        opt.textContent = currentLang === "en" ? opt.dataset.enLabel : opt.dataset.arLabel;
      }
    });
  });

  categoryCards.forEach((card) => {
    const catKey = card.dataset.category;
    const info = CATEGORY_MAP[catKey];
    if (!info) return;
    const titleEl = card.querySelector(".cat-title");
    const subEl = card.querySelector(".cat-sub");
    if (titleEl) {
      titleEl.textContent = currentLang === "en" ? info.en : catKey;
    }
    if (subEl) {
      subEl.textContent = currentLang === "en" ? info.subEn : info.subAr;
    }
  });
}

function applyTheme(mode) {
  currentTheme = mode === "light" ? "light" : "dark";
  const isLight = currentTheme === "light";

  document.body.classList.toggle("light-theme", isLight);

  if (themeToggleIcon && themeToggleText) {
    if (isLight) {
      themeToggleIcon.className = "fa-solid fa-moon";
      themeToggleText.textContent = t("darkModeBtn");
    } else {
      themeToggleIcon.className = "fa-solid fa-sun";
      themeToggleText.textContent = t("lightModeBtn");
    }
  }

  try {
    localStorage.setItem(THEME_STORAGE_KEY, currentTheme);
  } catch (err) {
    console.warn("تعذر حفظ وضع الإضاءة:", err);
  }
}

function applyLanguage(lang) {
  currentLang = lang === "en" ? "en" : "ar";
  const isEn = currentLang === "en";

  document.documentElement.lang = isEn ? "en" : "ar";
  document.documentElement.dir = isEn ? "ltr" : "rtl";
  document.title = t("pageTitle");

  applyBrandTranslation(currentLang);

  if (langToggleText) {
    langToggleText.textContent = t("langBtn");
  }

  const brandTag = document.querySelector(".brand-tag");
  if (brandTag) brandTag.textContent = t("brandTag");

  const heroBadgeSpan = document.querySelector(".hero-badge span");
  if (heroBadgeSpan) heroBadgeSpan.textContent = t("heroBadge");

  const heroTitle = document.querySelector(".hero-title");
  if (heroTitle) {
    heroTitle.innerHTML = `${t("heroTitlePrefix")}<span class="hero-highlight">${t("heroHighlight")}</span>`;
  }

  const heroDesc = document.querySelector(".hero-desc");
  if (heroDesc) heroDesc.textContent = t("heroDesc");

  const heroOrderSpan = heroOrderBtn?.querySelector("span");
  if (heroOrderSpan) heroOrderSpan.textContent = t("heroOrderBtn");

  const howSpan = howItWorksBtn?.querySelector("span");
  if (howSpan) howSpan.textContent = t("howItWorksBtn");

  const categoriesHeadingSpan = document.querySelector(".categories-card .section-heading span");
  if (categoriesHeadingSpan) categoriesHeadingSpan.textContent = t("categoriesHeading");

  if (ratingCardTitle) ratingCardTitle.textContent = t("ratingCardTitle");
  if (ratingCardSub) ratingCardSub.textContent = t("ratingCardSub");

  const ratingModalTitle = document.getElementById("ratingModalTitle");
  if (ratingModalTitle) ratingModalTitle.textContent = t("ratingModalTitle");

  const ratingModalScore = document.getElementById("ratingModalScore");
  if (ratingModalScore) ratingModalScore.textContent = t("ratingModalScore");

  const ratingPoints = document.querySelectorAll("#ratingHighlightsList li");
  if (ratingPoints[0]) ratingPoints[0].innerHTML = t("ratingPoint1");
  if (ratingPoints[1]) ratingPoints[1].innerHTML = t("ratingPoint2");
  if (ratingPoints[2]) ratingPoints[2].innerHTML = t("ratingPoint3");

  if (closeRatingActionBtn) closeRatingActionBtn.textContent = t("ratingCloseBtn");

  const formHeading = document.getElementById("formHeading");
  if (formHeading) formHeading.textContent = t("formHeading");

  const formDesc = document.querySelector(".form-card .section-desc");
  if (formDesc) formDesc.textContent = t("formDesc");

  const categoryLabel = document.querySelector('label[for="category"]');
  if (categoryLabel) categoryLabel.textContent = t("categoryLabel");

  const categoryDefaultOpt = categoryInput?.querySelector('option[value=""]');
  if (categoryDefaultOpt) categoryDefaultOpt.textContent = t("selectCategoryDefault");

  const itemNameLabel = document.querySelector('label[for="itemName"]');
  if (itemNameLabel) itemNameLabel.textContent = t("itemNameLabel");
  if (itemNameInput) itemNameInput.placeholder = t("itemNamePlaceholder");

  const locationLabel = document.querySelector('label[for="location"]');
  if (locationLabel) locationLabel.textContent = t("locationLabel");
  if (locationInput) locationInput.placeholder = t("locationPlaceholder");

  const issueDetailsLabel = document.querySelector('label[for="issueDetails"]');
  if (issueDetailsLabel) issueDetailsLabel.textContent = t("issueDetailsLabel");
  if (issueDetailsInput) issueDetailsInput.placeholder = t("issueDetailsPlaceholder");

  const issueImageLabel = document.querySelector('label[for="issueImage"]');
  if (issueImageLabel) issueImageLabel.textContent = t("issueImageLabel");

  const submitRequestBtn = maintenanceForm?.querySelector(".submit-btn");
  if (submitRequestBtn) submitRequestBtn.textContent = t("submitRequestBtn");

  const requestsHeading = document.querySelector(".requests-panel .section-title");
  if (requestsHeading) requestsHeading.textContent = t("requestsHeading");

  if (clientStatusFilter) {
    const opts = clientStatusFilter.options;
    if (opts[0]) opts[0].textContent = t("filterAllStatuses");
    if (opts[1]) opts[1].textContent = t("statusWaitingOffers");
    if (opts[2]) opts[2].textContent = t("statusWaitingChoice");
    if (opts[3]) opts[3].textContent = t("statusAccepted");
  }

  const techAccountTitle = document.querySelector("#techGuestBox .tech-account-title");
  if (techAccountTitle) techAccountTitle.textContent = t("techAccountTitle");

  const techAccountSub = document.querySelector("#techGuestBox .tech-account-sub");
  if (techAccountSub) techAccountSub.textContent = t("techAccountSub");

  const techLoginSpan = techSectionLoginBtn?.querySelector("span");
  if (techLoginSpan) techLoginSpan.textContent = t("techSectionLoginBtn");

  if (editTechProfileBtn) editTechProfileBtn.textContent = t("editTechProfileBtn");
  if (logoutTechBtn) logoutTechBtn.textContent = t("logoutTechBtn");

  const techBannerTitle = document.querySelector(".tech-banner .section-title");
  if (techBannerTitle) techBannerTitle.textContent = t("techBannerTitle");

  const techBannerDesc = document.querySelector(".tech-banner .section-desc");
  if (techBannerDesc) techBannerDesc.textContent = t("techBannerDesc");

  const techFilterLabel = document.querySelector('label[for="techCategoryFilter"]');
  if (techFilterLabel) techFilterLabel.textContent = t("techFilterLabel");

  const techAllOpt = techCategoryFilter?.querySelector('option[value="all"]');
  if (techAllOpt) techAllOpt.textContent = t("techFilterAll");

  if (techSearchInput) techSearchInput.placeholder = t("techSearchPlaceholder");

  const loginModalTitle = document.getElementById("loginModalTitle");
  if (loginModalTitle) loginModalTitle.textContent = t("loginModalTitle");

  const loginSummary = document.querySelector("#loginModal .modal-summary");
  if (loginSummary) loginSummary.textContent = t("loginModalSummary");

  const loginNameLabel = document.querySelector('label[for="loginUserName"]');
  if (loginNameLabel) loginNameLabel.textContent = t("loginNameLabel");
  if (loginUserNameInput) loginUserNameInput.placeholder = t("loginNamePlaceholder");

  const loginPhoneLabel = document.querySelector('label[for="loginUserPhone"]');
  if (loginPhoneLabel) loginPhoneLabel.textContent = t("loginPhoneLabel");

  const loginAreaLabel = document.querySelector('label[for="loginUserArea"]');
  if (loginAreaLabel) loginAreaLabel.textContent = t("loginAreaLabel");

  const loginCraftLabel = document.querySelector('label[for="loginTechCraft"]');
  if (loginCraftLabel) loginCraftLabel.textContent = t("loginCraftLabel");

  const craftDefaultOpt = loginTechCraftInput?.querySelector('option[value=""]');
  if (craftDefaultOpt) craftDefaultOpt.textContent = t("loginCraftDefault");

  const roleChoiceLabel = document.querySelector(".role-choice-label");
  if (roleChoiceLabel) roleChoiceLabel.textContent = t("roleChoiceLabel");

  const clientRoleSpan = chooseClientRoleBtn?.querySelector("span");
  if (clientRoleSpan) clientRoleSpan.textContent = t("chooseClientBtn");

  const techRoleSpan = chooseTechRoleBtn?.querySelector("span");
  if (techRoleSpan) techRoleSpan.textContent = t("chooseTechBtn");

  const confirmLoginBtn = document.getElementById("confirmLoginBtn");
  if (confirmLoginBtn) confirmLoginBtn.textContent = t("confirmLoginBtn");

  const modalTitle = document.getElementById("modalTitle");
  if (modalTitle) modalTitle.textContent = t("offerModalTitle");

  const techNameLabel = document.querySelector('label[for="techNameInput"]');
  if (techNameLabel) techNameLabel.textContent = t("techNameLabel");
  if (techNameInput) techNameInput.placeholder = t("techNamePlaceholder");

  const offerPriceLabel = document.querySelector('label[for="offerPriceInput"]');
  if (offerPriceLabel) offerPriceLabel.textContent = t("offerPriceLabel");

  const offerNoteLabel = document.querySelector('label[for="offerNoteInput"]');
  if (offerNoteLabel) offerNoteLabel.textContent = t("offerNoteLabel");
  if (offerNoteInput) offerNoteInput.placeholder = t("offerNotePlaceholder");

  const submitOfferBtn = offerForm?.querySelector(".submit-btn");
  if (submitOfferBtn) submitOfferBtn.textContent = t("submitOfferBtn");

  const howModalTitle = document.getElementById("howModalTitle");
  if (howModalTitle) howModalTitle.textContent = t("howModalTitle");

  const steps = document.querySelectorAll("#howModal .steps-list li");
  if (steps[0]) steps[0].innerHTML = t("step1");
  if (steps[1]) steps[1].innerHTML = t("step2");
  if (steps[2]) steps[2].innerHTML = t("step3");

  if (startFromHowBtn) startFromHowBtn.textContent = t("startFromHowBtn");

  const footerP = document.querySelector(".site-footer p");
  if (footerP) footerP.textContent = t("footerText");

  translateSelectOptions();
  applyTheme(currentTheme);
  renderAll();

  try {
    localStorage.setItem(LANG_STORAGE_KEY, currentLang);
  } catch (err) {
    console.warn("تعذر حفظ اللغة:", err);
  }
}

themeToggleBtn?.addEventListener("click", () => {
  applyTheme(currentTheme === "dark" ? "light" : "dark");
});

langToggleBtn?.addEventListener("click", () => {
  applyLanguage(currentLang === "ar" ? "en" : "ar");
});

window.addEventListener("storage", (event) => {
  if (event.key === LANG_STORAGE_KEY && event.newValue && event.newValue !== currentLang) {
    applyLanguage(event.newValue);
  } else if (event.key === THEME_STORAGE_KEY && event.newValue && event.newValue !== currentTheme) {
    applyTheme(event.newValue);
  } else if (event.key === USER_SESSION_KEY) {
    currentSession = loadUserSession();
    renderAll();
  }
});

window.addEventListener("pageshow", () => {
  const latestLang = loadSavedLang();
  const latestTheme = loadSavedTheme();
  currentSession = loadUserSession();
  if (latestLang !== currentLang) {
    applyLanguage(latestLang);
  } else if (latestTheme !== currentTheme) {
    applyTheme(latestTheme);
  }
  requests = loadRequests();
  renderAll();
});

function saveRequests() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(requests));
  } catch (err) {
    console.warn("لم يتم حفظ الصورة الكبيرة في localStorage، سيتم العرض في الجلسة الحالية.");
  }
}

function saveUserSession() {
  try {
    if (currentSession) {
      localStorage.setItem(USER_SESSION_KEY, JSON.stringify(currentSession));
    } else {
      localStorage.removeItem(USER_SESSION_KEY);
    }
  } catch (err) {
    console.error("تعذر حفظ بيانات الجلسة:", err);
  }
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text ?? "";
  return div.innerHTML;
}

// عرض الواجهة حسب الدور المحدد
function applyRoleView(role) {
  const isTech = role === "tech";
  clientSection.hidden = isTech;
  techSection.hidden = !isTech;
}

// تحديث حالة أزرار اختيار الدور داخل نافذة تسجيل الدخول
function syncLoginRoleButtons(role) {
  selectedLoginRole = role;
  const isTech = role === "tech";

  chooseClientRoleBtn?.classList.toggle("active", !isTech);
  chooseTechRoleBtn?.classList.toggle("active", isTech);

  if (craftFieldWrapper) {
    craftFieldWrapper.hidden = !isTech;
  }
  if (loginTechCraftInput) {
    loginTechCraftInput.required = isTech;
  }
}

// تحديث شارة المستخدم في الهيدر وكارت الفني
function renderAccountUI() {
  if (currentSession) {
    const roleLabel = currentSession.role === "tech" ? t("roleTech") : t("roleClient");
    currentUserBadge.textContent = `${currentSession.name} (${roleLabel})`;
    currentUserBadge.hidden = false;
    loginBtnText.textContent = t("switchAccountBtn");
  } else {
    currentUserBadge.textContent = "";
    currentUserBadge.hidden = true;
    loginBtnText.textContent = t("loginBtn");
  }

  if (currentSession && currentSession.role === "tech") {
    techGuestBox.hidden = true;
    techProfileBox.hidden = false;
    techProfileName.textContent = currentSession.name;
    const craftDisplay = getCategoryText(currentSession.craft) || (currentLang === "en" ? "Unspecified" : "غير محدد");
    techProfileCraft.textContent =
      currentLang === "en"
        ? `Craft: ${craftDisplay}`
        : `الحرفة: ${craftDisplay}`;
    techProfileMeta.textContent =
      currentLang === "en"
        ? `Area: ${currentSession.area} • Mobile: ${currentSession.phone}`
        : `المنطقة: ${currentSession.area} • موبايل: ${currentSession.phone}`;
  } else {
    techGuestBox.hidden = false;
    techProfileBox.hidden = true;
  }
}

// فتح صفحة تسجيل الدخول الخارجية (login.html)
function goToLoginPage(defaultRole = null) {
  try {
    localStorage.setItem(LANG_STORAGE_KEY, currentLang);
    localStorage.setItem(THEME_STORAGE_KEY, currentTheme);
    if (defaultRole) {
      localStorage.setItem("siyana_preferred_login_role_v1", defaultRole);
    }
  } catch (err) {
    console.warn("تعذر حفظ حالة الانتقال لصفحة تسجيل الدخول:", err);
  }
  window.location.href = LOGIN_PAGE_URL;
}

function openLoginModal(defaultRole = null) {
  goToLoginPage(defaultRole);
}

function closeLoginModal() {
  if (loginModal) loginModal.hidden = true;
}

openLoginBtn?.addEventListener("click", () => goToLoginPage());
techSectionLoginBtn?.addEventListener("click", () => goToLoginPage("tech"));
editTechProfileBtn?.addEventListener("click", () => goToLoginPage("tech"));
closeLoginModalBtn?.addEventListener("click", closeLoginModal);

loginModal?.addEventListener("click", (event) => {
  if (event.target === loginModal) closeLoginModal();
});

chooseClientRoleBtn?.addEventListener("click", () => syncLoginRoleButtons("client"));
chooseTechRoleBtn?.addEventListener("click", () => syncLoginRoleButtons("tech"));

unifiedLoginForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = loginUserNameInput.value.trim();
  const phone = loginUserPhoneInput.value.trim();
  const area = loginUserAreaInput.value.trim();
  const craft = selectedLoginRole === "tech" ? loginTechCraftInput.value : "";

  if (selectedLoginRole === "tech" && !craft) {
    loginTechCraftInput.focus();
    return;
  }

  currentSession = {
    name,
    phone,
    area,
    role: selectedLoginRole,
    craft
  };

  saveUserSession();
  applyRoleView(currentSession.role);
  renderAccountUI();

  if (currentSession.role === "client" && locationInput && !locationInput.value.trim()) {
    locationInput.value = currentSession.area;
  }

  if (currentSession.role === "tech" && techCategoryFilter && currentSession.craft) {
    techCategoryFilter.value = currentSession.craft;
    renderTechRequests();
  }

  closeLoginModal();
});

logoutTechBtn?.addEventListener("click", () => {
  currentSession = null;
  saveUserSession();
  applyRoleView("client");
  renderAccountUI();
  if (techCategoryFilter) {
    techCategoryFilter.value = "all";
    renderTechRequests();
  }
});

// إعادة الصفحة من الأول عند الضغط على رابط "صيانة تك"
brandResetLink?.addEventListener("click", (event) => {
  event.preventDefault();

  applyRoleView("client");
  syncCategoryCardSelection("");

  if (clientStatusFilter) clientStatusFilter.value = "all";
  if (techCategoryFilter) {
    techCategoryFilter.value =
      currentSession?.role === "tech" && currentSession.craft
        ? currentSession.craft
        : "all";
  }
  if (techSearchInput) techSearchInput.value = "";

  renderAll();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

function scrollToForm() {
  formCard?.scrollIntoView({ behavior: "smooth", block: "start" });
  categoryInput?.focus();
}

heroOrderBtn?.addEventListener("click", scrollToForm);

// نافذة كيف تعمل المنصة
function openHowModal() {
  if (howModal) howModal.hidden = false;
}

function closeHowModal() {
  if (howModal) howModal.hidden = true;
}

howItWorksBtn?.addEventListener("click", openHowModal);
closeHowModalBtn?.addEventListener("click", closeHowModal);
howModal?.addEventListener("click", (event) => {
  if (event.target === howModal) closeHowModal();
});
startFromHowBtn?.addEventListener("click", () => {
  closeHowModal();
  scrollToForm();
});

// نافذة تقييم المنصة
function openRatingModal() {
  if (platformRatingModal) platformRatingModal.hidden = false;
}

function closeRatingModal() {
  if (platformRatingModal) platformRatingModal.hidden = true;
}

platformRatingCardBtn?.addEventListener("click", openRatingModal);
closeRatingModalBtn?.addEventListener("click", closeRatingModal);
closeRatingActionBtn?.addEventListener("click", closeRatingModal);
platformRatingModal?.addEventListener("click", (event) => {
  if (event.target === platformRatingModal) closeRatingModal();
});

// مزامنة كروت التصنيفات مع حقل التصنيف
function syncCategoryCardSelection(selectedValue) {
  categoryCards.forEach((card) => {
    card.classList.toggle("active", card.dataset.category === selectedValue);
  });
}

categoryCards.forEach((card) => {
  if (card.closest("a") || card.id === "platformRatingCardBtn") return;

  card.addEventListener("click", () => {
    const selectedCategory = card.dataset.category;
    categoryInput.value = selectedCategory;
    syncCategoryCardSelection(selectedCategory);
    formCard?.scrollIntoView({ behavior: "smooth", block: "start" });
    itemNameInput.focus();
  });
});

categoryInput.addEventListener("change", () => {
  syncCategoryCardSelection(categoryInput.value);
});

// معاينة صورة العطل
issueImageInput.addEventListener("change", (event) => {
  const file = event.target.files[0];
  if (!file) {
    uploadedImageDataUrl = "";
    imagePreview.src = "";
    imagePreviewBox.hidden = true;
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    uploadedImageDataUrl = reader.result;
    imagePreview.src = uploadedImageDataUrl;
    imagePreviewBox.hidden = false;
  };
  reader.readAsDataURL(file);
});

// إنشاء طلب صيانة جديد
maintenanceForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const newRequest = {
    id: Date.now(),
    itemName: itemNameInput.value.trim(),
    category: categoryInput.value,
    issueDetails: issueDetailsInput.value.trim(),
    location: locationInput.value.trim(),
    imageUrl: uploadedImageDataUrl || DEFAULT_IMAGE,
    status: "بانتظار العروض",
    offers: []
  };

  requests.unshift(newRequest);
  saveRequests();
  renderAll();

  maintenanceForm.reset();
  if (currentSession?.role === "client" && currentSession.area) {
    locationInput.value = currentSession.area;
  }
  syncCategoryCardSelection("");
  uploadedImageDataUrl = "";
  imagePreview.src = "";
  imagePreviewBox.hidden = true;
});

// حذف طلب صيانة
function deleteRequest(reqId) {
  const target = requests.find((item) => item.id === reqId);
  if (!target) return;

  const msg =
    currentLang === "en"
      ? `Are you sure you want to delete request "${target.itemName}"?`
      : `هل أنتِ متأكدة من حذف طلب "${target.itemName}"؟`;

  const confirmed = window.confirm(msg);
  if (!confirmed) return;

  requests = requests.filter((item) => item.id !== reqId);
  saveRequests();
  renderAll();
}

// فتح وإغلاق نافذة تقديم عرض السعر
function openOfferModal(reqId) {
  const req = requests.find((item) => item.id === reqId);
  if (!req) return;

  targetRequestIdInput.value = String(req.id);
  modalTargetInfo.textContent =
    currentLang === "en"
      ? `Request: ${req.itemName} — ${req.location}`
      : `الطلب: ${req.itemName} — ${req.location}`;

  if (currentSession && currentSession.role === "tech") {
    const craftLabel = getCategoryText(currentSession.craft) || (currentLang === "en" ? "Technician" : "فني صيانة");
    techNameInput.value = `${currentSession.name} (${craftLabel})`;
  } else {
    techNameInput.value = "";
  }

  offerModal.hidden = false;
  if (currentSession && currentSession.role === "tech") {
    offerPriceInput.focus();
  } else {
    techNameInput.focus();
  }
}

function closeOfferModal() {
  offerModal.hidden = true;
  offerForm.reset();
  targetRequestIdInput.value = "";
}

closeModalBtn.addEventListener("click", closeOfferModal);

offerModal.addEventListener("click", (event) => {
  if (event.target === offerModal) {
    closeOfferModal();
  }
});

// إرسال عرض سعر من الفني
offerForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const reqId = Number(targetRequestIdInput.value);
  const req = requests.find((item) => item.id === reqId);
  if (!req) return;

  const contactSuffix =
    currentSession?.role === "tech" && currentSession.phone
      ? currentLang === "en"
        ? ` • Contact: ${currentSession.phone}`
        : ` • للتواصل: ${currentSession.phone}`
      : "";

  const defaultNote =
    currentLang === "en" ? "Ready for inspection and repair." : "جاهز للمعاينة والصيانة.";

  const noteText = (offerNoteInput.value.trim() || defaultNote) + contactSuffix;

  req.offers.push({
    id: Date.now(),
    techName: techNameInput.value.trim(),
    price: Number(offerPriceInput.value),
    note: noteText,
    status: "معلق"
  });

  if (req.status === "بانتظار العروض") {
    req.status = "بانتظار اختيار عرض";
  }

  saveRequests();
  renderAll();
  closeOfferModal();
});

// قبول عرض من العميل
function acceptOffer(reqId, offerId) {
  const req = requests.find((item) => item.id === reqId);
  if (!req) return;

  req.offers.forEach((offer) => {
    offer.status = offer.id === offerId ? "مقبول" : "مرفوض";
  });
  req.status = "تمت الموافقة على عرض";

  saveRequests();
  renderAll();
}

// رسم واجهة العميل (مع التصفية حسب الحالة)
function renderClientRequests() {
  const selectedStatus = clientStatusFilter ? clientStatusFilter.value : "all";
  const filteredRequests =
    selectedStatus === "all"
      ? requests
      : requests.filter((req) => req.status === selectedStatus);

  if (currentLang === "en") {
    clientReqCount.textContent = `${filteredRequests.length} ${filteredRequests.length === 1 ? "request" : "requests"}`;
  } else {
    clientReqCount.textContent = `${filteredRequests.length} ${filteredRequests.length === 1 ? "طلب" : "طلبات"}`;
  }

  if (filteredRequests.length === 0) {
    const emptyMsg =
      currentLang === "en"
        ? "No requests match this status currently."
        : "لا توجد طلبات مطابقة لهذه الحالة حالياً.";
    clientRequestsList.innerHTML = `<div class="request-card"><p class="empty-note">${emptyMsg}</p></div>`;
    return;
  }

  clientRequestsList.innerHTML = filteredRequests
    .map((req) => {
      const isAccepted = req.status === "تمت الموافقة على عرض";
      const noOffersText =
        currentLang === "en" ? "No offers submitted yet." : "لم يتم تقديم عروض بعد.";
      const acceptedOfferBadge =
        currentLang === "en" ? "Offer Accepted" : "تم قبول العرض";
      const unselectedText = currentLang === "en" ? "Not selected" : "غير محدد";
      const acceptBtnText = currentLang === "en" ? "Accept Offer" : "قبول العرض";
      const currencyText = currentLang === "en" ? "EGP" : "ج.م";
      const deleteBtnText = currentLang === "en" ? "Delete" : "حذف";
      const areaLabelText = currentLang === "en" ? "Area" : "المنطقة";
      const offersHeadingText =
        currentLang === "en"
          ? `Submitted Offers (${req.offers.length})`
          : `عروض الفنيين المقدمة (${req.offers.length})`;

      const categoryLabel = getCategoryText(req.category);
      const statusLabel = getStatusText(req.status);

      const offersHtml =
        req.offers.length === 0
          ? `<p class="empty-note">${noOffersText}</p>`
          : req.offers
              .map((offer) => {
                const actionHtml =
                  offer.status === "مقبول"
                    ? `<span class="accepted-label">${acceptedOfferBadge}</span>`
                    : isAccepted
                      ? `<span class="empty-note">${unselectedText}</span>`
                      : `<button type="button" class="btn-accept" data-req-id="${req.id}" data-offer-id="${offer.id}">${acceptBtnText}</button>`;

                return `
                  <div class="offer-item">
                    <div class="offer-details">
                      <strong class="tech-name">${escapeHtml(offer.techName)}</strong>
                      <p class="offer-note">${escapeHtml(offer.note)}</p>
                    </div>
                    <div class="offer-action">
                      <span class="offer-price">${escapeHtml(offer.price)} ${currencyText}</span>
                      ${actionHtml}
                    </div>
                  </div>
                `;
              })
              .join("");

      return `
        <article class="request-card">
          <div class="request-top">
            <img src="${escapeHtml(req.imageUrl)}" alt="Issue photo" class="request-thumb">
            <div class="request-info">
              <div class="request-header-row">
                <div class="request-badges">
                  <span class="tag-category">${escapeHtml(categoryLabel)}</span>
                  <span class="tag-status ${isAccepted ? "accepted" : ""}">${escapeHtml(statusLabel)}</span>
                </div>
                <button type="button" class="btn-delete" data-delete-id="${req.id}">${deleteBtnText}</button>
              </div>
              <h3 class="request-title">${escapeHtml(req.itemName)}</h3>
              <p class="request-desc">${escapeHtml(req.issueDetails)}</p>
              <span class="request-meta">${areaLabelText}: ${escapeHtml(req.location)}</span>
            </div>
          </div>
          <div class="offers-box">
            <h4 class="offers-heading">${offersHeadingText}</h4>
            ${offersHtml}
          </div>
        </article>
      `;
    })
    .join("");
}

// رسم واجهة الفني (مع الفلترة حسب التصنيف والبحث)
function renderTechRequests() {
  const selectedCategory = techCategoryFilter ? techCategoryFilter.value : "all";
  const searchQuery = techSearchInput ? techSearchInput.value.trim().toLowerCase() : "";

  const filteredRequests = requests.filter((req) => {
    const matchesCategory =
      selectedCategory === "all" || req.category === selectedCategory;

    const matchesSearch =
      !searchQuery ||
      req.itemName.toLowerCase().includes(searchQuery) ||
      req.issueDetails.toLowerCase().includes(searchQuery) ||
      req.location.toLowerCase().includes(searchQuery);

    return matchesCategory && matchesSearch;
  });

  if (currentLang === "en") {
    techReqCount.textContent = `${filteredRequests.length} ${filteredRequests.length === 1 ? "available request" : "available requests"}`;
  } else {
    techReqCount.textContent = `${filteredRequests.length} ${filteredRequests.length === 1 ? "طلب متاح" : "طلبات متاحة"}`;
  }

  if (filteredRequests.length === 0) {
    const emptyTechMsg =
      currentLang === "en"
        ? "No requests match your search or category currently."
        : "لا توجد طلبات مطابقة للبحث أو التصنيف حالياً.";
    techRequestsList.innerHTML = `<div class="tech-card"><div class="tech-card-body"><p class="empty-note">${emptyTechMsg}</p></div></div>`;
    return;
  }

  const offerBtnText = currentLang === "en" ? "Submit Quote" : "تقديم عرض سعر";

  techRequestsList.innerHTML = filteredRequests
    .map((req) => {
      const offersLabel =
        currentLang === "en"
          ? `${req.offers.length} ${req.offers.length === 1 ? "quote" : "quotes"}`
          : `${req.offers.length} ${req.offers.length === 1 ? "عرض مقدم" : "عروض مقدمة"}`;

      const categoryLabel = getCategoryText(req.category);

      return `
        <article class="tech-card">
          <img src="${escapeHtml(req.imageUrl)}" alt="Issue photo" class="tech-card-img">
          <div class="tech-card-body">
            <div class="request-badges">
              <span class="tag-category">${escapeHtml(categoryLabel)}</span>
              <span class="request-meta">${escapeHtml(req.location)}</span>
            </div>
            <h3 class="request-title">${escapeHtml(req.itemName)}</h3>
            <p class="request-desc">${escapeHtml(req.issueDetails)}</p>
          </div>
          <div class="tech-card-footer">
            <span class="offers-count">${offersLabel}</span>
            <button type="button" class="btn-offer" data-req-id="${req.id}">${offerBtnText}</button>
          </div>
        </article>
      `;
    })
    .join("");
}

clientStatusFilter.addEventListener("change", renderClientRequests);
techCategoryFilter.addEventListener("change", renderTechRequests);
techSearchInput.addEventListener("input", renderTechRequests);

clientRequestsList.addEventListener("click", (event) => {
  const deleteBtn = event.target.closest(".btn-delete");
  if (deleteBtn) {
    deleteRequest(Number(deleteBtn.dataset.deleteId));
    return;
  }

  const acceptBtn = event.target.closest(".btn-accept");
  if (acceptBtn) {
    acceptOffer(Number(acceptBtn.dataset.reqId), Number(acceptBtn.dataset.offerId));
  }
});

techRequestsList.addEventListener("click", (event) => {
  const btn = event.target.closest(".btn-offer");
  if (!btn) return;
  openOfferModal(Number(btn.dataset.reqId));
});

function renderAll() {
  renderAccountUI();
  if (currentSession?.role === "tech" && currentSession.craft && techCategoryFilter) {
    techCategoryFilter.value = currentSession.craft;
  }
  renderClientRequests();
  renderTechRequests();
}

applyRoleView(currentSession?.role || "client");
applyLanguage(currentLang);