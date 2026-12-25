const translations = {
    ar: {
        brandName: "صيانة تك",
        navSectionName: "قسم التكييف والتبريد",
        langBtnLabel: "EN",
        pageTitle: "قسم التكييف والتبريد | صيانة تك",
        heroBadge: "قسم التبريد التخصصي",
        heroTitle: "صيانة وإصلاح التكييفات والتبريد بجودة فائقة",
        heroDesc: "اختر جهازك والعطل، واطلع على شغل الفنيين المعتمدين واحجز الموعد المناسب لك.",
        step1Title: "اختر نوع جهاز التكييف",
        devSplitTitle: "تكييف سبليت (Split)",
        devSplitDesc: "صيانة شاملة وشحن فريون أصلي",
        devWindowTitle: "تكييف شباك (Window)",
        devWindowDesc: "إصلاح الأعطال وغسيل الضغط العالي",
        devCentralTitle: "تكييف مركزي / كونسيلد",
        devCentralDesc: "صيانة الأنظمة المركزية للفلل والشركات",
        step2Title: "حدد العطل أو الخدمة المطلوبة",
        faultCooling: "ضعف التبريد",
        faultLeak: "تسريب مياه",
        faultNoise: "صوت عالي / اهتزاز",
        faultElectric: "عطل كهرباء / الموتور",
        faultClean: "غسيل وتنظيف دوري",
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
        navSectionName: "HVAC & Cooling Section",
        langBtnLabel: "عربي",
        pageTitle: "HVAC & Cooling Section | Siyana Tech",
        heroBadge: "Specialized Cooling Division",
        heroTitle: "High-Quality AC & Cooling Repair & Maintenance",
        heroDesc: "Select your AC type and issue, view certified technicians' work, and book your appointment.",
        step1Title: "Choose Air Conditioner Type",
        devSplitTitle: "Split Air Conditioner",
        devSplitDesc: "Full maintenance & original Freon recharge",
        devWindowTitle: "Window Air Conditioner",
        devWindowDesc: "Fault repair & high-pressure washing",
        devCentralTitle: "Central / Concealed AC",
        devCentralDesc: "Central HVAC maintenance for villas & companies",
        step2Title: "Select the Fault or Required Service",
        faultCooling: "Weak Cooling",
        faultLeak: "Water Leakage",
        faultNoise: "Loud Noise / Vibration",
        faultElectric: "Electrical / Motor Fault",
        faultClean: "Periodic Washing & Cleaning",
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
            `Your booking is confirmed with ${tech}\nDevice: ${dev}\nIssue: ${fault}\nAppointment: ${day} (${time})`
    }
};

