import { WHATSAPP_PHONE_RAW, WHATSAPP_PHONE_FORMATTED } from "@/lib/whatsapp";

export type Locale = "ar" | "en";

export interface Project {
  slug: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  url?: string;
  image?: string;
  accent?: string;
  caseStudy?: {
    problem: string;
    solution: string;
    // Real metric only: if missing, keep undefined / TODO(radwan)
    results?: { label: string; value: string }[];
  };
}

export interface FounderLink {
  label: string;
  href: string;
  iconName: "portfolio" | "shopify" | "linkedin" | "github";
}

export interface PackageTier {
  id: string;
  name: string;
  tagline: string;
  price?: string;
  priceLabel?: string;
  timeline?: string;
  features: string[];
  ctaText: string;
  whatsappMessage: string;
  isPopular?: boolean;
  popularBadge?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface WhyUsItem {
  id: string;
  title: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface WorkStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceDetailItem {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  features: string[];
  deliverables: string[];
  techStack: string[];
  idealFor: string;
  timeline: string;
}

export interface ComparisonRow {
  aspect: string;
  dalyDev: string;
  traditional: string;
}

import type { TechId } from "./tech";

export interface ServiceCatalogItem {
  id:
    | "ecommerce"
    | "corporate"
    | "landing-pages"
    | "shopify"
    | "google-ads"
    | "sales-systems";
  title: string;
  line: string;
  techIds: TechId[];
  expandedSummary: string;
  chips: string[];
  timeline: string;
}

export interface ServicesPageContent {
  badge: string;
  title: string;
  subtitle: string;
  intro: string;
  catalog: ServiceCatalogItem[];
  items: ServiceDetailItem[];
  comparisonTitle: string;
  comparisonSubtitle: string;
  comparisonRows: ComparisonRow[];
  processTitle: string;
  processSubtitle: string;
  ctaHeadline: string;
  ctaDescription: string;
}

export interface CaseStudyItem {
  slug: string;
  title: string;
  category: string;
  clientType: string;
  accent: string;
  domain: string;
  description: string;
  challenge: string;
  solution: string;
  tags: string[];
  image: string;
  metrics: string[];
  url?: string;
  isFeatured?: boolean;
  caseStudy?: {
    problem?: string;
    solution?: string;
    results?: { label: string; value: string }[];
  };
}

export interface PortfolioPageContent {
  badge: string;
  title: string;
  subtitle: string;
  filterAll: string;
  filterEcommerce: string;
  filterShopify: string;
  filterApps: string;
  visitLiveLabel: string;
  items: CaseStudyItem[];
  ctaHeadline: string;
  ctaDescription: string;
}

export interface PrincipleItem {
  number: string;
  title: string;
  description: string;
}

export interface AboutPageContent {
  badge: string;
  title: string;
  subtitle: string;
  storyHeading: string;
  storyParagraphs: string[];
  principlesBadge: string;
  principlesTitle: string;
  principles: PrincipleItem[];
  stats: { value: string; label: string }[];
  stackBadge: string;
  stackTitle: string;
  stackItems: { name: string; description: string; category: string }[];
  ctaHeadline: string;
  ctaDescription: string;
}

export interface PricingAddon {
  name: string;
  description: string;
  priceNote: string;
}

export interface MaintenancePlan {
  id: string;
  name: string;
  tagline: string;
  price?: string; // TODO(radwan): real price, hide if unset/empty
  features: string[];
}

export interface PricingPageContent {
  badge: string;
  title: string;
  subtitle: string;
  popularBadge: string;
  tiers: PackageTier[];
  guarantees?: string[];
  maintenancePlans?: MaintenancePlan[];
  addonsBadge: string;
  addonsTitle: string;
  addonsSubtitle: string;
  addons: PricingAddon[];
  faqBadge: string;
  faqTitle: string;
  faqs: FaqItem[];
  ctaHeadline: string;
  ctaDescription: string;
}

export interface ProjectTypeOption {
  id: string;
  label: string;
}

export interface TimelineOption {
  id: string;
  label: string;
}

export interface BudgetOption {
  id: string;
  label: string;
}

export interface ContactPageContent {
  badge: string;
  title: string;
  subtitle: string;
  briefTitle: string;
  briefSubtitle: string;
  step1Title: string;
  projectTypes: ProjectTypeOption[];
  step2Title: string;
  timelines: TimelineOption[];
  step3Title: string;
  budgets: BudgetOption[];
  step4Title: string;
  notesPlaceholder: string;
  sendWhatsAppButton: string;
  directContactTitle: string;
  directContactSubtitle: string;
  chatPrompt: string;
  callPrompt: string;
  workingHoursLabel: string;
  workingHoursValue: string;
  locationLabel: string;
  locationValue: string;
}


export interface SystemShowcaseItem {
  id: string;
  slug: string;
  title: string;
  client: string;
  tagline: string;
  description: string;
  image: string;
  accent: string;
  badge: string;
  architecture: {
    frontend: string;
    backend: string;
    database: string;
    realtime: string;
  };
  metrics: {
    label: string;
    value: string;
    change?: string;
  }[];
  keyFeatures: string[];
  workflow: string[];
}

export interface SystemsPageContent {
  badge: string;
  title: string;
  subtitle: string;
  intro: string;
  tabLabel: string;
  items: SystemShowcaseItem[];
  architectureTitle: string;
  architectureSubtitle: string;
  ctaHeadline: string;
  ctaDescription: string;
}


export interface TeamMember {
  number: string;
  name: string;
  role: string;
  isPlaceholder?: boolean;
  placeholderText?: string;
  image?: string;
  initials?: string;
  badge?: string;
  specialties: string[];
  bio?: string;
}

export interface TeamSectionContent {
  badge: string;
  title: string;
  subtitle: string;
  members: TeamMember[];
}

export interface SiteContentData {
  brand: {
    name: string;
    englishTitle: string;
    tagline: string;
    phoneFormatted: string;
    phoneRaw: string;
    facebookUrl: string;
    instagramUrl: string;
    portfolioUrl: string;
    googleBusinessUrl?: string;
    linkedinUrl?: string;
    behanceUrl?: string;
    upworkUrl?: string;
    siteUrl: string;
    logoPath: string;
    freeDomainNote: string;
    location: string;
  };
  navigation: {
    links: NavLink[];
    ctaText: string;
    ctaMessage: string;
    aria: {
      menuOpen: string;
      menuClose: string;
      mainNav: string;
    };
    langSwitchLabel: string;
  };
  hero: {
    badge: string;
    badgeDomainNote: string;
    heading: string;
    subheading: string;
    primaryCtaText: string;
    primaryCtaMessage: string;
    secondaryCtaText: string;
    secondaryCtaHref: string;
    mockupUrl: string;
    previewHeader: {
      title: string;
      subtitle: string;
    };
    previewCards: {
      dentista: { name: string; label: string };
      kemo: { name: string; label: string };
      vantage: { name: string; label: string };
    };
    trustStripLabel: string;
    trustStrip: string[];
  };
  whyUs: {
    badge: string;
    title: string;
    subtitle: string;
    items: WhyUsItem[];
  };
  services: {
    badge: string;
    title: string;
    subtitle: string;
    items: ServiceItem[];
  };
  projects: {
    badge: string;
    title: string;
    subtitle: string;
    featuredLabel: string;
    visitWebsiteLabel: string;
    visitAriaLabel: string;
    moreProjectsText: string;
    portfolioUrl: string;
    items: Project[];
  };
  team: TeamSectionContent;
  founder: {
    badge: string;
    title: string;
    name: string;
    role: string;
    bio: string;
    imagePath: string;
    storyLink: string;
    links: FounderLink[];
  };
  howWeWork: {
    badge: string;
    title: string;
    subtitle: string;
    steps: WorkStep[];
  };
  packages: {
    badge: string;
    title: string;
    subtitle: string;
    popularBadgeDefault: string;
    packageIncludesLabel: string;
    note: string;
    items: PackageTier[];
  };
  faq: {
    badge: string;
    title: string;
    subtitle: string;
    items: FaqItem[];
  };
  finalCta: {
    headline: string;
    description: string;
    ctaText: string;
    ctaMessage: string;
  };
  footer: {
    description: string;
    quickLinksTitle: string;
    contactTitle: string;
    chatText: string;
    location: string;
    bottomTagline: string;
    copyright: string;
  };
  floatingWhatsApp: {
    ariaLabel: string;
    buttonText: string;
    message: string;
  };
  seo: {
    title: string;
    tagline: string;
    description: string;
    keywords: string[];
  };
  servicesPage: ServicesPageContent;
  portfolioPage: PortfolioPageContent;
  aboutPage: AboutPageContent;
  pricingPage: PricingPageContent;
  contactPage: ContactPageContent;
  systemsPage: SystemsPageContent;
}

export const siteContent: Record<Locale, SiteContentData> = {
  ar: {
    brand: {
      name: "Daly Dev",
      englishTitle: "Web & E-Commerce Solutions",
      tagline: "حلول برمجية وتجارة إلكترونية للسوق المصري",
      phoneFormatted: WHATSAPP_PHONE_FORMATTED,
      phoneRaw: WHATSAPP_PHONE_RAW,
      facebookUrl: "https://facebook.com/dalydev.web",
      instagramUrl: "https://instagram.com/dalydev.web",
      portfolioUrl: "https://portofolio-web-alpha-three.vercel.app/",
      googleBusinessUrl: "", // TODO(radwan): Google Business Profile URL
      linkedinUrl: "https://linkedin.com/in/radwan-eldaly-a0b079353",
      behanceUrl: "", // TODO(radwan): Behance Profile URL
      upworkUrl: "", // TODO(radwan): Upwork Agency URL
      siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://dalydev.online",
      logoPath: "/brand/logo.png",
      freeDomainNote: "دومين .online مجاناً لأول سنة باسم براندك",
      location: "القاهرة، مصر",
    },
    navigation: {
      links: [
        { label: "الرئيسية", href: "/" },
        { label: "خدماتنا", href: "/services" },
        { label: "الأنظمة والداشبورد", href: "/systems" },
        { label: "سابقة الأعمال", href: "/portfolio" },
        { label: "الباقات والأسعار", href: "/pricing" },
        { label: "عن الاستوديو", href: "/about" },
        { label: "تواصل معنا", href: "/contact" },
      ],
      ctaText: "اطلب موقعك الآن",
      ctaMessage: "السلام عليكم، حابب أطلب موقع لمشروعي من Daly Dev.",
      aria: {
        menuOpen: "فتح القائمة",
        menuClose: "إغلاق القائمة",
        mainNav: "القائمة الرئيسية",
      },
      langSwitchLabel: "EN",
    },
    hero: {
      badge: "حلول برمجية وتجارة إلكترونية للسوق المصري",
      badgeDomainNote: "دومين .online مجاناً للسنة الأولى",
      heading: "نحوّل مشروعك إلى متجر إلكتروني أو موقع سريع يجذب عملاء أكتر",
      subheading:
        "تصميم وبرمجة مخصصة بأحدث التقنيات، متوافقة مع الموبايل، مع ربط الدفع عند الاستلام (COD) و InstaPay، بالإضافة إلى دومين .online مجاناً لأول سنة باسم براندك.",
      primaryCtaText: "تواصل معنا عبر واتساب",
      primaryCtaMessage:
        "السلام عليكم، محتاج أستفسر عن تصميم وبرمجة موقع لمشروعي مع Daly Dev.",
      secondaryCtaText: "استكشف خدماتنا",
      secondaryCtaHref: "#services",
      mockupUrl: "yourbrand.online",
      previewHeader: {
        title: "نماذج من الأعمال السابقة",
        subtitle: "Next.js, Shopify, InstaPay & COD",
      },
      previewCards: {
        dentista: { name: "Dentista", label: "متجر مستلزمات أسنان" },
        kemo: { name: "Kemo", label: "متجر أحذية رياضية" },
        vantage: { name: "Vantage", label: "منصة تحليل أداء" },
      },
      trustStripLabel: "التقنيات ووسائل الدفع المدعومة:",
      trustStrip: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind",
        "Shopify",
        "InstaPay",
        "COD",
      ],
    },
    whyUs: {
      badge: "لماذا نحن",
      title: "ليه تختار Daly Dev لمشروعك؟",
      subtitle:
        "نركز على التفاصيل التقنية وتجربة العميل التي ترفع مبيعاتك وتوفر عليك المجهود",
      items: [
        {
          id: "speed",
          title: "يفتح بسرعة على باقات الموبايل",
          description:
            "مواقع مبنية بـ Next.js و React، تفتح في أقل من ثانية حتى مع ضعف الإنترنت لضمان عدم خسارة أي عميل محتمل.",
        },
        {
          id: "checkout",
          title: "تجربة شراء مصممة للمستخدم المصري",
          description:
            "دعم InstaPay والدفع عند الاستلام (COD) في خطوات واضحة ومباشرة تناسب سلوك الشراء الحقيقي في مصر.",
        },
        {
          id: "all-in-one",
          title: "باقة متكاملة جاهزة للانطلاق فوراً",
          description:
            "تصميم، برمجة، استضافة، ودومين .online مجاني بدون أي تعقيد تقني أو اشتراكات شهرية مفاجئة عليك.",
        },
      ],
    },
    services: {
      badge: "خدماتنا المتخصصة",
      title: "حلول برمجية مصممة خصيصاً لاحتياج بيزنسك",
      subtitle:
        "نقدم لك بنية تقنية قوية وتصاميم عصرية تميزك عن المنافسين وتضاعف تحويل الزوار لعملاء",
      items: [
        {
          id: "ecommerce",
          title: "المتاجر الإلكترونية (E-Commerce)",
          description:
            "سلة مشتريات ذكية، إدارة مخزون، ولوحة تحكم سهلة لمتابعة الأوردرات بكل سهولة وسرعة.",
          deliverables: [
            "سلة مشتريات ذكية Cart Drawer",
            "إدارة المخزون والتصنيفات",
            "تأكيد تحويلات InstaPay و COD",
            "لوحة تحكم الطلبات والعملاء",
          ],
        },
        {
          id: "corporate",
          title: "مواقع الشركات والخدمات",
          description:
            "واجهات احترافية للشركات والعيادات ومقدمي الخدمات لزيادة الثقة والظهور في محركات البحث.",
          deliverables: [
            "واجهات عصرية تعكس ثقة البراند",
            "تهيئة محركات البحث الأساسية SEO",
            "نماذج حجز وتواصل سريعة",
            "دومين .online مجاناً لأول سنة",
          ],
        },
        {
          id: "landing-pages",
          title: "صفحات الهبوط للإعلانات (Landing Pages)",
          description:
            "صفحات سريعة مصممة لحملات فيسبوك وجوجل لرفع معدل التحويل واستقبال الطلبات فوراً.",
          deliverables: [
            "يفتح بسرعة على الموبايل لتقليل تكلفة النقرة",
            "تصميم لزيادة التحويل المباشر",
            "ربط فوري بواتساب وميتا بيكسل",
            "متوافق تماماً مع الهواتف الذكية",
          ],
        },
        {
          id: "shopify",
          title: "تخصيص وتطوير متاجر Shopify",
          description:
            "سيكشنز مخصصة بـ Liquid، سلة مشتريات منزلقة (Cart Drawer)، وتحسين تجربة الموبايل لزيادة الطلبات.",
          deliverables: [
            "سيكشنز مخصصة بـ Liquid",
            "سلة منزلقة Cart Drawer سريعة",
            "تحسين تجربة وتصفح الموبايل",
            "تطوير وتعديل الثيمات الجاهزة",
          ],
        },
      ],
    },
    projects: {
      badge: "سابقة الأعمال",
      title: "مشاريع شغالة في السوق ومصممة للسرعة",
      subtitle: "نماذج حقيقية لمتاجر وتطبيقات ويب قمنا بتنفيذها وتطويرها في السوق",
      featuredLabel: "مشروع مميز",
      visitWebsiteLabel: "زيارة الموقع",
      visitAriaLabel: "زيارة موقع",
      moreProjectsText: "استكشف معرض الأعمال الكامل",
      portfolioUrl: "/portfolio",
      items: [
        {
          slug: "dentista",
          title: "Dentista",
          category: "متجر إلكتروني",
          description:
            "متجر لمستلزمات عيادات الأسنان، بتصفح ثنائي اللغة وتصنيفات واضحة وتصميم طبي أنيق وعالي السرعة.",
          tags: ["Next.js", "TypeScript", "Tailwind"],
          image: "/projects/dentista.webp",
          accent: "#0D9488",
        },
        {
          slug: "mg-home",
          title: "MG Home",
          category: "موقع خدمي",
          description:
            "موقع لشركة خدمات صيانة منزلية وتكييفات، مصمم لسرعة الحجز والتواصل المباشر عبر واتساب والاتصال من إعلانات جوجل.",
          tags: ["Next.js", "SEO", "Google Ads"],
          url: "https://www.mg-home.online",
          image: "/projects/mg-home.webp",
          accent: "#10B981",
        },
        {
          slug: "disney-kidz",
          title: "Disney Kidz",
          category: "Shopify",
          description:
            "تطوير متجر ملابس أطفال: قائمة موبايل، Cart Drawer، وسيكشنز مخصصة وحل مشاكل العرض على الموبايل.",
          tags: ["Shopify", "Liquid", "CSS"],
          image: "/projects/disney-kidz.webp",
          accent: "#8B5CF6",
        },
        {
          slug: "aqua",
          title: "Aqua Filters",
          category: "متجر إلكتروني",
          description:
            "متجر إلكتروني لأنظمة وفلاتر تنقية المياه المنزلية ومبردات المياه، بتصميم عصري يبرز جودة ونقاء المنتجات وسهولة الطلب.",
          tags: ["Next.js", "React", "Tailwind CSS"],
          image: "/projects/aqua.webp",
          accent: "#0284C7",
        },
        {
          slug: "lamaat-jeddah",
          title: "لمعة جدة (Lamaat Jeddah)",
          category: "موقع خدمي",
          description:
            "موقع للشركة الأولى لخدمات النظافة والتعقيم الفندقي بجدة، مصمم لحجز المواعيد الفوري والاتصال المباشر من حملات التسويق.",
          tags: ["Next.js", "SEO", "Lead Generation"],
          image: "/projects/lamaat-jeddah.webp",
          accent: "#16A34A",
        },
        {
          slug: "future-steel",
          title: "Future Steel (عمارات عوف)",
          category: "موقع شركات",
          description:
            "موقع لمصنع حدادة متخصص في تنفيذ الأبواب والبوابات والمظلات والهناجر في المنطقة الشرقية بالسعودية، مصمم لعرض المشاريع الميدانية.",
          tags: ["Next.js", "Tailwind", "Industrial B2B"],
          image: "/projects/future-steel.webp",
          accent: "#D97706",
        },
        {
          slug: "eldaly-wood",
          title: "منظومة الدالي (Eldaly Wood ERP)",
          category: "تطبيق ويب",
          description:
            "نظام ويب إداري متكامل لمتابعة مخزون الألواح الخشبية (MDF، كونتر، قشرة) ومراقبة المبيعات والفواتير ومدفوعات العملاء والموردين.",
          tags: ["Next.js", "React", "ERP Dashboard"],
          image: "/projects/eldaly-wood.webp",
          accent: "#EAB308",
        },
        {
          slug: "kemo",
          title: "Kemo",
          category: "متجر إلكتروني",
          description:
            "متجر أحذية رياضية بعرض منتجات أنيق وانتقالات سلسة وتصفح مريح للتشكيلات والمقاسات.",
          tags: ["Next.js", "React", "Tailwind"],
          image: "/projects/kemo.webp",
          accent: "#F59E0B",
        },
        {
          slug: "vantage",
          title: "Vantage",
          category: "تطبيق ويب",
          description:
            "منصة لتحليل أداء لاعبي التنس بواجهة هادئة وسريعة تحوّل بيانات المباريات لتعديلات عملية.",
          tags: ["Next.js", "TypeScript", "Tailwind"],
          image: "/projects/vantage.webp",
          accent: "#2563EB",
        },
      ],
    },
    team: {
      badge: "فريق العمل المتخصص",
      title: "الكفاءات التقنية والتسويقية خلف نجاح مشاريعك",
      subtitle: "فريق عمل متكامل يجمع بين الهندسة البرمجية وتطوير المتاجر وإدارة الحملات الإعلانية لتحقيق أعلى نمو وعائد على الاستثمار لبيزنسك.",
      members: [
        {
          number: "01",
          name: "رضوان الدالي",
          role: "Founder & Web Developer",
          image: "/founder.webp",
          initials: "RE",
          badge: "مؤسس الاستوديو",
          specialties: ["Next.js & React", "Shopify Stores", "Web ERP Systems", "Code Architecture"],
          bio: "مطور ويب متخصص في بناء المواقع والمتاجر الإلكترونية السريعة وعالية التحويل، وتطوير أنظمة الويب المخصصة للشركات والمصانع بالسوق المصري.",
        },
        {
          number: "02",
          name: "علي محمد",
          role: "Google Ads Manager",
          image: "/ali-mohammed.webp",
          initials: "AM",
          badge: "متخصص معتمد",
          specialties: ["Google Search & PMax", "Conversion API (CAPI)", "ROAS Scaling", "Lead Generation"],
          bio: "خبير معتمد في إطلاق وإدارة حملات Google Ads و Performance Max وربط Conversion API (CAPI) لتعظيم العائد على الإنفاق الإعلاني وتحقيق أعلى تحويلات.",
        },
        {
          number: "03",
          name: "أخصائي ميديا بايينج",
          role: "Media Buyer",
          isPlaceholder: true,
          placeholderText: "قريباً",
          initials: "MB",
          badge: "شاغر معتمد",
          specialties: ["Meta Ads (FB & IG)", "Audience Targeting", "Creative Testing", "Scale Strategies"],
        },
        {
          number: "04",
          name: "أخصائي إعلانات تيك توك",
          role: "TikTok Ads Specialist",
          isPlaceholder: true,
          placeholderText: "قريباً",
          initials: "TT",
          badge: "شاغر معتمد",
          specialties: ["TikTok Ads Manager", "Spark Ads & Trends", "E-Commerce Funnels", "Pixel Tracking"],
        },
      ],
    },
    founder: {
      badge: "عن المطوّر",
      title: "مين وراء Daly Dev؟",
      name: "رضوان الدالي",
      role: "مؤسس ومطوّر ويب في Daly Dev",
      bio: "أنا رضوان الدالي، مطوّر ويب من القاهرة بخبرة +2 سنة في بناء مواقع ومتاجر سريعة ومتوافقة مع الموبايل باستخدام Next.js و React و Shopify. بنفّذ مشروعك بنفسي من أول الفكرة لحد الإطلاق بدون وسطاء.",
      imagePath: "/founder.jpg",
      storyLink: "اقرأ قصة الاستوديو وفلسفتنا",
      links: [
        {
          label: "سابقة الأعمال الكاملة",
          href: "https://portofolio-web-alpha-three.vercel.app/",
          iconName: "portfolio",
        },
        {
          label: "أعمال Shopify",
          href: "https://noil-delta.vercel.app/",
          iconName: "shopify",
        },
        {
          label: "LinkedIn",
          href: "https://linkedin.com/in/radwan-eldaly-a0b079353",
          iconName: "linkedin",
        },
        {
          label: "GitHub",
          href: "https://github.com/RadwanEldaly",
          iconName: "github",
        },
      ],
    },
    howWeWork: {
      badge: "رحلة العمل",
      title: "كيف ننفذ موقعك خطوة بخطوة؟",
      subtitle: "آلية عمل واضحة ومرتبة تضمن سرعة التنفيذ وتسليم المشروع في وقته",
      steps: [
        {
          step: "01",
          title: "نتكلم ونفهم مشروعك",
          description:
            "جلسة استماع وتنسيق لفهم هوية براندك، نوعية عملائك، والهدف المحدد من الموقع أو المتجر.",
        },
        {
          step: "02",
          title: "نصمم ونعرض عليك النسخة الأولية",
          description:
            "نعد نموذج التصميم المبدئي وتوزيع الواجهات ونتأكد من ملاءمته لتجربة المستخدم قبل البرمجة.",
        },
        {
          step: "03",
          title: "نبرمج ونربط الدفع والدومين",
          description:
            "بناء الكود الفعلي وربط وسائل الدفع (InstaPay / COD) وحجز دومين .online المجاني وتهيئته.",
        },
        {
          step: "04",
          title: "نطلق الموقع ونسلمك كل حاجة",
          description:
            "اختبار أداء فائق وسرعة على الهواتف، إطلاق الموقع رسمياً، وتسليمك كافة الصلاحيات.",
        },
      ],
    },
    packages: {
      badge: "الباقات والعروض",
      title: "اختر الباقة المناسبة لمرحلة نمو بيزنسك",
      subtitle: "باقات متكاملة تشمل كل ما تحتاجه للظهور أونلاين والانطلاق بدون مصاريف مفاجئة",
      popularBadgeDefault: "الأكثر طلباً",
      packageIncludesLabel: "محتويات الباقة:",
      note: "الدومين مجاني للسنة الأولى، والتجديد بعدها على العميل.",
      items: [
        {
          id: "landing-page",
          name: "باقة البداية (Landing Page)",
          tagline: "مناسبة للمنتج الواحد أو الحملات الإعلانية المركزة والمباشرة",
          features: [
            "صفحة هبوط احترافية عالية التحويل",
            "دومين .online مجاني لأول سنة",
            "ربط واتساب مباشر لاستقبال الاستفسارات والطلبات",
            "تصميم فائق السرعة ومتوافق مع الموبايل بنسبة 100%",
            "بنية برمجية مهيأة للإعلانات الممولة وميتا بيكسل",
          ],
          ctaText: "استفسر عن الباقة عبر واتساب",
          whatsappMessage:
            "السلام عليكم، حابب أستفسر عن باقة البداية (Landing Page) من Daly Dev.",
          isPopular: false,
        },
        {
          id: "business-pro",
          name: "باقة الأعمال (Business Pro)",
          tagline: "الخيار الأمثل للشركات والعيادات ومقدمي الخدمات الباحثين عن التميز",
          features: [
            "موقع متكامل متعدد الصفحات (الرئيسية، الخدمات، عنا، اتصل بنا)",
            "تهيئة SEO أساسي للظهور والمنافسة في بحث جوجل",
            "دومين .online مجاني لأول سنة",
            "لوحة تحكم سهلة وسلسة لإدارة وتعديل المحتوى",
            "تصميم عصري يعكس احترافية وثقة البراند",
          ],
          ctaText: "استفسر عن الباقة عبر واتساب",
          whatsappMessage:
            "السلام عليكم، حابب أستفسر عن باقة الأعمال (Business Pro) من Daly Dev.",
          isPopular: true,
          popularBadge: "الأكثر طلباً",
        },
        {
          id: "ecommerce",
          name: "باقة المتاجر (E-Commerce)",
          tagline: "متجر متكامل لبيع المنتجات وإدارتها واستقبال المدفوعات والطلبات",
          features: [
            "متجر متكامل لعرض المنتجات وتصنيفاتها بوضوح",
            "سلة مشتريات ذكية وسريعة (Cart Drawer)",
            "ربط الدفع عند الاستلام (COD) وتأكيد تحويلات InstaPay",
            "دومين .online مجاني لأول سنة",
            "لوحة تحكم كاملة لإدارة الأوردرات والعملاء والمخزون",
          ],
          ctaText: "استفسر عن الباقة عبر واتساب",
          whatsappMessage:
            "السلام عليكم، حابب أستفسر عن باقة المتاجر (E-Commerce) من Daly Dev.",
          isPopular: false,
        },
      ],
    },
    faq: {
      badge: "الأسئلة الشائعة",
      title: "كل ما تحتاج معرفته قبل البدء معنا",
      subtitle: "إجابات شفافة عن تفاصيل الاستلام والتكلفة والدعم الفني",
      items: [
        {
          question: "كم يستغرق تنفيذ الموقع أو المتجر؟",
          answer:
            "من 3 إلى 7 أيام عمل حسب حجم المشروع والمتطلبات المحددة بعد استلام كافة التفاصيل والمحتوى من العميل.",
        },
        {
          question: "هل أحتاج لشراء دومين أو استضافة بشكل منفصل؟",
          answer:
            "لا، الباقات تشمل دومين .online مجاني لأول سنة وتجهيز الاستضافة السحابية بالكامل بدون أي تعقيد أو مصاريف مخفية.",
        },
        {
          question: "كيف أستلم المدفوعات من العملاء في مصر؟",
          answer:
            "نربط المتجر بالدفع عند الاستلام (COD) وتأكيد تحويلات InstaPay بسهولة ووضوح للمشتري مع إرسال إشعارات الأوردرات لبريدك أو واتساب.",
        },
      ],
    },
    finalCta: {
      headline: "جاهز تنقل بيزنسك لموقع حقيقي؟",
      description:
        "تواصل معنا الآن مباشرة عبر واتساب لمناقشة فكرة مشروعك والحصول على استشارة سريعة مجانية.",
      ctaText: "تواصل معنا عبر واتساب",
      ctaMessage:
        "السلام عليكم، جاهز أبدأ مشروعي مع Daly Dev وعايز أستفسر عن الخطوات والتفاصيل.",
    },
    footer: {
      description:
        "استوديو تطوير مواقع ومتاجر إلكترونية عالية السرعة، مصممة خصيصاً للمستخدم والسوق المصري بربط InstaPay و COD ودومين .online مجاني.",
      quickLinksTitle: "صفحات الموقع",
      contactTitle: "تواصل مباشر",
      chatText: "محادثة واتساب سريعة",
      location: "القاهرة، مصر",
      bottomTagline: "Daly Dev | تصميم وبرمجة المواقع والمتاجر الإلكترونية",
      copyright: "© 2026 Daly Dev. جميع الحقوق محفوظة.",
    },
    floatingWhatsApp: {
      ariaLabel: "محادثة واتساب سريعة",
      buttonText: "تواصل عبر واتساب",
      message: "السلام عليكم، حابب أستفسر عن خدمات وتصميم المواقع من Daly Dev.",
    },
    seo: {
      title: "Daly Dev | استوديو تطوير المواقع والمتاجر الإلكترونية في مصر",
      tagline: "تصميم وبرمجة مواقع ومتاجر إلكترونية احترافية",
      description:
        "تصميم وبرمجة مخصصة بأحدث التقنيات (Next.js & Shopify)، متوافقة 100% مع الموبايل، مع ربط InstaPay والدفع عند الاستلام (COD) ودومين .online مجاناً لأول سنة.",
      keywords: [
        "تصميم مواقع في مصر",
        "تطوير متاجر إلكترونية مصر",
        "متجر إلكتروني احترافي",
        "Next.js Egypt",
        "Shopify Egypt",
        "ربط InstaPay",
        "الدفع عند الاستلام",
        "دومين مجاني",
        "Daly Dev",
        "رضوان الدالي",
      ],
    },
    servicesPage: {
      badge: "الخدمات الهندسية",
      title: "حلول برمجية متطورة مصممة لتنمية بيزنسك",
      subtitle:
        "نحن لا نستخدم قوالب ووردبريس بطيئة؛ نبني لك كوداً مخصصاً فائق السرعة والأمان يرفع معدلات التحويل ويمنح عميلك تجربة سلسة.",
      intro:
        "في Daly Dev نركز على القيمة الحقيقية: موقع سريع، شكل براند موثوق، وتجربة شراء بدون تعقيد تناسب سلوك المستهلك المصري.",
      catalog: [
        {
          id: "ecommerce",
          title: "متاجر إلكترونية",
          line: "سلة ومخزون ولوحة طلبات مع دفع عند الاستلام و InstaPay.",
          techIds: ["nextjs", "instapay"],
          expandedSummary:
            "إطار عمل React بنبني بيه المواقع والمتاجر. الصفحات بتتجهز من السيرفر، فبتفتح بسرعة وبتظهر كويس في محركات البحث، مع ربط الدفع عند الاستلام وتأكيد تحويلات InstaPay.",
          chips: ["Next.js", "COD", "InstaPay"],
          timeline: "من 5 إلى 7 أيام",
        },
        {
          id: "corporate",
          title: "مواقع شركات",
          line: "موقع واضح لشركتك يظهر في نتائج بحث جوجل ويفتح بسرعة.",
          techIds: ["nextjs", "tailwindcss"],
          expandedSummary:
            "إطار عمل React بنبني بيه المواقع والمتاجر. الصفحات بتتجهز من السيرفر، فبتفتح بسرعة وبتظهر كويس في محركات البحث، وبنصمم الواجهات بـ Tailwind CSS بشكل متسق على الموبايل والتابلت والكمبيوتر.",
          chips: ["Next.js", "SEO", "React"],
          timeline: "من 5 إلى 8 أيام",
        },
        {
          id: "landing-pages",
          title: "صفحات هبوط",
          line: "صفحات مصممة لتحويل زوار الإعلانات لطلبات مع ربط مباشر بواتساب.",
          techIds: ["nextjs", "meta", "whatsapp"],
          expandedSummary:
            "نبني الصفحة بـ Next.js عشان تفتح بسرعة على باقات الموبايل، ونربطها بـ Meta Pixel لقياس زيارات وطلبات الإعلانات، مع أزرار WhatsApp جاهزة لاستقبال الطلبات فوراً.",
          chips: ["Next.js", "Pixel", "WhatsApp"],
          timeline: "من 3 إلى 4 أيام",
        },
        {
          id: "shopify",
          title: "تطوير Shopify",
          line: "تخصيص ثيمات Liquid وتطوير سلة منزلقة سريعة.",
          techIds: ["shopify"],
          expandedSummary:
            "منصة متاجر جاهزة. بنخصص الثيم بلغة Liquid وبنبني سلة منزلقة بدل ما تستخدم قالب جاهز زي ما هو، مع تحسين عرض المنتجات على الموبايل.",
          chips: ["Shopify", "Liquid", "Cart Drawer"],
          timeline: "من 3 إلى 5 أيام",
        },
        {
          id: "google-ads",
          title: "إعلانات جوجل",
          line: "حملات إعلانية مستهدفة تجلب عملاء مؤهلين وعائداً قابلاً للقياس.",
          techIds: ["google-ads", "google-tag-manager"],
          expandedSummary:
            "بنجهز حملات البحث وPerformance Max ونربط التتبع بـ Google Tag Manager، عشان تعرف كل حملة جابت كام عميل.",
          chips: ["Search", "Performance Max", "Tracking"],
          timeline: "من 2 إلى 3 أيام",
        },
        {
          id: "sales-systems",
          title: "أنظمة المبيعات والداشبورد",
          line: "تتبع العملاء المحتملين والمبيعات والتقارير في لوحة تحكم واحدة.",
          techIds: ["nextjs", "supabase", "typescript"],
          expandedSummary:
            "نبني الواجهة بـ Next.js، ونستخدم Supabase لقاعدة البيانات وتسجيل الدخول في الأنظمة واللوحات اللي محتاجة بيانات مخزنة، وبنكتب الكود كله بـ TypeScript عشان الأخطاء تظهر وإحنا بنشتغل، مش بعد ما الموقع يوصل لك.",
          chips: ["CRM", "Pipeline", "Reports"],
          timeline: "من 7 إلى 14 يوماً",
        },
      ],
      items: [
        {
          id: "ecommerce",
          number: "01",
          title: "المتاجر الإلكترونية المخصصة (Next.js & React)",
          tagline: "موقع يفتح في أقل من ثانية ويتحمل ضغط الزيارات وقت الحملات الإعلانية",
          description:
            "نطوّر متاجرك الإلكترونية باستخدام Next.js و Tailwind CSS، مع سلة مشتريات منزلقة ذكية لا تتطلب إعادة تحميل الصفحة، وربط كامل مع InstaPay والدفع عند الاستلام.",
          features: [
            "تصفح كتالوج فائق السرعة وفلاتر ذكية حسب السعر والمقاس واللون",
            "سلة منزلقة Cart Drawer ذكية ترفع متوسط قيمة الطلب AOV",
            "صفحة دفع محلية مخصصة بدون تعقيد تدعم InstaPay و COD",
            "لوحة تحكم إدارية سهلة لإدارة المنتجات والطلبات والتخفيضات",
          ],
          deliverables: [
            "متجر كامل بـ Next.js و React",
            "ربط الدومين والاستضافة السحابية",
            "لوحة تحكم لإدارة المنتجات",
            "دعم فني وتدريب على الاستخدام",
          ],
          techStack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS"],
          idealFor: "البراندات، المتاجر المحلية، والشركات التي تحتاج تجربة بيع متطورة",
          timeline: "من 5 إلى 7 أيام عمل",
        },
        {
          id: "shopify",
          number: "02",
          title: "تطوير وتخصيص متاجر Shopify الاحترافية",
          tagline: "تعديلات برمجية عميقة وتحسين واجهات الموبايل لزيادة مبيعات متجرك القائم",
          description:
            "إذا كنت تعتمد على Shopify، فنحن نساعدك على تجاوز قيود الثيمات المجانية من خلال بناء سيكشنز مخصصة بلغة Liquid، وسلة Cart Drawer سريعة، وتحسين سرعة التحميل.",
          features: [
            "برمجة سيكشنز مخصصة في الثيم باستخدام Liquid و JavaScript",
            "تطوير سلة منزلقة Cart Drawer مع مؤشر للشحن المجاني",
            "حل مشاكل العرض والتنسيق على مختلف مقاسات الهواتف",
            "ربط بيكسل الإعلانات وتطبيقات التتبع دون إبطاء المتجر",
          ],
          deliverables: [
            "كود Liquid نظيف متوافق مع معايير شوبيفاي",
            "تحسين مؤشرات Core Web Vitals",
            "تعديل وتنسيق الخطوط العربية والاتجاه RTL",
          ],
          techStack: ["Shopify Liquid", "HTML5", "CSS3 / Sass", "JavaScript"],
          idealFor: "أصحاب متاجر Shopify الذين يعانون من بطء المتجر أو ضعف تحويل الموبايل",
          timeline: "من 3 إلى 5 أيام عمل",
        },
        {
          id: "corporate",
          number: "03",
          title: "مواقع الشركات، العيادات، والخدمات المهنية",
          tagline: "واجهات مؤسسية تعكس احترافية شركتك وتبني الثقة مع عملائك وشركائك",
          description:
            "موقع الشركة ليس مجرد كارت شخصي، بل أداة لإقناع العميل بجدارتك. نصمم واجهات راقية للشركات والعيادات ومكاتب الاستشارات مع نماذج حجز واستفسار مهيأة للـ SEO.",
          features: [
            "تصميم واجهات براند تعكس الهوية المؤسسية باحترافية تامة",
            "تهيئة محركات البحث الأساسية (Technical & On-Page SEO) للتصدر محلياً",
            "نماذج تواصل وحجز مواعيد سريعة موصولة مباشرة بواتساب وبريدك",
            "دعم كامل للغتين العربية والإنجليزية مع ضبط الخطوط والاتجاهات",
          ],
          deliverables: [
            "موقع متعدد الصفحات (الرئيسية، عنا، الخدمات، اتصل بنا)",
            "تهيئة خرائط الموقع Sitemap وبيانات Schema للمؤسسات",
            "دومين .online مجاناً لأول سنة",
          ],
          techStack: ["Next.js", "Tailwind CSS", "Framer Motion", "SEO Schema"],
          idealFor: "الشركات، العيادات الطبية، المكاتب الهندسية، ومقدمي الخدمات",
          timeline: "من 4 إلى 6 أيام عمل",
        },
        {
          id: "landing-pages",
          number: "04",
          title: "صفحات الهبوط الإعلانية عالية التحويل",
          tagline: "صفحات سريعة مصممة خصيصاً لحملات فيسبوك وجوجل لتحقيق أعلى عائد على الإنفاق",
          description:
            "كل ثانية تأخير في فتح صفحة الإعلان تكلّفك خسارة 20% من عملائك. نبني صفحات هبوط تفتح في لمح البصر مع تسلسل إقناع مدروس ومسار شراء مباشر نحو واتساب.",
          features: [
            "سرعة تحميل قياسية (أقل من ثانية على شبكات الـ 4G)",
            "هيكلية بصرية تركز على إبراز المنتج وعرض القيمة والشهادات الواقعية",
            "أزرار Call-to-Action واضحة تفتح واتساب برسالة مجهزة مسبقاً",
            "جاهزية كاملة لربط Meta Pixel، TikTok Pixel، و Google Tag Manager",
          ],
          deliverables: [
            "صفحة هبوط فائقة السرعة ومتوافقة مع الموبايل",
            "ربط دومين فرعي أو رئيسي مجاني",
            "إعداد أحداث التحويل Conversion Events",
          ],
          techStack: ["Next.js", "Tailwind CSS", "Meta Pixel Integration"],
          idealFor: "المسوقين، صناع المحتوى، وأصحاب العروض الخاصة والمنتجات الواحدة",
          timeline: "من 2 إلى 3 أيام عمل",
        },
      ],
      comparisonTitle: "ليه كود Daly Dev يتفوق على ووردبريس والقوالب الجاهزة؟",
      comparisonSubtitle:
        "مقارنة عملية بين أسلوبنا الهندسي الحديث وبناء المواقع بالطرق التقليدية القديمة",
      comparisonRows: [
        {
          aspect: "سرعة التحميل على الموبايل",
          dalyDev: "أقل من 0.8 ثانية (كود Next.js نقي ومضغوط)",
          traditional: "من 4 إلى 8 ثوانٍ بسبب كثرة الإضافات والملفات غير الضرورية",
        },
        {
          aspect: "تجربة المستخدم وسلوك الشراء",
          dalyDev: "مخصصة للمشتري المصري (دعم InstaPay و COD وسلة ذكية)",
          traditional: "قوالب أجنبية معربة بشكل ركيك تسبب ارتباك المشتري",
        },
        {
          aspect: "الأمان والاستقرار",
          dalyDev: "أعلى درجات الأمان واستضافة سحابية عالمية بدون ثغرات إضافات",
          traditional: "عرضة متكررة للاختراق وتلف الموقع بعد تحديثات الإضافات",
        },
        {
          aspect: "سرعة التسليم والتنفيذ",
          dalyDev: "من 3 إلى 7 أيام عمل بتواصل مباشر مع المطوّر",
          traditional: "من 3 إلى 8 أسابيع وسط سلسلة من الوسطاء والمسؤولين",
        },
        {
          aspect: "التكلفة والمصاريف اللاحقة",
          dalyDev: "سعر ثابت شفاف بدون اشتراكات إضافات شهرية أو سنوية مفاجئة",
          traditional: "مصاريف تجديد سنوية مرتفعة للاستضافات وثيمات وووردبريس",
        },
      ],
      processTitle: "كيف نضمن جودة التنفيذ في كل مرحلة؟",
      processSubtitle: "منهجية واضحة ومحددة تبدأ من الفكرة وتستمر حتى ما بعد الإطلاق",
      ctaHeadline: "حابب تناقش تفاصيل مشروعك معنا؟",
      ctaDescription:
        "تواصل معنا الآن عبر واتساب للحصول على استشارة فنية مجانية وتحديد أفضل حل يناسب طبيعة بيزنسك.",
    },
    portfolioPage: {
      badge: "معرض الأعمال ودراسات الحالة",
      title: "مشاريع حقيقية تعمل في السوق المصري والخليجي",
      subtitle:
        "نماذج من المتاجر وتطبيقات الويب التي بنيناها وطورناها لعملائنا في مصر والمنطقة العربية، مصممة لتحقيق نتائج فعلية.",
      filterAll: "جميع المشاريع",
      filterEcommerce: "متاجر إلكترونية",
      filterShopify: "متاجر Shopify",
      filterApps: "تطبيقات ومواقع خدمات",
      visitLiveLabel: "زيارة الموقع الحي",
      items: [
        {
          slug: "dentista",
          title: "Dentista",
          category: "ecommerce",
          clientType: "متجر مستلزمات عيادات الأسنان",
          accent: "#0D9488",
          domain: "dentista-clinic.store",
          description:
            "منصة تجارة إلكترونية متخصصة لمستلزمات وأدوات عيادات الأسنان في مصر، تتميز بتصفح ثنائي اللغة منظم وسريع جداً.",
          challenge:
            "كان العميل يحتاج إلى متجر يسهل على أطباء الأسنان تصفح مئات الأصناف وتصنيفاتها المعقدة وطلبها مباشرة عبر الهاتف أو الدفع عند الاستلام.",
          solution:
            "قمنا ببناء متجر كامل بـ Next.js مع شجرة تصنيفات واضحة وبحث فوري وسلة منزلقة Cart Drawer ودعم تأكيد تحويلات InstaPay المباشرة.",
          tags: ["Next.js 16", "TypeScript", "Tailwind CSS", "InstaPay Ready"],
          image: "/projects/dentista.webp",
          metrics: ["سرعة تحميل 0.8 ثانية", "توافق كامل مع الموبايل", "تصفح عربي / إنجليزي"],
          isFeatured: true,
        },
        {
          slug: "mg-home",
          title: "MG Home",
          category: "apps",
          clientType: "موقع صيانة وتكييفات وأجهزة منزلية",
          accent: "#10B981",
          domain: "mg-home.online",
          description:
            "موقع لشركة خدمات صيانة منزلية وتكييفات، مصمم خصيصاً لاستقبال طلبات الصيانة المباشرة من حملات بحث جوجل وإعلانات فيسبوك.",
          challenge:
            "العميل يحتاج إلى تحويل أكبر عدد ممكن من الباحثين عن خدمات الصيانة العاجلة إلى اتصالات هاتفية ومحادثات واتساب فورية.",
          solution:
            "بناء صفحات هبوط سريعة جداً مع أزرار اتصال وواتساب عائمة وظاهرة دائماً، وتهيئة متكاملة مع Google Ads و SEO.",
          tags: ["Next.js", "SEO", "Google Ads", "Lead Generation"],
          image: "/projects/mg-home.webp",
          metrics: ["تحميل أقل من ثانية واحدة", "أزرار اتصال سريع مباشرة", "تصدر نتائج البحث المحلية"],
          url: "https://www.mg-home.online",
          isFeatured: true,
        },
        {
          slug: "aqua",
          title: "Aqua Filters",
          category: "ecommerce",
          clientType: "متجر فلاتر ومنقيات مياه ومبردات",
          accent: "#0284C7",
          domain: "aqua-filters.store",
          description:
            "متجر إلكتروني لأنظمة وفلاتر تنقية المياه المنزلية ومبردات المياه، بتصميم عصري يبرز جودة ونقاء المنتجات وسهولة الطلب المباشر.",
          challenge:
            "توضيح الفروق التقنية بين مراحل الفلاتر ومواصفات الأجهزة للعميل لتمكينه من اختيار الفلتر المناسب لمنزله بسهولة وثقة.",
          solution:
            "تصميم كتالوج منتجات أنيق مع تقسيم واضح للأصناف (فلاتر RO، مبردات، شاور) وتسهيل الطلب المباشر عبر واتساب والدفع عند الاستلام.",
          tags: ["Next.js", "React", "Tailwind CSS", "E-Commerce"],
          image: "/projects/aqua.webp",
          metrics: ["تصفح مريح للكتالوج", "طلب سريع بلمسة واحدة", "تصميم هادئ وعصري"],
          isFeatured: true,
        },
        {
          slug: "lamaat-jeddah",
          title: "لمعة جدة (Lamaat Jeddah)",
          category: "apps",
          clientType: "خدمات نظافة وتعقيم فندقي بجدة",
          accent: "#16A34A",
          domain: "lamaat-jeddah.com",
          description:
            "موقع للشركة الأولى لخدمات النظافة والتعقيم الفندقي بجدة، مصمم لحجز المواعيد الفوري والاتصال المباشر من حملات التسويق.",
          challenge:
            "الحصول على حجوزات فورية وسريعة من عملاء المنازل والشركات والفنادق في جدة مع سهولة اختيار الباقة والخدمة.",
          solution:
            "واجهة سريعة ومريحة مع مؤشرات ثقة واضحة (ضمان ذهبي، مواد آمنة) وأزرار حجز فوري عبر واتساب والاتصال.",
          tags: ["Next.js", "SEO", "Lead Generation", "Mobile UX"],
          image: "/projects/lamaat-jeddah.webp",
          metrics: ["حجز فوري في 3 خطوات", "تقييم 4.98 نجوم", "اتصال هاتفي مباشر"],
          isFeatured: true,
        },
        {
          slug: "future-steel",
          title: "Future Steel (عمارات عوف)",
          category: "apps",
          clientType: "مصنع حدادة وهياكل ومظلات وهناجر",
          accent: "#D97706",
          domain: "futuresteel-sa.com",
          description:
            "موقع تعريفي وتسويقي لمصنع حدادة متخصص في تنفيذ الأبواب والبوابات والمظلات والهناجر في المنطقة الشرقية بالسعودية.",
          challenge:
            "عرض المشاريع المنفذة الكبرى وتفاصيل الهناجر والمظلات لجذب مقاولي البناء وأصحاب المشاريع والشركات.",
          solution:
            "تصميم واجهة صناعية قوية تعرض نماذج الأعمال الميدانية مع زر طلب معاينة مجانية عبر واتساب.",
          tags: ["Next.js", "Tailwind CSS", "Industrial B2B", "SEO"],
          image: "/projects/future-steel.webp",
          metrics: ["طلب معاينة بلمسة واحدة", "عرض مشاريع ميداني", "مهيأ لمحركات البحث"],
          isFeatured: false,
        },
        {
          slug: "eldaly-wood",
          title: "منظومة الدالي (Eldaly Wood ERP)",
          category: "apps",
          clientType: "لوحة تحكم وإدارة مخزون وماليات",
          accent: "#EAB308",
          domain: "eldaly-erp.online",
          description:
            "نظام ويب إداري متكامل لمتابعة مخزون الألواح الخشبية (MDF، كونتر، قشرة) ومراقبة المبيعات والفواتير ومدفوعات العملاء والموردين.",
          challenge:
            "إدارة حركة آلاف الألواح الخشبية وتتبع الفواتير والديون المستحقة لحظياً بدقة وبدون أخطاء محاسبية.",
          solution:
            "لوحة تحكم إدارية بـ Next.js و React ذات سرعة استجابة فائقة، مع دعم استيراد إكسيل وفواتير البيع الفورية والنسخ الاحتياطي.",
          tags: ["Next.js", "React", "TypeScript", "ERP Dashboard"],
          image: "/projects/eldaly-wood.webp",
          metrics: ["متابعة فورية للمخزون", "إدارة فواتير دقيقة", "داشبورد محاسبي كامل"],
          isFeatured: false,
        },
        {
          slug: "disney-kidz",
          title: "Disney Kidz",
          category: "shopify",
          clientType: "متجر ملابس وأزياء أطفال",
          accent: "#8B5CF6",
          domain: "disneykidz.online",
          description:
            "تطوير واجهة متجر شوبيفاي لعلامة تجارية متخصصة في ملابس الأطفال، مع التركيز على تحسين تجربة الشراء من الموبايل.",
          challenge:
            "الثيم السابق كان يعاني من بطء شديد وسلة مشتريات مربكة تسببت في تسرب العملاء قبل إتمام الطلب.",
          solution:
            "أعدنا برمجة سيكشنز مخصصة بـ Liquid، وأضفنا Cart Drawer سريع بلمسة واحدة مع مؤشر للشحن المجاني، وضبطنا القائمة على الشاشات الصغيرة.",
          tags: ["Shopify", "Liquid", "Cart Drawer", "Mobile UX"],
          image: "/projects/disney-kidz.webp",
          metrics: ["تقليل زمن تحميل الصفحات بنسبة 40%", "سلة منزلقة فورية", "تنسيق متناسق للمقاسات"],
          isFeatured: true,
        },
        {
          slug: "kemo",
          title: "Kemo Store",
          category: "ecommerce",
          clientType: "متجر أحذية رياضية عصرية",
          accent: "#F59E0B",
          domain: "kemo-footwear.store",
          description:
            "متجر إلكتروني لأحدث تشكيلات الأحذية الرياضية، يركز على العرض المرئي الجذاب وانتقالات الصفحات السلسة.",
          challenge:
            "إبراز تفاصيل المنتجات والزويا والألوان بسرعة استجابة عالية بدون تأخير في التحميل لمستخدمي باقات الداتا.",
          solution:
            "تصميم واجهات داكنة مريحة للعين مع تحسين الصور بصيغة WebP التفاعلية، ودعم الطلب بلمسة واحدة عبر واتساب و COD.",
          tags: ["Next.js", "React", "Tailwind CSS", "E-Commerce"],
          image: "/projects/kemo.webp",
          metrics: ["عرض صور فائق الدقة بدون بطء", "طلب سريع بـ 3 نقرات", "معدل ارتداد منخفض جداً"],
          isFeatured: false,
        },
        {
          slug: "vantage",
          title: "Vantage Tennis",
          category: "apps",
          clientType: "منصة تحليل أداء رياضي",
          accent: "#2563EB",
          domain: "vantage-tennis.app",
          description:
            "تطبيق ويب تفاعلي لتحليل أداء لاعبي التنس، يحوّل إحصائيات المباريات إلى توصيات تدريبية ورسوم بيانية سهلة الفهم.",
          challenge:
            "عرض كميات كبيرة من البيانات الرياضية التراكمية في واجهة نظيفة وبسيطة يسهل للمدربين واللاعبين قراءتها من الهاتف أثناء التدريب.",
          solution:
            "واجهة Next.js تفاعلية عالية الأداء تستجيب فورياً للمدخلات وتقدم تقارير بصرية واضحة.",
          tags: ["Next.js", "TypeScript", "Tailwind CSS", "Data Dashboard"],
          image: "/projects/vantage.webp",
          metrics: ["واجهة تفاعلية فورية", "داشبورد تحليلي متقدم", "تصميم Dark Mode احترافي"],
          isFeatured: false,
        },
        {
          slug: "gnoce",
          title: "Gnoce Jewelry",
          category: "ecommerce",
          clientType: "واجهة متجر مجوهرات وإكسسوارات فاخرة",
          accent: "#F43F5E",
          domain: "gnoce-jewelry.store",
          description:
            "تصميم وتطوير واجهة متجر مجوهرات فاخر يعكس أناقة القطع ويمنح المشتري إحساساً بالفخامة والمصداقية.",
          challenge:
            "تنسيق عرض القطع الصغيرة والتفاصيل الدقيقة للمجوهرات بدون تشويش على تجربة الشراء.",
          solution:
            "اعتماد أسلوب مينيمالي بسيط وخطوط أنيقة ومسافات متوازنة تبرز بريق كل قطعة وتجعل اتخاذ قرار الشراء سلساً.",
          tags: ["HTML5", "CSS3", "JavaScript", "Luxury UI"],
          image: "/projects/gnoce.webp",
          metrics: ["تصميم فاخر وهادئ", "تركيز كامل على المنتج", "تصفح سلس للمجموعات"],
          isFeatured: false,
        },
      ],
      ctaHeadline: "مشروعك القادم ممكن يكون قصة النجاح التالية",
      ctaDescription:
        "سواء كنت تبدأ براند جديد أو تريد تحسين وتطوير متجرك الحالي، نحن هنا لنبني لك واجهة تفتخر بها وتبيع.",
    },
    aboutPage: {
      badge: "عن الاستوديو والمؤسس",
      title: "نحن نبني ويب سريع، حقيقي، وخالٍ من التعقيد",
      subtitle:
        "استوديو تطوير رقمي تأسس في القاهرة لمساعدة المشاريع المصرية الطموحة في الحصول على حضور رقمي احترافي بأعلى كفاءة هندسية وبدون تكاليف باهظة.",
      storyHeading: "القصة والرؤية",
      storyParagraphs: [
        "بدأت Daly Dev من ملاحظة فجوة واضحة في السوق المصري: أصحاب الأعمال إما أن يدفعوا مبالغ طائلة لوكالات تسويق تقليدية تسلمهم مواقع بطيئة مبنية على قوالب ووردبريس ممتلئة بالإضافات، أو يلجأوا لخيارات غير موثوقة تنتهي بمشاريع غير مكتملة ودعم فني منقطع.",
        "قررت أن أقدّم بديلاً حقيقياً: استوديو يركز على الكود النظيف، السرعة الفائقة، والتواصل المباشر بين صاحب البيزنس والمطوّر الذي يبني الموقع بنفسه.",
        "اليوم، نستخدم أحدث التقنيات مثل Next.js و React و Tailwind و Shopify لنضمن أن كل موقع نطلقه يفتح في لمح البصر على هواتف المستخدمين في مصر، مع تكامل سلس للدفع عند الاستلام وإنستاباي والدومين المجاني.",
      ],
      principlesBadge: "مبادئنا الأساسية",
      principlesTitle: "4 ركائز نلتزم بها في كل سطر كود",
      principles: [
        {
          number: "01",
          title: "كود نقي بدون حشو (Zero Bloat)",
          description:
            "نرفض الاعتماد على القوالب الجاهزة أو عشرات الإضافات التي تبطئ الموقع وتعرضه للثغرات؛ نكتب كوداً مخصصاً يؤدي الغرض بدقة وبأعلى سرعة.",
        },
        {
          number: "02",
          title: "مصمم للسوق والمستخدم المصري",
          description:
            "نفهم تماماً طبيعة المشتري في مصر: أهمية سرعة التحميل على باقات الموبايل، سهولة تحويلات InstaPay، ووضوح الدفع عند الاستلام.",
        },
        {
          number: "03",
          title: "شفافية مطلقة بدون مصاريف خفية",
          description:
            "أسعارنا واضحة وباقاتنا محددة المخرجات بدقة. لن تفاجأ بفواتير غير متفق عليها أو اشتراكات شهرية مفاجئة.",
        },
        {
          number: "04",
          title: "تواصل مباشر مع المطوّر المنفذ",
          description:
            "أنت تتحدث مباشرة مع من يكتب الكود (رضوان الدالي)، مما يختصر وقت التنسيق ويضمن تنفيذ متطلباتك بدقة واحترافية.",
        },
      ],
      stats: [
        { value: "+2", label: "سنوات خبرة متخصصة" },
        { value: "100%", label: "تسليم في الموعد المحدد" },
        { value: "0.8s", label: "متوسط سرعة تحميل المواقع" },
        { value: "24/7", label: "دعم فني وتواصل مستمر" },
      ],
      stackBadge: "تقنياتنا المعتمدة",
      stackTitle: "أدوات متطورة نبني بها مشاريع المستقبل",
      stackItems: [
        {
          name: "Next.js 16",
          category: "Framework",
          description: "أقوى إطار عمل لتطوير مواقع وتطبيقات ويب سريعة ومهيأة للـ SEO.",
        },
        {
          name: "React 19",
          category: "UI Library",
          description: "بناء واجهات مستخدم تفاعلية وسلسة تتفاعل مع نقرات العميل فوراً.",
        },
        {
          name: "Tailwind CSS v4",
          category: "Styling",
          description: "تصميم عصري متجاوب وخفيف الحجم بدون أكواد CSS زائدة.",
        },
        {
          name: "Shopify Liquid",
          category: "E-Commerce",
          description: "تطوير أقسام مخصصة وتعديل ثيمات شوبيفاي لمتاجر الملابس والمبيعات.",
        },
        {
          name: "TypeScript",
          category: "Language",
          description: "كود منظم وخالٍ من الأخطاء يضمن استقرار الموقع على المدى الطويل.",
        },
        {
          name: "Vercel Cloud",
          category: "Infrastructure",
          description: "استضافة سحابية عالمية تقدم أسرع زمن استجابة للزوار من مصر.",
        },
      ],
      ctaHeadline: "تعال نتكلم عن مشروعك القادم",
      ctaDescription:
        "تواصل معنا الآن مباشرة عبر واتساب لمناقشة أفكارك وتحديد الخطوات العملية لتحويلها لموقع يعمل.",
    },
    pricingPage: {
      badge: "الأسعار والباقات",
      title: "استثمار واضح وشفاف يحقق لك أعلى عائد",
      subtitle:
        "باقات متكاملة ومصممة لتناسب مختلف مراحل نمو مشروعك، تشمل التصميم والبرمجة وحجز الدومين والاستضافة بدون أي مصاريف مستترة.",
      popularBadge: "الأكثر طلباً واختياراً",
      guarantees: [
        "30 يوم تعديلات مجانية",
        "الكود ملكك بالكامل",
        "تسليم المصدر كاملاً",
      ],
      maintenancePlans: [
        {
          id: "basic",
          name: "خطة الصيانة الأساسية",
          tagline: "استضافة سريعة، نسخ احتياطي دوري، وتحديثات الأمان.",
          price: "", // TODO(radwan): real monthly price
          features: [
            "استضافة سحابية فائقة السرعة",
            "نسخ احتياطي أسبوعي للموقع وقاعدة البيانات",
            "تحديثات الأمان وتوافق المتصفحات",
            "دعم فني واستجابة خلال 24 ساعة",
          ],
        },
        {
          id: "care",
          name: "خطة الرعاية والنمو",
          tagline: "صيانة شاملة، تعديلات شهرية على المحتوى، ومتابعة السرعة والأداء.",
          price: "", // TODO(radwan): real monthly price
          features: [
            "كل مزايا خطة الصيانة الأساسية",
            "ساعات عمل شهرية لتعديل المحتوى وإضافة صفحات",
            "فحص شهري شامل لسرعة الموقع وCore Web Vitals",
            "أولوية قصوى ودعم واتساب مخصص",
          ],
        },
      ],
      tiers: [
        {
          id: "landing-page",
          name: "باقة البداية (Landing Page)",
          tagline: "مثالية للمنتج الفردي، إطلاق العروض الخاصة، أو الحملات الإعلانية المباشرة",
          features: [
            "صفحة هبوط مخصصة تفتح بسرعة على الموبايل",
            "دومين .online مجاني للسنة الأولى باسم براندك",
            "زر واتساب ذكي لاستقبال الطلبات والاستفسارات بلمسة واحدة",
            "تهيئة Meta Pixel و Google Tag Manager لتتبع الإعلانات",
            "تسليم سريع خلال 3 أيام عمل",
          ],
          ctaText: "اطلب باقة البداية عبر واتساب",
          whatsappMessage:
            "السلام عليكم، حابب أطلب باقة البداية (Landing Page) لمشروعي من Daly Dev.",
          isPopular: false,
        },
        {
          id: "business-pro",
          name: "باقة الأعمال (Business Pro)",
          tagline: "الحل المتكامل للشركات، العيادات، والمكاتب التي تبحث عن حضور موثوق",
          features: [
            "موقع متعدد الصفحات (الرئيسية، خدماتنا، سابقة الأعمال، عنا، اتصل بنا)",
            "تهيئة محركات البحث (SEO) للظهور في بحث جوجل محلياً",
            "دومين .online مجاني للسنة الأولى باسم شركتك",
            "نماذج حجز واستفسار متقدمة تصل مباشرة لبريدك وواتساب",
            "لوحة تحكم إدارية سهلة لتعديل النصوص والصور في أي وقت",
            "تسليم خلال 4 إلى 6 أيام عمل",
          ],
          ctaText: "اطلب باقة الأعمال عبر واتساب",
          whatsappMessage:
            "السلام عليكم، حابب أطلب باقة الأعمال (Business Pro) لمشروعي من Daly Dev.",
          isPopular: true,
          popularBadge: "الأكثر طلباً",
        },
        {
          id: "ecommerce",
          name: "باقة المتاجر (Full E-Commerce)",
          tagline: "متجر إلكتروني شامل لبيع المنتجات وإدارة الطلبات واستقبال المدفوعات",
          features: [
            "متجر متكامل بـ Next.js أو Shopify مع فلاتر للمنتجات والتصنيفات",
            "سلة مشتريات منزلقة Cart Drawer لرفع متوسط قيمة الشراء",
            "ربط الدفع عند الاستلام (COD) وتأكيد تحويلات InstaPay المباشرة",
            "لوحة تحكم كاملة لمتابعة الأوردرات، العملاء، ومراقبة المخزون",
            "دومين .online مجاني للسنة الأولى",
            "تسليم خلال 5 إلى 7 أيام عمل مع تدريب كامل على الاستخدام",
          ],
          ctaText: "اطلب باقة المتاجر عبر واتساب",
          whatsappMessage:
            "السلام عليكم، حابب أطلب باقة المتاجر (E-Commerce) لمشروعي من Daly Dev.",
          isPopular: false,
        },
      ],
      addonsBadge: "خدمات إضافية وتطويرات",
      addonsTitle: "خيارات إضافية لتوسيع إمكانيات موقعك",
      addonsSubtitle: "يمكنك إضافة أي من هذه المزايا لباقاتك حسب متطلبات بيزنسك المحددة",
      addons: [
        {
          name: "ربط بوابات الدفع الإلكتروني (Paymob / Fawry / Kashier)",
          description: "تفعيل الدفع بالفيزا والماستركارد والمحافظ الإلكترونية المصرية.",
          priceNote: "حسب متطلبات البوابة",
        },
        {
          name: "النسخة ثنائية اللغة الكاملة (عربي + إنجليزي)",
          description: "ترجمة كاملة للمحتوى وتخصيص اتجاهات النصوص RTL و LTR.",
          priceNote: "إضافة اختيارية ممتازة للشركات",
        },
        {
          name: "حزمة الـ SEO المتقدمة وتسجيل Google Search Console",
          description: "إعداد خرائط الموقع وبيانات Schema وتحسين سرعة الفهرسة.",
          priceNote: "متضمنة جزئياً في باقة الأعمال",
        },
        {
          name: "الصيانة والدعم الفني الشهري المستمر",
          description: "مراقبة الأداء والسرعة، نسخ احتياطي دوري، وتحديثات المحتوى المستمرة.",
          priceNote: "اشتراك شهري مرن",
        },
      ],
      faqBadge: "استفسارات الأسعار",
      faqTitle: "أسئلة شائعة حول الدفع والتسليم",
      faqs: [
        {
          question: "كيف يتم سداد قيمة المشروع؟",
          answer:
            "طريقة الدفع واضحة ومريحة: 50% دفعة أولى لبدء العمل وحجز الدومين والاستضافة، والـ 50% المتبقية بعد مراجعة الموقع وتجربته واعتماده بالكامل وقبل التسليم النهائي.",
        },
        {
          question: "هل توجد أي مصاريف شهرية مفاجئة؟",
          answer:
            "لا على الإطلاق. لا توجد أي مصاريف شهرية إجبارية. الاستضافة السحابية والدومين مشمولان مجاناً لأول سنة كاملة، والتجديد السنوي للدومين فقط في السنوات التالية.",
        },
        {
          question: "هل يمكنني تعديل أو ترقية الباقة لاحقاً؟",
          answer:
            "نعم بالتأكيد. يمكنك البدء بصفحة هبوط أو باقة البداية، ثم التوسع وإضافة صفحات إضافية أو تحويلها لمتجر إلكتروني متكامل مع نمو مبيعاتك.",
        },
      ],
      ctaHeadline: "مش متأكد أي باقة الأنسب لمشروعك؟",
      ctaDescription:
        "تواصل معنا الآن عبر واتساب وسنساعدك في اختيار الخيار الأفضل لميزانيتك واحتياجاتك بدون أي ضغط بيعي.",
    },
    contactPage: {
      badge: "تواصل واستشارة سريعة",
      title: "ابنِ خطة مشروعك وتواصل معنا في دقيقة",
      subtitle:
        "حدد متطلباتك في النموذج التفاعلي أدناه وسيقوم النظام بتجهيز ملخص مخصص لترسله إلينا مباشرة عبر واتساب للبدء فوراً.",
      briefTitle: "أداة بناء مواصفات المشروع (Interactive Project Brief)",
      briefSubtitle: "اختر ما يناسبك للحصول على عرض سعر دقيق ومباشر",
      step1Title: "1. ما هو نوع الموقع الذي تحتاجه؟",
      projectTypes: [
        { id: "ecommerce", label: "متجر إلكتروني لبيع منتجات" },
        { id: "corporate", label: "موقع شركة أو خدمات أو عيادة" },
        { id: "landing", label: "صفحة هبوط إعلانية لمنتج واحد" },
        { id: "shopify", label: "تطوير أو تعديل متجر شوبيفاي قائم" },
        { id: "other", label: "فكرة أخرى أو تطبيق مخصص" },
      ],
      step2Title: "2. ما هو الموعد المستهدف للإطلاق؟",
      timelines: [
        { id: "urgent", label: "عاجل (خلال 3 إلى 5 أيام)" },
        { id: "standard", label: "عادي (خلال أسبوع إلى أسبوعين)" },
        { id: "flexible", label: "مرن (أنا في مرحلة التخطيط)" },
      ],
      step3Title: "3. ما هي الباقة أو النطاق المناسب لمشروعك؟",
      budgets: [
        { id: "starter", label: "باقة البداية (صفحة هبوط سريعة)" },
        { id: "business", label: "باقة الأعمال (موقع متكامل للشركات)" },
        { id: "store", label: "باقة المتاجر (متجر متكامل بـ InstaPay)" },
        { id: "custom", label: "ميزانية خاصة حسب المواصفات" },
      ],
      step4Title: "4. هل لديك أي تفاصيل إضافية تحب توضيحها؟ (اختياري)",
      notesPlaceholder: "اكتب هنا نوع نشاطك، رابط موقعك الحالي إن وجد، أو أي ميزة خاصة تريد إضافتها...",
      sendWhatsAppButton: "إرسال ملخص المشروع عبر واتساب مباشرة",
      directContactTitle: "قنوات التواصل المباشر",
      directContactSubtitle: "يمكنك أيضاً محادثتنا أو الاتصال بنا مباشرة في أي وقت",
      chatPrompt: "محادثة فورية عبر واتساب",
      callPrompt: "اتصال هاتفي مباشر",
      workingHoursLabel: "ساعات العمل والتواصل:",
      workingHoursValue: "طوال أيام الأسبوع من 10 صباحاً حتى 10 مساءً (بتوقيت القاهرة)",
      locationLabel: "الموقع الجغرافي:",
      locationValue: "القاهرة، جمهورية مصر العربية",
    },
    systemsPage: {
      badge: "الأنظمة البرمجية ولوحات التحكم",
      title: "هندسة أنظمة تشغيل وداشبورد مخصصة لإدارة العمليات",
      subtitle: "نبني منظومات ويب متكاملة، ولوحات تحكم فورية، وأنظمة ERP مخصصة لإدارة المخزون والتوريدات وتحليلات الإعلانات بدقة متناهية وسرعة استجابة فورية.",
      intro: "البيزنس المتنامي لا يمكن إدارته بملفات إكسل متناثرة أو برامج معقدة غير ملائمة. في Daly Dev، نصمم المنظومة بالكامل حول دورة عملك الحقيقية، مع ربط مباشر بواتساب، وصلاحيات للموظفين، ومزامنة لحظية بين الفروع والمخازن.",
      tabLabel: "اختر المنظومة لاستعراض لوحة التحكم والمواصفات:",
      items: [
        {
          id: "eldaly-wood",
          slug: "eldaly-wood",
          title: "منظومة الدالي لتجارة وتصنيع الأخشاب",
          client: "مصانع ومخازن الدالي للأخشاب (دمياط - القاهرة)",
          tagline: "نظام ERP مخصص لإدارة حركات أخشاب الزان والموسكي، تتبع المقاسات بالأمتار المكعبة، وحسابات الموردين والعملاء.",
          description: "لوحة إدارة عمليات متكاملة صُممت خصيصاً لتجار ومصنعي الأخشاب لحل معضلة قياسات الخشب المعقدة (أطوال وسماكات وتكعيب بالمتر المكعب)، ومتابعة الدفعات النقدية والشيكات الآجلة مع تنبيهات واتساب للموردين والعملاء.",
          image: "/projects/eldaly-wood.webp",
          accent: "#0D9488",
          badge: "نظام تشغيل تجاري نشط",
          architecture: {
            frontend: "Next.js 15 App Router & Tailwind CSS",
            backend: "Node.js Edge Runtime & Server Actions",
            database: "PostgreSQL (Neon Serverless) + Prisma ORM",
            realtime: "WebSockets لحركات المخزن اللحظية",
          },
          metrics: [
            { label: "حركة مخزنية مسجلة", value: "1,450+", change: "شهرياً" },
            { label: "سرعة استعلامات الجرد", value: "0.3s", change: "Edge Caching" },
            { label: "دقة حساب التكعيب", value: "100%", change: "Zero Errors" },
            { label: "توفير هدر الحسابات", value: "40%", change: "شهرياً" },
          ],
          keyFeatures: [
            "حاسبة تكعيب خشب فورية بالأمتار المكعبة والأطوال التجارية",
            "دفتر حسابات مالي مزدوج لكل مورد وعميل مع سجل السدادات",
            "توليد فواتير ضريبية وأذون صرف مخزني مع باركود سريع",
            "إرسال كشوف الحساب وإشعارات السداد عبر واتساب تلقائياً",
            "صلاحيات دقيقة لأمناء المخازن، المحاسبين، والإدارة العليا",
          ],
          workflow: [
            "تسجيل وارد الخشب وتوزيع الكميات على عنابر التخزين",
            "تسعير الصفقات وتثبيت نسب الخصم المعتمدة للعملاء",
            "إصدار إذن الصرف وخصم الكميات من المخزون فورياً",
            "مزامنة الأرصدة وإصدار التقرير المالي اليومي للإدارة",
          ],
        },
        {
          id: "mg-dashboard",
          slug: "mg-dashboard",
          title: "لوحة تحليلات وإعلانات MG Home",
          client: "MG Home لخدمات الصيانة والتكييفات",
          tagline: "لوحة تتبع مركزية لحملات Google Ads والتحويل المباشر لمكالمات وواتساب وخط سير الفنيين.",
          description: "منظومة قياس أداء الحملات التسويقية التي تحول بيانات الزوار في الموقع إلى أرقام واضحة: من أي إعلان أتى العميل؟ ما الخدمة المطلوبة؟ وكم استغرق الرد عليه وتعيين الفني؟ مع ربط تلقائي بـ Meta Conversions API و Google Ads Offline Conversions.",
          image: "/projects/mg-dashboard.webp",
          accent: "#06B6D4",
          badge: "لوحة تحليلات تسويقية",
          architecture: {
            frontend: "React 19 & Next.js Analytics Suite",
            backend: "Google Ads API & Meta CAPI Webhooks",
            database: "ClickHouse / PostgreSQL Analytics",
            realtime: "Server-Sent Events (SSE) للتنبيهات الفورية",
          },
          metrics: [
            { label: "معدل تحويل الزوار لطلبات", value: "18.4%", change: "+35% نمو" },
            { label: "زمن الرد على العميل", value: "3.2 min", change: "استجابة فورية" },
            { label: "دقة تتبع النقرات والاتصال", value: "99.2%", change: "CAPI Ready" },
            { label: "خفض تكلفة العميل المكتسب", value: "-28%", change: "CPA Reduction" },
          ],
          keyFeatures: [
            "تتبع دقيق لكل نقرة على زر الاتصال وزر الواتساب في الموقع",
            "توزيع أوتوماتيكي لطلبات الصيانة على الفنيين حسب المنطقة الجغرافية",
            "لوحة تحكم إحصائية تعرض العائد الإعلاني الحقيقي (ROAS)",
            "سجل المكالمات والرسائل الواردة مع تقييم جودة الخدمة",
            "تنبيهات فورية للإدارة عند وجود طلب صيانة عاجل لم يتم الرد عليه",
          ],
          workflow: [
            "التقاط نقرة العميل في الموقع وربطها بمعرف الحملة الإعلانية",
            "إنشاء تذكرة خدمة فورية وإشعار المشرف الميداني عبر واتساب",
            "تسجيل نتيجة الزيارة وتحديث حالة الفاتورة ونظام الإعلانات",
            "احتساب أرباح كل حملة إعلانية بدقة وبدون تقديرات عشوائية",
          ],
        },
        {
          id: "vantage-telemetry",
          slug: "vantage-telemetry",
          title: "منظومة Vantage لإدارة الملاعب وتحليل أداء الرياضيين",
          client: "أكاديمية Vantage للتنس والرياضات التنافسية",
          tagline: "منظومة رقمية متقدمة لجدولة الملاعب، اشتراكات اللاعبين، وتتبع قياسات السرعة والضربات الذكية.",
          description: "حل متكامل للأندية والأكاديميات الرياضية يشمل نظام حجز ملاعب فوري يمنع التعارض، مع لوحة مدربين لتقييم أداء اللاعبين ومتابعة تجديد الاشتراكات عبر InstaPay والمحافظ الإلكترونية.",
          image: "/projects/vantage.webp",
          accent: "#0D9488",
          badge: "منظومة رياضية متقدمة",
          architecture: {
            frontend: "Next.js App Router & Canvas Telemetry Charts",
            backend: "Node.js Edge Middleware & Redis Queues",
            database: "PostgreSQL & Supabase Auth",
            realtime: "WebSockets لجدول الملاعب التفاعلي",
          },
          metrics: [
            { label: "حجوزات ملاعب مؤتمتة", value: "100%", change: "Zero Conflicts" },
            { label: "معدل تجديد العضويات", value: "92%", change: "Auto-Reminders" },
            { label: "لاعبين ومشاركين نشطين", value: "380+", change: "شهرياً" },
            { label: "زمن تثبيت الحجز", value: "12s", change: "Instant Booking" },
          ],
          keyFeatures: [
            "جدول ملاعب تفاعلي لحظي يمنع أي حجز مزدوج بنسبة 100%",
            "تأكيد فوري لاشتراكات InstaPay مع مراجعة صورة الإيصال آلياً",
            "سجل طبي وتدريبي لكل لاعب مع تقارير تطور السرعة واللياقة",
            "إشعارات مجدولة بتذكير بمواعيد التمارين والبطولات القادمة",
            "لوحة إدارة الاشتراكات وحسابات المدربين ونسب التدريب الخاص",
          ],
          workflow: [
            "اختيار الملعب والساعة المتاحة عبر واجهة الموبايل السريعة",
            "تحويل الرسوم عبر InstaPay وتأكيد الحجز فورياً",
            "إشعار المدرب وإضافة الجلسة لتقويم التدريب المركزي",
            "تسجيل مؤشرات الأداء بعد انتهاء التدريب لمتابعة تطور اللاعب",
          ],
        },
      ],
      architectureTitle: "معاييرنا الهندسية في بناء الأنظمة السحابية",
      architectureSubtitle: "نستخدم أحدث بنية تقنية عالمية تجمع بين أقصى سرعة استجابة، أمان قواعد البيانات، واستقرار التشغيل 24/7 دون أي توقف.",
      ctaHeadline: "هل تحتاج منظومة مخصصة لإدارة مخزونك، مبيعاتك، أو عملياتك؟",
      ctaDescription: "تحدث مباشرة مع مهندس البرمجيات في Daly Dev لنناقش تفاصيل دورة عملك ونبني لك نموذجاً أولياً يحل تحدياتك بأعلى كفاءة.",
    },
  },
  en: {
    brand: {
      name: "Daly Dev",
      englishTitle: "Web & E-Commerce Solutions",
      tagline: "Web & E-Commerce Solutions for Egypt",
      phoneFormatted: WHATSAPP_PHONE_FORMATTED,
      phoneRaw: WHATSAPP_PHONE_RAW,
      facebookUrl: "https://facebook.com/dalydev.web",
      instagramUrl: "https://instagram.com/dalydev.web",
      portfolioUrl: "https://portofolio-web-alpha-three.vercel.app/",
      googleBusinessUrl: "", // TODO(radwan): Google Business Profile URL
      linkedinUrl: "https://linkedin.com/in/radwan-eldaly-a0b079353",
      behanceUrl: "", // TODO(radwan): Behance Profile URL
      upworkUrl: "", // TODO(radwan): Upwork Agency URL
      siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://dalydev.online",
      logoPath: "/brand/logo.png",
      freeDomainNote: "Free .online domain for year one under your brand",
      location: "Cairo, Egypt",
    },
    navigation: {
      links: [
        { label: "Home", href: "/en" },
        { label: "Services", href: "/en/services" },
        { label: "Systems & Dashboards", href: "/en/systems" },
        { label: "Work", href: "/en/portfolio" },
        { label: "Pricing", href: "/en/pricing" },
        { label: "About", href: "/en/about" },
        { label: "Contact", href: "/en/contact" },
      ],
      ctaText: "Start Your Project",
      ctaMessage: "Hello, I would like to build a website for my business with Daly Dev.",
      aria: {
        menuOpen: "Open navigation menu",
        menuClose: "Close navigation menu",
        mainNav: "Main Navigation",
      },
      langSwitchLabel: "عربي",
    },
    hero: {
      badge: "Web & E-Commerce Solutions for Egypt",
      badgeDomainNote: "Free .online domain for year one",
      heading: "We turn your business into a fast e-commerce store or website that attracts more clients",
      subheading:
        "Custom design and engineering with modern technologies, mobile-first, integrated with Cash on Delivery (COD) and InstaPay, plus a free .online domain for the first year.",
      primaryCtaText: "Chat on WhatsApp",
      primaryCtaMessage:
        "Hello, I'd like to inquire about website design and development with Daly Dev.",
      secondaryCtaText: "Explore Services",
      secondaryCtaHref: "#services",
      mockupUrl: "yourbrand.online",
      previewHeader: {
        title: "Selected Recent Projects",
        subtitle: "Next.js, Shopify, InstaPay & COD",
      },
      previewCards: {
        dentista: { name: "Dentista", label: "Dental Clinic Store" },
        kemo: { name: "Kemo", label: "Footwear Store" },
        vantage: { name: "Vantage", label: "Performance Analytics" },
      },
      trustStripLabel: "Supported stack & payment workflows:",
      trustStrip: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind",
        "Shopify",
        "InstaPay",
        "COD",
      ],
    },
    whyUs: {
      badge: "Why Us",
      title: "Why build your digital presence with Daly Dev?",
      subtitle:
        "We focus on technical rigor and regional user experience to drive sales and eliminate operational hassle",
      items: [
        {
          id: "speed",
          title: "High loading speed on cellular data",
          description:
            "Engineered with Next.js and React to load in under a second even on weak mobile networks, ensuring zero lost prospects.",
        },
        {
          id: "checkout",
          title: "Checkout tailored for Egyptian buyers",
          description:
            "Frictionless InstaPay confirmation and Cash on Delivery (COD) in clear steps aligned with local purchasing habits.",
        },
        {
          id: "all-in-one",
          title: "Complete package ready to launch",
          description:
            "Design, code, cloud hosting setup, and a free .online domain without technical burden or surprise monthly fees.",
        },
      ],
    },
    services: {
      badge: "Core Services",
      title: "Tailored engineering for ambitious businesses",
      subtitle:
        "Robust software foundation and modern interfaces that set you apart and maximize conversions",
      items: [
        {
          id: "ecommerce",
          title: "E-Commerce Storefronts (Next.js)",
          description:
            "Smart cart drawers, inventory tracking, and an intuitive dashboard to manage orders quickly.",
          deliverables: [
            "Smart Cart Drawer",
            "Inventory & Catalog Tracking",
            "InstaPay & COD Verification",
            "Order Management Panel",
          ],
        },
        {
          id: "corporate",
          title: "Corporate & Clinic Websites",
          description:
            "Authoritative interfaces for companies, medical practices, and agencies to build trust and rank in Google.",
          deliverables: [
            "Corporate & Clinic UIs",
            "Core Google SEO Setup",
            "Booking & Contact Forms",
            "Free .online Domain",
          ],
        },
        {
          id: "landing-pages",
          title: "High-Converting Ad Pages",
          description:
            "Fast landing pages built for Facebook and Google Ads to turn clicks into orders.",
          deliverables: [
            "Sub-second Ad Landing Speed",
            "Conversion-Focused UX",
            "Direct WhatsApp Routing",
            "Meta & Google Ads Ready",
          ],
        },
        {
          id: "shopify",
          title: "Shopify Customization",
          description:
            "Custom Liquid sections, slide-out cart drawers, and mobile UX refinements to boost checkout completion.",
          deliverables: [
            "Custom Liquid Sections",
            "Slide-out Cart Drawer",
            "Mobile Performance Tweaks",
            "Custom Theme Layouts",
          ],
        },
      ],
    },
    projects: {
      badge: "Selected Work",
      title: "Projects engineered with speed and precision",
      subtitle: "Real production storefronts and web platforms delivered and maintained",
      featuredLabel: "Featured Project",
      visitWebsiteLabel: "Visit Website",
      visitAriaLabel: "Visit",
      moreProjectsText: "View Full Case Studies & Portfolio",
      portfolioUrl: "/en/portfolio",
      items: [
        {
          slug: "dentista",
          title: "Dentista",
          category: "E-Commerce",
          description:
            "Dental clinic essentials storefront featuring bilingual navigation, structured cataloging, and clinical aesthetics.",
          tags: ["Next.js", "TypeScript", "Tailwind"],
          image: "/projects/dentista.webp",
          accent: "#0D9488",
        },
        {
          slug: "mg-home",
          title: "MG Home",
          category: "Service Website",
          description:
            "Appliance and HVAC maintenance platform designed for rapid inquiry conversion from Google Ads.",
          tags: ["Next.js", "SEO", "Google Ads"],
          url: "https://www.mg-home.online",
          image: "/projects/mg-home.webp",
          accent: "#10B981",
        },
        {
          slug: "disney-kidz",
          title: "Disney Kidz",
          category: "Shopify",
          description:
            "Children's apparel store development: mobile drawer, custom Liquid sections, and viewport optimizations.",
          tags: ["Shopify", "Liquid", "CSS"],
          image: "/projects/disney-kidz.webp",
          accent: "#8B5CF6",
        },
        {
          slug: "aqua",
          title: "Aqua Filters",
          category: "E-Commerce",
          description:
            "Modern e-commerce storefront for residential water filtration systems, coolers, and replacement filters.",
          tags: ["Next.js", "React", "Tailwind CSS"],
          image: "/projects/aqua.webp",
          accent: "#0284C7",
        },
        {
          slug: "lamaat-jeddah",
          title: "Lamaat Jeddah",
          category: "Service Website",
          description:
            "Premier hotel-grade cleaning and sanitation services platform in Jeddah, optimized for instant booking and lead capture.",
          tags: ["Next.js", "SEO", "Lead Generation"],
          image: "/projects/lamaat-jeddah.webp",
          accent: "#16A34A",
        },
        {
          slug: "future-steel",
          title: "Future Steel",
          category: "Corporate Website",
          description:
            "Industrial showcase platform for a leading steel fabrication company specializing in doors, hangars, and structural canopies.",
          tags: ["Next.js", "Tailwind", "Industrial B2B"],
          image: "/projects/future-steel.webp",
          accent: "#D97706",
        },
        {
          slug: "eldaly-wood",
          title: "Eldaly Wood ERP",
          category: "Web Application",
          description:
            "Comprehensive web ERP application for lumber & wood sheet inventory tracking, invoice generation, and receivables monitoring.",
          tags: ["Next.js", "React", "ERP Dashboard"],
          image: "/projects/eldaly-wood.webp",
          accent: "#EAB308",
        },
        {
          slug: "kemo",
          title: "Kemo",
          category: "E-Commerce",
          description:
            "Sport footwear storefront with polished product showcases, smooth transitions, and intuitive filtering.",
          tags: ["Next.js", "React", "Tailwind"],
          image: "/projects/kemo.webp",
          accent: "#F59E0B",
        },
        {
          slug: "vantage",
          title: "Vantage",
          category: "Web Application",
          description:
            "Tennis performance analytics platform with a quiet, responsive UI transforming match telemetry into practical drills.",
          tags: ["Next.js", "TypeScript", "Tailwind"],
          image: "/projects/vantage.webp",
          accent: "#2563EB",
        },
      ],
    },
    team: {
      badge: "Specialized Studio Team",
      title: "The Engineering & Growth Specialists Driving Your Business",
      subtitle: "A dedicated studio team uniting high-performance software engineering with data-driven advertising to scale your business sustainably.",
      members: [
        {
          number: "01",
          name: "Radwan Eldaly",
          role: "Founder & Web Developer",
          image: "/founder.webp",
          initials: "RE",
          badge: "Studio Founder",
          specialties: ["Next.js & React", "Shopify Stores", "Web ERP Systems", "Code Architecture"],
          bio: "Web engineer specializing in building high-performance, conversion-focused websites and e-commerce stores, plus custom web ERP systems for businesses and manufacturers.",
        },
        {
          number: "02",
          name: "Ali Mohammed",
          role: "Google Ads Manager",
          image: "/ali-mohammed.webp",
          initials: "AM",
          badge: "Certified Specialist",
          specialties: ["Google Search & PMax", "Conversion API (CAPI)", "ROAS Scaling", "Lead Generation"],
          bio: "Certified specialist managing Google Search & Performance Max campaigns with precision Conversion API (CAPI) tracking to scale ROAS and drive qualified acquisitions.",
        },
        {
          number: "03",
          name: "Media Buyer Specialist",
          role: "Media Buyer",
          isPlaceholder: true,
          placeholderText: "Coming Soon",
          initials: "MB",
          badge: "Verified Role",
          specialties: ["Meta Ads (FB & IG)", "Audience Targeting", "Creative Testing", "Scale Strategies"],
        },
        {
          number: "04",
          name: "TikTok Ads Specialist",
          role: "TikTok Ads Specialist",
          isPlaceholder: true,
          placeholderText: "Coming Soon",
          initials: "TT",
          badge: "Verified Role",
          specialties: ["TikTok Ads Manager", "Spark Ads & Trends", "E-Commerce Funnels", "Pixel Tracking"],
        },
      ],
    },
    founder: {
      badge: "About the Developer",
      title: "Who is behind Daly Dev?",
      name: "Radwan Eldaly",
      role: "Founder & Lead Developer at Daly Dev",
      bio: "I'm Radwan Eldaly, a Cairo-based web developer with 2+ years of experience engineering fast, mobile-friendly websites and stores using Next.js, React, and Shopify. I personally craft and launch your project from concept to live deployment without middlemen.",
      imagePath: "/founder.jpg",
      storyLink: "Read Studio Story & Ethos",
      links: [
        {
          label: "Full Portfolio",
          href: "https://portofolio-web-alpha-three.vercel.app/",
          iconName: "portfolio",
        },
        {
          label: "Shopify Showcase",
          href: "https://noil-delta.vercel.app/",
          iconName: "shopify",
        },
        {
          label: "LinkedIn",
          href: "https://linkedin.com/in/radwan-eldaly-a0b079353",
          iconName: "linkedin",
        },
        {
          label: "GitHub",
          href: "https://github.com/RadwanEldaly",
          iconName: "github",
        },
      ],
    },
    howWeWork: {
      badge: "Our Process",
      title: "How we ship your project step by step",
      subtitle: "A clear, structured workflow ensuring rapid execution and punctual delivery",
      steps: [
        {
          step: "01",
          title: "Discovery & Alignment",
          description:
            "In-depth consultation to map out brand identity, audience profiles, and tangible commercial goals.",
        },
        {
          step: "02",
          title: "UI/UX Architecture",
          description:
            "Wireframing interfaces and validating user journeys before writing any production code.",
        },
        {
          step: "03",
          title: "Development & Payments",
          description:
            "Writing production-ready code, integrating InstaPay and COD workflows, and provisioning your free .online domain.",
        },
        {
          step: "04",
          title: "Performance & Handover",
          description:
            "Rigorous mobile performance audits, live deployment, and complete administrative credentials handover.",
        },
      ],
    },
    packages: {
      badge: "Packages & Scope",
      title: "Choose the package tailored to your growth stage",
      subtitle: "Comprehensive solutions including everything required to launch without surprise fees",
      popularBadgeDefault: "Most Popular",
      packageIncludesLabel: "Package Scope:",
      note: "The domain is free for year one; subsequent annual renewals are handled by the client.",
      items: [
        {
          id: "landing-page",
          name: "Starter Landing Page",
          tagline: "Engineered for single-product sales or focused direct-response campaigns",
          features: [
            "High-converting single-page experience",
            "Free .online domain for year one",
            "Direct WhatsApp routing for leads and orders",
            "Ultra-fast, 100% mobile-friendly layout",
            "Clean technical foundation ready for paid ads",
          ],
          ctaText: "Inquire via WhatsApp",
          whatsappMessage:
            "Hello, I'd like to inquire about the Starter Landing Page package from Daly Dev.",
          isPopular: false,
        },
        {
          id: "business-pro",
          name: "Business Pro Platform",
          tagline: "The premier solution for companies, clinics, and professional services",
          features: [
            "Full multi-page site (Home, Services, About, Contact)",
            "Core Google SEO setup to build organic visibility",
            "Free .online domain for year one",
            "Intuitive content management dashboard",
            "Modern editorial design reflecting brand authority",
          ],
          ctaText: "Inquire via WhatsApp",
          whatsappMessage:
            "Hello, I'd like to inquire about the Business Pro package from Daly Dev.",
          isPopular: true,
          popularBadge: "Most Popular",
        },
        {
          id: "ecommerce",
          name: "Full E-Commerce Store",
          tagline: "Complete storefront to showcase products, collect payments, and manage orders",
          features: [
            "Structured catalog with filtering and clear layouts",
            "Responsive slide-out Cart Drawer",
            "Cash on Delivery (COD) & InstaPay confirmation flow",
            "Free .online domain for year one",
            "Comprehensive dashboard for orders, customers, and inventory",
          ],
          ctaText: "Inquire via WhatsApp",
          whatsappMessage:
            "Hello, I'd like to inquire about the Full E-Commerce package from Daly Dev.",
          isPopular: false,
        },
      ],
    },
    faq: {
      badge: "FAQ",
      title: "Everything you need to know before we begin",
      subtitle: "Transparent answers regarding turnaround times, pricing, and handover",
      items: [
        {
          question: "How long does it take to deliver a website or store?",
          answer:
            "Typically 3 to 7 business days depending on the project scope once all assets and copy are received.",
        },
        {
          question: "Do I need to purchase hosting or a domain separately?",
          answer:
            "No. All packages include a free .online domain for your first year and turnkey hosting setup with zero technical hassle for you.",
        },
        {
          question: "How do I receive payments from customers in Egypt?",
          answer:
            "We integrate Cash on Delivery (COD) and clear InstaPay transfer instructions at checkout, linked with direct WhatsApp notifications.",
        },
      ],
    },
    finalCta: {
      headline: "Ready to launch your digital storefront?",
      description:
        "Contact us directly on WhatsApp to discuss your project vision and get a quick, complimentary consultation.",
      ctaText: "Chat on WhatsApp",
      ctaMessage:
        "Hello, I am ready to start my project with Daly Dev and want to discuss next steps.",
    },
    footer: {
      description:
        "Engineering studio crafting high-speed websites and e-commerce stores tailored for the Egyptian market, featuring InstaPay, COD, and a free .online domain.",
      quickLinksTitle: "Navigation",
      contactTitle: "Direct Contact",
      chatText: "Quick WhatsApp Chat",
      location: "Cairo, Egypt",
      bottomTagline: "Daly Dev | High-Performance Web & E-Commerce Engineering",
      copyright: "© 2026 Daly Dev. All rights reserved.",
    },
    floatingWhatsApp: {
      ariaLabel: "Quick WhatsApp Chat",
      buttonText: "Chat on WhatsApp",
      message: "Hello, I'd like to inquire about web development services with Daly Dev.",
    },
    seo: {
      title: "Daly Dev | Web & E-Commerce Development Studio in Egypt",
      tagline: "Professional Web & E-Commerce Engineering",
      description:
        "Custom design and engineering with modern technologies (Next.js & Shopify), 100% mobile-first, integrated with Cash on Delivery (COD) and InstaPay, plus a free .online domain for the first year.",
      keywords: [
        "web design egypt",
        "ecommerce development egypt",
        "nextjs developer egypt",
        "shopify developer cairo",
        "instapay payment integration",
        "cod ecommerce egypt",
        "daly dev",
        "radwan eldaly",
      ],
    },
    servicesPage: {
      badge: "Engineering Services",
      title: "Advanced Software Solutions Engineered to Scale Your Business",
      subtitle:
        "We skip heavy WordPress templates and write clean, fast web applications that load quickly on mobile data and make ordering straightforward.",
      intro:
        "At Daly Dev, we prioritize authentic business metrics: high-speed loading, authoritative brand design, and intuitive checkout experiences aligned with Egyptian consumer behavior.",
      catalog: [
        {
          id: "ecommerce",
          title: "Online Stores",
          line: "Fast cart, stock control, COD & InstaPay checkout.",
          techIds: ["nextjs", "instapay"],
          expandedSummary:
            "A React framework we use to build websites and stores. Pages are prepared on the server so they load quickly and index cleanly in search engines, integrated with Cash on Delivery and InstaPay confirmation.",
          chips: ["Next.js", "COD", "InstaPay"],
          timeline: "5–7 days",
        },
        {
          id: "corporate",
          title: "Company Sites",
          line: "Clear company presence, Core SEO, and fast mobile loading.",
          techIds: ["nextjs", "tailwindcss"],
          expandedSummary:
            "We build pages in Next.js so they are server-rendered for speed and search visibility, and style interfaces with Tailwind CSS for consistent layouts across mobile, tablet, and desktop.",
          chips: ["Next.js", "SEO", "React"],
          timeline: "5–8 days",
        },
        {
          id: "landing-pages",
          title: "Landing Pages",
          line: "Ad landing pages built to turn clicks into WhatsApp orders.",
          techIds: ["nextjs", "meta", "whatsapp"],
          expandedSummary:
            "Built with Next.js to open fast on mobile data, wired with Meta Pixel to track ad visits and orders, and connected to pre-filled WhatsApp order buttons.",
          chips: ["Next.js", "Pixel", "WhatsApp"],
          timeline: "3–4 days",
        },
        {
          id: "shopify",
          title: "Shopify Dev",
          line: "Custom Liquid themes and fast slide-out Cart Drawer.",
          techIds: ["shopify"],
          expandedSummary:
            "A hosted e-commerce platform. We customize the theme in Liquid and build a slide-out cart drawer instead of leaving you with an out-of-the-box template.",
          chips: ["Shopify", "Liquid", "Cart Drawer"],
          timeline: "3–5 days",
        },
        {
          id: "google-ads",
          title: "Google Ads",
          line: "Targeted campaigns that bring qualified leads and measurable ROI.",
          techIds: ["google-ads", "google-tag-manager"],
          expandedSummary:
            "We set up Search and Performance Max campaigns and connect conversion tracking through Google Tag Manager so you can see how many leads each campaign brings.",
          chips: ["Search", "Performance Max", "Tracking"],
          timeline: "2–3 days",
        },
        {
          id: "sales-systems",
          title: "Sales Systems & Dashboards",
          line: "Track leads, pipelines, and sales reports in one dashboard.",
          techIds: ["nextjs", "supabase", "typescript"],
          expandedSummary:
            "We build the interface with Next.js, use Supabase for the database and authentication in systems that store operational records, and write the codebase in TypeScript so errors are caught during development rather than after launch.",
          chips: ["CRM", "Pipeline", "Reports"],
          timeline: "7–14 days",
        },
      ],
      items: [
        {
          id: "ecommerce",
          number: "01",
          title: "Custom E-Commerce Stores (Next.js & React)",
          tagline: "High-performance architecture loading in under 1 second and effortlessly handling traffic surges",
          description:
            "We engineer custom online stores with Next.js and Tailwind CSS featuring instant Cart Drawers without page reloads, and streamlined checkout supporting InstaPay and Cash on Delivery.",
          features: [
            "Lightning-fast product catalog browsing with instant filtering",
            "Slide-out Cart Drawer engineered to boost Average Order Value (AOV)",
            "Localized frictionless checkout with InstaPay and COD verification",
            "Intuitive administrative dashboard to manage inventory and orders",
          ],
          deliverables: [
            "Full Next.js & React production storefront",
            "Free .online domain and cloud hosting deployment",
            "Order and customer management interface",
            "Complete technical support and handover training",
          ],
          techStack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS"],
          idealFor: "Growing retail brands and local merchants who want more online orders",
          timeline: "5 to 7 business days",
        },
        {
          id: "shopify",
          number: "02",
          title: "Professional Shopify Development & Customization",
          tagline: "Deep code refinements and mobile UX enhancements to scale your existing storefront",
          description:
            "If your store is on Shopify, we help you overcome template constraints by authoring bespoke Liquid sections, instant cart drawers, and fine-tuning mobile conversion paths.",
          features: [
            "Custom Liquid sections built for your store's branding",
            "High-converting slide-out Cart Drawer with free shipping indicators",
            "Viewport and layout bug fixes across all mobile screen dimensions",
            "Advertising pixel and tracking script integration without performance penalty",
          ],
          deliverables: [
            "Clean, Shopify-standard Liquid code",
            "Core Web Vitals optimization and speed boost",
            "Arabic RTL typography and font pairing adjustments",
          ],
          techStack: ["Shopify Liquid", "HTML5", "CSS3 / Sass", "JavaScript"],
          idealFor: "Shopify merchants seeking faster speeds and higher mobile conversions",
          timeline: "3 to 5 business days",
        },
        {
          id: "corporate",
          number: "03",
          title: "Corporate, Clinic & Professional Practice Websites",
          tagline: "Authoritative digital presence establishing trust and commanding client confidence",
          description:
            "A corporate website is your primary business asset. We design elegant, fast websites for companies, clinics, and consultancies with Google SEO optimization and rapid booking forms.",
          features: [
            "Custom visual layout built around your company's services",
            "On-page and technical SEO architecture to rank in local Google searches",
            "Direct inquiry and consultation scheduling routing to WhatsApp & email",
            "Full bilingual Arabic & English support with balanced typography",
          ],
          deliverables: [
            "Multi-page platform (Home, About, Services, Case Studies, Contact)",
            "XML Sitemap, Schema markup, and Google Search Console indexing",
            "Free .online domain for year one",
          ],
          techStack: ["Next.js", "Tailwind CSS", "Framer Motion", "SEO Schema"],
          idealFor: "Enterprises, medical clinics, legal practices, and consulting agencies",
          timeline: "4 to 6 business days",
        },
        {
          id: "landing-pages",
          number: "04",
          title: "High-Converting Ad Landing Pages",
          tagline: "Sub-second load times engineered specifically for Meta & Google Ads campaigns",
          description:
            "Every second of delay costs 20% in campaign drop-offs. We build landing pages that render instantly on mobile networks with focused persuasive flows leading directly to WhatsApp conversions.",
          features: [
            "Benchmark load speeds (under 1 second on cellular networks)",
            "Visual hierarchy emphasizing product value propositions and real proof",
            "Prominent Call-to-Action buttons launching pre-filled WhatsApp chats",
            "Pre-configured Meta Pixel, TikTok Pixel, and Google Tag Manager triggers",
          ],
          deliverables: [
            "High-performance mobile-first landing page",
            "Free primary or subdomain configuration",
            "Conversion tracking event architecture",
          ],
          techStack: ["Next.js", "Tailwind CSS", "Meta Pixel Integration"],
          idealFor: "Marketers, single-product campaigns, and direct-response offers",
          timeline: "2 to 3 business days",
        },
      ],
      comparisonTitle: "Why Daly Dev Custom Code Outperforms WordPress Templates",
      comparisonSubtitle:
        "A practical comparison between modern software engineering and traditional agency methods",
      comparisonRows: [
        {
          aspect: "Mobile Cellular Loading Speed",
          dalyDev: "Under 0.8 seconds (pure Next.js lightweight bundle)",
          traditional: "4 to 8+ seconds due to dozens of bloated plugins and legacy CSS",
        },
        {
          aspect: "Regional UX & Checkout Habits",
          dalyDev: "Built for Egyptian buyers (InstaPay, Cash on Delivery, fast cart drawer)",
          traditional: "Generic translated templates creating buyer confusion and cart abandonment",
        },
        {
          aspect: "Security & Reliability",
          dalyDev: "Global cloud edge infrastructure with zero vulnerable plugin attack vectors",
          traditional: "Frequent database vulnerabilities and crashes after plugin updates",
        },
        {
          aspect: "Turnaround Time",
          dalyDev: "3 to 7 business days with direct developer communication",
          traditional: "4 to 8+ weeks across complex bureaucratic agency layers",
        },
        {
          aspect: "Pricing & Long-term Costs",
          dalyDev: "Fixed transparent pricing with zero compulsory monthly plugin licenses",
          traditional: "High ongoing annual costs for premium hosting, page builders, and add-ons",
        },
      ],
      processTitle: "How We Ensure Quality at Every Stage",
      processSubtitle: "A disciplined, step-by-step methodology from kickoff to post-launch handover",
      ctaHeadline: "Want to discuss your project requirements?",
      ctaDescription:
        "Reach out on WhatsApp for a complimentary technical consultation and let's determine the ideal stack for your business.",
    },
    portfolioPage: {
      badge: "Case Studies & Work",
      title: "Real Production Projects Operating at Peak Performance",
      subtitle:
        "A showcase of live storefronts and web platforms engineered for ambitious businesses across Egypt and the MENA region.",
      filterAll: "All Projects",
      filterEcommerce: "E-Commerce",
      filterShopify: "Shopify Stores",
      filterApps: "Web Apps & Services",
      visitLiveLabel: "Visit Live Site",
      items: [
        {
          slug: "dentista",
          title: "Dentista",
          category: "ecommerce",
          clientType: "Dental Clinic Supplies Store",
          accent: "#0D9488",
          domain: "dentista-clinic.store",
          description:
            "A specialized e-commerce storefront for dental clinics and practitioners in Egypt, featuring fast bilingual navigation and structured cataloging.",
          challenge:
            "The client needed a frictionless platform allowing dentists to easily browse hundreds of medical instruments and order immediately via phone or cash on delivery.",
          solution:
            "We built a high-speed Next.js storefront with intuitive categories, instant search, a slide-out Cart Drawer, and direct InstaPay transfer instructions.",
          tags: ["Next.js 16", "TypeScript", "Tailwind CSS", "InstaPay Ready"],
          image: "/projects/dentista.webp",
          metrics: ["0.8s Load Speed", "100% Mobile Optimized", "Bilingual AR / EN"],
          isFeatured: true,
        },
        {
          slug: "mg-home",
          title: "MG Home",
          category: "apps",
          clientType: "Home Services & HVAC Maintenance",
          accent: "#10B981",
          domain: "mg-home.online",
          description:
            "Lead-generation platform for home appliance and HVAC maintenance, optimized for rapid conversion from Google Ads and direct WhatsApp inquiries.",
          challenge:
            "The client required maximum phone and WhatsApp inquiries from local homeowners searching for urgent appliance and air conditioning repairs.",
          solution:
            "Lightweight Next.js landing architecture with persistent 1-tap call and WhatsApp buttons, paired with structured local SEO data.",
          tags: ["Next.js", "SEO", "Google Ads", "Lead Generation"],
          image: "/projects/mg-home.webp",
          metrics: ["Under 1s Load Time", "Instant Call Actions", "Top Local Search Ranking"],
          url: "https://www.mg-home.online",
          isFeatured: true,
        },
        {
          slug: "aqua",
          title: "Aqua Filters",
          category: "ecommerce",
          clientType: "Water Filtration Systems Store",
          accent: "#0284C7",
          domain: "aqua-filters.store",
          description:
            "Modern e-commerce storefront for home and commercial water filtration systems, dispensers, and replacement filters.",
          challenge:
            "Presenting complex filtration stages and technical specifications in an accessible, trust-inspiring catalog for homeowners.",
          solution:
            "Engineered a clean product showcase with intuitive categorization (RO Systems, Dispensers, Filters) and instant WhatsApp ordering.",
          tags: ["Next.js", "React", "Tailwind CSS", "E-Commerce"],
          image: "/projects/aqua.webp",
          metrics: ["Frictionless Catalog", "1-Tap Quick Order", "Clean Modern UI"],
          isFeatured: true,
        },
        {
          slug: "lamaat-jeddah",
          title: "Lamaat Jeddah",
          category: "apps",
          clientType: "Hospitality & Sanitation Services",
          accent: "#16A34A",
          domain: "lamaat-jeddah.com",
          description:
            "Premier hotel-grade cleaning and sanitation services platform in Jeddah, optimized for instant booking and lead capture.",
          challenge:
            "Converting visitors searching for urgent home or commercial cleaning services into confirmed bookings and calls.",
          solution:
            "Rapid-load interface featuring prominent trust badges (Gold Guarantee, Safe Materials) and seamless WhatsApp / Call routing.",
          tags: ["Next.js", "SEO", "Lead Generation", "Mobile UX"],
          image: "/projects/lamaat-jeddah.webp",
          metrics: ["3-Step Instant Booking", "4.98 Star Rating", "Direct Call Routing"],
          isFeatured: true,
        },
        {
          slug: "future-steel",
          title: "Future Steel",
          category: "apps",
          clientType: "Steel Fabrication & Structures",
          accent: "#D97706",
          domain: "futuresteel-sa.com",
          description:
            "Industrial showcase platform for a leading steel fabrication company specializing in doors, hangars, and structural canopies in Saudi Arabia.",
          challenge:
            "Showcasing heavy structural steel projects and field installations to attract construction contractors and enterprise clients.",
          solution:
            "Engineered an authoritative industrial portal highlighting executed projects with a free inspection request workflow.",
          tags: ["Next.js", "Tailwind CSS", "Industrial B2B", "SEO"],
          image: "/projects/future-steel.webp",
          metrics: ["1-Tap Inspection Request", "Field Projects Gallery", "Search Optimized"],
          isFeatured: false,
        },
        {
          slug: "eldaly-wood",
          title: "Eldaly Wood ERP",
          category: "apps",
          clientType: "Inventory & Financial Management ERP",
          accent: "#EAB308",
          domain: "eldaly-erp.online",
          description:
            "Comprehensive web ERP application for lumber & wood sheet inventory tracking, invoice generation, and receivables monitoring.",
          challenge:
            "Tracking real-time movements of thousands of wood sheets, outstanding balances, and invoices with zero accounting drift.",
          solution:
            "Built a responsive Next.js dashboard featuring Excel import/export, rapid invoice generation, and automated cloud backups.",
          tags: ["Next.js", "React", "TypeScript", "ERP Dashboard"],
          image: "/projects/eldaly-wood.webp",
          metrics: ["Real-time Stock Telemetry", "Accurate Invoicing", "Complete Accounting ERP"],
          isFeatured: false,
        },
        {
          slug: "disney-kidz",
          title: "Disney Kidz",
          category: "shopify",
          clientType: "Children's Fashion & Apparel",
          accent: "#8B5CF6",
          domain: "disneykidz.online",
          description:
            "Comprehensive Shopify storefront development for a prominent children's apparel brand, focusing on high-converting mobile experiences.",
          challenge:
            "The previous off-the-shelf theme suffered from high cart abandonment on smartphones due to a slow, confusing multi-step checkout.",
          solution:
            "We programmed bespoke Liquid sections and integrated a lightweight Cart Drawer with free shipping indicators and responsive size selectors.",
          tags: ["Shopify", "Liquid", "Cart Drawer", "Mobile UX"],
          image: "/projects/disney-kidz.webp",
          metrics: ["40% Faster Page Render", "Instant Cart Drawer", "Intuitive Mobile Sizing"],
          isFeatured: true,
        },
        {
          slug: "kemo",
          title: "Kemo Store",
          category: "ecommerce",
          clientType: "Footwear & Athletic Apparel",
          accent: "#F59E0B",
          domain: "kemo-footwear.store",
          description:
            "An e-commerce storefront for sportswear and athletic footwear, emphasizing high-fidelity product imagery and fluid browsing transitions.",
          challenge:
            "Displaying high-resolution multi-angle sneaker photographs without degrading loading times for shoppers on cellular data.",
          solution:
            "Next-gen WebP image delivery pipeline with a sleek dark aesthetic and direct WhatsApp single-tap ordering.",
          tags: ["Next.js", "React", "Tailwind CSS", "E-Commerce"],
          image: "/projects/kemo.webp",
          metrics: ["Crisp High-Res Imagery", "3-Tap Quick Checkout", "Ultra-low Bounce Rate"],
          isFeatured: false,
        },
        {
          slug: "vantage",
          title: "Vantage Tennis",
          category: "apps",
          clientType: "Sports Performance Analytics",
          accent: "#2563EB",
          domain: "vantage-tennis.app",
          description:
            "An interactive web platform transforming tennis telemetry and match data into actionable coaching feedback.",
          challenge:
            "Presenting dense numerical datasets in a calm, responsive dashboard that coaches can review on court via smartphones.",
          solution:
            "Engineered an interactive Next.js application with instant state updates, dark mode clarity, and zero layout shift.",
          tags: ["Next.js", "TypeScript", "Tailwind CSS", "Data Dashboard"],
          image: "/projects/vantage.webp",
          metrics: ["Real-time Data Reactivity", "Advanced Coaching UI", "Dark Mode Precision"],
          isFeatured: false,
        },
        {
          slug: "gnoce",
          title: "Gnoce Jewelry",
          category: "ecommerce",
          clientType: "Fine Jewelry & Accessories",
          accent: "#F43F5E",
          domain: "gnoce-jewelry.store",
          description:
            "Luxurious storefront layout accentuating craftsmanship, delicate jewelry details, and refined editorial pacing.",
          challenge:
            "Highlighting subtle gemstone facets and craftsmanship while maintaining a calm, trustworthy shopping journey.",
          solution:
            "Applied a minimalist aesthetic with elegant serif accents, generous whitespace, and frictionless catalog navigation.",
          tags: ["HTML5", "CSS3", "JavaScript", "Luxury UI"],
          image: "/projects/gnoce.webp",
          metrics: ["Understated Luxury Design", "High Product Focus", "Fluid Collections Browsing"],
          isFeatured: false,
        },
      ],
      ctaHeadline: "Your project could be our next featured success story",
      ctaDescription:
        "Whether launching an emerging brand or overhauling your existing web presence, we're ready to engineer a platform you'll be proud to share.",
    },
    aboutPage: {
      badge: "About the Studio",
      title: "We Engineer Clean, High-Speed, Zero-Bloat Web Experiences",
      subtitle:
        "A boutique digital development studio founded in Cairo to provide Egyptian businesses with world-class engineering, transparent fixed pricing, and zero agency overhead.",
      storyHeading: "Our Story & Vision",
      storyParagraphs: [
        "Daly Dev was founded to solve a pervasive problem in the Egyptian market: ambitious businesses were forced to choose between overpriced agencies charging exorbitant retainers for sluggish WordPress templates, or unreliable freelance gigs that lead to broken deadlines.",
        "I wanted to offer a principled alternative: a studio where you communicate directly with the engineer building your product, using modern software stacks that prioritize sub-second speeds, clean code, and authentic conversion rates.",
        "Today, we leverage Next.js, React, Tailwind, and Shopify to build websites and storefronts that load instantly on Egyptian mobile networks, complete with localized checkout flows (InstaPay & COD) and free .online domains.",
      ],
      principlesBadge: "Core Principles",
      principlesTitle: "4 Pillars Behind Every Line of Code We Ship",
      principles: [
        {
          number: "01",
          title: "Zero Bloat Engineering",
          description:
            "We reject bulky page builders and unnecessary plugins. We author purposeful, clean code tailored strictly to your business objectives.",
        },
        {
          number: "02",
          title: "Egyptian Market-First UX",
          description:
            "We understand local buyer habits: the necessity of sub-second cellular speeds, frictionless InstaPay transfers, and clear Cash on Delivery options.",
        },
        {
          number: "03",
          title: "Radical Pricing Transparency",
          description:
            "Our scope is clearly documented with fixed tiers. You will never encounter hidden maintenance charges or surprise invoices.",
        },
        {
          number: "04",
          title: "Direct Founder Access",
          description:
            "You collaborate directly with Radwan Eldaly. Zero account managers, zero bureaucratic friction, and 100% accountability.",
        },
      ],
      stats: [
        { value: "2+", label: "Years Specialized Experience" },
        { value: "100%", label: "Punctual Delivery Rate" },
        { value: "0.8s", label: "Average Mobile Load Time" },
        { value: "24/7", label: "Direct Founder Support" },
      ],
      stackBadge: "Our Technology Stack",
      stackTitle: "Modern Tools for Durable Digital Platforms",
      stackItems: [
        {
          name: "Next.js 16",
          category: "Framework",
          description: "The gold standard for high-speed, SEO-optimized modern web applications.",
        },
        {
          name: "React 19",
          category: "UI Library",
          description: "Building responsive, tactile interfaces that react instantly to user taps.",
        },
        {
          name: "Tailwind CSS v4",
          category: "Styling",
          description: "Streamlined utility-first styling delivering compact production stylesheets.",
        },
        {
          name: "Shopify Liquid",
          category: "E-Commerce",
          description: "Authoring custom sections and performance-tuned e-commerce themes.",
        },
        {
          name: "TypeScript",
          category: "Language",
          description: "Strict typing guaranteeing reliability and stability across all viewports.",
        },
        {
          name: "Vercel Edge",
          category: "Infrastructure",
          description: "Global content delivery network ensuring low latency across Egypt and the MENA region.",
        },
      ],
      ctaHeadline: "Let's discuss your upcoming venture",
      ctaDescription:
        "Message us directly on WhatsApp to discuss your website, store, or ad campaign.",
    },
    pricingPage: {
      badge: "Transparent Pricing",
      title: "Predictable Investment Delivering Tangible Commercial Value",
      subtitle:
        "Comprehensive turnkey packages tailored for every business stage, including design, development, domain provisioning, and hosting with zero hidden surprises.",
      popularBadge: "Most Popular Choice",
      guarantees: [
        "30 Days Free Revisions",
        "100% Code Ownership",
        "Full Source Handover",
      ],
      maintenancePlans: [
        {
          id: "basic",
          name: "Basic Maintenance",
          tagline: "High-speed cloud hosting, routine backups, and security patching.",
          price: "", // TODO(radwan): real monthly price
          features: [
            "Ultra-fast cloud hosting setup",
            "Weekly automated backups",
            "Security and browser updates",
            "24-hour response support",
          ],
        },
        {
          id: "care",
          name: "Growth Care",
          tagline: "Full proactive care, monthly content revisions, and speed audits.",
          price: "", // TODO(radwan): real monthly price
          features: [
            "All features in Basic Maintenance",
            "Monthly hours for design & content tweaks",
            "Monthly Core Web Vitals audit",
            "Priority SLA & dedicated WhatsApp channel",
          ],
        },
      ],
      tiers: [
        {
          id: "landing-page",
          name: "Starter Landing Page",
          tagline: "Engineered for single-product launches, direct campaigns, and targeted advertising",
          features: [
            "Custom single-page site loading in under 1 second",
            "Free .online domain for year one under your brand",
            "Smart WhatsApp routing button for instant inquiry and order capture",
            "Meta Pixel and Google Tag Manager conversion setup",
            "Rapid turnaround in 3 business days",
          ],
          ctaText: "Order Starter via WhatsApp",
          whatsappMessage:
            "Hello, I'd like to order the Starter Landing Page package for my business from Daly Dev.",
          isPopular: false,
        },
        {
          id: "business-pro",
          name: "Business Pro Platform",
          tagline: "The premier multi-page architecture for companies, clinics, and professional practices",
          features: [
            "Multi-page architecture (Home, Services, Portfolio, About, Contact)",
            "On-page and technical SEO setup to rank in local Google searches",
            "Free .online domain for year one under your brand",
            "Interactive booking and inquiry forms routed to WhatsApp & email",
            "Intuitive administrative dashboard for effortless content updates",
            "Delivered within 4 to 6 business days",
          ],
          ctaText: "Order Business Pro via WhatsApp",
          whatsappMessage:
            "Hello, I'd like to order the Business Pro package for my business from Daly Dev.",
          isPopular: true,
          popularBadge: "Most Popular",
        },
        {
          id: "ecommerce",
          name: "Full E-Commerce Store",
          tagline: "Complete modern storefront to catalog products, collect payments, and manage orders",
          features: [
            "Complete Next.js or Shopify store with catalog filtering and search",
            "Frictionless slide-out Cart Drawer engineered to boost checkout rates",
            "Cash on Delivery (COD) and direct InstaPay payment verification",
            "Comprehensive dashboard for order fulfillment and inventory tracking",
            "Free .online domain for year one under your brand",
            "Delivered in 5 to 7 business days with complete handover training",
          ],
          ctaText: "Order E-Commerce via WhatsApp",
          whatsappMessage:
            "Hello, I'd like to order the Full E-Commerce package for my business from Daly Dev.",
          isPopular: false,
        },
      ],
      addonsBadge: "Add-ons & Enhancements",
      addonsTitle: "Tailor Your Platform with Specialized Capabilities",
      addonsSubtitle: "Modular upgrades available to enhance any package as your operations expand",
      addons: [
        {
          name: "Payment Gateway Integration (Paymob / Fawry / Kashier)",
          description: "Accept Visa, Mastercard, and Egyptian mobile wallets directly on site.",
          priceNote: "Gateway-dependent setup",
        },
        {
          name: "Full Bilingual Translation (Arabic + English)",
          description: "Complete localized copywriting with seamless RTL/LTR layout transitions.",
          priceNote: "Recommended for regional brands",
        },
        {
          name: "Advanced Google SEO & Search Console Setup",
          description: "Structured Schema, XML sitemap validation, and indexing optimization.",
          priceNote: "Partially included in Business Pro",
        },
        {
          name: "Ongoing Technical Maintenance & Monitoring",
          description: "Continuous speed monitoring, cloud security updates, and content revisions.",
          priceNote: "Flexible monthly retainer",
        },
      ],
      faqBadge: "Pricing FAQs",
      faqTitle: "Common Questions Regarding Invoicing and Delivery",
      faqs: [
        {
          question: "How are project payments structured?",
          answer:
            "We use a straightforward 50/50 model: a 50% initial deposit upon project kickoff to reserve server provisioning and domain setup, and the remaining 50% upon final client sign-off and approval prior to live launch.",
        },
        {
          question: "Are there any recurring monthly charges?",
          answer:
            "None. There are no mandatory monthly fees. Turnkey cloud hosting and your .online domain are complimentary for the entire first year.",
        },
        {
          question: "Can I upgrade my package in the future?",
          answer:
            "Absolutely. Our modular codebase allows you to start with a Landing Page and expand into a multi-page portal or full e-commerce store as your operations scale.",
        },
      ],
      ctaHeadline: "Unsure which package aligns with your vision?",
      ctaDescription:
        "Message us on WhatsApp for honest guidance. We will recommend the optimal scope for your budget without aggressive upselling.",
    },
    contactPage: {
      badge: "Inquiries & Consultation",
      title: "Build Your Project Brief & Connect with Us in 60 Seconds",
      subtitle:
        "Select your requirements using the interactive brief builder below. It will automatically generate a tailored summary you can send directly to our lead developer on WhatsApp.",
      briefTitle: "Interactive Project Brief Builder",
      briefSubtitle: "Choose your preferences for an immediate, accurate response",
      step1Title: "1. What type of website or platform do you need?",
      projectTypes: [
        { id: "ecommerce", label: "E-Commerce store to sell products" },
        { id: "corporate", label: "Corporate, clinic, or service website" },
        { id: "landing", label: "High-converting single-product landing page" },
        { id: "shopify", label: "Shopify development or customization" },
        { id: "other", label: "Custom web application or unique idea" },
      ],
      step2Title: "2. What is your target launch timeline?",
      timelines: [
        { id: "urgent", label: "Urgent (within 3 to 5 business days)" },
        { id: "standard", label: "Standard (within 1 to 2 weeks)" },
        { id: "flexible", label: "Flexible (currently in planning phase)" },
      ],
      step3Title: "3. What scope or package fits your budget?",
      budgets: [
        { id: "starter", label: "Starter (Landing page focus)" },
        { id: "business", label: "Business Pro (Multi-page company site)" },
        { id: "store", label: "E-Commerce (Store with InstaPay & COD)" },
        { id: "custom", label: "Custom scope based on exact specs" },
      ],
      step4Title: "4. Any additional context or links? (Optional)",
      notesPlaceholder: "Tell us about your industry, current website link if any, or key features you require...",
      sendWhatsAppButton: "Send Project Brief via WhatsApp Directly",
      directContactTitle: "Direct Studio Channels",
      directContactSubtitle: "You can also connect with our lead developer immediately",
      chatPrompt: "Instant WhatsApp Chat",
      callPrompt: "Direct Phone Call",
      workingHoursLabel: "Studio Hours:",
      workingHoursValue: "7 days a week, 10:00 AM – 10:00 PM (Cairo Time)",
      locationLabel: "Location:",
      locationValue: "Cairo, Egypt",
    },
    systemsPage: {
      badge: "Enterprise Systems & Dashboards",
      title: "Engineered Internal Systems & Real-Time Operational Dashboards",
      subtitle: "We build custom ERP tools, sales and inventory dashboards, and internal systems around your actual daily workflow.",
      intro: "Growing businesses cannot scale on messy Excel spreadsheets or rigid legacy software. At Daly Dev, we build custom web-based operating platforms with granular role permissions, instant WhatsApp automation, and real-time synchronization between branches and warehouses.",
      tabLabel: "Select a system to inspect its dashboard interface and technical specifications:",
      items: [
        {
          id: "eldaly-wood",
          slug: "eldaly-wood",
          title: "Eldaly Wood Manufacturing & Timber ERP",
          client: "Eldaly Timber Mills & Warehouses (Damietta - Cairo)",
          tagline: "Custom timber trade ERP handling cubic meter calculations, bulk lumber grading, supplier ledgers, and cash disbursements.",
          description: "An enterprise operations platform engineered for timber importers and furniture manufacturers. Solves complex multi-dimensional volumetric wood mathematics (length, thickness, cubic meters), with real-time supplier debit ledgers, check receivables, and automated WhatsApp balance statements.",
          image: "/projects/eldaly-wood.webp",
          accent: "#0D9488",
          badge: "Active Industrial ERP",
          architecture: {
            frontend: "Next.js 15 App Router & Tailwind CSS",
            backend: "Node.js Edge Runtime & Server Actions",
            database: "PostgreSQL (Neon Serverless) + Prisma ORM",
            realtime: "WebSockets for instant inventory changes",
          },
          metrics: [
            { label: "Monthly Stock Movements", value: "1,450+", change: "Audited" },
            { label: "Inventory Query Speed", value: "0.3s", change: "Edge Caching" },
            { label: "Calculation Accuracy", value: "100%", change: "Zero Errors" },
            { label: "Accounting Waste Saved", value: "40%", change: "Monthly" },
          ],
          keyFeatures: [
            "Real-time volumetric lumber math engine (cubic meters & trade specs)",
            "Double-entry accounting ledger for suppliers and commercial buyers",
            "Barcode-integrated dispatch notes and formal tax invoices",
            "Automated customer statement delivery via WhatsApp Cloud API",
            "Granular role-based security: Warehousemen, Accountants, Directors",
          ],
          workflow: [
            "Inspect and record incoming lumber shipments into warehouse bays",
            "Price commercial deals with locked client credit boundaries",
            "Generate dispatch release slips and deduct stock instantaneously",
            "Sync receivables and deliver daily management P&L summaries",
          ],
        },
        {
          id: "mg-dashboard",
          slug: "mg-dashboard",
          title: "MG Home Lead Intelligence & Dispatch Dashboard",
          client: "MG Home HVAC & Appliance Services",
          tagline: "Centralized tracking dashboard connecting Google Ads click-to-call events with field technician dispatch.",
          description: "A specialized lead management engine that transforms website visitors into verified jobs. Pinpoints exactly which Google search keyword or social ad generated each call or WhatsApp conversation, logs response latency, and tracks field completion with Meta CAPI synchronization.",
          image: "/projects/mg-dashboard.webp",
          accent: "#06B6D4",
          badge: "Marketing Intelligence",
          architecture: {
            frontend: "React 19 & Next.js Analytics Suite",
            backend: "Google Ads API & Meta CAPI Webhooks",
            database: "ClickHouse / PostgreSQL Analytics",
            realtime: "Server-Sent Events (SSE) for instant alerts",
          },
          metrics: [
            { label: "Visitor-to-Inquiry Rate", value: "18.4%", change: "+35% Growth" },
            { label: "Average Response Time", value: "3.2 min", change: "Sub-4min" },
            { label: "Call/WhatsApp Attribution", value: "99.2%", change: "CAPI Ready" },
            { label: "Acquisition Cost Savings", value: "-28%", change: "CPA Reduction" },
          ],
          keyFeatures: [
            "100% accurate attribution tracking for phone calls and WhatsApp chats",
            "Automatic geographical technician assignment based on customer zone",
            "Live ROAS (Return On Ad Spend) analytics dashboard for management",
            "Customer history archive with service rating and warranty log",
            "Instant escalation alerts when high-priority repair calls go unhandled",
          ],
          workflow: [
            "Capture incoming customer inquiry and attach UTM and ad session data",
            "Generate immediate dispatch ticket and alert territory supervisor",
            "Log on-site diagnosis and update invoice status and ad conversion status",
            "Calculate exact campaign profitability with zero guesswork",
          ],
        },
        {
          id: "vantage-telemetry",
          slug: "vantage-telemetry",
          title: "Vantage Tennis Court Telemetry & Club ERP",
          client: "Vantage Tennis Academy & Competitive Club",
          tagline: "Real-time court scheduling engine, player athletic telemetry, and automated recurring membership platform.",
          description: "A comprehensive digital ecosystem for tennis academies featuring conflict-free court reservations, instant InstaPay payment reconciliation, coach assignments, and athlete performance telemetry tracking.",
          image: "/projects/vantage.webp",
          accent: "#0D9488",
          badge: "Athletic Operations Platform",
          architecture: {
            frontend: "Next.js App Router & Canvas Telemetry Charts",
            backend: "Node.js Edge Middleware & Redis Queues",
            database: "PostgreSQL & Supabase Auth",
            realtime: "WebSockets for interactive court availability",
          },
          metrics: [
            { label: "Automated Court Bookings", value: "100%", change: "Zero Conflicts" },
            { label: "Membership Retention", value: "92%", change: "Auto-Reminders" },
            { label: "Active Players Tracked", value: "380+", change: "Monthly" },
            { label: "Booking Confirmation Speed", value: "12s", change: "Instant Booking" },
          ],
          keyFeatures: [
            "Interactive real-time court availability grid preventing double-booking",
            "Instant InstaPay confirmation with automated receipt verification",
            "Player physical fitness log, serve speed metrics, and match statistics",
            "Automated schedule reminder notifications for matches and tournaments",
            "Trainer timesheet tracking and private lesson commission calculations",
          ],
          workflow: [
            "Select available court, time slot, and preferred trainer on mobile",
            "Transfer fees via InstaPay and receive instant booking pass",
            "Sync trainer schedule and calendar invitations automatically",
            "Log post-match athletic metrics to guide long-term athlete development",
          ],
        },
      ],
      architectureTitle: "Our Engineering Standards for Mission-Critical Systems",
      architectureSubtitle: "We engineer custom web platforms using industry-leading cloud architecture: sub-second latency, rock-solid data integrity, and 24/7 high availability.",
      ctaHeadline: "Ready to build a custom operating system for your business?",
      ctaDescription: "Connect directly with our lead software architect at Daly Dev. We will dissect your workflow and engineer a high-performance system built specifically for your operations.",
    },
  },
};

export function getSiteContent(locale: Locale = "ar"): SiteContentData {
  return siteContent[locale] || siteContent.ar;
}
