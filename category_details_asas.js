const translations = {
    ar: {
        brandName: "صيانة تك",
        navSectionName: "قسم الأثاث المنزلي والنجارة",
        langBtnLabel: "EN",
        pageTitle: "قسم الأثاث المنزلي والنجارة | صيانة تك",
        heroBadge: "قسم الأثاث والنجارة التخصصي",
        heroTitle: "صيانة وتجديد الأثاث المنزلي والنجارة بدقة",
        heroDesc: "اختر نوع الأثاث والعطل، واطلع على شغل الفنيين والنجارين المعتمدين واحجز الموعد المناسب لك.",
        step1Title: "اختر نوع الأثاث أو النجارة",
        devWoodTitle: "غرف النوم والصالونات والدواليب",
        devWoodDesc: "إصلاح المفاصل والضلف والأدراج وتقوية الخشب",
        devKitchenTitle: "مطابخ خشب وألوميتال",
        devKitchenDesc: "ضبط المفصلات والرخام والمجاري وتغيير الإكسسوار",
        devDoorsTitle: "أبواب خشبية وتجديد دهانات (لاكيه / دوكو)",
        devDoorsDesc: "ضبط الكوالين والغلق وتجديد الخدوش والدهانات",
        step2Title: "حدد العطل أو الخدمة المطلوبة",
        faultHingesSlides: "ضبط مفصلات ومجاري الأدراج",
        faultBreakageReinforce: "إصلاح كسر أو فك وتقوية",
        faultDoorLock: "مشكلة غلق الباب أو الكالون",
        faultScratchesPaint: "معالجة خدوش وتجديد دهان",
        faultAssemblyMove: "فك وتركيب وضبط ميزان",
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
            `تم تأكيد حجزك بنجاح مع ${tech}\nالخدمة: ${dev}\nالعطل: ${fault}\nالموعد: ${day} (${time})`
    },
    en: {
        brandName: "Siyana Tech",
        navSectionName: "Home Furniture & Carpentry",
        langBtnLabel: "عربي",
        pageTitle: "Home Furniture & Carpentry | Siyana Tech",
        heroBadge: "Specialized Furniture & Carpentry Division",
        heroTitle: "Precision Home Furniture Repair & Carpentry",
        heroDesc: "Select your furniture type and issue, view certified carpenters' work, and book your visit.",
        step1Title: "Choose Furniture or Carpentry Type",
        devWoodTitle: "Bedrooms, Living Sets & Wardrobes",
        devWoodDesc: "Joints, doors, drawers, and wood reinforcement",
        devKitchenTitle: "Wood & Aluminum Kitchens",
        devKitchenDesc: "Hinges, drawer slides, hardware, and alignment",
        devDoorsTitle: "Wooden Doors & Refinishing (Lacquer / Duco)",
        devDoorsDesc: "Locks, door closing, scratch touch-ups, and repainting",
        step2Title: "Select the Fault or Required Service",
        faultHingesSlides: "Hinges & Drawer Slides Alignment",
        faultBreakageReinforce: "Breakage Repair or Reinforcement",
        faultDoorLock: "Door Closing or Lock Issue",
        faultScratchesPaint: "Scratch Touch-Up & Refinishing",
        faultAssemblyMove: "Disassembly, Reassembly & Leveling",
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
            `Your booking is confirmed with ${tech}\nService: ${dev}\nIssue: ${fault}\nAppointment: ${day} (${time})`
    }
};