// 2 فني لكل تخصص مع نماذج قبل وبعد وتقييمات متعددة بأسماء العملاء
const technicians = [
    {
        id: 1,
        specialtyDevice: "split",
        image: "tech1.jpg",
        rating: "4.9",
        reviewsCount: 142,
        phone: "01012345678",
        ar: {
            name: "م. أحمد محمود",
            spec: "متخصص صيانة تكييفات سبليت وشحن فريون",
            location: "القاهرة - مدينة نصر ومصر الجديدة",
            bio: "خبرة 10 سنوات في صيانة جميع ماركات تكييفات السبليت، كشف تسريبات الفريون بالنيتروجين، وتنظيف الوحدات الداخلية بأحدث الأجهزة.",
            reviews: [
                { author: "أ. محمد حسن", stars: 5, comment: "ممتاز جداً ومواعيده دقيقة والتبريد رجع زي الجديد." },
                { author: "أ. سارة عبد الله", stars: 5, comment: "شغل نظيف وأمانة في الكشف وشرح المشكلة بوضوح." },
                { author: "أ. رامي كمال", stars: 5, comment: "غسل الوحدة الداخلية كويس جداً ومفيش أي نقطة مياه نزلت على الأرض." },
                { author: "أ. هالة إبراهيم", stars: 4.8, comment: "محترم وسريع في التنفيذ والتكييف بقى ممتاز." }
            ],
            portfolio: [
                {
                    title: "نموذج 1: غسيل الوحدة الداخلية",
                    beforeImg: "whatsApp image 2026-12-22 at 2.30.17 pM.jpeg",
                    afterImg: "whatsApp image 2026-12-22 at 2.30.18 pM1.jpeg",
                    beforeDesc: "تراكم الأتربة على ملف التبريد.",
                    afterDesc: "تنظيف عميق وتدفق هواء قوي."
                },
                {
                    title: "نموذج 2: صيانة الوحدة الخارجية",
                    beforeImg: "whatsApp image 2026-12-22 at 1.32.24 pM2.jpeg",
                    afterImg: "whatsApp image 2026-12-22 at 1.32.24 pM3.jpeg",
                    beforeDesc: "انسداد الزعانف وضعف التبريد.",
                    afterDesc: "غسيل وضبط ضغط الفريون."
                }
            ]
        },
        en: {
            name: "Eng. Ahmed Mahmoud",
            spec: "Split AC Maintenance & Freon Specialist",
            location: "Cairo - Nasr City & Heliopolis",
            bio: "10 years of experience maintaining all Split AC brands, nitrogen leak detection, and deep indoor unit cleaning.",
            reviews: [
                { author: "Mohamed Hassan", stars: 5, comment: "Very punctual and cooling works like brand new." },
                { author: "Sara Abdullah", stars: 5, comment: "Clean work, honest diagnosis, and clear explanation." },
                { author: "Ramy Kamal", stars: 5, comment: "Thorough indoor unit wash with zero mess." },
                { author: "Hala Ibrahim", stars: 4.8, comment: "Polite, fast execution, and great cooling performance." }
            ],
            portfolio: [
                {
                    title: "Sample 1: Indoor Unit Deep Wash",
                    beforeImg: "whatsApp image 2026-12-22 at 2.30.17 pM.jpeg",
                    afterImg: "whatsApp image 2026-12-22 at 2.30.18 pM1.jpeg",
                    beforeDesc: "Heavy dust buildup on cooling coil.",
                    afterDesc: "Deep cleaned with strong airflow."
                },
                {
                    title: "Sample 2: Outdoor Unit Service",
                    beforeImg: "whatsApp image 2026-12-22 at 1.32.24 pM2.jpeg",
                    afterImg: "whatsApp image 2026-12-22 at 1.32.24 pM3.jpeg",
                    beforeDesc: "Clogged fins causing weak cooling.",
                    afterDesc: "Washed and Freon pressure calibrated."
                }
            ]
        }
    },
    {
        id: 2,
        specialtyDevice: "split",
        image: "tech2.jpg",
        rating: "4.8",
        reviewsCount: 98,
        phone: "01123456789",
        ar: {
            name: "فني كريم عادل",
            spec: "خبير أعطال البوردة وتسريب المياه - تكييف سبليت",
            location: "الجيزة - الدقي والمهندسين والشيخ زايد",
            bio: "متخصص في إصلاح أعطال الكارتة الإلكترونية لتكييفات السبليت الإنفرتر ومعالجة انسداد خراطيم الصرف.",
            reviews: [
                { author: "أ. عمرو فؤاد", stars: 5, comment: "حل مشكلة تسريب المياه في نص ساعة بدون بهدلة." },
                { author: "أ. ندى شريف", stars: 4.8, comment: "محترم وفاهم شغله كويس وصلّح عطل الكارتة بسرعة." },
                { author: "أ. إيهاب منير", stars: 5, comment: "شخص العطل من أول مرة ووفر علينا تكلفة كبيرة." },
                { author: "أ. دينا خالد", stars: 4.7, comment: "التزام بالمعاد وأداء ممتاز بعد الصيانة." }
            ],
            portfolio: [
                {
                    title: "نموذج 1: معالجة تسريب المياه",
                    beforeImg: "whatsApp image 2026-12-22 at 2.05.02 pM.jpeg",
                    afterImg: "whatsApp image 2026-12-22 at 2.05.03 pM3.jpeg",
                    beforeDesc: "انسداد حوض الصرف وتنقيط المياه.",
                    afterDesc: "تسليك كامل وضبط ميزان الوحدة."
                },
                {
                    title: "نموذج 2: تنظيف الفلاتر والمروحة",
                    beforeImg: "whatsApp image 2026-12-22 at 1.32.24 pM.jpeg",
                    afterImg: "whatsApp image 2026-12-22 at 1.32.24 pM1.jpeg",
                    beforeDesc: "تراكم رواسب تعيق حركة الهواء.",
                    afterDesc: "تشغيل سلس بدون أي تسريب."
                }
            ]
        },
        en: {
            name: "Tech. Karim Adel",
            spec: "Inverter PCB & Water Leak Expert - Split AC",
            location: "Giza - Dokki, Mohandessin & Sheikh Zayed",
            bio: "Specialized in Split Inverter PCB repair and fixing indoor unit drainage blockages.",
            reviews: [
                { author: "Amr Fouad", stars: 5, comment: "Solved the water leak in 30 minutes cleanly." },
                { author: "Nada Sherif", stars: 4.8, comment: "Respectful, skilled, and fixed the PCB fault fast." },
                { author: "Ehab Monir", stars: 5, comment: "Diagnosed the fault on the first visit and saved costs." },
                { author: "Dina Khaled", stars: 4.7, comment: "On-time arrival and great performance after repair." }
            ],
            portfolio: [
                {
                    title: "Sample 1: Water Leakage Fix",
                    beforeImg: "whatsApp image 2026-12-22 at 2.05.02 pM.jpeg",
                    afterImg: "whatsApp image 2026-12-22 at 2.05.03 pM3.jpeg",
                    beforeDesc: "Blocked drain tray and water dripping.",
                    afterDesc: "Cleared drain line and leveled unit."
                },
                {
                    title: "Sample 2: Filter & Blower Cleaning",
                    beforeImg: "whatsApp image 2026-12-22 at 1.32.24 pM.jpeg",
                    afterImg: "whatsApp image 2026-12-22 at 1.32.24 pM1.jpeg",
                    beforeDesc: "Debris restricting air circulation.",
                    afterDesc: "Smooth operation with zero leaks."
                }
            ]
        }
    },
    {
        id: 3,
        specialtyDevice: "window",
        image: "tech3.jpg",
        rating: "4.9",
        reviewsCount: 115,
        phone: "01234567890",
        ar: {
            name: "فني مصطفى حسن",
            spec: "متخصص صيانة وغسيل تكييفات الشباك",
            location: "القاهرة والجيزة - جميع المناطق",
            bio: "خبرة 12 سنة في صيانة تكييفات الشباك، تغيير الكباس والمراوح، وغسيل الوحدة بضغط المياه العالي في مكانها.",
            reviews: [
                { author: "أ. عادل طه", stars: 5, comment: "التكييف الشباك رجع هادي وتبريده ثلاجة." },
                { author: "أ. منى حسين", stars: 5, comment: "سعر ممتاز وسرعة في التنفيذ وتنظيف دقيق." },
                { author: "أ. وائل سعيد", stars: 4.8, comment: "الصوت العالي والاهتزاز اختفوا تماماً بعد الصيانة." },
                { author: "أ. سماح مجدي", stars: 4.9, comment: "فني شاطر جداً ومواعيده مظبوطة." }
            ],
            portfolio: [
                {
                    title: "نموذج 1: غسيل السربنتينة بالضغط",
                    beforeImg: "whatsApp image 2026-12-22 at 2.05.03 pM2.jpeg",
                    afterImg: "whatsApp image 2026-12-22 at 2.05.03 pM1.jpeg",
                    beforeDesc: "طبقة أتربة كثيفة على الملفات.",
                    afterDesc: "تبريد سريع وملفات نظيفة تماماً."
                },
                {
                    title: "نموذج 2: تقليل الصوت والاهتزاز",
                    beforeImg: "whatsApp image 2026-12-22 at 2.05.04 pM6.jpeg",
                    afterImg: "whatsApp image 2026-12-22 at 2.11.14 pM.jpeg",
                    beforeDesc: "اهتزاز وصوت مرتفع أثناء التشغيل.",
                    afterDesc: "تثبيت وتشحيم وتشغيل هادئ."
                }
            ]
        },
        en: {
            name: "Tech. Mostafa Hassan",
            spec: "Window AC Repair & High-Pressure Wash Specialist",
            location: "Cairo & Giza - All Areas",
            bio: "12 years of experience in Window AC repair, compressor/fan replacement, and high-pressure washing.",
            reviews: [
                { author: "Adel Taha", stars: 5, comment: "Window AC is super quiet now and freezes the room." },
                { author: "Mona Hussein", stars: 5, comment: "Great price, fast service, and thorough cleaning." },
                { author: "Wael Saeed", stars: 4.8, comment: "Loud noise and vibration completely disappeared." },
                { author: "Samah Magdy", stars: 4.9, comment: "Skilled technician with reliable timing." }
            ],
            portfolio: [
                {
                    title: "Sample 1: High-Pressure Coil Wash",
                    beforeImg: "whatsApp image 2026-12-22 at 2.05.03 pM2.jpeg",
                    afterImg: "whatsApp image 2026-12-22 at 2.05.03 pM1.jpeg",
                    beforeDesc: "Thick dust layer covering coils.",
                    afterDesc: "Fast cooling and spotless coils."
                },
                {
                    title: "Sample 2: Noise & Vibration Reduction",
                    beforeImg: "whatsApp image 2026-12-22 at 2.05.04 pM6.jpeg",
                    afterImg: "whatsApp image 2026-12-22 at 2.11.14 pM.jpeg",
                    beforeDesc: "Loud rattling and vibration.",
                    afterDesc: "Secured, lubricated, and quiet."
                }
            ]
        }
    },
    {
        id: 4,
        specialtyDevice: "window",
        image: "tech4.jpg",
        rating: "4.7",
        reviewsCount: 76,
        phone: "01098765432",
        ar: {
            name: "فني محمود سعيد",
            spec: "فني أعطال ومواتير تكييفات الشباك",
            location: "المعادي وحلوان والمقطم",
            bio: "متخصص في صيانة مواتير تكييفات الشباك وتغيير الكابستور وضبط التبريد بأعلى كفاءة.",
            reviews: [
                { author: "أ. تامر صبري", stars: 5, comment: "سريع في المواعيد وتصليح العطل من أول مرة." },
                { author: "أ. رشا جمال", stars: 4.7, comment: "أسعار مناسبة جداً والتكييف اشتغل بكفاءة." },
                { author: "أ. حسن عمر", stars: 4.8, comment: "تغيير الموتور تم بنجاح والهواء بقى قوي." },
                { author: "أ. مروة عادل", stars: 4.6, comment: "تعامل راقٍ وشغل مضبوط." }
            ],
            portfolio: [
                {
                    title: "نموذج 1: صيانة الواجهة والهوايات",
                    beforeImg: "whatsApp image 2026-12-22 at 2.23.04 pM.jpeg",
                    afterImg: "whatsApp image 2026-12-22 at 2.23.03 pM3.jpeg",
                    beforeDesc: "اتساخ الشبك الأمامي وضعف الهواء.",
                    afterDesc: "تنظيف كامل وتوزيع هواء أفضل."
                },
                {
                    title: "نموذج 2: تجديد الوحدة الداخلية",
                    beforeImg: "whatsApp image 2026-12-22 at 2.23.04 pM1.jpeg",
                    afterImg: "whatsApp image 2026-12-22 at 2.23.03 pM2.jpeg",
                    beforeDesc: "روائح غير مرغوبة وتراكم غبار.",
                    afterDesc: "تعقيم وتجديد أداء التبريد."
                }
            ]
        },
        en: {
            name: "Tech. Mahmoud Saeed",
            spec: "Window AC Motors & Faults Technician",
            location: "Maadi, Helwan & Mokattam",
            bio: "Specialized in Window AC motors, capacitor replacement, and high-efficiency cooling.",
            reviews: [
                { author: "Tamer Sabry", stars: 5, comment: "On time and fixed the issue on the first visit." },
                { author: "Rasha Gamal", stars: 4.7, comment: "Very reasonable pricing and great cooling." },
                { author: "Hassan Omar", stars: 4.8, comment: "Motor replaced smoothly with strong airflow." },
                { author: "Marwa Adel", stars: 4.6, comment: "Polite attitude and neat work." }
            ],
            portfolio: [
                {
                    title: "Sample 1: Grille & Louver Servicing",
                    beforeImg: "whatsApp image 2026-12-22 at 2.23.04 pM.jpeg",
                    afterImg: "whatsApp image 2026-12-22 at 2.23.03 pM3.jpeg",
                    beforeDesc: "Dirty front grille and weak airflow.",
                    afterDesc: "Full clean and improved air throw."
                },
                {
                    title: "Sample 2: Interior Unit Refresh",
                    beforeImg: "whatsApp image 2026-12-22 at 2.23.04 pM1.jpeg",
                    afterImg: "whatsApp image 2026-12-22 at 2.23.03 pM2.jpeg",
                    beforeDesc: "Odors and dust accumulation.",
                    afterDesc: "Sanitized with restored cooling."
                }
            ]
        }
    },
    {
        id: 5,
        specialtyDevice: "central",
        image: "tech5.jpg",
        rating: "5.0",
        reviewsCount: 84,
        phone: "01512345678",
        ar: {
            name: "م. طارق إبراهيم",
            spec: "مهندس أنظمة التكييف المركزي والكونسيلد",
            location: "القاهرة الجديدة - التجمع والعاصمة الإدارية",
            bio: "مهندس صيانة أنظمة التكييف المركزي والكونسيلد للفلل والشركات، ضبط توزيع الهواء وصيانة الدكت والوحدات الخارجية.",
            reviews: [
                { author: "أ. كريم نبيل", stars: 5, comment: "مهندس محترف جداً وفر علينا تغيير الوحدة بالكامل." },
                { author: "أ. ياسمين محمود", stars: 5, comment: "التزام تام بالمواعيد وتوزيع الهواء بقى ممتاز في كل الغرف." },
                { author: "أ. شريف لطفي", stars: 5, comment: "فحص هندسي دقيق وتقرير واضح لكل قطعة." },
                { author: "أ. نسرين أحمد", stars: 5, comment: "أفضل تعامل لأنظمة التكييف المركزي في التجمع." }
            ],
            portfolio: [
                {
                    title: "نموذج 1: صيانة مجاري الهواء (Ducts)",
                    beforeImg: "whatsApp image 2026-12-22 at 2.34.27 PM.jpeg",
                    afterImg:" WhatsApp image 2026-12-22 at 2.34.27 pM1.jpeg",
                    beforeDesc: "تراكم أتربة داخل مجاري الهواء.",
                    afterDesc: "تنظيف وتعقيم وضبط تدفق الهواء."
                },
                {
                    title: "نموذج 2: فحص وصيانة الوحدة المركزية",
                    beforeImg: "whatsApp image 2026-12-22 at 2.34.32 PM3.jpeg",
                    afterImg: "whatsApp image 2026-12-22 at 2.34.32 PM2.jpeg",
                    beforeDesc: "انخفاض كفاءة التبريد في الأدوار.",
                    afterDesc: "استقرار درجات الحرارة في كل الغرف."
                }
            ]
        },
        en: {
            name: "Eng. Tarek Ibrahim",
            spec: "Central & Concealed HVAC Systems Engineer",
            location: "New Cairo - Fifth Settlement & New Capital",
            bio: "HVAC engineer specializing in central and concealed systems for villas and offices, airflow balancing, and duct maintenance.",
            reviews: [
                { author: "Karim Nabil", stars: 5, comment: "Very professional engineer, saved us from replacing the unit." },
                { author: "Yasmin Mahmoud", stars: 5, comment: "Strict punctuality and balanced cooling across all rooms." },
                { author: "Sherif Lotfy", stars: 5, comment: "Thorough engineering inspection and clear report." },
                { author: "Nesreen Ahmed", stars: 5, comment: "Best central HVAC service in New Cairo." }
            ],
            portfolio: [
                {
                    title: "Sample 1: Air Duct Maintenance",
                    beforeImg: "whatsApp image 2026-12-22 at 2.34.27 PM.jpeg",
                    afterImg: "WhatsApp image 2026-12-22 at 2.34.27 pM1.jpeg",
                    beforeDesc: "Dust inside air ducts.",
                    afterDesc: "Cleaned, sanitized, and balanced."
                },
                {
                    title: "Sample 2: Central Unit Servicing",
                    beforeImg: "whatsApp image 2026-12-22 at 2.34.32 PM3.jpeg",
                    afterImg: "whatsApp image 2026-12-22 at 2.34.32 PM2.jpeg",
                    beforeDesc: "Uneven cooling across floors.",
                    afterDesc: "Consistent temperature in all rooms."
                }
            ]
        }
    },
    {
        id: 6,
        specialtyDevice: "central",
        image: "tech6.jpg",
        rating: "4.9",
        reviewsCount: 63,
        phone: "01287654321",
        ar: {
            name: "م. هاني منصور",
            spec: "متخصص صيانة الكونسيلد والتكييف المركزي",
            location: "6 أكتوبر والشيخ زايد",
            bio: "خبرة في صيانة وحدات الكونسيلد المخفية وضبط الثرموستات وتوازن الهواء للفلل والمكاتب الإدارية.",
            reviews: [
                { author: "أ. حازم صلاح", stars: 5, comment: "شغل هندسي دقيق ومواعيد محترمة." },
                { author: "أ. غادة سعيد", stars: 4.9, comment: "أنصح بالتعامل معه بشدة، التبريد بقى متوازن." },
                { author: "أ. وليد فكري", stars: 4.9, comment: "ضبط الثرموستات والوحدات المخفية باحترافية عالية." },
                { author: "أ. ميرا عصام", stars: 4.8, comment: "خدمة ممتازة ومواعيد دقيقة في الشيخ زايد." }
            ],
            portfolio: [
                {
                    title: "نموذج 1: تنظيف وحدات الكونسيلد",
                    beforeImg: "whatsApp image 2026-12-22 at 10.53.00 PM.jpeg",
                    afterImg: "whatsApp image 2026-12-22 at 10.53.00 PM2.jpeg",
                    beforeDesc: "انسداد فتحات الخدمة والأتربة.",
                    afterDesc: "صيانة شاملة وعمل مثالي."
                },
                {
                    title: "نموذج 2: معايرة وتوازن التبريد",
                    beforeImg: "WhatsApp image 2026-12-22 at 10.53.53 PM1.jpeg",
                    afterImg: "whatsApp image 2026-12-22 at 10.53.53 PM3.jpeg",
                    beforeDesc: "فرق تبريد ملحوظ بين الغرف.",
                    afterDesc: "توزيع هواء متوازن وكفاءة عالية."
                }
            ]
        },
        en: {
            name: "Eng. Hany Mansour",
            spec: "Concealed & Central AC Specialist",
            location: "6th of October & Sheikh Zayed",
            bio: "Experienced in concealed ceiling units, thermostat calibration, and airflow balancing for villas and offices.",
            reviews: [
                { author: "Hazem Salah", stars: 5, comment: "Precise engineering work and great timing." },
                { author: "Ghada Saeed", stars: 4.9, comment: "Highly recommended, cooling is balanced now." },
                { author: "Waleed Fekry", stars: 4.9, comment: "Thermostat and concealed units calibrated professionally." },
                { author: "Mira Essam", stars: 4.8, comment: "Great service and punctual visits in Sheikh Zayed." }
            ],
            portfolio: [
                {
                    title: "Sample 1: Concealed Unit Cleaning",
                    beforeImg: "whatsApp image 2026-12-22 at 10.53.00 PM.jpeg",
                    afterImg: "whatsApp image 2026-12-22 at 10.53.00 PM2.jpeg",
                    beforeDesc: "Dust and obstructed service vents.",
                    afterDesc: "Full service and smooth operation."
                },
                {
                    title: "Sample 2: Cooling Calibration",
                    beforeImg: "WhatsApp image 2026-12-22 at 10.53.53 PM1.jpeg",
                    afterImg: "whatsApp image 2026-12-22 at 10.53.53 PM3.jpeg",
                    beforeDesc: "Uneven room temperatures.",
                    afterDesc: "Balanced airflow and high efficiency."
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
let selectedDevice = "split";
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

    // عرض نماذج قبل وبعد مع سكرول أفقي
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

    // عرض التقييمات مع اسم كل عميل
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
        category: "تكييفات وتبريد",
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