/**
 * Translation dictionaries.
 *
 * Keys are grouped by area of the site and accessed with dot notation, e.g.
 * `t('nav.services')`. Any key missing from `ar` falls back to `en`, then to
 * the key itself, so the site never renders empty text.
 */

const en = {
  brand: {
    name: 'Discount Movers & Packers',
    short: 'Discount',
    sub: 'Movers & Packers',
    tagline: 'We help you move',
  },

  nav: {
    home: 'Home',
    services: 'Services',
    areas: 'Areas We Serve',
    about: 'About Us',
    contact: 'Contact',
    quote: 'Get a quote',
  },

  home: {
    hero: {
      eyebrow: 'Movers & packers across the UAE',
      title: 'Discount Movers & Packers',
      arabicLine: 'تخفيض لنقل الاثاث',
      lead: 'Packing, shifting, furniture moving and handyman work — one reliable team for your whole move.',
      badgeOne: 'All 7 emirates',
      badgeTwo: 'Open 7 days a week',
      badgeThree: 'Free quote in minutes',
      phoneLabel: 'Call or WhatsApp',
      phoneNote: 'A real person answers — 7 AM to 11 PM, every day.',
      quoteLabel: 'Get Free Quote',
      whatsapp: 'Chat on WhatsApp',
    },
    services: {
      eyebrow: 'Our services',
      title: 'Everything your move needs',
      subtitle: 'Four services we handle every day — carefully packed, safely moved, fairly priced.',
      packingDesc: 'Boxes, wrapping and labels for every room, packed so nothing breaks.',
      shiftingDesc: 'Home and office shifting planned around your day, not ours.',
      handymanDesc: 'Fixing, fitting and small jobs before or after you move.',
      furnitureDesc: 'Beds, sofas and wardrobes taken apart, moved and rebuilt.',
      viewAll: 'View all services',
    },
    why: {
      eyebrow: 'Why choose us',
      title: 'Why families and offices choose us',
      subtitle: 'No call centres and no surprise charges — just a crew that turns up and gets it done.',
      crewTitle: 'Trained crew',
      crewDesc: 'Uniformed, experienced movers who know how to lift, carry and place without damage.',
      handlingTitle: 'Careful handling',
      handlingDesc: 'Blankets, wrap and corner guards on every item — floors and lifts protected too.',
      onTimeTitle: 'On-time service',
      onTimeDesc: 'We agree a time window and keep it. Most moves are finished in a single day.',
      pricesTitle: 'Fair prices',
      pricesDesc: 'A clear quote before the truck arrives. No hidden fees or last-minute add-ons.',
    },
    how: {
      eyebrow: 'How it works',
      title: 'Four steps, one easy day',
      subtitle: 'From the first call to the last box, you always know what happens next.',
      step1Title: 'Call or message us',
      step1Desc: 'Call 050 509 1592 or send a WhatsApp. Tell us what you are moving and when.',
      step2Title: 'Get a free quote',
      step2Desc: 'We confirm the details and give you a clear price — with no obligation.',
      step3Title: 'We pack and move',
      step3Desc: 'Our crew arrives on time with boxes, blankets and the right truck for the job.',
      step4Title: 'Set up at your new place',
      step4Desc: 'Furniture reassembled and placed where you want it, packing cleared away.',
    },
    areas: {
      eyebrow: 'Areas we serve',
      title: 'Wherever you are moving in the UAE',
      subtitle: 'Same-day and next-day moves across all seven emirates.',
      cardNote: 'Packing & shifting',
      allUae: 'All UAE',
      allUaeNote: 'Every emirate and city in the UAE — including Ruwais and the Western Region.',
      cta: 'See all areas',
    },
    reviews: {
      eyebrow: 'Customer reviews',
      title: 'What our customers say',
      subtitle: 'A few words from recent moves.',
      placeholderBadge: 'Sample review',
      note: 'Placeholder reviews — these will be replaced with verified customer feedback.',
      oneQuote:
        'They packed our whole three-bedroom flat in one morning and not a single glass was chipped. Very organised team.',
      oneName: 'Aisha M.',
      oneMeta: 'Apartment move · Al Reem Island, Abu Dhabi',
      twoQuote:
        'Called at 9 AM, had a quote by 10 and the truck was at my door the next morning. Fair price and no surprises.',
      twoName: 'Daniel R.',
      twoMeta: 'Studio move · Business Bay, Dubai',
      threeQuote:
        'They moved our office over a weekend and everything was set up by Sunday evening. We did not lose a single working day.',
      threeName: 'Fatima K.',
      threeMeta: 'Office move · Al Nahda, Sharjah',
    },
    cta: {
      eyebrow: 'Ready when you are',
      title: 'Let us help you move',
      subtitle: 'Tell us where you are moving from and to — we will send a free quote the same day.',
      phoneLabel: 'Call or WhatsApp',
      callNow: 'Call Now',
    },
  },

  common: {
    callNow: 'Call Now',
    call: 'Call',
    whatsapp: 'WhatsApp',
    getQuote: 'Get a Free Quote',
    viewAll: 'View all',
    viewAllServices: 'View all services',
    allUae: 'Serving all UAE',
    workingHours: 'Open daily · 7:00 AM – 11:00 PM',
    language: 'Language',
    loading: 'Loading…',
    backHome: 'Back to home',
    comingSoon: 'Page content coming soon',
  },

  topbar: {
    areas: 'Abu Dhabi · Dubai · Sharjah · Al Ain · RAK · Fujairah',
    hours: 'Open daily 7 AM – 11 PM',
  },

  aria: {
    mainNav: 'Main navigation',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    toggleLanguage: 'Switch language',
    homeLink: 'Discount Movers & Packers — home',
    whatsappChat: 'Chat with us on WhatsApp',
    callPhone: 'Call 050 509 1592',
    skipToContent: 'Skip to main content',
    breadcrumb: 'Breadcrumb',
  },

  footer: {
    about:
      'Packing, shifting, furniture moving and handyman services across the UAE. Affordable rates, careful handling and a team that turns up on time.',
    quickLinks: 'Quick Links',
    services: 'Our Services',
    areas: 'Areas We Serve',
    contact: 'Get In Touch',
    rights: 'All rights reserved.',
    hoursLabel: 'Working hours',
    phoneLabel: 'Phone / WhatsApp',
    areasNote: '…and every other emirate in the UAE.',
    callUs: 'Speak to our team',
  },

  services: {
    title: 'Our Services',
    packing: 'Packing',
    shifting: 'Shifting',
    handyman: 'Handyman',
    furnitureMoving: 'Furniture Moving',
  },

  areas: {
    title: 'Areas We Serve',
    abuDhabi: 'Abu Dhabi',
    alAin: 'Al Ain',
    dubai: 'Dubai',
    sharjah: 'Sharjah',
    rasAlKhaimah: 'Ras Al Khaimah',
    fujairah: 'Fujairah',
    ruwais: 'Ruwais',
    allUae: 'All UAE',
  },

  pages: {
    services: {
      eyebrow: 'What we do',
      title: 'Our Services',
      subtitle: 'Packing, shifting, handyman work and furniture moving — handled end to end.',
    },
    serviceDetail: {
      eyebrow: 'Service',
      subtitle: 'Full details for this service are on the way.',
    },
    areas: {
      eyebrow: 'Where we work',
      title: 'Areas We Serve',
      subtitle:
        'Abu Dhabi, Al Ain, Dubai, Sharjah, Ras Al Khaimah, Fujairah, Ruwais and all UAE.',
    },
    areaDetail: {
      eyebrow: 'Area',
      subtitle: 'Local coverage details for this area are on the way.',
    },
    about: {
      eyebrow: 'Who we are',
      title: 'About Us',
      subtitle: 'A UAE moving team that shows up on time, packs properly and charges fairly.',
    },
    contact: {
      eyebrow: 'Talk to us',
      title: 'Contact Us',
      subtitle: 'Call or WhatsApp 050 509 1592 for a free quote — seven days a week.',
    },
    notFound: {
      eyebrow: '404',
      title: 'Page not found',
      subtitle: 'The page you were looking for has moved. Let us help you find your way back.',
    },
  },

  placeholderNote:
    'This page is set up and ready — the content will be added in the next step.',
}

