const translations = {
    ar: {
        brandName: "صيانة تك",
        navSectionName: "قسم الأجهزة الكهربائية",
        langBtnLabel: "EN",
        pageTitle: "قسم الأجهزة الكهربائية | صيانة تك",
        heroBadge: "قسم الأجهزة المنزلية التخصصي",
        heroTitle: "صيانة وإصلاح الأجهزة الكهربائية بأعلى كفاءة",
        heroDesc: "اختر جهازك والعطل، واطلع على شغل الفنيين المعتمدين واحجز الموعد المناسب لك.",
        step1Title: "اختر نوع الجهاز الكهربائي",
        devWasherTitle: "غسالات (فوق أتوماتيك / أتوماتيك)",
        devWasherDesc: "إصلاح الطلمبة والموتور والكارتة والصرف",
        devFridgeTitle: "ثلاجات وديب فريزر",
        devFridgeDesc: "معالجة ضعف التبريد والترموستات والموتور",
        devTvTitle: "شاشات وتلفزيونات",
        devTvDesc: "إصلاح الباور والليدات ومداخل الإشارة",
        step2Title: "حدد العطل أو الخدمة المطلوبة",
        faultNotWorking: "الجهاز لا يعمل",
        faultCoolingIssue: "ضعف التبريد / الأداء",
        faultLeakDrain: "تسريب مياه / انسداد الصرف",
        faultNoiseVibration: "صوت عالي / اهتزاز",
        faultBoardScreen: "عطل بوردة / إضاءة الشاشة",
        step3Title: "اختر الفني واطلع على أعماله ومواعيده",
        backToList: "الرجوع لقائمة الفنيين",
        certifiedBadge: "ملف فني معتمد",
        phoneLabel: "رقم التليفون:",
        locationLabel: "المنطقة ونطاق الخدمة:",
        bioHeading: "نبذة عن الفني",
        baHeading: "نماذج من أعمال الفني (قبل وبعد الصيانة)",
        reviewsHeading: "تقييمات العملاء",
        bookingHeading: "حجز موعد الزيارة",
        selectDayLabel: "اختر اليوم المناسب:",
        selectTimeLabel: "اختر توقيت الزيارة:",
        daySat: "السبت",
        daySun: "الأحد",
        dayMon: "الاثنين",
        dayTue: "الثلاثاء",
        dayWed: "الأربعاء",
        dayThu: "الخميس",
        dayFri: "الجمعة",
        time1: "10:00 ص - 12:00 ظ",
        time2: "01:00 ظ - 03:00 ع",
        time3: "04:00 ع - 06:00 م",
        time4: "07:00 م - 09:00 م",
        confirmBookingBtn: "تأكيد حجز الموعد مع الفني",
        availableNow: "متاح للحجز اليوم",
        viewProfileBtn: "عرض الملف والمواعيد",
        beforeLabel: "قبل الصيانة",
        afterLabel: "بعد الصيانة",
        reviewsCount: "تقييم",
        darkModeLabel: "Dark Mode",
        lightModeLabel: "Light Mode",
        bookingAlert: (tech, dev, fault, day, time) =>
            `تم تأكيد حجزك بنجاح مع ${tech}\nالجهاز: ${dev}\nالعطل: ${fault}\nالموعد: ${day} (${time})`
    },
    en: {
        brandName: "Siyana Tech",
        navSectionName: "Home Appliances Section",
        langBtnLabel: "عربي",
        pageTitle: "Home Appliances Section | Siyana Tech",
        heroBadge: "Specialized Appliances Division",
        heroTitle: "High-Efficiency Home Appliances Repair & Maintenance",
        heroDesc: "Select your appliance and issue, view certified technicians' work, and book your appointment.",
        step1Title: "Choose Appliance Type",
        devWasherTitle: "Washing Machines (Top / Front Load)",
        devWasherDesc: "Pump, motor, PCB board, and drain repairs",
        devFridgeTitle: "Refrigerators & Deep Freezers",
        devFridgeDesc: "Weak cooling, thermostat, and compressor service",
        devTvTitle: "TVs & LED Screens",
        devTvDesc: "Power board, LED backlight, and port repairs",
        step2Title: "Select the Fault or Required Service",
        faultNotWorking: "Not Turning On",
        faultCoolingIssue: "Weak Cooling / Performance",
        faultLeakDrain: "Water Leak / Drain Blockage",
        faultNoiseVibration: "Loud Noise / Vibration",
        faultBoardScreen: "PCB Board / Screen Backlight",
        step3Title: "Choose a Technician & View Work & Schedule",
        backToList: "Back to Technicians List",
        certifiedBadge: "Certified Technician Profile",
        phoneLabel: "Phone Number:",
        locationLabel: "Area & Service Coverage:",
        bioHeading: "About the Technician",
        baHeading: "Before & After Maintenance Work",
        reviewsHeading: "Customer Reviews",
        bookingHeading: "Book Visit Appointment",
        selectDayLabel: "Select Preferred Day:",
        selectTimeLabel: "Select Visit Time:",
        daySat: "Saturday",
        daySun: "Sunday",
        dayMon: "Monday",
        dayTue: "Tuesday",
        dayWed: "Wednesday",
        dayThu: "Thursday",
        dayFri: "Friday",
        time1: "10:00 AM - 12:00 PM",
        time2: "01:00 PM - 03:00 PM",
        time3: "04:00 PM - 06:00 PM",
        time4: "07:00 PM - 09:00 PM",
        confirmBookingBtn: "Confirm Appointment with Technician",
        availableNow: "Available Today",
        viewProfileBtn: "View Profile & Schedule",
        beforeLabel: "Before",
        afterLabel: "After",
        reviewsCount: "reviews",
        darkModeLabel: "Dark Mode",
        lightModeLabel: "Light Mode",
        bookingAlert: (tech, dev, fault, day, time) =>
            `Your booking is confirmed with ${tech}\nAppliance: ${dev}\nIssue: ${fault}\nAppointment: ${day} (${time})`
    }
};

