export type PortfolioFolderCategory =
  | "Shopify"
  | "E-commerce"
  | "Website"
  | "Landing Page";

export interface BilingualText {
  ar: string;
  en: string;
}

export interface PortfolioProject {
  id: string;
  category: PortfolioFolderCategory;
  folderLabel: string;
  projectCountLabel: string;
  title: BilingualText;
  subtitle: BilingualText;
  description: BilingualText;
  challenge: BilingualText;
  solution: BilingualText;
  techStack: string[];
  liveUrl?: string;
  metrics?: BilingualText[];
  previewImages: [string, string];
  features: BilingualText[];
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "disney-kidz",
    category: "Shopify",
    folderLabel: "SHOPIFY",
    projectCountLabel: "01",
    title: {
      ar: "Disney Kidz",
      en: "Disney Kidz",
    },
    subtitle: {
      ar: "متجر ملابس أطفال على منصة Shopify",
      en: "Children's Apparel Shopify Storefront",
    },
    description: {
      ar: "تطوير متجر ملابس أطفال على Shopify مع قائمة موبايل منظمة، وسلة منزلقة (Cart Drawer)، وسيكشنز مخصصة وحل مشاكل العرض على الشاشات الصغيرة.",
      en: "Comprehensive Shopify storefront development for a children's apparel brand, focusing on clearer mobile product browsing and checkout.",
    },
    challenge: {
      ar: "القالب الافتراضي السابق كان يسبب صعوبة في التصفح عبر الموبايل وتعقيداً في تدفق السلة والمقاسات على الشاشات الصغيرة.",
      en: "The previous off-the-shelf theme created friction on smartphones due to a heavy, confusing mobile cart flow and size selection.",
    },
    solution: {
      ar: "أعدنا برمجة سيكشنز مخصصة بـ Liquid، وأضفنا Cart Drawer سريع بلمسة واحدة مع مؤشر للشحن المجاني وضبط قائمة الموبايل.",
      en: "Programmed bespoke Liquid sections, integrated a lightweight slide-out Cart Drawer with free shipping indicators, and refined mobile sizing.",
    },
    techStack: ["Shopify", "Liquid", "CSS3", "Cart Drawer"],
    metrics: [
      { ar: "واجهة Liquid مخصصة", en: "Bespoke Liquid Sections" },
      { ar: "سلة منزلقة فورية", en: "Slide-Out Cart Drawer" },
      { ar: "تنسيق واضح للمقاسات على الجوال", en: "Intuitive Mobile Sizing" },
    ],
    previewImages: [
      "/projects/disney-kidz.webp",
      "/projects/cards/disney-kidz.webp",
    ],
    features: [
      {
        ar: "سيكشنز Liquid مخصصة قابلة للتعديل من لوحة Shopify",
        en: "Custom Liquid theme sections editable from Shopify Admin",
      },
      {
        ar: "سلة منزلقة (Cart Drawer) سريعة مع مؤشر الشحن المجاني",
        en: "Fast slide-out Cart Drawer with live free-shipping indicator",
      },
      {
        ar: "إصلاح تنسيق القوائم وبطاقات المقاسات على الهواتف",
        en: "Responsive mobile navigation drawer and variant selectors",
      },
    ],
  },
  {
    id: "dentista",
    category: "E-commerce",
    folderLabel: "E-COMMERCE",
    projectCountLabel: "01",
    title: {
      ar: "Dentista",
      en: "Dentista",
    },
    subtitle: {
      ar: "متجر مستلزمات عيادات الأسنان ثنائي اللغة",
      en: "Bilingual Dental Clinic Supplies Store",
    },
    description: {
      ar: "متجر إلكتروني متخصص لمستلزمات وأدوات عيادات الأسنان، بتصفح ثنائي اللغة وتصنيفات واضحة وتصميم طبي أنيق وعالي السرعة.",
      en: "Specialized e-commerce storefront for dental clinics and practitioners in Egypt, featuring fast bilingual navigation and structured cataloging.",
    },
    challenge: {
      ar: "كان العميل يحتاج إلى متجر يسهل على أطباء الأسنان تصفح مئات الأصناف وتصنيفاتها المتعددة وطلبها مباشرة عبر الهاتف أو الدفع عند الاستلام.",
      en: "The client needed a frictionless storefront allowing dentists to browse hundreds of clinical instruments and order via phone or COD.",
    },
    solution: {
      ar: "قمنا ببناء متجر بـ Next.js مع شجرة تصنيفات واضحة وبحث فوري وسلة منزلقة ودعم تعليمات تحويل InstaPay المباشرة.",
      en: "Engineered a high-speed Next.js storefront with clear category hierarchy, instant search, a slide-out Cart Drawer, and InstaPay readiness.",
    },
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "InstaPay Ready"],
    metrics: [
      { ar: "تحميل سريع على الموبايل", en: "Fast Mobile Load" },
      { ar: "توافق كامل مع الشاشات", en: "Mobile Optimized" },
      { ar: "تصفح عربي / إنجليزي", en: "Bilingual AR / EN" },
    ],
    previewImages: [
      "/projects/dentista.webp",
      "/projects/cards/dentista.webp",
    ],
    features: [
      {
        ar: "شجرة تصنيفات واضحة وبحث فوري للمستلزمات الطبية",
        en: "Structured medical catalog hierarchy with instant search",
      },
      {
        ar: "تصفح كامل ثنائي اللغة (العربية RTL / الإنجليزية LTR)",
        en: "Full bilingual navigation (Arabic RTL / English LTR)",
      },
      {
        ar: "سلة منزلقة ودعم الدفع عند الاستلام وتحويلات InstaPay",
        en: "Slide-out cart supporting Cash on Delivery and InstaPay",
      },
    ],
  },
  {
    id: "mg-home",
    category: "Website",
    folderLabel: "WEBSITES",
    projectCountLabel: "01",
    title: {
      ar: "MG Home",
      en: "MG Home",
    },
    subtitle: {
      ar: "موقع صيانة تكييفات وأجهزة منزلية مع لوحة تحكم CMS",
      en: "HVAC & Appliance Maintenance Website with CMS Dashboard",
    },
    description: {
      ar: "موقع لشركة خدمات صيانة منزلية وتكييفات مع لوحة إدارة، مصمم لسرعة الحجز والتواصل المباشر عبر واتساب والاتصال الهاتفي.",
      en: "Appliance and HVAC maintenance platform with CMS management, built for rapid inquiry conversion via direct phone calls and WhatsApp.",
    },
    challenge: {
      ar: "احتاج العميل لتحويل الباحثين عن خدمات الصيانة العاجلة إلى اتصالات هاتفية ومحادثات واتساب فورية مع حضور قوي في البحث المحلي.",
      en: "The client required maximum phone and WhatsApp inquiries from local homeowners searching for urgent appliance and HVAC repairs.",
    },
    solution: {
      ar: "بناء موقع سريع الاستجابة بـ Next.js مع أزرار اتصال وواتساب ظاهرة دائماً ولوحة إدارة وتهيئة متكاملة لمحركات البحث المحلية.",
      en: "Built a fast Next.js web platform with persistent 1-tap call and WhatsApp actions, structured CMS content, and local SEO.",
    },
    techStack: ["Next.js", "SEO", "Lead Conversion", "CMS Dashboard"],
    liveUrl: "https://www.mg-home.online",
    metrics: [
      { ar: "تهيئة سريعة لباقات الجوال", en: "Fast Mobile-First Architecture" },
      { ar: "أزرار اتصال وواتساب مباشرة", en: "Instant Call & WhatsApp Actions" },
      { ar: "بنية مهيأة لمحركات البحث المحلية", en: "Local SEO Structure" },
    ],
    previewImages: [
      "/projects/mg-home.webp",
      "/projects/mg-dashboard.webp",
    ],
    features: [
      {
        ar: "أزرار تواصل واتساب واتصال مباشر بارزة في كل صفحة",
        en: "Persistent 1-tap WhatsApp and phone booking triggers",
      },
      {
        ar: "لوحة تحكم CMS لإدارة الصفحات والخدمات بسهولة",
        en: "Dedicated CMS dashboard for managing services and pages",
      },
      {
        ar: "تهيئة متقدمة لمحركات البحث المحلية (Local SEO)",
        en: "Structured local search optimization and clean metadata",
      },
    ],
  },
  {
    id: "lamaat-jeddah",
    category: "Landing Page",
    folderLabel: "LANDING PAGES",
    projectCountLabel: "01",
    title: {
      ar: "لمعة جدة (Lamaat Jeddah)",
      en: "Lamaat Jeddah",
    },
    subtitle: {
      ar: "صفحة هبوط لخدمات النظافة والتعقيم الفندقي",
      en: "Hospitality & Sanitation Lead-Generation Landing Page",
    },
    description: {
      ar: "صفحة هبوط متكاملة لخدمات النظافة والتعقيم الفندقي بجدة، مصممة لتحويل الزوار إلى حجوزات فورية واتصال مباشر.",
      en: "Hotel-grade cleaning and sanitation landing platform in Jeddah, built for direct appointment booking and inquiry routing.",
    },
    challenge: {
      ar: "تحويل الباحثين عن خدمات النظافة الفورية في جدة إلى طلبات حجز مؤكدة مع توضيح الباقات وضمان الجودة.",
      en: "Converting visitors searching for urgent residential and commercial cleaning into confirmed bookings with clear service tiers.",
    },
    solution: {
      ar: "واجهة هبوط سريعة بمؤشرات ثقة واضحة (ضمان ذهبي، مواد آمنة) ومسار حجز من 3 خطوات عبر واتساب والاتصال الهاتفي.",
      en: "Rapid-load landing interface featuring trust badges (Gold Guarantee, Safe Materials) and seamless 3-step WhatsApp & phone booking.",
    },
    techStack: ["Next.js", "SEO", "Lead Generation", "Mobile UX"],
    metrics: [
      { ar: "حجز فوري في 3 خطوات", en: "3-Step Instant Booking" },
      { ar: "عرض واضح للباقات والخدمات", en: "Clear Package Breakdown" },
      { ar: "اتصال هاتفي مباشر", en: "Direct Call Routing" },
    ],
    previewImages: [
      "/projects/lamaat-jeddah.webp",
      "/projects/cards/lamaat-jeddah.webp",
    ],
    features: [
      {
        ar: "هيكل صفحة هبوط موجه للتحويل وحجز المواعيد السريع",
        en: "Conversion-focused landing architecture for fast bookings",
      },
      {
        ar: "مؤشرات ثقة وضمان واضح لخدمات التعقيم الفندقي",
        en: "Prominent trust indicators and hospitality quality badges",
      },
      {
        ar: "أداء فائق التجاوب على الهواتف وشبكات الجوال",
        en: "Lightweight mobile-first layout tuned for cellular networks",
      },
    ],
  },
];
