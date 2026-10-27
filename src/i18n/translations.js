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
    gallery: 'Gallery',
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
  },

  cta: {
    eyebrow: 'Ready when you are',
    title: 'Let us help you move',
    subtitle: 'Tell us where you are moving from and to — we will send a free quote the same day.',
    phoneLabel: 'Call or WhatsApp',
    callNow: 'Call Now',
  },

  servicesPage: {
    eyebrow: 'Our services',
    title: 'Services we provide',
    subtitle: 'Packing, shifting, handyman work and furniture moving. Tell us the address and the date, and we give you a price.',
    includedLabel: "What's included",
    requestButton: 'Request this service',
    requestMessage: 'Hello, I would like to request this service: {{service}}.',
    quickLinksLabel: 'Jump to',
  },

  servicesContent: {
    packing: {
      short: 'We bring the boxes, tape, wrap and labels, and pack every room before moving day.',
      included: [
        'Cartons, tape, bubble wrap and stretch film supplied',
        'Sofas, beds and wardrobes wrapped in blankets and film',
        'Kitchen, glass and fragile items packed separately',
        'Every box labelled with the room it belongs to',
        'Packing done the day before, or on the morning of the move',
      ],
    },
    shifting: {
      short: 'Home, office and single-item moves across the UAE, with the truck, crew and loading included.',
      included: [
        'Truck and crew sized to the move',
        'Loading, transport and unloading',
        'Floors, doors and lifts protected on the way out and in',
        'Same-day and next-day slots most weeks',
        'Packing materials taken away when we finish',
      ],
    },
    handyman: {
      short: 'Small repairs and fittings, usually before you move in or after you move out.',
      included: [
        'Furniture assembly and disassembly',
        'Shelves, mirrors and TV brackets fitted',
        'Curtains, doors and simple plumbing fixed',
        'Small painting touch-ups',
        'Most jobs finished in one visit',
      ],
    },
    furnitureMoving: {
      short: 'Beds, sofas, wardrobes and appliances moved without damage, with the right tools for stairs.',
      included: [
        'Sofas, beds, wardrobes and tables',
        'Fridges, washing machines and ovens',
        'Beds and wardrobes taken apart and rebuilt',
        'Straps, blankets and trolleys for stairs and lifts',
        'Placed in the room you choose at the new address',
      ],
    },
  },

  aboutPage: {
    eyebrow: 'About us',
    title: 'About Discount Movers & Packers',
    subtitle: 'A UAE moving crew that packs, moves and sets up homes and offices.',
    storyTitle: 'How we started',
    storyOne:
      'We started by moving furniture for families in Abu Dhabi and Sharjah, with one truck and two people. Most of our work still comes from neighbours and friends of past customers.',
    storyTwo:
      'Today we run our own trucks and a full-time crew, and we take moves across the UAE — studios, villas and offices. The same person takes your first call and checks the job before we leave.',
    crewTitle: 'The crew',
    crewSubtitle: 'The same team packs, loads and sets up. No day labour hired on the morning of your move.',
    crew: [
      ['Packers', 'Boxes, wrapping and labels handled by the crew who load the truck.'],
      ['Team leader', 'One person runs the job and walks through the place with you at the end.'],
      ['Drivers', 'Drivers who know the buildings, loading bays and timing rules in each emirate.'],
      ['Handyman', 'Fits beds, shelves and curtains once your furniture is in place.'],
    ],
    valuesTitle: 'How we work',
    valuesSubtitle: 'Five rules we do not bend.',
    values: [
      ['Clear prices', 'The quote we give is the price you pay.'],
      ['Careful handling', 'Blankets and wrap on everything that can scratch.'],
      ['On time', 'We agree a time window and call if anything changes.'],
      ['Clean finish', 'Packing materials leave with us, not with you.'],
      ['Straight answers', 'If a job needs more people or more time, we say so before it starts.'],
    ],
  },

  areasPage: {
    eyebrow: 'Areas we serve',
    title: 'Areas we serve',
    subtitle: 'We work in all seven emirates, and move between any two of them. Same-day and next-day slots are usually available.',
    withinLabel: 'Within the emirate',
    betweenLabel: 'Between emirates',
    localLabel: 'We often work in',
    quoteLink: 'Ask for a price in {{area}}',
    quoteMessage: 'Hello, I need a price for a move in {{area}}.',
    note: 'Not on the list? Ruwais, Liwa, Dibba, Hatta and the smaller towns are covered too — ask us.',
    within: {
      abuDhabi:
        'Apartments and villas on the island and the mainland — Al Reem, Khalifa City, Mussafah, Al Shamkha.',
      alAin: 'Villas and apartments in Al Jimi, Al Muwaiji, Zakher, Falaj Hazza and Al Hili.',
      dubai: 'Studios to villas — Marina, Business Bay, JLT, Deira, Bur Dubai, Silicon Oasis.',
      sharjah: 'Al Nahda, Al Majaz, Muwaileh, Al Qasimia and University City.',
      rasAlKhaimah: 'Al Hamra, Al Nakheel, Khuzam, Julphar and Mina Al Arab.',
      fujairah: 'Fujairah City, Dibba, Kalba and Mirbah.',
      ruwais: 'Ruwais city, the industrial area and Ghayathi.',
    },
    between: {
      abuDhabi: 'Daily to Dubai and Sharjah. Al Ain and Ruwais the same day or next.',
      alAin: 'Daily to Abu Dhabi and Dubai. Other emirates by arrangement.',
      dubai: 'Daily to Abu Dhabi and Sharjah. Al Ain and Ras Al Khaimah on request.',
      sharjah: 'Daily to Dubai. Abu Dhabi, Ajman and Ras Al Khaimah the same day or next.',
      rasAlKhaimah: 'Daily to Dubai and Sharjah. Abu Dhabi the next day.',
      fujairah: 'Daily to Dubai and Sharjah. Abu Dhabi the next day.',
      ruwais: 'To Abu Dhabi city twice daily. Other emirates by arrangement.',
    },
    highlights: {
      abuDhabi: 'Al Reem · Khalifa City · Mussafah',
      alAin: 'Al Jimi · Zakher · Al Hili',
      dubai: 'Marina · Business Bay · Deira',
      sharjah: 'Al Nahda · Al Majaz · Muwaileh',
      rasAlKhaimah: 'Al Hamra · Al Nakheel · Mina Al Arab',
      fujairah: 'Fujairah City · Dibba · Kalba',
      ruwais: 'Ruwais · Industrial area · Ghayathi',
    },
  },

  galleryPage: {
    eyebrow: 'Gallery',
    title: 'Photos from recent moves',
    subtitle: 'Packing, loading, furniture and finished rooms.',
    placeholderNote: 'Placeholder images — swap these for real photos from your moves before launch.',
    openPhoto: 'Open photo',
    closeLightbox: 'Close',
    previous: 'Previous photo',
    next: 'Next photo',
    counter: '{{current}} of {{total}}',
    captionPrefix: 'Photo',
    captions: [
      'Packing a kitchen',
      'Wrapped furniture ready to load',
      'Loading the truck',
      'Office move in Dubai',
      'Bedroom rebuilt at the new address',
      'Wardrobe taken apart and labelled',
      'Boxes stacked and marked by room',
      'Fragile items packed separately',
      'Handyman fitting shelves',
    ],
  },

  contactPage: {
    eyebrow: 'Contact',
    title: 'Contact us',
    subtitle: 'Call, message or email. We answer from 7 AM to 11 PM, every day.',
    phoneLabel: 'Phone',
    phoneNote: 'Fastest way to get a price. Ask for the moving team.',
    whatsappLabel: 'WhatsApp',
    whatsappNote: 'Send photos of your furniture and the address for a faster quote.',
    whatsappCta: 'Open WhatsApp',
    whatsappMessage: 'Hello, I would like a price for a move. Here are the details:',
    emailLabel: 'Email',
    emailValue: 'hello@discountmovers.example',
    emailNote: 'Placeholder address — replace with your company email.',
    hoursLabel: 'Working hours',
    hoursValue: 'Daily, 7:00 AM – 11:00 PM',
    hoursNote: 'Placeholder for now — adjust to your real hours, including Fridays and public holidays.',
    mapLabel: 'Where we are',
    mapPlaceholder: 'Map placeholder. Paste the Google Maps embed here when the office address is confirmed.',
    mapCta: 'Open in Google Maps',
    placeholder: 'Placeholder',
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
    gallery: 'الصور',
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
  },

  cta: {
    eyebrow: 'جاهزون عندما تكون جاهزاً',
    title: 'دعنا نساعدك على الانتقال',
    subtitle: 'أخبرنا من أين وإلى أين تنتقل — ونرسل لك عرض سعر مجانياً في اليوم نفسه.',
    phoneLabel: 'اتصل أو واتساب',
    callNow: 'اتصل الآن',
  },

  servicesPage: {
    eyebrow: 'خدماتنا',
    title: 'الخدمات التي نقدمها',
    subtitle: 'تغليف ونقل وصيانة عامة ونقل أثاث. أخبرنا بالعنوان والتاريخ ونعطيك السعر.',
    includedLabel: 'ما تشمله الخدمة',
    requestButton: 'اطلب هذه الخدمة',
    requestMessage: 'مرحباً، أرغب في طلب هذه الخدمة: {{service}}.',
    quickLinksLabel: 'انتقل إلى',
  },

  servicesContent: {
    packing: {
      short: 'نجلب الصناديق واللاصق والتغليف والبطاقات، ونغلّف كل غرفة قبل يوم النقل.',
      included: [
        'توفير الكراتين واللاصق والبلاستيك الفقاعي وشرائح التغليف',
        'تغليف الكنب والأسرّة والخزائن بالبطانيات والشرائح',
        'تغليف المطبخ والزجاج والقطع القابلة للكسر بشكل منفصل',
        'بطاقة على كل صندوق باسم الغرفة التي يعود إليها',
        'التغليف في اليوم السابق أو في صباح يوم النقل',
      ],
    },
    shifting: {
      short: 'نقل منازل ومكاتب وقطع مفردة في جميع أنحاء الإمارات، مع الشاحنة والفريق والتحميل.',
      included: [
        'شاحنة وفريق بحجم يناسب حجم النقل',
        'التحميل والنقل والتنزيل',
        'حماية الأرضيات والأبواب والمصاعد عند الخروج والدخول',
        'مواعيد في اليوم نفسه أو اليوم التالي في معظم الأسابيع',
        'رفع مواد التغليف بعد الانتهاء',
      ],
    },
    handyman: {
      short: 'إصلاحات وتركيب صغير، عادةً قبل الانتقال إلى المنزل أو بعد مغادرته.',
      included: [
        'تركيب وفك الأثاث',
        'تركيب الرفوف والمرايا وحاملات الشاشات',
        'تركيب الستائر والأبواب وإصلاحات سباكة بسيطة',
        'لمسات دهان بسيطة',
        'معظم الأعمال تُنجز في زيارة واحدة',
      ],
    },
    furnitureMoving: {
      short: 'نقل الأسرّة والكنب والخزائن والأجهزة بدون تلف، مع الأدوات المناسبة للسلالم.',
      included: [
        'الكنب والأسرّة والخزائن والطاولات',
        'الثلاجات والغسالات والأفران',
        'فك الأسرّة والخزائن وإعادة تركيبها',
        'أحزمة وبطانيات وعربات للسلالم والمصاعد',
        'التركيب في الغرفة التي تختارها في العنوان الجديد',
      ],
    },
  },

  aboutPage: {
    eyebrow: 'من نحن',
    title: 'عن ديسكاونت موفرز أند باكرز',
    subtitle: 'فريق نقل في الإمارات يغلّف وينقل ويرتّب المنازل والمكاتب.',
    storyTitle: 'كيف بدأنا',
    storyOne:
      'بدأنا بنقل الأثاث للعائلات في أبوظبي والشارقة، بشاحنة واحدة وشخصين. ومعظم أعمالنا ما زالت تأتي من جيران وأصدقاء عملاء سابقين.',
    storyTwo:
      'اليوم لدينا شاحناتنا وفريق بدوام كامل، وننقل في جميع أنحاء الإمارات — استوديوهات وفلل ومكاتب. والشخص نفسه يستقبل اتصالك ويفحص العمل قبل أن نغادر.',
    crewTitle: 'الفريق',
    crewSubtitle: 'الفريق نفسه يغلّف ويحمّل ويرتّب. لا عمّال يُستأجرون في صباح يوم النقل.',
    crew: [
      ['المغلّفون', 'الصناديق والتغليف والبطاقات يقوم بها الفريق الذي يحمّل الشاحنة.'],
      ['مسؤول الفريق', 'شخص واحد يدير العمل ويمر معك على المكان في النهاية.'],
      ['السائقون', 'سائقون يعرفون المباني ومناطق التحميل وقواعد الأوقات في كل إمارة.'],
      ['الفني', 'يركّب الأسرّة والرفوف والستائر بعد وصول الأثاث.'],
    ],
    valuesTitle: 'كيف نعمل',
    valuesSubtitle: 'خمس قواعد لا نتنازل عنها.',
    values: [
      ['أسعار واضحة', 'عرض السعر الذي نعطيه هو السعر الذي تدفعه.'],
      ['عناية بالتغليف', 'بطانيات وتغليف لكل ما يمكن أن يتعرّض للخدش.'],
      ['الالتزام بالوقت', 'نتفق على وقت محدد ونتصل إذا تغيّر أي شيء.'],
      ['نهاية نظيفة', 'مواد التغليف تخرج معنا، لا تبقى معك.'],
      ['إجابات صريحة', 'إذا احتاج العمل أشخاصاً أو وقتاً أكثر، نقول ذلك قبل البدء.'],
    ],
  },

  areasPage: {
    eyebrow: 'مناطق الخدمة',
    title: 'مناطق الخدمة',
    subtitle: 'نعمل في الإمارات السبع جميعها، وننقل بين أي إمارتين. غالباً تتوفر مواعيد في اليوم نفسه أو اليوم التالي.',
    withinLabel: 'داخل الإمارة',
    betweenLabel: 'بين الإمارات',
    localLabel: 'نعمل كثيراً في',
    quoteLink: 'اطلب سعراً في {{area}}',
    quoteMessage: 'مرحباً، أحتاج إلى سعر لنقل في {{area}}.',
    note: 'غير موجود في القائمة؟ الرويس وليوا ودبا وحتا والمدن الأصغر مشمولة أيضاً — اسألنا.',
    within: {
      abuDhabi: 'شقق وفلل في الجزيرة والبر الرئيسي — الريم، مدينة خليفة، مصفح، الشامخة.',
      alAin: 'فلل وشقق في الجيمي والمويجعي وزاخر وفلج هزاع والهيلي.',
      dubai: 'من الاستوديوهات إلى الفلل — المارينا، الخليج التجاري، أبراج بحيرات جميرا، ديرة، بر دبي، واحة السيليكون.',
      sharjah: 'النهدة، المجاز، المويّلح، القاسمية، المدينة الجامعية.',
      rasAlKhaimah: 'الحمرا، النخيل، خزام، الجلفار، ميناء العرب.',
      fujairah: 'مدينة الفجيرة، دبا، كلباء، مربح.',
      ruwais: 'مدينة الرويس، المنطقة الصناعية، غياثي.',
    },
    between: {
      abuDhabi: 'يومياً إلى دبي والشارقة. وإلى العين والرويس في اليوم نفسه أو التالي.',
      alAin: 'يومياً إلى أبوظبي ودبي. وإلى بقية الإمارات بالاتفاق.',
      dubai: 'يومياً إلى أبوظبي والشارقة. وإلى العين ورأس الخيمة عند الطلب.',
      sharjah: 'يومياً إلى دبي. وإلى أبوظبي وعجمان ورأس الخيمة في اليوم نفسه أو التالي.',
      rasAlKhaimah: 'يومياً إلى دبي والشارقة. وإلى أبوظبي في اليوم التالي.',
      fujairah: 'يومياً إلى دبي والشارقة. وإلى أبوظبي في اليوم التالي.',
      ruwais: 'إلى مدينة أبوظبي مرتين يومياً. وإلى بقية الإمارات بالاتفاق.',
    },
    highlights: {
      abuDhabi: 'الريم · مدينة خليفة · مصفح',
      alAin: 'الجيمي · زاخر · الهيلي',
      dubai: 'المارينا · الخليج التجاري · ديرة',
      sharjah: 'النهدة · المجاز · المويّلح',
      rasAlKhaimah: 'الحمرا · النخيل · ميناء العرب',
      fujairah: 'مدينة الفجيرة · دبا · كلباء',
      ruwais: 'الرويس · المنطقة الصناعية · غياثي',
    },
  },

  galleryPage: {
    eyebrow: 'الصور',
    title: 'صور من عمليات نقل حديثة',
    subtitle: 'تغليف وتحميل وأثاث وغرف جاهزة.',
    placeholderNote: 'الصور الحالية تجريبية — استبدلها بصور حقيقية من عمليات النقل قبل الإطلاق.',
    openPhoto: 'فتح الصورة',
    closeLightbox: 'إغلاق',
    previous: 'الصورة السابقة',
    next: 'الصورة التالية',
    counter: '{{current}} من {{total}}',
    captionPrefix: 'صورة',
    captions: [
      'تغليف مطبخ',
      'أثاث مغلّف جاهز للتحميل',
      'التحميل على الشاحنة',
      'نقل مكتب في دبي',
      'تجهيز غرفة النوم في العنوان الجديد',
      'فك خزانة وترقيمها',
      'صناديق مرتّبة ومكتوب عليها اسم الغرفة',
      'تغليف القطع القابلة للكسر بشكل منفصل',
      'تركيب رفوف',
    ],
  },

  contactPage: {
    eyebrow: 'اتصل بنا',
    title: 'اتصل بنا',
    subtitle: 'اتصل أو راسلنا أو أرسل بريداً. نرد من 7 صباحاً حتى 11 مساءً كل يوم.',
    phoneLabel: 'الهاتف',
    phoneNote: 'أسرع طريقة للحصول على سعر. اطلب فريق النقل.',
    whatsappLabel: 'واتساب',
    whatsappNote: 'أرسل صور الأثاث والعنوان للحصول على عرض سعر أسرع.',
    whatsappCta: 'افتح واتساب',
    whatsappMessage: 'مرحباً، أرغب في سعر لعملية نقل. هذه التفاصيل:',
    emailLabel: 'البريد الإلكتروني',
    emailValue: 'hello@discountmovers.example',
    emailNote: 'عنوان تجريبي — استبدله ببريد الشركة.',
    hoursLabel: 'ساعات العمل',
    hoursValue: 'يومياً، 7:00 صباحاً – 11:00 مساءً',
    hoursNote: 'قيمة تجريبية — عدّلها حسب ساعات العمل الحقيقية، بما في ذلك الجمعة والعطل الرسمية.',
    mapLabel: 'موقعنا',
    mapPlaceholder: 'مكان الخريطة. ألصق كود خرائط جوجل هنا بعد تأكيد عنوان المكتب.',
    mapCta: 'افتح في خرائط جوجل',
    placeholder: 'تجريبي',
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