const technicians = [
    {
        id: 101,
        specialtyDevice: "washer",
        image: "app-tech1.jpg",
        rating: "4.9",
        reviewsCount: 128,
        phone: "01022334455",
        ar: {
            name: "فني علاء الدين حسين",
            spec: "متخصص صيانة الغسالات الأتوماتيك والفوق أتوماتيك",
            location: "القاهرة - مدينة نصر ومصر الجديدة",
            bio: "خبرة 11 عامًا في صيانة الغسالات، تغيير طلمبة الطرد والرومان بلي، وإصلاح أعطال الكارتة الإلكترونية.",
            reviews: [
                { author: "أ. منى كمال", stars: 5, comment: "الغسالة رجعت تعصر وتشتغل بهدوء تام." },
                { author: "أ. سامح عبد العزيز", stars: 5, comment: "مواعيده مظبوطة وشرح العطل بكل وضوح." }
            ],
            portfolio: [
                {
                    title: "نموذج 1: تنظيف الحلة والفلتر",
                    beforeImg: "whatsApp image 2026-12-20 at 10.02.16 AM.jpeg",
                    afterImg: "whatsApp image 2026-12-20 at 10.02.16 AM1.jpeg",
                    beforeDesc: "ترسبات صابون وشوائب داخل الحلة.",
                    afterDesc: "تنظيف وتعقيم كامل وعمل ممتاز."
                },
                {
                    title: "نموذج 2: صيانة دورة الصرف والموتور",
                    beforeImg: "whatsApp image 2026-12-20 at 10.02.16 AM2.jpeg",
                    afterImg: "whatsApp image 2026-12-20 at 10.02.16 AM3.jpeg",
                    beforeDesc: "توقف الطرف وصوت اهتزاز مرتفع.",
                    afterDesc: "تشغيل مستقر وسلس بدون اهتزاز."
                }
            ]
        },
        en: {
            name: "Tech. Alaa El-Din Hussein",
            spec: "Front & Top Load Washing Machine Specialist",
            location: "Cairo - Nasr City & Heliopolis",
            bio: "11 years of experience in washer repair, drain pump and bearing replacement, and PCB diagnostics.",
            reviews: [
                { author: "Mona Kamal", stars: 5, comment: "The washer spins and runs quietly again." },
                { author: "Sameh Abdel-Aziz", stars: 5, comment: "Punctual and explained the issue clearly." }
            ],
            portfolio: [
                {
                    title: "Sample 1: Drum & Filter Cleaning",
                    beforeImg: "whatsApp image 2026-12-20 at 10.02.16 AM.jpeg",
                    afterImg: "whatsApp image 2026-12-20 at 10.02.16 AM1.jpeg",
                    beforeDesc: "Detergent buildup and residue inside drum.",
                    afterDesc: "Cleaned, sanitized, and running smoothly."
                },
                {
                    title: "Sample 2: Drain & Motor Service",
                    beforeImg: "whatsApp image 2026-12-20 at 10.02.16 AM2.jpeg",
                    afterImg: "whatsApp image 2026-12-20 at 10.02.16 AM3.jpeg",
                    beforeDesc: "Drainage failure and loud vibration.",
                    afterDesc: "Stable, quiet operation."
                }
            ]
        }
    },
    {
        id: 102,
        specialtyDevice: "washer",
        image: "app-tech2.jpg",
        rating: "4.8",
        reviewsCount: 91,
        phone: "01133445566",
        ar: {
            name: "فني وليد محمود",
            spec: "فني أعطال الغسالات والضفائر والسباكة الداخلية",
            location: "الجيزة - المهندسين والهرم وفيصل",
            bio: "متخصص في صيانة غسالات الملابس، معالجة تسريب المياه من الباب أو الخراطيم، وضبط اتزان الغسالة.",
            reviews: [
                { author: "أ. نهى طارق", stars: 4.8, comment: "حل مشكلة تسريب المياه بسرعة وبسعر مناسب." },
                { author: "أ. خالد حسن", stars: 5, comment: "فني أمين وشغله نظيف." }
            ],
            portfolio: [
                {
                    title: "نموذج 1: معالجة تسريب الصرف",
                    beforeImg: "whatsApp image 2026-12-20 at 12.18.05 PM.jpeg",
                    afterImg: "whatsApp image 2026-12-20 at 12.18.05 PM1.jpeg",
                    beforeDesc: "تسريب مياه أسفل الغسالة أثناء التشغيل.",
                    afterDesc: "إصلاح كامل ومنع أي تسريب."
                }
            ]
        },
        en: {
            name: "Tech. Waleed Mahmoud",
            spec: "Washer Faults, Wiring & Internal Plumbing Tech",
            location: "Giza - Mohandessin, Haram & Faisal",
            bio: "Specialized in washing machine repairs, water leak fixes, and drum leveling.",
            reviews: [
                { author: "Noha Tarek", stars: 4.8, comment: "Fixed the water leak quickly at a fair price." },
                { author: "Khaled Hassan", stars: 5, comment: "Honest technician and clean work." }
            ],
            portfolio: [
                {
                    title: "Sample 1: Drain Leak Repair",
                    beforeImg: "whatsApp image 2026-12-20 at 12.18.05 PM.jpeg",
                    afterImg: "whatsApp image 2026-12-20 at 12.18.05 PM1.jpeg",
                    beforeDesc: "Water leaking underneath during cycle.",
                    afterDesc: "Repaired completely with zero leaks."
                }
            ]
        }
    },
    {
        id: 103,
        specialtyDevice: "fridge",
        image: "app-tech3.jpg",
        rating: "4.9",
        reviewsCount: 117,
        phone: "01244556677",
        ar: {
            name: "م. حسام الدين فتحي",
            spec: "متخصص صيانة الثلاجات النوفروست والديب فريزر",
            location: "القاهرة والجيزة - التجمع والشيخ زايد",
            bio: "خبرة 9 سنوات في صيانة الثلاجات والديب فريزر، إصلاح دوائر التبريد، السخانات، والترموستات.",
            reviews: [
                { author: "أ. إنجي سعيد", stars: 5, comment: "التبريد رجع ممتاز في الكابينة والفريزر." },
                { author: "أ. محمود رجب", stars: 4.9, comment: "فحص دقيق ومواعيد محترمة." }
            ],
            portfolio: [
                {
                    title: "نموذج 1: صيانة دائرة التبريد والملفات",
                    beforeImg: "whatsApp image 2026-12-20 at 12.30.52 PM.jpeg",
                    afterImg: "whatsApp image 2026-12-20 at 12.30.52 PM1.jpeg",
                    beforeDesc: "تراكم ثلج وضعف تبريد الكابينة.",
                    afterDesc: "تذويب وتنظيف وضبط درجة التبريد."
                }
            ]
        },
        en: {
            name: "Eng. Hossam El-Din Fathy",
            spec: "No-Frost Fridge & Deep Freezer Specialist",
            location: "Cairo & Giza - New Cairo & Sheikh Zayed",
            bio: "9 years of experience servicing refrigerators and freezers, cooling circuits, heaters, and thermostats.",
            reviews: [
                { author: "Engy Saeed", stars: 5, comment: "Cooling is back to normal in both fridge and freezer." },
                { author: "Mahmoud Ragab", stars: 4.9, comment: "Accurate checkup and respectful timing." }
            ],
            portfolio: [
                {
                    title: "Sample 1: Cooling Circuit & Coil Service",
                    beforeImg: "whatsApp image 2026-12-20 at 12.30.52 PM.jpeg",
                    afterImg: "whatsApp image 2026-12-20 at 12.30.52 PM1.jpeg",
                    beforeDesc: "Frost buildup and weak fridge cooling.",
                    afterDesc: "Defrosted, cleaned, and calibrated."
                }
            ]
        }
    },
    {
        id: 104,
        specialtyDevice: "fridge",
        image: "app-tech4.jpg",
        rating: "4.8",
        reviewsCount: 84,
        phone: "01555667788",
        ar: {
            name: "فني أشرف نبيل",
            spec: "فني مواتير ودوائر تبريد الثلاجات المنزلية",
            location: "المعادي وحلوان والدقي",
            bio: "متخصص في صيانة ثلاجات المنزل، تغيير الكباس والريلاي، وضبط كاوتش الباب لإحكام الغلق.",
            reviews: [
                { author: "أ. دعاء عادل", stars: 4.8, comment: "شغل ممتاز وموتور الثلاجة بقى هادي." }
            ],
            portfolio: [
                {
                    title: "نموذج 1: ضبط كاوتش الباب والتبريد",
                    beforeImg: "whatsApp image 2026-12-20 at 12.34.59 PM1.jpeg",
                    afterImg: "whatsApp image 2026-12-20 at 12.34.58 PM.jpeg",
                    beforeDesc: "تسرب برودة بسبب عدم إحكام الباب.",
                    afterDesc: "غلق محكم وتبريد مستقر."
                }
            ]
        },
        en: {
            name: "Tech. Ashraf Nabil",
            spec: "Home Refrigerator Compressors & Cooling Tech",
            location: "Maadi, Helwan & Dokki",
            bio: "Specialized in home refrigerators, compressor and relay replacement, and door gasket sealing.",
            reviews: [
                { author: "Doaa Adel", stars: 4.8, comment: "Great work and the fridge compressor is quiet now." }
            ],
            portfolio: [
                {
                    title: "Sample 1: Door Gasket & Cooling Fix",
                    beforeImg: "whatsApp image 2026-12-20 at 12.34.59 PM1.jpeg",
                    afterImg: "whatsApp image 2026-12-20 at 12.34.58 PM.jpeg",
                    beforeDesc: "Cold air loss due to loose door seal.",
                    afterDesc: "Tight seal and steady cooling."
                }
            ]
        }
    },
    {
        id: 105,
        specialtyDevice: "tv",
        image: "app-tech5.jpg",
        rating: "4.9",
        reviewsCount: 106,
        phone: "01066778899",
        ar: {
            name: "م. رامي صلاح",
            spec: "مهندس صيانة الشاشات LED وQLED ودوائر الباور",
            location: "القاهرة - مصر الجديدة ومدينة نصر والعباسية",
            bio: "خبرة 10 سنوات في صيانة الشاشات، تغيير مساطر الليد، وإصلاح دوائر الباور والمداخل بدون التأثير على البانل.",
            reviews: [
                { author: "أ. كريم جمال", stars: 5, comment: "الشاشة رجعت منورة وصورتها ممتازة زي الأول." }
            ],
            portfolio: [
                {
                    title: "نموذج 1: صيانة إضاءة الشاشة (Backlight)",
                    beforeImg: "whatsApp image 2026-12-20 at 12.39.28 PM.jpeg",
                    afterImg: "whatsApp image 2026-12-20 at 12.39.28 PM1.jpeg",
                    beforeDesc: "صوت بدون صورة وضعف إضاءة الخلفية.",
                    afterDesc: "إضاءة متساوية وصورة واضحة."
                }
            ]
        },
        en: {
            name: "Eng. Ramy Salah",
            spec: "LED / QLED TV & Power Board Engineer",
            location: "Cairo - Heliopolis, Nasr City & Abbassia",
            bio: "10 years of experience servicing TVs, LED strips, power boards, and ports safely.",
            reviews: [
                { author: "Karim Gamal", stars: 5, comment: "Screen brightness and picture quality are back to great." }
            ],
            portfolio: [
                {
                    title: "Sample 1: TV Backlight Repair",
                    beforeImg: "whatsApp image 2026-12-20 at 12.39.28 PM.jpeg",
                    afterImg: "whatsApp image 2026-12-20 at 12.39.28 PM1.jpeg",
                    beforeDesc: "Sound with no picture / dim backlight.",
                    afterDesc: "Even backlight and clear picture."
                }
            ]
        }
    },
    {
        id: 106,
        specialtyDevice: "tv",
        image: "app-tech6.jpg",
        rating: "4.8",
        reviewsCount: 73,
        phone: "01277889900",
        ar: {
            name: "فني تامر سمير",
            spec: "فني صيانة الشاشات والرسيفرات والوصلات المنزلية",
            location: "الجيزة - 6 أكتوبر والشيخ زايد",
            bio: "متخصص في صيانة شاشات التلفزيون، معالجة أعطال الباور والصوت، وتركيب الحوامل والوصلات بدقة.",
            reviews: [
                { author: "أ. هبة مصطفى", stars: 4.8, comment: "سريع ومحترم وصلّح عطل الباور في نفس اليوم." }
            ],
            portfolio: [
                {
                    title: "نموذج 1: إصلاح دائرة الباور والتشغيل",
                    beforeImg: "whatsApp image 2026-12-20 at 12.43.38 PM.jpeg",
                    afterImg: "whatsApp image 2026-12-20 at 12.43.38 PM1.jpeg",
                    beforeDesc: "الشاشة لا تستجيب للريموت أو زر التشغيل.",
                    afterDesc: "تشغيل فوري وثابت."
                }
            ]
        },
        en: {
            name: "Tech. Tamer Samir",
            spec: "TVs, Receivers & Home Mounts Technician",
            location: "Giza - 6th of October & Sheikh Zayed",
            bio: "Specialized in TV repairs, power and audio faults, and clean wall mounting.",
            reviews: [
                { author: "Heba Mostafa", stars: 4.8, comment: "Fast, polite, and fixed the power fault the same day." }
            ],
            portfolio: [
                {
                    title: "Sample 1: Power Supply Repair",
                    beforeImg: "whatsApp image 2026-12-20 at 12.43.38 PM.jpeg",
                    afterImg: "whatsApp image 2026-12-20 at 12.43.38 PM1.jpeg",
                    beforeDesc: "TV not responding to power button or remote.",
                    afterDesc: "Instant, stable power-on."
                }
            ]
        }
    }
];

