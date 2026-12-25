const translations = {
    ar: {
        brandName: "صيانة تك",
        navSectionName: "قسم السباكة والأعمال الصحية",
        langBtnLabel: "EN",
        pageTitle: "قسم السباكة والأعمال الصحية | صيانة تك",
        heroBadge: "قسم السباكة والأعمال الصحية التخصصي",
        heroTitle: "أعمال السباكة والصرف والأدوات الصحية بدقة عالية",
        heroDesc: "اختر نوع الخدمة والعطل، واطلع على شغل الفنيين والسباكين المعتمدين واحجز الموعد المناسب لك.",
        step1Title: "اختر مجال السباكة والأعمال الصحية",
        devLeaksTitle: "إصلاح التسريبات وتسليك الصرف",
        devLeaksDesc: "تسريب المياه، انسداد الأحواض والبيارات، ومحابس الدفن",
        devRoughinTitle: "تأسيس مواسير تغذية وصرف",
        devRoughinDesc: "تأسيس حمامات ومطابخ، مواسير PPR وPVC، واختبار ضغط",
        devFixturesTitle: "تركيب وصيانة الأدوات الصحية",
        devFixturesDesc: "خلاطات، أطقم حمام، أحواض، سخانات، وكبائن شاور",
        step2Title: "حدد العطل أو الخدمة المطلوبة",
        faultWaterLeak: "تسريب مياه أو رطوبة",
        faultDrainClog: "تسليك حوض أو صرف أو بيارة",
        faultMixersValves: "تركيب أو إصلاح خلاط ومحبس",
        faultPlumbingSetup: "تأسيس سباكة وتعديل مواسير",
        faultSanitaryInstall: "تركيب أطقم صحية وسخانات",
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
            `تم تأكيد حجزك بنجاح مع ${tech}\nالمجال: ${dev}\nالخدمة: ${fault}\nالموعد: ${day} (${time})`
    },
    en: {
        brandName: "Siyana Tech",
        navSectionName: "Plumbing & Sanitary Works",
        langBtnLabel: "عربي",
        pageTitle: "Plumbing & Sanitary Works | Siyana Tech",
        heroBadge: "Specialized Plumbing & Sanitary Division",
        heroTitle: "Plumbing, Drainage & Sanitary Works with High Precision",
        heroDesc: "Select your service type and issue, view certified plumbers' work, and book your visit.",
        step1Title: "Choose Plumbing & Sanitary Scope",
        devLeaksTitle: "Leak Repair & Drain Unclogging",
        devLeaksDesc: "Water leaks, clogged sinks/drains & concealed valves",
        devRoughinTitle: "Supply & Drainage Pipe Rough-In",
        devRoughinDesc: "Bathroom & kitchen rough-in, PPR/PVC pipes & pressure test",
        devFixturesTitle: "Sanitary Fixtures Installation & Repair",
        devFixturesDesc: "Mixers, toilet sets, basins, heaters & shower enclosures",
        step2Title: "Select the Fault or Required Service",
        faultWaterLeak: "Water Leak or Dampness",
        faultDrainClog: "Sink, Drain or Manhole Unclogging",
        faultMixersValves: "Mixer or Valve Repair/Install",
        faultPlumbingSetup: "Plumbing Rough-In & Pipe Rerouting",
        faultSanitaryInstall: "Sanitary Sets & Heaters Install",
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
            `Your booking is confirmed with ${tech}\nScope: ${dev}\nService: ${fault}\nAppointment: ${day} (${time})`
    }
};

