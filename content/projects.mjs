// The portfolio — 20 projects, from the client's approved copy deck and the
// client's own revisions to it.
//
// One file feeds both outputs: the website's work pages and the printed
// profile. Two rules from the client's feedback are built into the data
// rather than left to the templates:
//
//   • No project carries a year or a location field. A project is not tied to
//     a date or a place; where an edition name includes one ("Global Health
//     Exhibition 2024") it is part of the name, not metadata. Two titles the
//     copy deck gave as client + city ("Sinclair — Riyadh", "TRAX — Riyadh
//     Exhibition") are titled by what was delivered instead.
//   • Every figure uses Western digits, in Arabic as well as English.
//
// `image: null` means no photograph has been supplied yet. Both outputs
// render a branded panel in its place, so a missing photo never reads as a
// broken layout; dropping a JPEG into assets/img and naming it here is the
// whole fix.
//
// `profile` is read by the printed profile only: the photographs a page shows
// and how they are arranged (profile/v7-transform.js names the layouts), an
// extra page of photographs (`gallery`), and — on a part that has its own page —
// the logo of that edition, the event's logo and the trophy. The website keeps
// using `image`.
//
// `client` is the roster name in content/clients.mjs, so the clients page can
// link each name to its work. It is null where the copy deck does not name a
// contracting client.

export const categories = [
  {
    id: 'exhibitions',
    title: { ar: 'المعارض والأجنحة', en: 'Exhibitions & Pavilions' },
    note: {
      ar: 'ثلاثة من هذه الأجنحة نُفِّذت في معرض الصحة العالمي — لثلاث جهات مختلفة.',
      en: 'Three of these stands were delivered at the Global Health Exhibition — for three different clients.',
    },
  },
  {
    id: 'conferences',
    title: { ar: 'المؤتمرات والاجتماعات', en: 'Conferences & Meetings' },
  },
  {
    id: 'ceremonies',
    title: { ar: 'الاحتفالات وفعاليات الشركات', en: 'Ceremonies & Corporate Events' },
  },
]