const REQUESTS_STORAGE_KEY = "siyana_tech_requests_v1";
const SCROLL_TO_REQUESTS_KEY = "siyana_scroll_to_requests_v1";
const THEME_STORAGE_KEY = "siyana_theme_mode_v1";
const LANG_STORAGE_KEY = "siyana_lang_mode_v1";
const LEGACY_THEME_KEY = "siyana_theme";
const LEGACY_LANG_KEY = "siyana_lang";
const DEFAULT_BOOKING_IMAGE =
    "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=500&q=80";

function readStoredLang() {
    try {
        const val = localStorage.getItem(LANG_STORAGE_KEY) || localStorage.getItem(LEGACY_LANG_KEY);
        return val === "en" ? "en" : "ar";
    } catch (err) {
        return "ar";
    }
}

function readStoredTheme() {
    try {
        const val = localStorage.getItem(THEME_STORAGE_KEY) || localStorage.getItem(LEGACY_THEME_KEY);
        return val === "dark" ? "dark" : "light";
    } catch (err) {
        return "light";
    }
}

function writeStoredPrefs(lang, theme) {
    try {
        localStorage.setItem(LANG_STORAGE_KEY, lang);
        localStorage.setItem(THEME_STORAGE_KEY, theme);
        localStorage.setItem(LEGACY_LANG_KEY, lang);
        localStorage.setItem(LEGACY_THEME_KEY, theme);
    } catch (err) {
        console.warn("تعذر حفظ تفضيلات اللغة والمود:", err);
    }
}

