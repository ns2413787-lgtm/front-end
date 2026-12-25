const translations = {
    ar: {
        brandName: "صيانة تك",
        navSectionName: "قسم الكهرباء والتأسيس والتشطيب",
        langBtnLabel: "EN",
        pageTitle: "قسم الكهرباء والتأسيس والتشطيب | صيانة تك",
        heroBadge: "قسم الكهرباء والتأسيس والتشطيب التخصصي",
        heroTitle: "أعمال الكهرباء والتأسيس والتشطيب بأعلى معايير الأمان",
        heroDesc: "اختر نوع الخدمة والعطل، واطلع على شغل الفنيين والمهندسين المعتمدين واحجز الموعد المناسب لك.",
        step1Title: "اختر مجال الكهرباء والتأسيس والتشطيب",
        devFaultsTitle: "صيانة الأعطال واللوحات والقواطع",
        devFaultsDesc: "فصل التيار، القفلات، القواطع، والفيش والمفاتيح",
        devWiringTitle: "تأسيس كهرباء وتمديد كابلات",
        devWiringDesc: "خراطيم، أسلاك نحاس، علب ماجيك، وتوزيع الأحمال",
        devFinishingTitle: "تشطيب كهرباء وإنارة ديكورية",
        devFinishingDesc: "تركيب سبوتات، بروفيل ليد، نجف، وشاسيهات تشطيب",
        step2Title: "حدد العطل أو الخدمة المطلوبة",
        faultShortTrip: "فصل القاطع / قفلة كهرباء",
        faultPanelBreakers: "توزيع لوحة وقواطع",
        faultSocketsSwitches: "إصلاح أو تركيب فيش ومفاتيح",
        faultFullWiring: "تأسيس وتمديد أسلاك",
        faultLightingInstall: "تركيب إنارة وسبوتات وتشطيب",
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
        navSectionName: "Electrical, Wiring & Finishing",
        langBtnLabel: "عربي",
        pageTitle: "Electrical, Wiring & Finishing | Siyana Tech",
        heroBadge: "Specialized Electrical & Finishing Division",
        heroTitle: "Electrical Work, Wiring & Finishing at Top Safety Standards",
        heroDesc: "Select your service type and issue, view certified technicians' work, and book your visit.",
        step1Title: "Choose Electrical, Wiring or Finishing Scope",
        devFaultsTitle: "Faults, Panels & Breakers Repair",
        devFaultsDesc: "Power trips, short circuits, breakers, sockets & switches",
        devWiringTitle: "Electrical Rough-In & Cable Wiring",
        devWiringDesc: "Conduits, copper wires, back boxes & load balancing",
        devFinishingTitle: "Electrical Finishing & Decorative Lighting",
        devFinishingDesc: "Spotlights, LED profiles, chandeliers & wall plates",
        step2Title: "Select the Fault or Required Service",
        faultShortTrip: "Breaker Trip / Short Circuit",
        faultPanelBreakers: "Panel & Breakers Distribution",
        faultSocketsSwitches: "Sockets & Switches Repair/Install",
        faultFullWiring: "Rough-In & Wire Pulling",
        faultLightingInstall: "Lighting, Spots & Finishing",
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
        id: 301,
        specialtyDevice: "electrical_faults",
        image: "elec-tech1.jpg",
        rating: "4.9",
        reviewsCount: 151,
        phone: "01044556677",
        ar: {
            name: "فني أيمن عبد الله",
            spec: "متخصص كشف أعطال الكهرباء والقفلات ولوحات التوزيع",
            location: "القاهرة - مدينة نصر ومصر الجديدة",
            bio: "خبرة 12 عامًا في تتبع القفلات وحل مشاكل فصل القواطع، تغيير القواطع التالفة، وصيانة الفيش والمفاتيح بأمان كامل.",
            reviews: [
                { author: "أ. حسن محمود", stars: 5, comment: "حدد مكان القفلة بسرعة وصلّح لوحة القواطع بدون أي مشاكل." },
                { author: "أ. إيمان سعيد", stars: 5, comment: "فني أمين وشرح لنا سبب فصل التيار بكل وضوح." }
            ],
            portfolio: [
                {
                    title: "نموذج 1: ترتيب وتأمين لوحة القواطع",
                    beforeImg: "whatsApp image 2026-12-22 at 11.32.31 PM.jpeg",
                    afterImg: "whatsApp image 2026-12-22 at 11.32.31 PM2.jpeg",
                    beforeDesc: "أسلاك متشابكة وقواطع غير منظمة.",
                    afterDesc: "توزيع منظم وتسمية واضحة وآمنة."
                }
            ]
        },
        en: {
            name: "Tech. Ayman Abdullah",
            spec: "Electrical Faults, Short Circuits & Panel Specialist",
            location: "Cairo - Nasr City & Heliopolis",
            bio: "12 years of experience tracing short circuits, fixing breaker trips, replacing breakers, and servicing switches safely.",
            reviews: [
                { author: "Hassan Mahmoud", stars: 5, comment: "Found the short quickly and fixed the breaker panel cleanly." },
                { author: "Iman Saeed", stars: 5, comment: "Honest technician and explained the trip cause clearly." }
            ],
            portfolio: [
                {
                    title: "Sample 1: Breaker Panel Organization & Safety",
                    beforeImg: "whatsApp image 2026-12-22 at 11.32.31 PM.jpeg",
                    afterImg: "whatsApp image 2026-12-22 at 11.32.31 PM2.jpeg",
                    beforeDesc: "Tangled wires and unorganized breakers.",
                    afterDesc: "Cleanly wired, labeled, and safe panel."
                }
            ]
        }
    },
    {
        id: 302,
        specialtyDevice: "electrical_faults",
        image: "elec-tech2.jpg",
        rating: "4.8",
        reviewsCount: 94,
        phone: "01155667788",
        ar: {
            name: "فني سعيد كمال",
            spec: "فني طوارئ أعطال الكهرباء والمفاتيح والأحمال المنزلية",
            location: "الجيزة - الدقي والمهندسين والشيخ زايد",
            bio: "متخصص في صيانة أعطال الكهرباء المنزلية، معالجة سخونة الفيش والكابلات، وضبط أحمال الأجهزة عالية القدرة.",
            reviews: [
                { author: "أ. عمرو طارق", stars: 4.8, comment: "جاء في الميعاد وعالج سخونة الفيش والخط الرئيسي بكفاءة." }
            ],
            portfolio: [
                {
                    title: "نموذج 1: معالجة نقاط التماس والفيش",
                    beforeImg: "whatsApp image 2026-12-22 at 11.33.51 PM.jpeg",
                    afterImg: "whatsApp image 2026-12-22 at 11.33.51 PM2.jpeg",
                    beforeDesc: "سخونة وضعف توصيل في نقاط التشغيل.",
                    afterDesc: "توصيل محكم وآمن بدون سخونة."
                }
            ]
        },
        en: {
            name: "Tech. Saeed Kamal",
            spec: "Electrical Faults, Switches & Load Balancing Tech",
            location: "Giza - Dokki, Mohandessin & Sheikh Zayed",
            bio: "Specialized in home electrical faults, overheating sockets/cables, and high-load appliance circuits.",
            reviews: [
                { author: "Amr Tarek", stars: 4.8, comment: "Arrived on time and fixed the overheating socket and main line." }
            ],
            portfolio: [
                {
                    title: "Sample 1: Contact & Socket Repair",
                    beforeImg: "whatsApp image 2026-12-22 at 11.33.51 PM.jpeg",
                    afterImg: "whatsApp image 2026-12-22 at 11.33.51 PM2.jpeg",
                    beforeDesc: "Overheating and loose connections.",
                    afterDesc: "Secure, cool, and reliable connections."
                }
            ]
        }
    },
    {
        id: 303,
        specialtyDevice: "wiring_foundation",
        image: "elec-tech3.jpg",
        rating: "4.9",
        reviewsCount: 119,
        phone: "01266778899",
        ar: {
            name: "م. شريف عبد العزيز",
            spec: "مهندس تأسيس كهرباء وتوزيع أحمال للشقق والفلل",
            location: "القاهرة والجيزة - التجمع و6 أكتوبر",
            bio: "خبرة في تأسيس شبكات الكهرباء من البداية، حساب الأحمال، وتمديد الخراطيم والكابلات وفق المواصفات القياسية.",
            reviews: [
                { author: "أ. أحمد فؤاد", stars: 5, comment: "تأسيس هندسي ممتاز وتقسيم أحمال دقيق لكل غرفة." }
            ],
            portfolio: [
                {
                    title: "نموذج 1: تأسيس وتمديد مسارات الكابلات",
                    beforeImg: "whatsApp image 2026-12-22 at 11.35.06 PM.jpeg",
                    afterImg: "whatsApp image 2026-12-22 at 11.35.06 PM2.jpeg",
                    beforeDesc: "تكسير ومسارات غير مكتملة.",
                    afterDesc: "خراطيم وعلب موزعة بدقة وجاهزة للتشطيب."
                }
            ]
        },
        en: {
            name: "Eng. Sherif Abdel-Aziz",
            spec: "Electrical Rough-In & Load Distribution Engineer",
            location: "Cairo & Giza - New Cairo & 6th of October",
            bio: "Experienced in electrical rough-in from scratch, load calculation, and conduit/cable routing to standard specs.",
            reviews: [
                { author: "Ahmed Fouad", stars: 5, comment: "Great engineering rough-in with well-balanced room loads." }
            ],
            portfolio: [
                {
                    title: "Sample 1: Rough-In & Cable Routing",
                    beforeImg: "whatsApp image 2026-12-22 at 11.35.06 PM.jpeg",
                    afterImg: "whatsApp image 2026-12-22 at 11.35.06 PM2.jpeg",
                    beforeDesc: "Chasing and incomplete cable paths.",
                    afterDesc: "Aligned conduits and boxes ready for finishing."
                }
            ]
        }
    },
    {
        id: 304,
        specialtyDevice: "wiring_foundation",
        image: "elec-tech4.jpg",
        rating: "4.8",
        reviewsCount: 82,
        phone: "01577889900",
        ar: {
            name: "فني محمد صلاح الدين",
            spec: "فني تأسيس وتمديد أسلاك وكابلات التكييف والإنارة",
            location: "المعادي وحلوان والهرم",
            bio: "متخصص في تأسيس خطوط التكييف والغسالات والسخانات، وسحب الأسلاك والكابلات بدقة ونظافة.",
            reviews: [
                { author: "أ. داليا حسن", stars: 4.8, comment: "تأسيس خطوط التكييف والفيش تم بدقة وفي وقت قياسي." }
            ],
            portfolio: [
                {
                    title: "نموذج 1: تمديد خطوط التغذية الرئيسية",
                    beforeImg: "whatsApp image 2026-12-22 at 11.36.20 PM.jpeg",
                    afterImg: "whatsApp image 2026-12-22 at 11.36.20 PM2.jpeg",
                    beforeDesc: "نقص نقاط التغذية للأجهزة.",
                    afterDesc: "خطوط مستقلة ومؤمنة بالكامل."
                }
            ]
        },
        en: {
            name: "Tech. Mohamed Salah El-Din",
            spec: "Appliance Lines & Wiring Pull Technician",
            location: "Maadi, Helwan & Haram",
            bio: "Specialized in dedicated AC, washer, and water heater lines, plus clean wire and cable pulling.",
            reviews: [
                { author: "Dalia Hassan", stars: 4.8, comment: "AC and socket lines were routed accurately and quickly." }
            ],
            portfolio: [
                {
                    title: "Sample 1: Dedicated Power Lines",
                    beforeImg: "whatsApp image 2026-12-22 at 11.36.20 PM.jpeg",
                    afterImg: "whatsApp image 2026-12-22 at 11.36.20 PM2.jpeg",
                    beforeDesc: "Missing power outlets for appliances.",
                    afterDesc: "Dedicated, safe lines installed."
                }
            ]
        }
    },
    {
        id: 305,
        specialtyDevice: "finishing_lighting",
        image: "elec-tech5.jpg",
        rating: "5.0",
        reviewsCount: 108,
        phone: "01088990011",
        ar: {
            name: "فني إسلام مصطفى",
            spec: "متخصص تشطيب الكهرباء والإنارة المخفية والسبوتات",
            location: "القاهرة - مصر الجديدة ومدينة نصر والتجمع",
            bio: "خبرة في تشطيب الشقق والفلل، تركيب الشاسيهات والمفاتيح، وتوزيع السبوتات وبروفيل الليد والنجف بأعلى دقة.",
            reviews: [
                { author: "أ. نورهان كريم", stars: 5, comment: "تشطيب الإنارة والمفاتيح طالع تحفة ومظبوط مليمتري." }
            ],
            portfolio: [
                {
                    title: "نموذج 1: تشطيب المفاتيح والإنارة الديكورية",
                    beforeImg: "whatsApp image 2026-12-22 at 11.37.48 PM.jpeg",
                    afterImg: "whatsApp image 2026-12-22 at 11.37.48 PM2.jpeg",
                    beforeDesc: "أسلاك ظاهرة وبدون وحدات إنارة.",
                    afterDesc: "تشطيب نهائي متكامل وإنارة متناسقة."
                }
            ]
        },
        en: {
            name: "Tech. Islam Mostafa",
            spec: "Electrical Finishing, Spotlights & LED Specialist",
            location: "Cairo - Heliopolis, Nasr City & New Cairo",
            bio: "Experienced in apartment and villa finishing, switches, spotlights, LED profiles, and chandeliers.",
            reviews: [
                { author: "Nourhan Karim", stars: 5, comment: "Lighting and switch finishing looks amazing and exact." }
            ],
            portfolio: [
                {
                    title: "Sample 1: Switches & Decorative Lighting",
                    beforeImg: "whatsApp image 2026-12-22 at 11.37.48 PM.jpeg",
                    afterImg: "whatsApp image 2026-12-22 at 11.37.48 PM2.jpeg",
                    beforeDesc: "Exposed wires with no fixtures installed.",
                    afterDesc: "Complete finishing with balanced lighting."
                }
            ]
        }
    },
    {
        id: 306,
        specialtyDevice: "finishing_lighting",
        image: "elec-tech6.jpg",
        rating: "4.8",
        reviewsCount: 74,
        phone: "01299001122",
        ar: {
            name: "فني حسام جمال",
            spec: "فني تشطيب كهرباء وتركيب إنارة ونجف",
            location: "الجيزة - الشيخ زايد و6 أكتوبر",
            bio: "متخصص في تشطيب الكهرباء النهائي، تركيب النجف والأباليك والسبوتات وضبط مخارج الإضاءة.",
            reviews: [
                { author: "أ. مريم عادل", stars: 4.8, comment: "ركب النجف والسبوتات بسرعة ومن غير أي خدوش في الحوائط." }
            ],
            portfolio: [
                {
                    title: "نموذج 1: تركيب وحدات الإضاءة والتشطيب",
                    beforeImg: "whatsApp image 2026-12-22 at 11.39.17 PM.jpeg",
                    afterImg: "whatsApp image 2026-12-22 at 11.39.17 PM2.jpeg",
                    beforeDesc: "مخارج إنارة قبل التركيب.",
                    afterDesc: "إضاءة جاهزة وتقفيل نظيف."
                }
            ]
        },
        en: {
            name: "Tech. Hossam Gamal",
            spec: "Electrical Finishing, Chandeliers & Lighting Tech",
            location: "Giza - Sheikh Zayed & 6th of October",
            bio: "Specialized in final electrical finishing, chandeliers, wall sconces, spotlights, and lighting points.",
            reviews: [
                { author: "Mariam Adel", stars: 4.8, comment: "Installed chandeliers and spots cleanly without marking walls." }
            ],
            portfolio: [
                {
                    title: "Sample 1: Lighting Fixtures & Finishing",
                    beforeImg: "whatsApp image 2026-12-22 at 11.39.17 PM.jpeg",
                    afterImg: "whatsApp image 2026-12-22 at 11.39.17 PM2.jpeg",
                    beforeDesc: "Lighting outlets prior to fixture install.",
                    afterDesc: "Working lighting and clean trim."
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
let selectedDevice = "electrical_faults";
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
        category: "كهرباء وتأسيس وتشطيب",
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