const technicians = [
    {
        id: 201,
        specialtyDevice: "wood_furniture",
        image: "fur-tech1.jpg",
        rating: "4.9",
        reviewsCount: 134,
        phone: "01033445566",
        ar: {
            name: "أسطى سيد عبد الفتاح",
            spec: "متخصص نجارة غرف النوم والصالونات وتقوية الأثاث",
            location: "القاهرة - مدينة نصر ومصر الجديدة",
            bio: "خبرة 14 عامًا في نجارة الأثاث المنزلي، تقوية قواعد الأسرة والكنب، وإصلاح ضلف الدواليب ومجاري الأدراج.",
            reviews: [
                { author: "أ. هدى منصور", stars: 5, comment: "ظبط ضلف الدولاب والأدراج والسرير بقى متين جداً." },
                { author: "أ. علاء شريف", stars: 5, comment: "شغل نجارة مضبوط ومواعيد دقيقة." }
            ],
            portfolio: [
                {
                    title: "نموذج 1: تقوية وإصلاح هيكل الأثاث",
                    beforeImg: "whatsApp image 2026-12-20 at 12.49.53 PM1.jpeg",
                    afterImg: "whatsApp image 2026-12-20 at 12.49.53 PM.jpeg",
                    beforeDesc: "لقلقة وتفكك في الوصلات الخشبية.",
                    afterDesc: "تثبيت وتقوية كاملة وثبات ممتاز."
                }
            ]
        },
        en: {
            name: "Master Sayed Abdel-Fattah",
            spec: "Bedroom, Living Room & Furniture Reinforcement Specialist",
            location: "Cairo - Nasr City & Heliopolis",
            bio: "14 years of experience in home carpentry, reinforcing beds and sofas, and fixing wardrobe doors and drawer slides.",
            reviews: [
                { author: "Hoda Mansour", stars: 5, comment: "Fixed wardrobe doors and drawers, and the bed is rock solid." },
                { author: "Alaa Sherif", stars: 5, comment: "Solid carpentry work and punctual timing." }
            ],
            portfolio: [
                {
                    title: "Sample 1: Frame Reinforcement & Repair",
                    beforeImg: "whatsApp image 2026-12-20 at 12.49.53 PM1.jpeg",
                    afterImg: "whatsApp image 2026-12-20 at 12.49.53 PM.jpeg",
                    beforeDesc: "Loose and wobbly wood joints.",
                    afterDesc: "Reinforced, aligned, and sturdy."
                }
            ]
        }
    },
    {
        id: 202,
        specialtyDevice: "wood_furniture",
        image: "fur-tech2.jpg",
        rating: "4.8",
        reviewsCount: 89,
        phone: "01144556677",
        ar: {
            name: "أسطى إبراهيم جودة",
            spec: "فني صيانة وفك وتركيب غرف النوم والأنتريهات",
            location: "الجيزة - الدقي والمهندسين والهرم",
            bio: "متخصص في فك وتركيب الأثاث الخشبي، تغيير المجاري التلسكوبية، ومعالجة مشاكل الفتح والغلق اليومية.",
            reviews: [
                { author: "أ. رانيا محمود", stars: 4.8, comment: "الأدراج بقت تفتح وتقفل بسلاسة بدون صوت." }
            ],
            portfolio: [
                {
                    title: "نموذج 1: تغيير مجاري الأدراج وضبط الميزان",
                    beforeImg: "whatsApp image 2026-12-20 at 12.49.53 PM3.jpeg",
                    afterImg: "whatsApp image 2026-12-20 at 12.49.53 PM2.jpeg",
                    beforeDesc: "أدراج معلقة ومجاري تالفة.",
                    afterDesc: "مجاري جديدة وحركة سلسة."
                }
            ]
        },
        en: {
            name: "Master Ibrahim Gouda",
            spec: "Bedroom & Sofa Assembly and Repair Tech",
            location: "Giza - Dokki, Mohandessin & Haram",
            bio: "Specialized in wood furniture assembly, replacing drawer slides, and fixing daily opening/closing issues.",
            reviews: [
                { author: "Rania Mahmoud", stars: 4.8, comment: "Drawers now slide smoothly and quietly." }
            ],
            portfolio: [
                {
                    title: "Sample 1: Drawer Slides & Leveling",
                    beforeImg: "whatsApp image 2026-12-20 at 12.49.53 PM3.jpeg",
                    afterImg: "whatsApp image 2026-12-20 at 12.49.53 PM2.jpeg",
                    beforeDesc: "Sticking drawers and worn slides.",
                    afterDesc: "New slides and smooth movement."
                }
            ]
        }
    },
    {
        id: 203,
        specialtyDevice: "kitchen_cabinets",
        image: "fur-tech3.jpg",
        rating: "4.9",
        reviewsCount: 112,
        phone: "01255667788",
        ar: {
            name: "فني محمد رضا",
            spec: "متخصص صيانة المطابخ الخشب والألوميتال والإكسسوار",
            location: "القاهرة والجيزة - التجمع والشيخ زايد",
            bio: "خبرة في صيانة وحدات المطابخ، تغيير المفصلات الهيدروليك والسوفت كلوز، وضبط ميزان الدرف والأدراج.",
            reviews: [
                { author: "أ. سلمى أحمد", stars: 5, comment: "درف المطبخ بقت تقفل بهدوء تام ومظبوطة على المسطرة." }
            ],
            portfolio: [
                {
                    title: "نموذج 1: ضبط مفصلات ودرف المطبخ",
                    beforeImg: "whatsApp image 2026-12-20 at 12.57.35 PM3.jpeg",
                    afterImg: "whatsApp image 2026-12-20 at 12.57.35 PM2.jpeg",
                    beforeDesc: "درف مائلة ومفصلات ساقطة.",
                    afterDesc: "ضبط كامل وإغلاق ناعم."
                }
            ]
        },
        en: {
            name: "Tech. Mohamed Reda",
            spec: "Wood & Aluminum Kitchens and Hardware Specialist",
            location: "Cairo & Giza - New Cairo & Sheikh Zayed",
            bio: "Experienced in kitchen cabinets, soft-close hinge replacement, and door/drawer alignment.",
            reviews: [
                { author: "Salma Ahmed", stars: 5, comment: "Kitchen doors now close softly and align evenly." }
            ],
            portfolio: [
                {
                    title: "Sample 1: Kitchen Hinges & Door Alignment",
                    beforeImg: "whatsApp image 2026-12-20 at 12.57.35 PM3.jpeg",
                    afterImg: "whatsApp image 2026-12-20 at 12.57.35 PM2.jpeg",
                    beforeDesc: "Sagging and misaligned cabinet doors.",
                    afterDesc: "Aligned and smooth soft closing."
                }
            ]
        }
    },
    {
        id: 204,
        specialtyDevice: "kitchen_cabinets",
        image: "fur-tech4.jpg",
        rating: "4.8",
        reviewsCount: 77,
        phone: "01566778899",
        ar: {
            name: "فني ياسر عبد الرحمن",
            spec: "فني صيانة وحدات المطبخ والرخام والإكسسوارات",
            location: "المعادي وحلوان و6 أكتوبر",
            bio: "متخصص في صيانة المطابخ الخشبية والحديثة، معالجة الرطوبة حول الحوض، وتغيير المقابض والمجاري.",
            reviews: [
                { author: "أ. مروة حسن", stars: 4.8, comment: "عالج الرطوبة والدرج السفلي رجع يشتغل ممتاز." }
            ],
            portfolio: [
                {
                    title: "نموذج 1: صيانة وحدة الحوض والأدراج",
                    beforeImg: "whatsApp image 2026-12-20 at 12.57.34 PM1.jpeg",
                    afterImg: "whatsApp image 2026-12-20 at 12.57.34 PM.jpeg",
                    beforeDesc: "تأثر الخشب بالرطوبة وصعوبة السحب.",
                    afterDesc: "عزل ومعالجة وتشغيل سلس."
                }
            ]
        },
        en: {
            name: "Tech. Yasser Abdel-Rahman",
            spec: "Kitchen Units, Countertop & Hardware Tech",
            location: "Maadi, Helwan & 6th of October",
            bio: "Specialized in wood and modern kitchens, moisture protection around sinks, and hardware replacement.",
            reviews: [
                { author: "Marwa Hassan", stars: 4.8, comment: "Handled moisture and got the bottom drawer gliding smoothly." }
            ],
            portfolio: [
                {
                    title: "Sample 1: Sink Cabinet & Drawer Service",
                    beforeImg: "whatsApp image 2026-12-20 at 12.57.34 PM1.jpeg",
                    afterImg: "whatsApp image 2026-12-20 at 12.57.34 PM.jpeg",
                    beforeDesc: "Moisture wear and stiff drawer slide.",
                    afterDesc: "Sealed, treated, and smooth sliding."
                }
            ]
        }
    },
    {
        id: 205,
        specialtyDevice: "doors_polish",
        image: "fur-tech5.jpg",
        rating: "4.9",
        reviewsCount: 95,
        phone: "01077889900",
        ar: {
            name: "أسطى عادل بسيوني",
            spec: "متخصص الأبواب الخشبية والكوالين وتجديد الدهانات",
            location: "القاهرة - مصر الجديدة ومدينة نصر والعباسية",
            bio: "خبرة في برد وضبط الأبواب الخشبية، تركيب الكوالين والسناتر لوك، وتجديد دهانات اللاكيه والدوکو.",
            reviews: [
                { author: "أ. شادي كمال", stars: 5, comment: "الباب بقى يقفل بلمسة والدهان رجع كأنه جديد." }
            ],
            portfolio: [
                {
                    title: "نموذج 1: تجديد دهان وخدوش الأبواب",
                    beforeImg: "whatsApp image 2026-12-20 at 1.04.15 PM1.jpeg",
                    afterImg: "whatsApp image 2026-12-20 at 1.04.15 PM.jpeg",
                    beforeDesc: "خدوش وتقشير دهان واحتكاك بالأرض.",
                    afterDesc: "دهان متجدد وغلق محكم بدون احتكاك."
                }
            ]
        },
        en: {
            name: "Master Adel Bassiouny",
            spec: "Wooden Doors, Locks & Refinishing Specialist",
            location: "Cairo - Heliopolis, Nasr City & Abbassia",
            bio: "Experienced in trimming and aligning wooden doors, lock installation, and lacquer/duco refinishing.",
            reviews: [
                { author: "Shady Kamal", stars: 5, comment: "Door closes effortlessly and the finish looks brand new." }
            ],
            portfolio: [
                {
                    title: "Sample 1: Door Refinishing & Clearance",
                    beforeImg: "whatsApp image 2026-12-20 at 1.04.15 PM1.jpeg",
                    afterImg: "whatsApp image 2026-12-20 at 1.04.15 PM.jpeg",
                    beforeDesc: "Scratches, peeling paint, and floor drag.",
                    afterDesc: "Refreshed finish and smooth closing."
                }
            ]
        }
    },
    {
        id: 206,
        specialtyDevice: "doors_polish",
        image: "fur-tech6.jpg",
        rating: "4.8",
        reviewsCount: 68,
        phone: "01288990011",
        ar: {
            name: "فني عمرو مختار",
            spec: "فني صيانة الأبواب والدهانات والترميم المنزلي",
            location: "الجيزة - الشيخ زايد والمهندسين",
            bio: "متخصص في صيانة أبواب الغرف والمداخل، معالجة الخدوش والكسور السطحية، وتجديد التشطيب الخشبي.",
            reviews: [
                { author: "أ. نهال سامي", stars: 4.8, comment: "شغل نظيف جداً وتفاصيل دقيقة في التشطيب." }
            ],
            portfolio: [
                {
                    title: "نموذج 1: ترميم الحواف والدهان",
                    beforeImg: "whatsApp image 2026-12-20 at 1.04.15 PM4.jpeg",
                    afterImg: "whatsApp image 2026-12-20 at 1.04.15 PM2.jpeg",
                    beforeDesc: "تآكل الحواف السفلية للباب.",
                    afterDesc: "ترميم وتشطيب متناسق."
                }
            ]
        },
        en: {
            name: "Tech. Amr Mokhtar",
            spec: "Door Repair, Finishing & Touch-Up Technician",
            location: "Giza - Sheikh Zayed & Mohandessin",
            bio: "Specialized in interior and entrance doors, surface scratch/chip repair, and wood refinishing.",
            reviews: [
                { author: "Nehal Sami", stars: 4.8, comment: "Very clean work with neat finishing details." }
            ],
            portfolio: [
                {
                    title: "Sample 1: Edge Restoration & Finish",
                    beforeImg: "whatsApp image 2026-12-20 at 1.04.15 PM4.jpeg",
                    afterImg: "whatsApp image 2026-12-20 at 1.04.15 PM2.jpeg",
                    beforeDesc: "Worn bottom door edge.",
                    afterDesc: "Restored and evenly finished."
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
let selectedDevice = "wood_furniture";
let activeTech = null;

const techGrid = document.getElementById("techGrid");
const categoryContentWrap = document.getElementById("categoryContentWrap");
const techDetailsPage = document.getElementById("techDetailsPage");

// عرض الفنيين المتخصصين في نوع الأثاث المختار فقط (2 لكل تخصص)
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

// اختيار نوع الأثاث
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
        category: "أثاث منزلي ونجارة",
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