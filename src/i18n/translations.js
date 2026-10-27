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
    home: {
      eyebrow: 'Discount Movers & Packers',
      title: 'We help you move',
      subtitle:
        'Packing, shifting, furniture moving and handyman services across the UAE — at a price that makes sense.',
    },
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
    home: {
      eyebrow: 'ديسكاونت موفرز أند باكرز',
      title: 'نساعدك على الانتقال',
      subtitle:
        'تغليف ونقل وأثاث وصيانة عامة في جميع أنحاء الإمارات — بسعر مناسب ومن دون عناء.',
    },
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