const ar = {
  brand: {
    name: 'ديسكاونت موفرز أند باكرز',
    short: 'ديسكاونت',
    sub: 'للنقل والتغليف',
    tagline: 'نساعدك على الانتقال',
  },

  nav: {
    home: 'الرئيسية',
    services: 'خدماتنا',
    areas: 'مناطق الخدمة',
    about: 'من نحن',
    contact: 'اتصل بنا',
    quote: 'اطلب عرض سعر',
  },

  home: {
    hero: {
      eyebrow: 'خدمات النقل والتغليف في الإمارات',
      title: 'ديسكاونت موفرز أند باكرز',
      arabicLine: 'تخفيض لنقل الاثاث',
      lead: 'تغليف، نقل، نقل أثاث وصيانة عامة — فريق واحد موثوق يهتم بكل تفاصيل انتقالك.',
      badgeOne: 'جميع الإمارات السبع',
      badgeTwo: 'نعمل 7 أيام في الأسبوع',
      badgeThree: 'عرض سعر مجاني بسرعة',
      phoneLabel: 'اتصل أو واتساب',
      phoneNote: 'شخص حقيقي يرد عليك — من 7 صباحاً حتى 11 مساءً كل يوم.',
      quoteLabel: 'احصل على عرض سعر مجاني',
      whatsapp: 'تواصل على واتساب',
    },
    services: {
      eyebrow: 'خدماتنا',
      title: 'كل ما يحتاجه انتقالك',
      subtitle: 'أربع خدمات نقدمها كل يوم — تغليف بإتقان، نقل بأمان، وسعر عادل.',
      packingDesc: 'صناديق وتغليف وبطاقات لكل غرفة، بعناية تامة بكل قطعة.',
      shiftingDesc: 'نقل منازل ومكاتب بخطة تناسب يومك أنت، لا يومنا.',
      handymanDesc: 'إصلاحات وتركيب وأعمال صغيرة قبل الانتقال أو بعده.',
      furnitureDesc: 'فك وتركيب الأسرّة والكنب والخزائن ونقلها بأمان.',
      viewAll: 'عرض جميع الخدمات',
    },
    why: {
      eyebrow: 'لماذا نحن',
      title: 'لماذا يختارنا الأفراد والشركات',
      subtitle: 'لا مراكز اتصال ولا رسوم مفاجئة — فريق يصل في الموعد وينجز العمل.',
      crewTitle: 'فريق مدرّب',
      crewDesc: 'عمّال بخبرة وزي رسمي يعرفون كيف يرفعون وينقلون ويضعون من دون أي تلف.',
      handlingTitle: 'عناية بالتغليف',
      handlingDesc: 'بطانيات وتغليف وحماية للأطراف لكل قطعة — مع حماية الأرضيات والمصاعد.',
      onTimeTitle: 'التزام بالموعد',
      onTimeDesc: 'نتفق على وقت محدد ونلتزم به. معظم عمليات النقل تنتهي في يوم واحد.',
      pricesTitle: 'أسعار عادلة',
      pricesDesc: 'عرض سعر واضح قبل وصول الشاحنة. بلا رسوم خفية أو إضافات في آخر لحظة.',
    },
    how: {
      eyebrow: 'كيف نعمل',
      title: 'أربع خطوات ويوم واحد سهل',
      subtitle: 'من أول اتصال حتى آخر صندوق، تعرف دائماً ما الخطوة التالية.',
      step1Title: 'اتصل أو راسلنا',
      step1Desc: 'اتصل على 050 509 1592 أو أرسل رسالة واتساب. أخبرنا بما تنقله ومتى.',
      step2Title: 'احصل على عرض سعر مجاني',
      step2Desc: 'نؤكد التفاصيل ونعطيك سعراً واضحاً — من دون أي التزام.',
      step3Title: 'نغلّف وننقل',
      step3Desc: 'يصل فريقنا في الموعد مع الصناديق والبطانيات والشاحنة المناسبة.',
      step4Title: 'نرتّب في مكانك الجديد',
      step4Desc: 'نعيد تركيب الأثاث ونضعه حيث تريد، ونرفع مخلفات التغليف.',
    },
    areas: {
      eyebrow: 'مناطق الخدمة',
      title: 'أينما كنت تنتقل في الإمارات',
      subtitle: 'رحلات نقل في اليوم نفسه أو اليوم التالي في جميع الإمارات السبع.',
      cardNote: 'تغليف ونقل',
      allUae: 'جميع الإمارات',
      allUaeNote: 'جميع إمارات ومدن الدولة — بما في ذلك الرويس والمنطقة الغربية.',
      cta: 'عرض جميع المناطق',
    },
    reviews: {
      eyebrow: 'تقييمات العملاء',
      title: 'ماذا يقول عملاؤنا',
      subtitle: 'كلمات من عمليات نقل حديثة.',
      placeholderBadge: 'تقييم تجريبي',
      note: 'التقييمات المعروضة تجريبية — وستُستبدل بآراء عملاء موثقة.',
      oneQuote: 'غلّفوا شقتنا الكاملة في صباح واحد ولم ينكسر كوب واحد. فريق منظم جداً.',
      oneName: 'عائشة م.',
      oneMeta: 'نقل شقة · جزيرة الريم، أبوظبي',
      twoQuote:
        'اتصلت الساعة 9 صباحاً وحصلت على عرض سعر قبل العاشرة، والشاحنة وصلت صباح اليوم التالي. سعر عادل ومن دون مفاجآت.',
      twoName: 'دانيال ر.',
      twoMeta: 'نقل استوديو · الخليج التجاري، دبي',
      threeQuote:
        'نقلوا مكتبنا خلال عطلة نهاية الأسبوع وكل شيء كان جاهزاً مساء الأحد. لم نفقد يوم عمل واحد.',
      threeName: 'فاطمة ك.',
      threeMeta: 'نقل مكتب · النهدة، الشارقة',
    },
    cta: {
      eyebrow: 'جاهزون عندما تكون جاهزاً',
      title: 'دعنا نساعدك على الانتقال',
      subtitle: 'أخبرنا من أين وإلى أين تنتقل — ونرسل لك عرض سعر مجانياً في اليوم نفسه.',
      phoneLabel: 'اتصل أو واتساب',
      callNow: 'اتصل الآن',
    },
  },

  common: {
    callNow: 'اتصل الآن',
    call: 'اتصال',
    whatsapp: 'واتساب',
    getQuote: 'احصل على عرض سعر مجاني',
    viewAll: 'عرض الكل',
    viewAllServices: 'عرض جميع الخدمات',
    allUae: 'نخدم جميع الإمارات',
    workingHours: 'يومياً · 7:00 صباحاً – 11:00 مساءً',
    language: 'اللغة',
    loading: 'جارٍ التحميل…',
    backHome: 'العودة للرئيسية',
    comingSoon: 'سيتم إضافة محتوى الصفحة قريباً',
  },

  topbar: {
    areas: 'أبوظبي · دبي · الشارقة · العين · رأس الخيمة · الفجيرة',
    hours: 'يومياً من 7 صباحاً حتى 11 مساءً',
  },

  aria: {
    mainNav: 'القائمة الرئيسية',
    openMenu: 'فتح القائمة',
    closeMenu: 'إغلاق القائمة',
    toggleLanguage: 'تغيير اللغة',
    homeLink: 'ديسكاونت موفرز أند باكرز — الرئيسية',
    whatsappChat: 'تواصل معنا على واتساب',
    callPhone: 'اتصل على 050 509 1592',
    skipToContent: 'الانتقال إلى المحتوى',
    breadcrumb: 'مسار التنقل',
  },

  footer: {
    about:
      'خدمات التغليف والنقل ونقل الأثاث والصيانة العامة في جميع أنحاء الإمارات. أسعار مناسبة، عناية بالتغليف، وفريق يصل في الموعد.',
    quickLinks: 'روابط سريعة',
    services: 'خدماتنا',
    areas: 'مناطق الخدمة',
    contact: 'تواصل معنا',
    rights: 'جميع الحقوق محفوظة.',
    hoursLabel: 'ساعات العمل',
    phoneLabel: 'الهاتف / واتساب',
    areasNote: '…وجميع إمارات الدولة الأخرى.',
    callUs: 'تحدث مع فريقنا',
  },

  services: {
    title: 'خدماتنا',
    packing: 'التغليف',
    shifting: 'النقل',
    handyman: 'الصيانة العامة',
    furnitureMoving: 'نقل الأثاث',
  },

  areas: {
    title: 'مناطق الخدمة',
    abuDhabi: 'أبوظبي',
    alAin: 'العين',
    dubai: 'دبي',
    sharjah: 'الشارقة',
    rasAlKhaimah: 'رأس الخيمة',
    fujairah: 'الفجيرة',
    ruwais: 'الرويس',
    allUae: 'جميع الإمارات',
  },

  pages: {
    services: {
      eyebrow: 'ما نقوم به',
      title: 'خدماتنا',
      subtitle: 'التغليف، النقل، الصيانة العامة ونقل الأثاث — من البداية إلى النهاية.',
    },
    serviceDetail: {
      eyebrow: 'خدمة',
      subtitle: 'سيتم إضافة تفاصيل هذه الخدمة قريباً.',
    },
    areas: {
      eyebrow: 'أين نعمل',
      title: 'مناطق الخدمة',
      subtitle: 'أبوظبي، العين، دبي، الشارقة، رأس الخيمة، الفجيرة، الرويس وجميع الإمارات.',
    },
    areaDetail: {
      eyebrow: 'منطقة',
      subtitle: 'سيتم إضافة تفاصيل التغطية لهذه المنطقة قريباً.',
    },
    about: {
      eyebrow: 'من نحن',
      title: 'من نحن',
      subtitle: 'فريق نقل في الإمارات يلتزم بالموعد، ويغلّف بإتقان، ويتقاضى سعراً عادلاً.',
    },
    contact: {
      eyebrow: 'تواصل معنا',
      title: 'اتصل بنا',
      subtitle: 'اتصل أو راسلنا على واتساب 050 509 1592 للحصول على عرض سعر مجاني — طوال أيام الأسبوع.',
    },
    notFound: {
      eyebrow: '404',
      title: 'الصفحة غير موجودة',
      subtitle: 'الصفحة التي تبحث عنها غير متوفرة. دعنا نساعدك في العودة.',
    },
  },

  placeholderNote: 'الصفحة جاهزة — وسيتم إضافة المحتوى في الخطوة التالية.',
}

export const translations = { en, ar }

export const LANG_STORAGE_KEY = 'dmp:lang'