const technicians = [
    {
        id: 401,
        specialtyDevice: "leaks_drainage",
        image: "plumb-tech1.jpg",
        rating: "4.9",
        reviewsCount: 138,
        phone: "01022334455",
        ar: {
            name: "فني محمود السيد",
            spec: "متخصص كشف التسريبات وتسليك الصرف والبيارات",
            location: "القاهرة - مدينة نصر ومصر الجديدة",
            bio: "خبرة 11 عامًا في كشف تسريبات المياه بدون تكسير عشوائي، وتسليك الأحواض والصرّف وتغيير محابس الدفن والزاوية.",
            reviews: [
                { author: "أ. هاني عبد الرحمن", stars: 5, comment: "عالج تسريب الحوض وخلّى الصرف سريع جدًا بدون بهدلة." },
                { author: "أ. سمر إبراهيم", stars: 5, comment: "فني شاطر ومحترم والتزم بالموعد بالضبط." }
            ],
            portfolio: [
                {
                    title: "نموذج 1: معالجة تسريب وصرف الحوض السفلي",
                    beforeImg: "whatsApp image 2026-12-22 at 11.05.50 PM.jpeg",
                    afterImg: "whatsApp image 2026-12-22 at 11.05.51 PM2.jpeg",
                    beforeDesc: "تسريب مياه ورطوبة أسفل الحوض.",
                    afterDesc: "وصلات محكمة وصرف سليم بدون تسريب."
                }
            ]
        },
        en: {
            name: "Tech. Mahmoud El-Sayed",
            spec: "Leak Detection & Drain Unclogging Specialist",
            location: "Cairo - Nasr City & Heliopolis",
            bio: "11 years of experience detecting water leaks, unclogging sinks and drains, and replacing concealed and angle valves.",
            reviews: [
                { author: "Hany Abdel-Rahman", stars: 5, comment: "Fixed the sink leak and made drainage fast and clean." },
                { author: "Samar Ibrahim", stars: 5, comment: "Skilled, polite technician who arrived right on time." }
            ],
            portfolio: [
                {
                    title: "Sample 1: Under-Sink Leak & Drain Fix",
                    beforeImg: "whatsApp image 2026-12-22 at 11.05.50 PM.jpeg",
                    afterImg: "whatsApp image 2026-12-22 at 11.05.51 PM2.jpeg",
                    beforeDesc: "Water leakage and moisture under the sink.",
                    afterDesc: "Sealed fittings and smooth drainage with no leaks."
                }
            ]
        }
    },
    {
        id: 402,
        specialtyDevice: "leaks_drainage",
        image: "plumb-tech2.jpg",
        rating: "4.8",
        reviewsCount: 89,
        phone: "01133445566",
        ar: {
            name: "فني ربيع منصور",
            spec: "فني تسليك مجاري وصرف منزلي وصيانة محابس",
            location: "الجيزة - الدقي والمهندسين والهرم",
            bio: "متخصص في تسليك خطوط الصرف والبالوعات والأحواض، ومعالجة الروائح وارتجاع المياه بكفاءة.",
            reviews: [
                { author: "أ. كريم عادل", stars: 4.8, comment: "حل مشكلة انسداد الصرف بسرعة وبأدوات نظيفة." }
            ],
            portfolio: [
                {
                    title: "نموذج 1: تسليك وتأمين شبكة الصرف",
                    beforeImg: "whatsApp image 2026-12-22 at 11.06.59 PM.jpeg",
                    afterImg: "whatsApp image 2026-12-22 at 11.06.59 PM2.jpeg",
                    beforeDesc: "بطء شديد وانسداد في مجرى الصرف.",
                    afterDesc: "انسيابية كاملة للمياه بعد التسليك."
                }
            ]
        },
        en: {
            name: "Tech. Rabie Mansour",
            spec: "Drainage Unclogging & Valve Maintenance Tech",
            location: "Giza - Dokki, Mohandessin & Haram",
            bio: "Specialized in unclogging drain lines, floor drains, and sinks, plus resolving odors and backflow.",
            reviews: [
                { author: "Karim Adel", stars: 4.8, comment: "Cleared the drain blockage quickly with clean tools." }
            ],
            portfolio: [
                {
                    title: "Sample 1: Drainage Line Clearing & Check",
                    beforeImg: "whatsApp image 2026-12-22 at 11.06.59 PM.jpeg",
                    afterImg: "whatsApp image 2026-12-22 at 11.06.59 PM2.jpeg",
                    beforeDesc: "Severe slow flow and blockage in the drain.",
                    afterDesc: "Full, smooth water flow after clearing."
                }
            ]
        }
    },
    {
        id: 403,
        specialtyDevice: "plumbing_roughin",
        image: "plumb-tech3.jpg",
        rating: "4.9",
        reviewsCount: 112,
        phone: "01244556677",
        ar: {
            name: "فني وليد حسن",
            spec: "متخصص تأسيس سباكة حمامات ومطابخ ومواسير PPR",
            location: "القاهرة والجيزة - التجمع و6 أكتوبر والشيخ زايد",
            bio: "خبرة في تأسيس شبكات المياه الساخنة والباردة والصرف للشقق والفلل، ولحام مواسير البولي بروبلين واختبار الضغط.",
            reviews: [
                { author: "أ. تامر محمود", stars: 5, comment: "تأسيس السباكة مضبوط جدًا ومختبر بالضغط بدون أي ملاحظات." }
            ],
            portfolio: [
                {
                    title: "نموذج 1: تأسيس وتمديد مواسير التغذية والصرف",
                    beforeImg: "whatsApp image 2026-12-22 at 11.08.28 PM.jpeg",
                    afterImg: "whatsApp image 2026-12-22 at 11.08.28 PM2.jpeg",
                    beforeDesc: "تأسيس قديم أو غير مكتمل للمخارج.",
                    afterDesc: "مواسير ومخارج موزعة بميول وضغط سليم."
                }
            ]
        },
        en: {
            name: "Tech. Waleed Hassan",
            spec: "Bathroom & Kitchen Plumbing Rough-In Specialist",
            location: "Cairo & Giza - New Cairo, 6th of October & Zayed",
            bio: "Experienced in hot/cold water and drainage rough-in for homes and villas, PPR welding, and pressure testing.",
            reviews: [
                { author: "Tamer Mahmoud", stars: 5, comment: "Very accurate rough-in and pressure-tested with zero issues." }
            ],
            portfolio: [
                {
                    title: "Sample 1: Supply & Drainage Pipe Rough-In",
                    beforeImg: "whatsApp image 2026-12-22 at 11.08.28 PM.jpeg",
                    afterImg: "whatsApp image 2026-12-22 at 11.08.28 PM2.jpeg",
                    beforeDesc: "Old or incomplete outlet rough-in.",
                    afterDesc: "Aligned pipes and outlets with proper slope and pressure."
                }
            ]
        }
    },
    {
        id: 404,
        specialtyDevice: "plumbing_roughin",
        image: "plumb-tech4.jpg",
        rating: "4.8",
        reviewsCount: 79,
        phone: "01555667788",
        ar: {
            name: "فني عادل إبراهيم",
            spec: "فني تأسيس وتعديل خطوط المياه والغسالات والسخانات",
            location: "المعادي وحلوان والهرم",
            bio: "متخصص في تعديل مخارج السباكة للمطابخ الحديثة وغسالات الأطباق والملابس وتمديد خطوط التغذية.",
            reviews: [
                { author: "أ. ياسمين علي", stars: 4.8, comment: "عدّل مخارج الغسالة والحوض بدقة وسرعة." }
            ],
            portfolio: [
                {
                    title: "نموذج 1: تعديل مخارج المطبخ والأجهزة",
                    beforeImg: "whatsApp image 2026-12-22 at 11.10.00 PM.jpeg",
                    afterImg: "whatsApp image 2026-12-22 at 11.10.00 PM2.jpeg",
                    beforeDesc: "مخارج غير متوافقة مع الأجهزة الجديدة.",
                    afterDesc: "مخارج محدثة ومثبتة بإحكام."
                }
            ]
        },
        en: {
            name: "Tech. Adel Ibrahim",
            spec: "Appliance & Kitchen Line Modification Tech",
            location: "Maadi, Helwan & Haram",
            bio: "Specialized in modifying plumbing outlets for modern kitchens, dishwashers, washing machines, and supply lines.",
            reviews: [
                { author: "Yasmin Ali", stars: 4.8, comment: "Updated the washer and sink outlets accurately and quickly." }
            ],
            portfolio: [
                {
                    title: "Sample 1: Kitchen & Appliance Outlet Update",
                    beforeImg: "whatsApp image 2026-12-22 at 11.10.00 PM.jpeg",
                    afterImg: "whatsApp image 2026-12-22 at 11.10.00 PM2.jpeg",
                    beforeDesc: "Outlets misaligned with new appliances.",
                    afterDesc: "Updated, securely mounted outlets."
                }
            ]
        }
    },
    {
        id: 405,
        specialtyDevice: "sanitary_fixtures",
        image: "plumb-tech5.jpg",
        rating: "5.0",
        reviewsCount: 104,
        phone: "01066778899",
        ar: {
            name: "فني خالد عبد الفتاح",
            spec: "متخصص تركيب الأدوات الصحية والاطقم والشاور بوكس",
            location: "القاهرة - مصر الجديدة ومدينة نصر والتجمع",
            bio: "خبرة في تركيب أطقم الحمامات، الخلاطات الدفن والظاهرة، الأحواض، والسخانات الكهربائية والغاز بأعلى دقة.",
            reviews: [
                { author: "أ. مروة كمال", stars: 5, comment: "ركّب طقم الحمام والخلاطات والسخان باحترافية ومن غير أي تسريب." }
            ],
            portfolio: [
                {
                    title: "نموذج 1: تركيب طقم حمام وخلاطات وأحواض",
                    beforeImg: "whatsApp image 2026-12-22 at 11.11.31 PM.jpeg",
                    afterImg: "whatsApp image 2026-12-22 at 11.11.31 PM2.jpeg",
                    beforeDesc: "مخارج التأسيس قبل تركيب الأدوات الصحية.",
                    afterDesc: "تركيب متكامل ومختبر للمياه والضغط."
                }
            ]
        },
        en: {
            name: "Tech. Khaled Abdel-Fattah",
            spec: "Sanitary Sets, Mixers & Heaters Specialist",
            location: "Cairo - Heliopolis, Nasr City & New Cairo",
            bio: "Experienced in installing toilet sets, concealed/exposed mixers, basins, and electric/gas water heaters.",
            reviews: [
                { author: "Marwa Kamal", stars: 5, comment: "Installed the bath set, mixers, and heater professionally with zero leaks." }
            ],
            portfolio: [
                {
                    title: "Sample 1: Bath Set, Mixers & Basin Installation",
                    beforeImg: "whatsApp image 2026-12-22 at 11.11.31 PM.jpeg",
                    afterImg: "whatsApp image 2026-12-22 at 11.11.31 PM2.jpeg",
                    beforeDesc: "Rough-in outlets before fixture installation.",
                    afterDesc: "Complete installation tested for flow and pressure."
                }
            ]
        }
    },
    {
        id: 406,
        specialtyDevice: "sanitary_fixtures",
        image: "plumb-tech6.jpg",
        rating: "4.8",
        reviewsCount: 73,
        phone: "01277889900",
        ar: {
            name: "فني هيثم سعيد",
            spec: "فني تركيب وصيانة السخانات والخلاطات والأحواض",
            location: "الجيزة - الشيخ زايد و6 أكتوبر والمهندسين",
            bio: "متخصص في تركيب سخانات المياه، تغيير قلب الخلاط، وتركيب الأحواض والمرايا والإكسسوارات الصحية.",
            reviews: [
                { author: "أ. شادي يوسف", stars: 4.8, comment: "ركّب السخان والقلب الجديد بسرعة وشغله تمام." }
            ],
            portfolio: [
                {
                    title: "نموذج 1: تركيب وتأمين سخان وخلاط المياه",
                    beforeImg: "whatsApp image 2026-12-22 at 11.12.35 PM.jpeg",
                    afterImg: "whatsApp image 2026-12-22 at 11.12.35 PM2.jpeg",
                    beforeDesc: "وحدة قديمة أو غير مثبتة.",
                    afterDesc: "تركيب آمن ومستقر وتشغيل سليم."
                }
            ]
        },
        en: {
            name: "Tech. Haitham Saeed",
            spec: "Water Heaters, Mixers & Basins Technician",
            location: "Giza - Sheikh Zayed, 6th of October & Mohandessin",
            bio: "Specialized in installing water heaters, replacing mixer cartridges, and mounting basins and bath accessories.",
            reviews: [
                { author: "Shady Youssef", stars: 4.8, comment: "Installed the heater and cartridge quickly and tested it cleanly." }
            ],
            portfolio: [
                {
                    title: "Sample 1: Water Heater & Mixer Installation",
                    beforeImg: "whatsApp image 2026-12-22 at 11.12.35 PM.jpeg",
                    afterImg: "whatsApp image 2026-12-22 at 11.12.35 PM2.jpeg",
                    beforeDesc: "Old or unmounted unit.",
                    afterDesc: "Securely mounted and working properly."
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
    "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=500&q=80";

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
let selectedDevice = "leaks_drainage";
let activeTech = null;

const techGrid = document.getElementById("techGrid");
const categoryContentWrap = document.getElementById("categoryContentWrap");
const techDetailsPage = document.getElementById("techDetailsPage");

// عرض الفنيين المتخصصين في المجال المختار فقط (2 لكل تخصص)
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

// اختيار المجال
document.querySelectorAll("#deviceOptions .option-card").forEach(card => {
    card.addEventListener("click", () => {
        document.querySelectorAll("#deviceOptions .option-card").forEach(c => c.classList.remove("active"));
        card.classList.add("active");
        selectedDevice = card.dataset.device;
        renderTechnicians();
    });
});

// اختيار العطل / الخدمة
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
        category: "سباكة وأعمال صحية",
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