let currentLang = readStoredLang();
let currentTheme = readStoredTheme();
let selectedDevice = "washer";
let activeTech = null;

const techGrid = document.getElementById("techGrid");
const categoryContentWrap = document.getElementById("categoryContentWrap");
const techDetailsPage = document.getElementById("techDetailsPage");

// عرض الفنيين المتخصصين في نوع الجهاز المختار فقط (2 لكل تخصص)
function renderTechnicians() {
    if (!techGrid) return;
    const t = translations[currentLang];
    const filtered = technicians.filter(tech => tech.specialtyDevice === selectedDevice);

    techGrid.innerHTML = filtered.map(tech => {
        const info = tech[currentLang];
        return `
            <div class="tech-card-creative">
                <div>
                    <div class="tech-header">
                        <img src="${tech.image}" alt="${info.name}" class="tech-card-photo"
                             onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                        <div class="tech-avatar-glow"><i class="fa-solid fa-user-gear"></i></div>
                        <div class="tech-meta">
                            <h3>${info.name}</h3>
                            <p>${info.spec}</p>
                            <div class="rating-stars">
                                <i class="fa-solid fa-star"></i> ${tech.rating}
                                <span>(${tech.reviewsCount} ${t.reviewsCount})</span>
                            </div>
                        </div>
                    </div>

                    <div class="tech-card-details">
                        <div><i class="fa-solid fa-location-dot"></i> ${info.location}</div>
                        <div><i class="fa-solid fa-phone"></i> <span dir="ltr">${tech.phone}</span></div>
                    </div>
                </div>

                <div class="tech-footer">
                    <span class="status-online"><span class="dot"></span> ${t.availableNow}</span>
                    <div class="tech-card-actions">
                        <button type="button" class="btn-view-tech" onclick="openTechProfile(${tech.id})">
                            <i class="fa-solid fa-calendar-check"></i> ${t.viewProfileBtn}
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join("");
}

// فتح صفحة تفاصيل الفني وحجز المواعيد
window.openTechProfile = function(techId) {
    activeTech = technicians.find(item => item.id === techId);
    if (!activeTech) return;

    const t = translations[currentLang];
    const info = activeTech[currentLang];

    document.getElementById("modalTechImage").style.display = "block";
    document.getElementById("modalAvatarFallback").style.display = "none";
    document.getElementById("modalTechImage").src = activeTech.image;
    document.getElementById("modalTechName").textContent = info.name;
    document.getElementById("modalTechSpec").textContent = info.spec;
    document.getElementById("modalTechRating").innerHTML =
        `<i class="fa-solid fa-star"></i> ${activeTech.rating} <span>(${activeTech.reviewsCount} ${t.reviewsCount})</span>`;
    document.getElementById("modalTechPhone").textContent = activeTech.phone;
    document.getElementById("modalTechLocation").textContent = info.location;
    document.getElementById("modalTechBio").textContent = info.bio;

    document.getElementById("modalBeforeAfterGrid").innerHTML = info.portfolio.map(item => `
        <div class="ba-pair-card">
            <div class="ba-pair-title">${item.title}</div>
            <div class="ba-pair-images">
                <div class="ba-card">
                    <span class="ba-badge before">${t.beforeLabel}</span>
                    <img src="${item.beforeImg}" alt="${t.beforeLabel}" class="ba-img">
                    <p class="ba-desc">${item.beforeDesc}</p>
                </div>
                <div class="ba-card">
                    <span class="ba-badge after">${t.afterLabel}</span>
                    <img src="${item.afterImg}" alt="${t.afterLabel}" class="ba-img">
                    <p class="ba-desc">${item.afterDesc}</p>
                </div>
            </div>
        </div>
    `).join("");

    document.getElementById("modalReviewsList").innerHTML = info.reviews.map(rev => `
        <div class="review-item">
            <div class="review-top-row">
                <span class="reviewer-name"><i class="fa-solid fa-user"></i> ${rev.author}</span>
                <span class="review-stars"><i class="fa-solid fa-star"></i> ${rev.stars}</span>
            </div>
            <p class="review-comment">${rev.comment}</p>
        </div>
    `).join("");

    const activeDevEl = document.querySelector("#deviceOptions .option-card.active h3");
    const activeFaultEl = document.querySelector("#faultChips .chip.active span");
    if (activeDevEl && activeFaultEl) {
        document.getElementById("modalServiceSummary").textContent =
            `${activeDevEl.textContent} — ${activeFaultEl.textContent}`;
    }

    if (categoryContentWrap) categoryContentWrap.style.display = "none";
    if (techDetailsPage) techDetailsPage.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
};

// الرجوع لقائمة الفنيين
document.getElementById("closeTechModal")?.addEventListener("click", () => {
    techDetailsPage?.classList.remove("active");
    if (categoryContentWrap) categoryContentWrap.style.display = "block";
});

// اختيار نوع الجهاز
document.querySelectorAll("#deviceOptions .option-card").forEach(card => {
    card.addEventListener("click", () => {
        document.querySelectorAll("#deviceOptions .option-card").forEach(c => c.classList.remove("active"));
        card.classList.add("active");
        selectedDevice = card.dataset.device;
        renderTechnicians();
    });
});

// اختيار العطل
document.querySelectorAll("#faultChips .chip").forEach(chip => {
    chip.addEventListener("click", () => {
        document.querySelectorAll("#faultChips .chip").forEach(c => c.classList.remove("active"));
        chip.classList.add("active");
    });
});

// اختيار اليوم والوقت
document.querySelectorAll("#modalDateGrid .date-chip").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll("#modalDateGrid .date-chip").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
    });
});

document.querySelectorAll("#modalTimeGrid .time-chip").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll("#modalTimeGrid .time-chip").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
    });
});

function appendBookingToMainRequests(bookingItem) {
    try {
        const raw = localStorage.getItem(REQUESTS_STORAGE_KEY);
        const list = raw ? JSON.parse(raw) : [];
        const safeList = Array.isArray(list) ? list : [];
        safeList.unshift(bookingItem);
        localStorage.setItem(REQUESTS_STORAGE_KEY, JSON.stringify(safeList));
        localStorage.setItem(SCROLL_TO_REQUESTS_KEY, "1");
    } catch (err) {
        console.error("تعذر حفظ الحجز في قائمة الطلبات:", err);
    }
}

// تأكيد الحجز والانتقال لصفحة الرئيسية عند "طلباتي وعروض الفنيين"
document.getElementById("confirmTechBooking")?.addEventListener("click", () => {
    if (!activeTech) return;
    const t = translations[currentLang];
    const info = activeTech[currentLang];
    const techName = info.name;
    const devText = document.querySelector("#deviceOptions .option-card.active h3")?.textContent || "";
    const faultText = document.querySelector("#faultChips .chip.active span")?.textContent || "";
    const dayText = document.querySelector("#modalDateGrid .date-chip.active strong")?.textContent || "";
    const timeText = document.querySelector("#modalTimeGrid .time-chip.active")?.textContent || "";

    const newRequestFromBooking = {
        id: Date.now(),
        itemName: `${devText} — ${faultText}`,
        category: "أجهزة كهربائية",
        issueDetails:
            currentLang === "en"
                ? `Booked appointment on ${dayText} (${timeText}) with ${techName}.`
                : `حجز موعد يوم ${dayText} (${timeText}) مع ${techName}.`,
        location: info.location,
        imageUrl: activeTech.image || DEFAULT_BOOKING_IMAGE,
        status: "تمت الموافقة على عرض",
        offers: [
            {
                id: Date.now() + 1,
                techName: `${techName} — ${info.spec}`,
                price: 0,
                note:
                    currentLang === "en"
                        ? `Confirmed appointment: ${dayText} (${timeText}) • Phone: ${activeTech.phone}`
                        : `موعد مؤكد: ${dayText} (${timeText}) • تليفون: ${activeTech.phone}`,
                status: "مقبول"
            }
        ]
    };

    appendBookingToMainRequests(newRequestFromBooking);
    alert(t.bookingAlert(techName, devText, faultText, dayText, timeText));
    window.location.href = "index.html#clientRequestsSection";
});

// تطبيق الثيم وحفظه
function applyTheme(theme, persist = true) {
    currentTheme = theme === "dark" ? "dark" : "light";
    if (persist) {
        writeStoredPrefs(currentLang, currentTheme);
    }

    const html = document.documentElement;
    const body = document.body;
    const isDark = currentTheme === "dark";

    html.setAttribute("data-theme", currentTheme);
    if (isDark) {
        body.classList.remove("light-theme");
    } else {
        body.classList.add("light-theme");
    }

    const t = translations[currentLang] || translations.ar;
    const themeIcon = document.getElementById("themeIcon");
    const themeLabel = document.getElementById("themeLabel");
    if (themeIcon) themeIcon.className = isDark ? "fa-solid fa-sun" : "fa-solid fa-moon";
    if (themeLabel) themeLabel.textContent = isDark ? t.lightModeLabel : t.darkModeLabel;
}

// تبديل اللغة (عربي <-> English) وحفظها
function applyLanguage(lang, persist = true) {
    currentLang = lang === "en" ? "en" : "ar";
    if (persist) {
        writeStoredPrefs(currentLang, currentTheme);
    }

    const t = translations[currentLang];
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
    document.title = t.pageTitle;

    const langLabel = document.getElementById("langLabel");
    if (langLabel) langLabel.textContent = t.langBtnLabel;

    const arrow = document.getElementById("backArrowIcon");
    if (arrow) {
        arrow.className = currentLang === "ar" ? "fa-solid fa-arrow-right" : "fa-solid fa-arrow-left";
    }

    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (t[key]) el.textContent = t[key];
    });

    applyTheme(currentTheme, false);
    renderTechnicians();
    if (techDetailsPage?.classList.contains("active") && activeTech) {
        openTechProfile(activeTech.id);
    }
}

function syncPrefsFromStorage() {
    const latestLang = readStoredLang();
    const latestTheme = readStoredTheme();
    if (latestLang !== currentLang || latestTheme !== currentTheme) {
        currentLang = latestLang;
        currentTheme = latestTheme;
        applyLanguage(currentLang, false);
    }
}

document.getElementById("langToggleBtn")?.addEventListener("click", () => {
    applyLanguage(currentLang === "ar" ? "en" : "ar", true);
});

document.getElementById("themeToggleBtn")?.addEventListener("click", () => {
    applyTheme(currentTheme === "dark" ? "light" : "dark", true);
});

window.addEventListener("storage", (event) => {
    if (
        event.key === LANG_STORAGE_KEY ||
        event.key === THEME_STORAGE_KEY ||
        event.key === LEGACY_LANG_KEY ||
        event.key === LEGACY_THEME_KEY
    ) {
        syncPrefsFromStorage();
    }
});

window.addEventListener("pageshow", syncPrefsFromStorage);
window.addEventListener("focus", syncPrefsFromStorage);
document.addEventListener("visibilitychange", () => {
    if (!document.hidden) syncPrefsFromStorage();
});

// تشغيل أولي مع استرجاع اللغة والثيم المحفوظين
applyLanguage(currentLang, true);