export const projects = [
  {
    slug: 'moh-nonprofit-pavilion',
    image: 'moh-nonprofit',
    profile: { photos: ['moh-a'], layout: 'wide' },
    category: 'exhibitions',
    client: "وزارة الصحة",
    title: {
      ar: "وزارة الصحة — جناح القطاع الصحي غير الربحي، معرض الصحة العالمي 2024",
      en: "Ministry of Health — Non-Profit Healthcare Pavilion, Global Health Exhibition 2024",
    },
    text: {
      ar: "شاركت وزارة الصحة في معرض الصحة العالمي 2024 بالرياض بجناح القطاع الصحي غير الربحي، الذي أبرز المبادرات الصحية الهادفة لتعزيز الاستدامة. صمّمنا الجناح ونفّذناه، مع الضيافة والتغطية الإعلامية.",
      en: "The Ministry of Health took part in the Global Health Exhibition 2024 in Riyadh with its Non-Profit Healthcare Sector pavilion, spotlighting purpose-driven health initiatives. We designed and delivered the pavilion, with hospitality and media coverage.",
    },
    types: [{ ar: "جناح معرض", en: "Exhibition stand" }],
    scope: [{ ar: "تصميم", en: "Design" }, { ar: "تنفيذ", en: "Delivery" }, { ar: "ضيافة", en: "Hospitality" }, { ar: "تغطية إعلامية", en: "Media coverage" }],
  },
  {
    slug: 'health-endowment-fund',
    image: 'health-endowment',
    profile: { layout: 'bands' },
    category: 'exhibitions',
    client: "صندوق الوقف الصحي",
    title: {
      ar: "صندوق الوقف الصحي — ثلاثة مشاريع",
      en: "Health Endowment Fund — Three Projects",
    },
    text: {
      ar: "ثلاثة مشاريع مع صندوق الوقف الصحي: جناح تفاعلي في معرض الصحة العالمي 2024 يبرز الابتكار في القطاع الصحي، وجناح في برج الساعة بمكة المكرمة، وجناح اليوم العالمي للسكري بالرياض. صمّمنا الأجنحة الثلاثة ونفّذناها.",
      en: "Three projects with the Health Endowment Fund: an interactive stand at the Global Health Exhibition 2024 spotlighting innovation in the health sector, a stand at the Clock Tower in Makkah, and a World Diabetes Day stand in Riyadh. We designed and delivered all three.",
    },
    types: [{ ar: "جناح معرض", en: "Exhibition stand" }, { ar: "جناح", en: "Stand" }],
    scope: [{ ar: "تصميم", en: "Design" }, { ar: "تنفيذ", en: "Delivery" }, { ar: "ضيافة", en: "Hospitality" }, { ar: "هدايا", en: "Gifts" }, { ar: "تغطية إعلامية", en: "Media coverage" }],
    parts: [
      {
        title: { ar: "معرض الصحة العالمي — الرياض", en: "Global Health Exhibition — Riyadh" },
        image: 'hef-ghe',
        text: {
          ar: "جناح تفاعلي يبرز الابتكار في القطاع الصحي.",
          en: "An interactive stand spotlighting innovation in the health sector.",
        },
        scope: [{ ar: "تصميم", en: "Design" }, { ar: "تنفيذ", en: "Delivery" }, { ar: "ضيافة", en: "Hospitality" }, { ar: "هدايا", en: "Gifts" }, { ar: "تغطية إعلامية", en: "Media coverage" }],
      },
      {
        title: { ar: "برج الساعة — مكة المكرمة", en: "Clock Tower — Makkah" },
        image: 'hef-clock',
        text: {
          ar: "جناح في أحد أكثر المواقع ازدحامًا في المملكة، بمتطلبات تركيب وتشغيل خاصة.",
          en: "A stand in one of the Kingdom's busiest locations, with its own installation and operating constraints.",
        },
        scope: [{ ar: "تصميم", en: "Design" }, { ar: "تنفيذ", en: "Delivery" }],
      },
      {
        title: { ar: "اليوم العالمي للسكري — الرياض", en: "World Diabetes Day — Riyadh" },
        image: 'hef-diabetes',
        text: {
          ar: "جناح توعوي في أحد المجمعات التجارية بمناسبة اليوم العالمي للسكري.",
          en: "An awareness stand in a shopping mall for World Diabetes Day.",
        },
        scope: [{ ar: "تصميم", en: "Design" }, { ar: "تنفيذ", en: "Delivery" }],
      },
    ],
  },
  {
    slug: 'obeikan-health',
    image: 'obeikan',
    profile: { photos: ['obeikan-b'] },
    category: 'exhibitions',
    client: "العبيكان",
    title: {
      ar: "العبيكان — معرض الصحة العالمي 2025",
      en: "Obeikan — Global Health Exhibition 2025",
    },
    text: {
      ar: "نفّذنا جناح شركة العبيكان في معرض الصحة العالمي 2025 بتصميم عصري أنيق ومخطط عملي. جاء هذا الجناح ليبرز ابتكار العبيكان في حلول وتغليف المنتجات الصحية.",
      en: "We delivered Obeikan's stand at the Global Health Exhibition 2025 with an elegant, contemporary design and a practical layout. The stand showcased Obeikan's innovation in healthcare product solutions and packaging.",
    },
    types: [{ ar: "جناح معرض", en: "Exhibition stand" }],
    scope: [{ ar: "تصميم", en: "Design" }, { ar: "تنفيذ", en: "Delivery" }, { ar: "تغطية إعلامية", en: "Media coverage" }],
  },
  {
    slug: 'moe-education-exhibition',
    image: 'moe-a',
    category: 'exhibitions',
    client: "وزارة التعليم",
    title: {
      ar: "وزارة التعليم — معرض التعليم",
      en: "Ministry of Education — Education Exhibition",
    },
    text: {
      ar: "شاركت وزارة التعليم في معرض التعليم بجناح متكامل استعرض أبرز مبادراتها وبرامجها والتقنيات الداعمة للعملية التعليمية. نفّذنا الجناح.",
      en: "The Ministry of Education took part in the Education Exhibition with a full stand presenting its leading initiatives, programs, and the technologies behind them. We delivered the stand.",
    },
    types: [{ ar: "جناح معرض", en: "Exhibition stand" }],
    scope: [{ ar: "تنفيذ", en: "Delivery" }],
  },
  {
    slug: 'ministry-of-culture',
    image: 'saudi-cup',
    profile: { pages: 'parts' },
    category: 'exhibitions',
    client: "وزارة الثقافة",
    title: {
      ar: "وزارة الثقافة — أربعة مشاريع",
      en: "Ministry of Culture — Four Projects",
    },
    text: {
      ar: "أربعة مشاريع مع وزارة الثقافة عبر أربعة أنواع مختلفة من الأحداث — حدث رياضي ومعرض ومهرجان وفعالية.",
      en: "Four projects with the Ministry of Culture across four different event types — a sporting event, an exhibition, a festival, and a corporate event.",
    },
    types: [{ ar: "حدث رياضي", en: "Sporting event" }, { ar: "جناح معرض", en: "Exhibition stand" }, { ar: "مهرجان", en: "Festival" }, { ar: "فعالية", en: "Event" }],
    scope: [{ ar: "تصميم", en: "Design" }, { ar: "تنفيذ", en: "Delivery" }, { ar: "هدايا", en: "Gifts" }, { ar: "مضيفون", en: "Hosts" }],
    featured: true,
    parts: [
      {
        title: { ar: "كأس السعودية", en: "The Saudi Cup" },
        image: 'saudi-cup',
        profile: { photos: ['saudi-cup-b', 'saudi-cup-a'], layout: 'inset' },
        text: {
          ar: "كأس السعودية أحد أبرز الأحداث الرياضية في المملكة، وأغلى سباقات الخيل في العالم. نفّذنا لوزارة الثقافة تجهيزات الحدث، من البوابات والممرات إلى المجسّمات واللوحات، بتفاصيل تعكس الهوية الثقافية السعودية.",
          en: "The Saudi Cup is one of the Kingdom's landmark sporting events and the world's richest horse race. For the Ministry of Culture we built the event's installations, from gateways and walkways to feature structures and signage, with details that reflect Saudi cultural identity.",
        },
        scope: [{ ar: "حدث رياضي", en: "Sporting event" }, { ar: "تنفيذ", en: "Delivery" }],
      },
      {
        title: { ar: "معرض الكتاب", en: "The Book Fair" },
        image: 'book-fair',
        profile: { photos: ['book-fair-a', 'book-fair-b', 'book-fair-c'], layout: 'hero2', split: [1.5, 1] },
        text: {
          ar: "جناح الوزارة في معرض الكتاب: مساحات تحتفي بالمحتوى وتُيسّر حركة الزوار. صمّمناه ونفّذناه، ووفّرنا الهدايا والمضيفين.",
          en: "The Ministry's stand at the Book Fair: spaces that celebrate content and ease visitor flow. We designed and delivered it, and supplied gifts and hosts.",
        },
        scope: [{ ar: "جناح معرض", en: "Exhibition stand" }, { ar: "تصميم", en: "Design" }, { ar: "تنفيذ", en: "Delivery" }, { ar: "هدايا", en: "Gifts" }, { ar: "مضيفون", en: "Hosts" }],
      },
      {
        title: { ar: "مهرجان الكليجا", en: "Kleija Festival" },
        image: 'kleija',
        profile: { photos: ['kleija-b'] },
        text: {
          ar: "مهرجان بهوية مكانية تحتفي بالموروث وتجربة عائلية تنتقل بين الأجنحة والمسرح ومناطق التفاعل. صمّمناه ونفّذناه، ووفّرنا الهدايا والمضيفين.",
          en: "A festival with a sense of place that celebrates heritage, and a family experience moving between stalls, stage, and interaction zones. We designed and delivered it, and supplied gifts and hosts.",
        },
        scope: [{ ar: "مهرجان", en: "Festival" }, { ar: "تصميم", en: "Design" }, { ar: "تنفيذ", en: "Delivery" }, { ar: "هدايا", en: "Gifts" }, { ar: "مضيفون", en: "Hosts" }],
      },
      {
        title: { ar: "يوم خصوصية البيانات", en: "Data Privacy Day" },
        image: 'data-privacy',
        profile: { photos: ['data-privacy-a', 'data-privacy-b'], layout: 'inset' },
        text: {
          ar: "فعالية توعوية بمناطق تفاعلية قرّبت موضوعًا تقنيًا من جمهور واسع. صمّمناها ونفّذناها.",
          en: "An awareness event with interaction zones that made a technical subject accessible to a broad audience. We designed and delivered it.",
        },
        scope: [{ ar: "فعالية", en: "Event" }, { ar: "تصميم", en: "Design" }, { ar: "تنفيذ", en: "Delivery" }],
      },
    ],
  },
  {
    slug: 'saso-boulevard-city',
    image: 'saso',
    profile: { photos: ['saso-a', 'saso-b'], layout: 'inset' },
    category: 'exhibitions',
    client: "الهيئة السعودية للمواصفات والمقاييس والجودة",
    title: {
      ar: "الهيئة السعودية للمواصفات — بوليفارد سيتي",
      en: "SASO — Boulevard City",
    },
    text: {
      ar: "حضرت الهيئة السعودية للمواصفات والمقاييس والجودة في بوليفارد سيتي بالرياض بجناح يوصل رسائل الجودة والمطابقة إلى جمهور عام. صمّمنا الجناح ونفّذناه — بناء في وجهة مفتوحة لا في قاعة معارض، بمتطلبات تركيب وسلامة مختلفة.",
      en: "The Saudi Standards, Metrology and Quality Organization was present at Boulevard City, Riyadh, with a stand carrying quality and conformity messages to a general audience. We designed and delivered it — a build in an open destination rather than an exhibition hall, with a different set of installation and safety requirements.",
    },
    types: [{ ar: "جناح", en: "Stand" }],
    scope: [{ ar: "تصميم", en: "Design" }, { ar: "تنفيذ", en: "Delivery" }],
    featured: true,
  },
  {
    slug: 'snood-hotels',
    image: 'snood-new',
    profile: { pages: 'parts' },
    category: 'exhibitions',
    client: "فنادق سنود",
    title: {
      ar: "فنادق سنود — خمس مشاركات",
      en: "Snood Hotels — Five Participations",
    },
    text: {
      ar: "شراكة ممتدة مع فنادق سنود عبر خمس مشاركات، امتدّت عبر تغيير هوية العميل: ثلاث نسخ من مؤتمر ومعرض الحج بجدة سوبر دوم — تضمّنت نسخة 2025 تدشينًا — ونسختان من منتدى العمرة والزيارة. صمّمنا الأجنحة الخمسة ونفّذناها، ونال جناحا 2026 جائزتين: أفضل جناح في منتدى العمرة والزيارة، والتميز الشامل في مؤتمر ومعرض الحج.",
      en: "An extended partnership with Snood Hotels across five participations, spanning a change in the client's brand identity: three editions of the Hajj Conference & Exhibition at Jeddah Super Dome — the 2025 edition including a launch — and two editions of the Umrah & Ziyarah Forum. We designed and delivered all five stands, and the two 2026 stands each won an award: Best Booth at the Umrah & Ziyarah Forum, and Overall Excellence at the Hajj Conference & Exhibition.",
    },
    types: [{ ar: "جناح معرض", en: "Exhibition stand" }],
    scope: [{ ar: "تصميم", en: "Design" }, { ar: "تنفيذ", en: "Delivery" }, { ar: "تدشين", en: "Launch" }],
    award: { ar: "جائزتان في 2026 · منتدى العمرة والزيارة ومؤتمر ومعرض الحج", en: 'Two awards in 2026 · Umrah & Ziyarah Forum and Hajj Conference & Exhibition' },
    parts: [
      {
        title: { ar: "مؤتمر ومعرض الحج 2024", en: "Hajj Conference & Exhibition 2024" },
        group: { ar: "الهوية القديمة", en: "Previous identity" },
        image: 'snood-h24',
        text: {
          ar: "جناح سنود في مؤتمر ومعرض الحج 2024 بجدة سوبر دوم، بهويتها القديمة. صمّمنا الجناح ونفّذناه.",
          en: "Snood's stand at the Hajj Conference & Exhibition 2024, Jeddah Super Dome, under its previous identity. We designed and delivered it.",
        },
        scope: [{ ar: "تصميم", en: "Design" }, { ar: "تنفيذ", en: "Delivery" }],
        profile: { photos: ['snood-h24'], logo: 'snood-old.png', eventLogo: 'event-hajj.png' },
      },
      {
        title: { ar: "منتدى العمرة والزيارة", en: "Umrah & Ziyarah Forum" },
        image: 'snood-u25-a',
        text: {
          ar: "جناح سنود في منتدى العمرة والزيارة بهويتها القديمة. صمّمنا الجناح ونفّذناه.",
          en: "Snood's stand at the Umrah & Ziyarah Forum under its previous identity. We designed and delivered it.",
        },
        scope: [{ ar: "تصميم", en: "Design" }, { ar: "تنفيذ", en: "Delivery" }],
        profile: { photos: ['snood-u25-a', 'snood-u25-b'], layout: 'stack2', captions: [null, { ar: 'لحظة التكريم', en: 'The honoring moment' }], group: { ar: "الهوية القديمة", en: "Previous identity" }, logo: 'snood-old.png', eventLogo: 'event-umrah.png' },
      },
      {
        title: { ar: "مؤتمر ومعرض الحج 2025", en: "Hajj Conference & Exhibition 2025" },
        group: { ar: "الهوية الجديدة", en: "New identity" },
        image: 'snood-h25-a',
        text: {
          ar: "جناح سنود في مؤتمر ومعرض الحج 2025 بهويتها الجديدة، وتضمّنت المشاركة تدشينًا. صمّمنا الجناح ونفّذناه.",
          en: "Snood's stand at the Hajj Conference & Exhibition 2025 under its new identity, with a launch held as part of the participation. We designed and delivered it.",
        },
        scope: [{ ar: "تصميم", en: "Design" }, { ar: "تنفيذ", en: "Delivery" }, { ar: "تدشين", en: "Launch" }],
        profile: { photos: ['snood-h25-a', 'snood-h25-b', 'snood-h25-c', 'snood-h25-d'], layout: 'hero3', eventLogo: 'event-hajj.png' },
      },
      {
        title: { ar: "منتدى العمرة والزيارة 2026", en: "Umrah & Ziyarah Forum 2026" },
        image: 'snood-u26-a',
        award: { ar: "جائزة أفضل جناح", en: "Best Booth Award" },
        text: {
          ar: "جناح سنود في منتدى العمرة والزيارة 2026، ونال جائزة أفضل جناح في المنتدى. صمّمنا الجناح ونفّذناه.",
          en: "Snood's stand at the Umrah & Ziyarah Forum 2026, which won the forum's Best Booth Award. We designed and delivered it.",
        },
        scope: [{ ar: "تصميم", en: "Design" }, { ar: "تنفيذ", en: "Delivery" }],
        profile: {
          photos: ['snood-u26-a', 'seq-5', 'snood-u26-b'], captions: [null, { ar: 'لحظة استلام الجائزة', en: 'Receiving the award' }, null],
          group: { ar: "الهوية الجديدة", en: "New identity" }, eventLogo: 'event-umrah.png', trophy: 'award-umrah-2026',
          awardBy: { ar: "منتدى العمرة والزيارة 2026", en: "Umrah & Ziyarah Forum 2026" },
        },
      },
      {
        title: { ar: "مؤتمر ومعرض الحج 2026", en: "Hajj Conference & Exhibition 2026" },
        image: 'snood-h26-b',
        award: { ar: "جائزة التميز الشامل — فئة الأجنحة المتوسطة", en: "Overall Excellence Award — Medium Stands" },
        text: {
          ar: "جناح سنود في مؤتمر ومعرض الحج 2026 بطابع عمراني تراثي، ونال جائزة المعرض للتميز: التميز الشامل في فئة الأجنحة المتوسطة. صمّمنا الجناح ونفّذناه.",
          en: "Snood's stand at the Hajj Conference & Exhibition 2026, built in a heritage architectural style, which won the exhibition's excellence award: Overall Excellence in the medium stands category. We designed and delivered it.",
        },
        scope: [{ ar: "تصميم", en: "Design" }, { ar: "تنفيذ", en: "Delivery" }],
        profile: {
          photos: ['snood-h26-b', 'snood-h26-c', 'snood-h26-e'],
          group: { ar: "الهوية الجديدة", en: "New identity" }, eventLogo: 'event-hajj.png', trophy: 'award-hajj-2026',
          awardBy: { ar: "جائزة معرض HCE للتميز · مؤتمر ومعرض الحج 2026", en: "HCE Excellence Awards · Hajj Conference & Exhibition 2026" },
        },
      },
    ],
  },
  {
    slug: 'btc-networks-black-hat',
    image: 'btc',
    category: 'exhibitions',
    client: "بُعد للاتصالات",
    title: {
      ar: "بُعد للاتصالات — معرض Black Hat",
      en: "BTC Networks — Black Hat MEA",
    },
    text: {
      ar: "شاركت بُعد للاتصالات في معرض Black Hat بالرياض، أكبر تجمّع للأمن السيبراني في المنطقة. صمّمنا جناحها ونفّذناه بشاشات منحنية، مع الضيافة والتغطية الإعلامية.",
      en: "BTC Networks took part in Black Hat MEA in Riyadh, the region's largest cybersecurity gathering. We designed and delivered their stand with curved screens, plus hospitality and media coverage.",
    },
    types: [{ ar: "جناح معرض", en: "Exhibition stand" }],
    scope: [{ ar: "تصميم", en: "Design" }, { ar: "تنفيذ", en: "Delivery" }, { ar: "ضيافة", en: "Hospitality" }, { ar: "تغطية إعلامية", en: "Media coverage" }, { ar: "شاشات منحنية", en: "Curved screens" }],
  },
  {
    slug: 'nova-medical',
    image: 'nova-medical',
    profile: { photos: ['nova-a', 'nova-b'], layout: 'stack2' },
    category: 'exhibitions',
    client: "نوفا الطبية",
    title: {
      ar: "نوفا الطبية",
      en: "Nova Medical",
    },
    text: {
      ar: "شاركت نوفا لطب الأسنان في معرض الطب التجميلي بجناح استعرضت فيه أحدث تقنيات المجال.",
      en: "Nova Dental took part in the Aesthetic Medicine Exhibition with a stand presenting the field's latest techniques.",
    },
    types: [{ ar: "جناح معرض", en: "Exhibition stand" }],
    scope: [{ ar: "تنفيذ", en: "Delivery" }],
  },
  {
    slug: 'trax',
    image: 'trax-a',
    category: 'exhibitions',
    client: "تراكس",
    title: {
      ar: "تراكس — جناح معرض",
      en: "TRAX — Exhibition Stand",
    },
    text: {
      ar: "شاركت تراكس في أحد معارض الرياض بجناح عرضت فيه حلولها في التحول الرقمي والاستشارات التقنية. نفّذنا الجناح.",
      en: "TRAX took part in a Riyadh exhibition with a stand presenting its digital-transformation and technology-consulting solutions. We delivered it.",
    },
    types: [{ ar: "جناح معرض", en: "Exhibition stand" }],
    scope: [{ ar: "تنفيذ", en: "Delivery" }],
  },
  {
    slug: 'hayat-mall',
    image: 'hayat-mall',
    profile: { layout: 'quad' },
    category: 'ceremonies',
    client: "حياة مول",
    title: {
      ar: "حياة مول — ثلاثة مشاريع",
      en: "Hayat Mall — Three Projects",
    },
    text: {
      ar: "ثلاث فعاليات موسمية مع إدارة حياة مول بالرياض: شهر رمضان، وعيد الفطر، ويوم الأم العالمي. نفّذنا الثلاث.",
      en: "Three seasonal events with Hayat Mall management in Riyadh: Ramadan, Eid al-Fitr, and Mother's Day. We delivered all three.",
    },
    types: [{ ar: "فعالية موسمية", en: "Seasonal event" }],
    scope: [{ ar: "تنفيذ", en: "Delivery" }],
    parts: [
      {
        title: { ar: "فعالية شهر رمضان", en: "Ramadan Event" },
        image: 'hayat-ramadan-2',
        text: {
          ar: "مجسّمات وإضاءات رمضانية في ساحات المول.",
          en: "Ramadan feature structures and lighting in the mall's courts.",
        },
        scope: [{ ar: "تنفيذ", en: "Delivery" }],
        profile: { photos: ['hayat-ramadan-1', 'hayat-ramadan-2'] },
      },
      {
        title: { ar: "فعالية عيد الفطر", en: "Eid al-Fitr Event" },
        image: 'hayat-eid',
        text: {
          ar: "منصة عروض وفعاليات العيد.",
          en: "A stage for the Eid shows and activities.",
        },
        scope: [{ ar: "تنفيذ", en: "Delivery" }],
      },
      {
        title: { ar: "فعالية يوم الأم العالمي", en: "Mother's Day Event" },
        image: 'hayat-mothers',
        text: {
          ar: "ركن احتفالي بيوم الأم العالمي.",
          en: "A celebratory corner for Mother's Day.",
        },
        scope: [{ ar: "تنفيذ", en: "Delivery" }],
      },
    ],
  },
  {
    slug: 'tahakom-ceos-meeting',
    image: 'tahakom',
    profile: { photos: ['tahakom-a', 'tahakom-b'], layout: 'stack2', gallery: { photos: ['tahakom-c', 'tahakom-d'], layout: 'cols2' } },
    category: 'conferences',
    client: "شركة تحكم التقنية",
    title: {
      ar: "شركة تحكم التقنية — اجتماع الرؤساء التنفيذيين",
      en: "Technology Control Company — CEOs Meeting",
    },
    text: {
      ar: "عقدت شركة تحكم التقنية اجتماع رؤسائها التنفيذيين في لقاء رفيع المستوى. صمّمنا الاجتماع ونفّذناه وشغّلناه، بالضيافة والهدايا، وبتشغيل يراعي خصوصية اللقاء.",
      en: "Technology Control Company held its CEOs Meeting as a senior-level gathering. We designed, delivered, and ran it, with hospitality and gifts, and ran it with the discretion the meeting required.",
    },
    types: [{ ar: "اجتماع", en: "Meeting" }],
    scope: [{ ar: "تصميم", en: "Design" }, { ar: "تنفيذ", en: "Delivery" }, { ar: "تشغيل", en: "Operations" }, { ar: "ضيافة", en: "Hospitality" }, { ar: "هدايا", en: "Gifts" }],
  },
  {
    slug: 'investment-forum',
    image: 'investment-forum',
    profile: { photos: ['invest-a', 'invest-b', 'invest-c'], layout: 'hero2' },
    category: 'conferences',
    client: null,
    title: {
      ar: "الملتقى الدولي للاستثمار",
      en: "International Investment Forum",
    },
    text: {
      ar: "تنفيذ وتجهيز وإدارة الملتقى الدولي للاستثمار، بدءًا من تصميم وتنفيذ الأجنحة والبوثات التعريفية للجهات المشاركة، وتجهيز المساحات وفق الهوية البصرية للملتقى، لضمان تقديم تجربة متكاملة واحترافية للمشاركين والزوار.",
      en: "Delivery, fit-out and management of the International Investment Forum — from designing and building the stands and information booths of the participating entities to preparing the spaces in line with the forum's visual identity — to give participants and visitors an integrated, professional experience.",
    },
    types: [{ ar: "ملتقى", en: "Forum" }],
    scope: [{ ar: "تصميم", en: "Design" }, { ar: "تنفيذ", en: "Delivery" }, { ar: "تجهيز", en: "Fit-out" }, { ar: "إدارة", en: "Management" }],
  },
  {
    slug: 'sinclair',
    image: 'sinclair',
    category: 'conferences',
    client: "سنكلير",
    title: {
      ar: "سنكلير — مؤتمر متخصص",
      en: "Sinclair — Specialist Conference",
    },
    text: {
      ar: "عقدت سنكلير مؤتمرًا متخصصًا في الرياض بجلسات وورش عمل في مجال التجميل الطبي. نفّذنا المؤتمر: قاعة الجلسات وورش العمل وبيئة العرض والضيافة.",
      en: "Sinclair held a specialist conference in Riyadh with sessions and workshops in medical aesthetics. We delivered it: the session hall, the workshops, the presentation environment, and hospitality.",
    },
    types: [{ ar: "مؤتمر", en: "Conference" }],
    scope: [{ ar: "تنفيذ", en: "Delivery" }],
  },
  {
    slug: 'passports-founding-day',
    image: 'passports-founding-day',
    profile: { photos: ['passports-a', 'passports-b'], layout: 'stack2', gallery: { photos: ['passports-c', 'passports-d', 'passports-e'], layout: 'big2' } },
    category: 'ceremonies',
    client: "المديرية العامة للجوازات",
    title: {
      ar: "المديرية العامة للجوازات — يوم التأسيس",
      en: "General Directorate of Passports — Founding Day",
    },
    text: {
      ar: "احتفت المديرية العامة للجوازات بيوم التأسيس. صمّمنا الاحتفاء ونفّذناه وشغّلناه.",
      en: "The General Directorate of Passports marked Founding Day. We designed, delivered, and ran the celebration.",
    },
    types: [{ ar: "احتفالية", en: "Celebration" }],
    scope: [{ ar: "تصميم", en: "Design" }, { ar: "تنفيذ", en: "Delivery" }, { ar: "تشغيل", en: "Operations" }],
  },
  {
    slug: 'tahakom-great-place-to-work',
    image: 'tahakom-gptw',
    profile: { photos: ['gptw-b', 'gptw-a', 'gptw-c'], layout: 'hero2' },
    category: 'ceremonies',
    client: "شركة تحكم التقنية",
    title: {
      ar: "شركة تحكم التقنية — حفل أفضل بيئة عمل",
      en: "Technology Control Company — Great Place to Work",
    },
    text: {
      ar: "احتفلت شركة تحكم التقنية بحصولها على اعتماد أفضل بيئة عمل. صمّمنا الحفل ونفّذناه وشغّلناه، بالضيافة والهدايا — ثاني عمل ننفّذه للشركة بعد اجتماع الرؤساء التنفيذيين.",
      en: "Technology Control Company celebrated its Great Place to Work certification. We designed, delivered, and ran the event, with hospitality and gifts — our second delivery for the company after the CEOs Meeting.",
    },
    types: [{ ar: "احتفالية", en: "Celebration" }],
    scope: [{ ar: "تصميم", en: "Design" }, { ar: "تنفيذ", en: "Delivery" }, { ar: "تشغيل", en: "Operations" }, { ar: "ضيافة", en: "Hospitality" }, { ar: "هدايا", en: "Gifts" }],
  },
  {
    slug: 'media-excellence-award',
    image: 'media-award',
    category: 'ceremonies',
    client: null,
    title: {
      ar: "جائزة التميز الإعلامي",
      en: "Media Excellence Award",
    },
    text: {
      ar: "جائزة سنوية تحتفي بالأعمال الإعلامية الإبداعية وتكرّم المؤسسات والشخصيات ذات الأثر، أُقيمت نسختها الخامسة بالشراكة مع برنامج تنمية القدرات البشرية. نفّذنا الحفل.",
      en: "An annual award celebrating creative media work and honoring institutions and individuals of distinctive impact, its fifth edition held in partnership with the Human Capability Development Program. We delivered the ceremony.",
    },
    types: [{ ar: "حفل جوائز", en: "Awards ceremony" }],
    scope: [{ ar: "تنفيذ", en: "Delivery" }],
  },
  {
    slug: 'retal-annual-ceremony',
    image: 'retal',
    profile: { photos: ['retal-a', 'retal-b'], layout: 'stack2' },
    category: 'ceremonies',
    client: "رتال العقارية",
    title: {
      ar: "رتال العقارية — الحفل السنوي",
      en: "Retal — Annual Ceremony",
    },
    text: {
      ar: "أقامت رتال العقارية حفلها السنوي. نفّذنا الحفل.",
      en: "Retal held its annual ceremony. We delivered the event.",
    },
    types: [{ ar: "احتفالية", en: "Celebration" }],
    scope: [{ ar: "تنفيذ", en: "Delivery" }],
    featured: true,
  },
  {
    slug: 'sab-founding-day',
    image: 'sab-founding-day',
    profile: { photos: ['sab-a', 'sab-d'], layout: 'inset', inset: [250, 250], gallery: { photos: ['sab-b', 'sab-c'], layout: 'cols2' } },
    category: 'ceremonies',
    client: "البنك الأول",
    title: {
      ar: "البنك الأول — يوم التأسيس",
      en: "SAB — Founding Day",
    },
    text: {
      ar: "احتفل البنك الأول بيوم التأسيس بتجربة تمزج الرموز التراثية بحضور العلامة. نفّذنا الاحتفال، بالضيافة والتوثيق البصري.",
      en: "SAB marked Founding Day with an experience weaving heritage symbols into the bank's brand presence. We delivered it, with hospitality and visual documentation.",
    },
    types: [{ ar: "احتفالية", en: "Celebration" }],
    scope: [{ ar: "تنفيذ", en: "Delivery" }],
  },
  {
    slug: 'othaim-mall',
    image: 'othaim-a',
    category: 'ceremonies',
    client: "العثيم مول",
    title: {
      ar: "العثيم مول — احتفالية عيد الفطر",
      en: "Al Othaim Mall — Eid al-Fitr Celebration",
    },
    text: {
      ar: "احتفالية عيد الفطر المبارك في 10 مولات للعثيم مول في أنحاء المملكة. صمّمنا الاحتفالية وجهّزناها، ووفّرنا المنظمين والهدايا والفرق الاستعراضية.",
      en: "Eid al-Fitr celebrations in 10 Al Othaim Mall locations across the Kingdom. We designed and set up the celebrations, and provided the organizers, gifts and performance troupes.",
    },
    types: [{ ar: "فعالية", en: "Event" }],
    scope: [{ ar: "تصميم", en: "Design" }, { ar: "تجهيز", en: "Fit-out" }, { ar: "منظمون", en: "Organizers" }, { ar: "هدايا", en: "Gifts" }, { ar: "فرق استعراضية", en: "Performance troupes" }],
  },
]

export const workIntro = {
  eyebrow: { ar: 'أعمالنا', en: 'Our Work' },
  lead: {
    ar: 'مشاريع نفّذناها لوزارات وهيئات حكومية وشركات رائدة: أجنحة معارض، ومؤتمرات وملتقيات، واحتفالات وفعاليات — نعرضها كما نُفِّذت على أرض الواقع.',
    en: 'Projects delivered for ministries, government bodies and leading companies — exhibition stands, conferences and forums, celebrations and events — shown as they were built on site.',
  },
}
