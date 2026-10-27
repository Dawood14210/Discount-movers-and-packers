/**
 * Page metadata (title, description, keywords) for every route, in English and
 * Arabic. Consumed by `usePageMeta`, which also keeps the Open Graph and Twitter
 * tags in sync.
 *
 * TODO before launch: replace SITE_URL with the real domain.
 */
export const SITE_URL = 'https://www.discountmoversandpackers.ae'
export const OG_IMAGE_PATH = '/og-image.png'
export const OG_IMAGE = `${SITE_URL}${OG_IMAGE_PATH}`

const en = {
  home: {
    path: '/',
    title: 'Movers and Packers in UAE | Discount Movers & Packers',
    description:
      'Movers and packers for Dubai, Abu Dhabi and all UAE. Packing, house moving, furniture shifting Abu Dhabi and handyman work. Call 050 509 1592 for a free quote.',
    keywords:
      'movers and packers Dubai, furniture shifting Abu Dhabi, house moving UAE, packers and movers Sharjah, movers Al Ain, villa shifting Dubai',
  },
  services: {
    path: '/services',
    title: 'Moving and Packing Services in the UAE | Packing, Shifting, Handyman',
    description:
      'Packing, house shifting, furniture moving and handyman services across the UAE. See what each service includes and request it on WhatsApp.',
    keywords:
      'packing services UAE, house shifting Dubai, movers and packers Dubai, furniture shifting Abu Dhabi, handyman services UAE',
  },
  'service:packing': {
    path: '/services/packing',
    title: 'Packing Services in Dubai & Abu Dhabi | Discount Movers & Packers',
    description:
      'Professional packing with cartons, bubble wrap and labels for every room. Kitchen, glass and furniture packed by our own crew across the UAE.',
    keywords: 'packing services Dubai, house packing Abu Dhabi, movers and packers Dubai, packing materials UAE',
  },
  'service:shifting': {
    path: '/services/shifting',
    title: 'House Shifting in the UAE | Movers and Packers Dubai & Abu Dhabi',
    description:
      'House and office shifting across the UAE with truck, crew, loading and unloading included. Same-day and next-day slots most weeks.',
    keywords:
      'house moving UAE, house shifting Dubai, movers and packers Abu Dhabi, office moving Sharjah, shifting services UAE',
  },
  'service:handyman': {
    path: '/services/handyman',
    title: 'Handyman Services in the UAE | Furniture Assembly & Fixing',
    description:
      'Furniture assembly, shelves, curtains, TV brackets and small repairs before or after your move. Most jobs finished in one visit.',
    keywords: 'handyman services UAE, furniture assembly Dubai, handyman Abu Dhabi, TV mounting Dubai',
  },
  'service:furniture-moving': {
    path: '/services/furniture-moving',
    title: 'Furniture Moving in Dubai & Abu Dhabi | Sofa, Bed & Wardrobe Movers',
    description:
      'Sofas, beds, wardrobes and appliances moved without damage. Furniture taken apart, moved and rebuilt, with straps and blankets for stairs.',
    keywords:
      'furniture shifting Abu Dhabi, furniture moving Dubai, sofa movers Dubai, bed movers UAE, wardrobe moving',
  },
  areas: {
    path: '/areas',
    title: 'Areas We Serve | Movers in Dubai, Abu Dhabi & All UAE',
    description:
      'Movers and packers in Abu Dhabi, Al Ain, Dubai, Sharjah, Ras Al Khaimah, Fujairah, Ruwais and every emirate. Moves within and between emirates.',
    keywords:
      'movers and packers Dubai, movers Abu Dhabi, movers Sharjah, movers Al Ain, house moving UAE, movers Ruwais',
  },
  'area:abu-dhabi': {
    path: '/areas/abu-dhabi',
    title: 'Movers and Packers in Abu Dhabi | Furniture Shifting Abu Dhabi',
    description:
      'House and office moves in Abu Dhabi — Al Reem, Khalifa City, Mussafah, Al Shamkha — and furniture shifting Abu Dhabi to Dubai and Sharjah.',
    keywords: 'movers and packers Abu Dhabi, furniture shifting Abu Dhabi, house moving Abu Dhabi, movers Al Reem',
  },
  'area:al-ain': {
    path: '/areas/al-ain',
    title: 'Movers and Packers in Al Ain | House Moving Al Ain',
    description:
      'Moving services in Al Ain — Al Jimi, Al Muwaiji, Zakher, Falaj Hazza and Al Hili — with daily moves to Abu Dhabi and Dubai.',
    keywords: 'movers and packers Al Ain, house moving Al Ain, furniture shifting Al Ain',
  },
  'area:dubai': {
    path: '/areas/dubai',
    title: 'Movers and Packers in Dubai | House Moving Dubai',
    description:
      'Movers and packers in Dubai — Marina, Business Bay, JLT, Deira, Bur Dubai and Silicon Oasis. Studios, villas and offices, daily moves to Abu Dhabi.',
    keywords: 'movers and packers Dubai, house moving Dubai, furniture moving Dubai, movers Business Bay',
  },
  'area:sharjah': {
    path: '/areas/sharjah',
    title: 'Movers and Packers in Sharjah | House Moving Sharjah',
    description:
      'Movers in Sharjah — Al Nahda, Al Majaz, Muwaileh, Al Qasimia and University City — with daily moves to Dubai and Abu Dhabi.',
    keywords: 'movers and packers Sharjah, house moving Sharjah, furniture shifting Sharjah',
  },
  'area:ras-al-khaimah': {
    path: '/areas/ras-al-khaimah',
    title: 'Movers and Packers in Ras Al Khaimah | House Moving RAK',
    description:
      'Moving services in Ras Al Khaimah — Al Hamra, Al Nakheel, Khuzam, Julphar and Mina Al Arab — plus daily moves to Dubai and Sharjah.',
    keywords: 'movers and packers Ras Al Khaimah, house moving RAK, movers Al Hamra',
  },
  'area:fujairah': {
    path: '/areas/fujairah',
    title: 'Movers and Packers in Fujairah | House Moving Fujairah',
    description:
      'Movers in Fujairah City, Dibba, Kalba and Mirbah, with daily moves to Dubai and Sharjah and next-day service to Abu Dhabi.',
    keywords: 'movers and packers Fujairah, house moving Fujairah, movers Dibba',
  },
  'area:ruwais': {
    path: '/areas/ruwais',
    title: 'Movers and Packers in Ruwais | Western Region Moves',
    description:
      'Movers in Ruwais, the industrial area and Ghayathi, with twice-daily service to Abu Dhabi city and moves to any other emirate.',
    keywords: 'movers and packers Ruwais, house moving Ruwais, movers Western Region UAE',
  },
  about: {
    path: '/about',
    title: 'About Discount Movers & Packers | UAE Moving Company',
    description:
      'A UAE moving crew that packs, moves and sets up homes and offices. Our own trucks, a full-time team and clear prices — call 050 509 1592.',
    keywords: 'UAE moving company, movers and packers Dubai, about discount movers, moving crew UAE',
  },
  gallery: {
    path: '/gallery',
    title: 'Gallery | Photos of Our Moves in the UAE',
    description:
      'Photos of packing, loading, furniture moving and finished rooms from moves in Dubai, Abu Dhabi and Sharjah.',
    keywords: 'movers gallery Dubai, packing photos UAE, furniture moving photos',
  },
  contact: {
    path: '/contact',
    title: 'Contact Discount Movers & Packers | Call 050 509 1592',
    description:
      'Call or WhatsApp 050 509 1592 for moving and packing in the UAE. Open daily 7 AM to 11 PM. Email and office map details.',
    keywords: 'contact movers Dubai, movers phone number UAE, movers and packers contact',
  },
  quote: {
    path: '/quote',
    title: 'Get a Free Moving Quote in the UAE | Discount Movers & Packers',
    description:
      'Send your move details and get a free quote on WhatsApp. Name, service, moving from and to, date and property size — usually answered in 30 minutes.',
    keywords:
      'free moving quote UAE, movers quote Dubai, house moving quote Abu Dhabi, furniture shifting quote',
  },
  notFound: {
    path: '/404',
    title: 'Page not found | Discount Movers & Packers',
    description: 'The page you were looking for has moved. Go back to the home page or call 050 509 1592.',
    keywords: 'page not found, movers and packers UAE',
    noindex: true,
  },
}

const ar = {
  home: {
    path: '/',
    title: 'شركة نقل وتغليف في الإمارات | ديسكاونت موفرز أند باكرز',
    description:
      'خدمات نقل وتغليف في دبي وأبوظبي وجميع الإمارات: تغليف، نقل منازل، نقل أثاث أبوظبي وصيانة عامة. اتصل على 050 509 1592 لعرض سعر مجاني.',
    keywords: 'شركة نقل وتغليف دبي، نقل أثاث أبوظبي، نقل منازل الإمارات، نقل وتغليف الشارقة، نقل العين',
  },
  services: {
    path: '/services',
    title: 'خدمات النقل والتغليف في الإمارات | تغليف، نقل، صيانة',
    description:
      'تغليف ونقل منازل ونقل أثاث وصيانة عامة في جميع أنحاء الإمارات. تعرّف على ما تشمله كل خدمة واطلبها عبر واتساب.',
    keywords: 'خدمات تغليف الإمارات، نقل منازل دبي، نقل وتغليف أبوظبي، صيانة عامة الإمارات',
  },
  'service:packing': {
    path: '/services/packing',
    title: 'خدمات التغليف في دبي وأبوظبي | ديسكاونت موفرز أند باكرز',
    description:
      'تغليف احترافي بالكراتين والبلاستيك الفقاعي وبطاقات لكل غرفة. تغليف المطبخ والزجاج والأثاث من فريقنا في جميع الإمارات.',
    keywords: 'تغليف أثاث دبي، تغليف منازل أبوظبي، شركة تغليف الإمارات',
  },
  'service:shifting': {
    path: '/services/shifting',
    title: 'نقل منازل ومكاتب في الإمارات | نقل وتغليف دبي وأبوظبي',
    description:
      'نقل منازل ومكاتب في جميع أنحاء الإمارات مع الشاحنة والفريق والتحميل والتنزيل. مواعيد في اليوم نفسه أو اليوم التالي.',
    keywords: 'نقل منازل الإمارات، نقل أثاث دبي، نقل وتغليف أبوظبي، نقل مكاتب الشارقة',
  },
  'service:handyman': {
    path: '/services/handyman',
    title: 'خدمات الصيانة العامة في الإمارات | تركيب وفك الأثاث',
    description:
      'تركيب الأثاث والرفوف والستائر وحاملات الشاشات وإصلاحات صغيرة قبل الانتقال أو بعده. معظم الأعمال في زيارة واحدة.',
    keywords: 'صيانة عامة الإمارات، تركيب أثاث دبي، فني صيانة أبوظبي',
  },
  'service:furniture-moving': {
    path: '/services/furniture-moving',
    title: 'نقل أثاث في دبي وأبوظبي | نقل كنب وأسرّة وخزائن',
    description:
      'نقل الكنب والأسرّة والخزائن والأجهزة بدون تلف. فك الأثاث ونقله وإعادة تركيبه، مع أحزمة وبطانيات للسلالم.',
    keywords: 'نقل أثاث أبوظبي، نقل أثاث دبي، نقل كنب دبي، نقل غرف نوم الإمارات',
  },
  areas: {
    path: '/areas',
    title: 'مناطق الخدمة | نقل وتغليف في دبي وأبوظبي وجميع الإمارات',
    description:
      'نقل وتغليف في أبوظبي والعين ودبي والشارقة ورأس الخيمة والفجيرة والرويس وجميع الإمارات. نقل داخل الإمارة وبين الإمارات.',
    keywords: 'نقل وتغليف دبي، نقل أبوظبي، نقل الشارقة، نقل العين، نقل منازل الإمارات، نقل الرويس',
  },
  'area:abu-dhabi': {
    path: '/areas/abu-dhabi',
    title: 'نقل وتغليف في أبوظبي | نقل أثاث أبوظبي',
    description:
      'نقل منازل ومكاتب في أبوظبي — الريم، مدينة خليفة، مصفح، الشامخة — ونقل أثاث من أبوظبي إلى دبي والشارقة.',
    keywords: 'نقل وتغليف أبوظبي، نقل أثاث أبوظبي، نقل منازل أبوظبي، نقل الريم',
  },
  'area:al-ain': {
    path: '/areas/al-ain',
    title: 'نقل وتغليف في العين | نقل منازل العين',
    description:
      'خدمات نقل في العين — الجيمي، المويجعي، زاخر، فلج هزاع، الهيلي — مع رحلات يومية إلى أبوظبي ودبي.',
    keywords: 'نقل وتغليف العين، نقل منازل العين، نقل أثاث العين',
  },
  'area:dubai': {
    path: '/areas/dubai',
    title: 'نقل وتغليف في دبي | نقل منازل دبي',
    description:
      'نقل وتغليف في دبي — المارينا، الخليج التجاري، أبراج بحيرات جميرا، ديرة، بر دبي، واحة السيليكون — استوديوهات وفلل ومكاتب.',
    keywords: 'نقل وتغليف دبي، نقل منازل دبي، نقل أثاث دبي، نقل الخليج التجاري',
  },
  'area:sharjah': {
    path: '/areas/sharjah',
    title: 'نقل وتغليف في الشارقة | نقل منازل الشارقة',
    description:
      'نقل في الشارقة — النهدة، المجاز، المويّلح، القاسمية، المدينة الجامعية — مع رحلات يومية إلى دبي وأبوظبي.',
    keywords: 'نقل وتغليف الشارقة، نقل منازل الشارقة، نقل أثاث الشارقة',
  },
  'area:ras-al-khaimah': {
    path: '/areas/ras-al-khaimah',
    title: 'نقل وتغليف في رأس الخيمة | نقل منازل رأس الخيمة',
    description:
      'خدمات نقل في رأس الخيمة — الحمرا، النخيل، خزام، الجلفار، ميناء العرب — مع رحلات يومية إلى دبي والشارقة.',
    keywords: 'نقل وتغليف رأس الخيمة، نقل منازل رأس الخيمة، نقل الحمرا',
  },
  'area:fujairah': {
    path: '/areas/fujairah',
    title: 'نقل وتغليف في الفجيرة | نقل منازل الفجيرة',
    description:
      'نقل في مدينة الفجيرة ودبا وكلباء ومربح، مع رحلات يومية إلى دبي والشارقة وخدمة إلى أبوظبي في اليوم التالي.',
    keywords: 'نقل وتغليف الفجيرة، نقل منازل الفجيرة، نقل دبا',
  },
  'area:ruwais': {
    path: '/areas/ruwais',
    title: 'نقل وتغليف في الرويس | نقل المنطقة الغربية',
    description:
      'نقل في الرويس والمنطقة الصناعية وغياثي، مع خدمة مرتين يومياً إلى مدينة أبوظبي ونقل إلى أي إمارة أخرى.',
    keywords: 'نقل وتغليف الرويس، نقل منازل الرويس، نقل المنطقة الغربية',
  },
  about: {
    path: '/about',
    title: 'عن ديسكاونت موفرز أند باكرز | شركة نقل في الإمارات',
    description:
      'فريق نقل في الإمارات يغلّف وينقل ويرتّب المنازل والمكاتب. شاحناتنا وفريق بدوام كامل وأسعار واضحة — اتصل على 050 509 1592.',
    keywords: 'شركة نقل الإمارات، نقل وتغليف دبي، عن الشركة، فريق نقل الإمارات',
  },
  gallery: {
    path: '/gallery',
    title: 'الصور | صور من عمليات النقل في الإمارات',
    description: 'صور تغليف وتحميل ونقل أثاث وغرف جاهزة من عمليات نقل في دبي وأبوظبي والشارقة.',
    keywords: 'صور نقل وتغليف دبي، صور تغليف الإمارات، صور نقل أثاث',
  },
  contact: {
    path: '/contact',
    title: 'اتصل بديسكاونت موفرز أند باكرز | 050 509 1592',
    description:
      'اتصل أو راسلنا على واتساب 050 509 1592 لخدمات النقل والتغليف في الإمارات. نعمل يومياً من 7 صباحاً حتى 11 مساءً.',
    keywords: 'تواصل مع شركة نقل دبي، رقم نقل وتغليف الإمارات',
  },
  quote: {
    path: '/quote',
    title: 'احصل على عرض سعر مجاني للنقل في الإمارات | ديسكاونت موفرز',
    description:
      'أرسل تفاصيل انتقالك واحصل على عرض سعر مجاني على واتساب: الاسم، الخدمة، من وإلى، التاريخ وحجم العقار — نرد عادةً خلال 30 دقيقة.',
    keywords: 'عرض سعر نقل الإمارات، سعر نقل منازل دبي، عرض سعر نقل أثاث أبوظبي',
  },
  notFound: {
    path: '/404',
    title: 'الصفحة غير موجودة | ديسكاونت موفرز أند باكرز',
    description: 'الصفحة التي تبحث عنها غير متوفرة. عد إلى الصفحة الرئيسية أو اتصل على 050 509 1592.',
    keywords: 'الصفحة غير موجودة، نقل وتغليف الإمارات',
    noindex: true,
  },
}

export const PAGE_META = { en, ar }

/**
 * Look up metadata for a page key in the requested language.
 * Falls back to English, then to the home page entry.
 */
export function getPageMeta(key, lang = 'en') {
  const table = PAGE_META[lang] ?? PAGE_META.en
  const entry = table[key] ?? PAGE_META.en[key] ?? PAGE_META.en.home
  return { ...entry, key, lang, canonical: `${SITE_URL}${entry.path === '/' ? '' : entry.path}` }
}

/** Absolute URL for the Open Graph image. */
export function ogImageUrl() {
  return OG_IMAGE
}
