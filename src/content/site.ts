import { WHATSAPP_PHONE_RAW, WHATSAPP_PHONE_FORMATTED } from "@/lib/whatsapp";
import { SHARED_PACKAGES } from "./pricing";

// Optional external social/marketplace profiles — populate URLs when live; empty values are automatically hidden.
const EXTERNAL_PROFILES = {
  googleBusinessUrl: "", // TODO(radwan): Google Business Profile URL
  behanceUrl: "", // TODO(radwan): Behance Profile URL
  upworkUrl: "", // TODO(radwan): Upwork Agency URL
};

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
  bestFor?: string;
  scopeBoundary?: string;
  price?: string;
  priceLabel?: string;
  timeline?: string;
  features: string[];
  notIncluded?: string;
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
  clientInput?: string;
  ourAction?: string;
  deliverable?: string;
  approvalPoint?: string;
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
import {
  PRICE_RANGES,
  PACKAGE_DELIVERY,
  SERVICE_DELIVERY,
  formatDeliveryWindow,
} from "./pricing";

export interface ServiceCatalogItem {
  id:
    | "ecommerce"
    | "corporate"
    | "landing-pages"
    | "shopify"
    | "sales-systems";
  title: string;
  line: string;
  techIds: TechId[];
  expandedSummary: string;
  need: string;
  problem: string;
  built: string;
  delivered: string;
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

export interface PillarsUiContent {
  codeEditor: {
    floatingChip: string;
    statusRight: string;
  };
  checkout: {
    orderLabel: string;
    item1Name: string;
    item1Price: string;
    item2Name: string;
    item2Price: string;
    subtotalLabel: string;
    subtotalValue: string;
    shippingLabel: string;
    shippingValue: string;
    totalLabel: string;
    totalValue: string;
    paymentTitle: string;
    methodCod: string;
    methodInstapay: string;
    methodCard: string;
    soonTag: string;
    confirmCta: string;
    toastText: string;
  };
  pricingDoc: {
    floatingChip: string;
    projectTitle: string;
    statusApproved: string;
    scopeTitle: string;
    rows: { name: string; note: string; price: string }[];
    totalLabel: string;
    totalValue: string;
    deliverablesTitle: string;
    deliverables: string[];
    approvedLabel: string;
    clientInitials: string;
    dateLabel: string;
  };
  chat: {
    updateChip: string;
    engineerName: string;
    engineerInitials: string;
    clientLabel: string;
    clientInitials: string;
    messages: { sender: "client" | "engineer"; text: string; time: string }[];
    progressTitle: string;
    progressPercent: string;
    steps: string[];
    reviewLabel: string;
    approveBtn: string;
    requestChangeBtn: string;
  };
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
  pillarsUi: PillarsUiContent;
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


export type SystemAccentTone = "amber" | "blue" | "green";

export interface SystemShowcaseItem {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  client: string;
  sector: string;
  tagline: string;
  description: string;
  image: string;
  accent: string;
  accentTone: SystemAccentTone;
  badge: string;
  floatingChip: string;
  architecture: {
    frontend: string;
    backend: string;
    database: string;
    realtime: string;
    backendChips: string[];
    realtimeChips: string[];
  };
  metrics: {
    label: string;
    value: string;
    change?: string;
  }[];
  shortFeatures: string[];
  keyFeatures: string[];
  workflow: string[];
}

export interface SystemsPageContent {
  badge: string;
  title: string;
  subtitle: string;
  introHeadline: string;
  intro: string;
  discussCta: string;
  tabLabel: string;
  viewProjectCta: string;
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
  linkedin?: string;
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
    seeWorkLink: string;
    visualLabels: {
      design: {
        rtlGlyph: string;
        ltrGlyph: string;
        directionTag: string;
      };
      technical: {
        speedLabel: string;
        speedUnit: string;
        stackChips: string[];
      };
      market: {
        chips: { id: "cod" | "instapay" | "whatsapp"; label: string }[];
      };
    };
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
    lead: string;
    leadMuted: string;
    bio: string;
    imagePath: string;
    storyLink: string;
    facts: { label: string; value: string }[];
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
      googleBusinessUrl: EXTERNAL_PROFILES.googleBusinessUrl,
      linkedinUrl: "https://linkedin.com/in/radwan-eldaly-a0b079353",
      behanceUrl: EXTERNAL_PROFILES.behanceUrl,
      upworkUrl: EXTERNAL_PROFILES.upworkUrl,
      siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://dalydev.online",
      logoPath: "/brand/logo.png",
      freeDomainNote: SHARED_PACKAGES.ar.domainNote,
      location: "القاهرة، مصر",
    },
    navigation: {
      links: [
        { label: "الرئيسية", href: "/" },
        { label: "خدماتنا", href: "/services" },
        { label: "الأنظمة ولوحات التحكم", href: "/systems" },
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
      badgeDomainNote: "دومين .online مجاني للسنة الأولى",
      heading: "نحوّل مشروعك إلى متجر إلكتروني أو موقع سريع يجذب عملاء أكتر",
      subheading:
        "تصميم وبرمجة مخصصة متوافقة مع الجوال، مع ربط الدفع عند الاستلام (COD) و InstaPay، ودومين .online مجاني للسنة الأولى للمشاريع الجديدة عند توفر الاسم.",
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
      badge: "لماذا Daly Dev",
      title: "لماذا يختار أصحاب الأعمال Daly Dev بدلاً من القوالب الجاهزة؟",
      subtitle:
        "ثلاث ركائز عملية تفصل بين موقع مجرد واجهة، ومنصة رقمية تخدم مبيعاتك وتفاصيل عملك اليومي",
      seeWorkLink: "شاهد أعمالنا",
      visualLabels: {
        design: {
          rtlGlyph: "أ",
          ltrGlyph: "A",
          directionTag: "RTL + LTR",
        },
        technical: {
          speedLabel: "أداء PageSpeed للجوال",
          speedUnit: "/ 100",
          stackChips: ["Next.js", "TypeScript"],
        },
        market: {
          chips: [
            { id: "cod", label: "الدفع عند الاستلام" },
            { id: "instapay", label: "InstaPay" },
            { id: "whatsapp", label: "واتساب" },
          ],
        },
      },
      items: [
        {
          id: "design-quality",
          title: "جودة التصميم ووضوح الرسالة",
          description:
            "تنسيق بصري متوازن يدعم العربية RTL والإنجليزية LTR بسلاسة، يبرز قيمة نشاطك ويوجه الزائر لخطوة التواصل أو الطلب بدون تشتيت.",
        },
        {
          id: "technical-quality",
          title: "كفاءة تقنية وسرعة حقيقية على الجوال",
          description:
            "كود مخصص بـ Next.js وTypeScript بدون تضخم إضافات القوالب الجاهزة، ليفتح الموقع بسلاسة على باقات الإنترنت المحدودة ويحافظ على ثبات الأداء.",
        },
        {
          id: "business-understanding",
          title: "فهم عملي لدورة العمل في مصر",
          description:
            "نصمم التدفق حول ما يحتاجه المشتري المصري وفريقك فعلياً: دفع عند الاستلام، تأكيد InstaPay، ربط مباشر بواتساب، ولوحة تشغيل واضحة.",
        },
      ],
    },
    services: {
      badge: "خدماتنا المتخصصة",
      title: "حلول برمجية مصممة خصيصاً لاحتياج نشاطك",
      subtitle:
        "نقدم لك بنية تقنية قوية وتصاميم عصرية توضح قيمة خدماتك وتسهّل على الزوار التواصل وطلب الخدمة",
      items: [
        {
          id: "ecommerce",
          title: "المتاجر الإلكترونية (E-Commerce)",
          description:
            "سلة مشتريات ذكية، إدارة مخزون، ولوحة تحكم سهلة لمتابعة الطلبات بكل سهولة وسرعة.",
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
          title: "صفحات الهبوط والتحويل المباشر",
          description:
            "صفحات سريعة وواضحة تركز على منتج أو خدمة محددة وتقود الزائر مباشرة للطلب عبر واتساب.",
          deliverables: [
            "سرعة عالية على الموبايل وتصفح خالٍ من التشتيت",
            "هيكلة واضحة للعرض والإقناع",
            "ربط فوري بواتساب وتتبع الزيارات",
            "توافق كامل مع جميع الشاشات",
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
            "موقع لشركة خدمات صيانة منزلية وتكييفات، مصمم لسرعة الحجز والتواصل المباشر عبر واتساب والاتصال الهاتفي.",
          tags: ["Next.js", "SEO", "Lead Conversion"],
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
            "موقع متكامل لخدمات النظافة والتعقيم الفندقي بجدة، مصمم لحجز المواعيد الفوري والاتصال المباشر.",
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
          title: "نظام الدالي (Eldaly Wood ERP)",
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
      badge: "فريق العمل والهندسة",
      title: "قيادة التنفيذ وفريق العمل في Daly Dev",
      subtitle: "تعاون مباشر مع المؤسس وقائد التطوير رضوان الدالي وفريقنا المختص لتنفيذ موقعك أو نظامك بوضوح وانضباط.",
      members: [
        {
          number: "01",
          name: "رضوان الدالي",
          role: "Founder & Lead Developer",
          image: "/founder.webp",
          initials: "RE",
          badge: "مؤسس الاستوديو",
          specialties: ["Next.js & React", "Shopify Stores", "Web ERP Systems", "Code Architecture"],
          bio: "مطور ويب يقود التخطيط والتنفيذ الهندسي للمواقع والمتاجر الإلكترونية وأنظمة الويب المخصصة للشركات.",
        },
        {
          number: "02",
          name: "علي محمد",
          role: "Google Ads Manager",
          image: "/ali-mohammed.webp",
          initials: "AM",
          badge: "إدارة حملات جوجل",
          specialties: ["Google Ads", "Conversion Tracking"],
          bio: "مسؤول إدارة حملات Google Ads وتنسيق قياس التحويلات كخدمة مساندة عند طلب العميل لها.",
        },
      ],
    },
    founder: {
      badge: "عن المؤسس",
      title: "من يقود التنفيذ في Daly Dev؟",
      name: "رضوان الدالي",
      role: "Founder & Lead Developer",
      lead: "مطور ويب من القاهرة أقود التصميم والبرمجة في Daly Dev.",
      leadMuted: "عمل هندسي مباشر معك من تحديد النطاق حتى الإطلاق.",
      bio: "أنا رضوان الدالي، مطوّر ويب من القاهرة أقود التصميم والبرمجة في Daly Dev بالتعاون مع فريقنا المختص. نعمل معك بشكل مباشر من تحديد النطاق وحتى الإطلاق لتسليم مواقع ومتاجر وأنظمة أعمال واضحة وعملية.",
      imagePath: "/founder.jpg",
      storyLink: "اقرأ قصة الاستوديو وفلسفتنا",
      facts: [
        { label: "المقر", value: "القاهرة" },
        { label: "التخصص", value: "مواقع وأنظمة" },
        { label: "التقنيات", value: "Next.js · Shopify" },
      ],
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
      title: "كيف ننفذ مشروعك خطوة بخطوة؟",
      subtitle: "منهجية واضحة تحدد مدخلاتك، خطواتنا الهندسية، المخرجات، ونقاط الاعتماد في كل مرحلة",
      steps: [
        {
          step: "01",
          title: "فهم النشاط وتحديد النطاق",
          description:
            "جلسة عملية نحدد فيها أهداف المشروع، رحلة العميل المطلوبة، والأولويات التي تخدم نشاطك مباشرة.",
          clientInput: "نبذة عن النشاط، أمثلة مواقع تعجبك، وقائمة الخدمات أو المنتجات الأساسية.",
          ourAction: "تحليل رحلة العميل وتحديد البنية التقنية ونطاق التسليم والجدول الزمني.",
          deliverable: "خطة نطاق واضحة (Scope) وخريطة صفحات وميزات محددة.",
          approvalPoint: "اعتماد الخطة والنطاق النهائي قبل بدء التصميم.",
        },
        {
          step: "02",
          title: "هيكلة الواجهات والمحتوى المبدئي",
          description:
            "نصمم توزيع الشاشات والعناوين وأزرار التحويل على الجوال وسطح المكتب قبل كتابة كود الإنتاج.",
          clientInput: "الشعار، الصور الفعلية أو النصوص الأساسية المتوفرة.",
          ourAction: "بناء تصميم الواجهات المتجاوبة باللغتين وتنظيم تسلسل عرض المحتوى.",
          deliverable: "نسخة تصميم/معاينة أولية تفاعلية قابلة للتصفح على الجوال.",
          approvalPoint: "اعتماد الشكل العام وتجربة التصفح قبل التطوير البرمجي الكامل.",
        },
        {
          step: "03",
          title: "البرمجة والربط والدفع المحلي",
          description:
            "نكتب الكود الفعلي ونربط السلة أو النماذج بواتساب وبوابات الدفع المحلي وإعداد النطاق.",
          clientInput: "بيانات الدومين، رقم الواتساب التجاري، وتفاصيل التحويل/الدفع عند الاستلام.",
          ourAction: "تطوير الكود، ربط قاعدة البيانات/لوحة التحكم، وتهيئة .online والاستضافة.",
          deliverable: "بيئة اختبار حية (Staging Link) لتجربة كافة الأزرار والنماذج.",
          approvalPoint: "مراجعة وتجربة العميل الكاملة وتأكيد جاهزية الإطلاق.",
        },
        {
          step: "04",
          title: "فحص الأداء والإطلاق والتسليم",
          description:
            "نجري اختبارات السرعة والتجاوب على مختلف الشاشات ثم نطلق الموقع رسمياً ونسلمك كل الصلاحيات.",
          clientInput: "التأكيد النهائي للإطلاق وحضور جلسة التسليم المختصرة.",
          ourAction: "نشر النسخة النهائية، فحص Core Web Vitals والروابط، وتسليم الكود والحسابات.",
          deliverable: "الموقع/النظام حيّاً بالكامل مع الكود المصدري وصلاحيات الإدارة الكاملة.",
          approvalPoint: "توقيع وإقرار استلام المشروع مكتملاً وجاهزاً للتشغيل.",
        },
      ],
    },
    packages: {
      badge: "الباقات والعروض",
      title: "اختر الباقة المناسبة لمرحلة نمو نشاطك",
      subtitle: "باقات متكاملة تشمل التصميم والبرمجة وإعداد الدومين والاستضافة لبدء مشروعك بوضوح",
      popularBadgeDefault: SHARED_PACKAGES.ar.popularBadge,
      packageIncludesLabel: SHARED_PACKAGES.ar.includesLabel,
      note: SHARED_PACKAGES.ar.domainNote,
      items: SHARED_PACKAGES.ar.items,
    },
    faq: {
      badge: "الأسئلة الشائعة",
      title: "كل ما تحتاج معرفته قبل البدء معنا",
      subtitle: "إجابات شفافة عن تفاصيل الاستلام والتكلفة والدعم الفني",
      items: [
        {
          question: "كم يستغرق تنفيذ الموقع أو المتجر؟",
          answer:
            "تُحدد مدة التسليم حسب نطاق ومتطلبات المشروع بعد استلام كافة التفاصيل والمحتوى من العميل.",
        },
        {
          question: "هل أحتاج لشراء دومين أو استضافة بشكل منفصل؟",
          answer: SHARED_PACKAGES.ar.domainNote,
        },
        {
          question: "كيف أستلم المدفوعات من العملاء في مصر؟",
          answer:
            "نربط المتجر بالدفع عند الاستلام (COD) وتأكيد تحويلات InstaPay بسهولة ووضوح للمشتري مع إرسال إشعارات الطلبات لبريدك أو واتساب.",
        },
      ],
    },
    finalCta: {
      headline: "جاهز تنقل نشاطك لموقع حقيقي؟",
      description:
        "تواصل معنا الآن مباشرة عبر واتساب لمناقشة فكرة مشروعك والحصول على استشارة سريعة مجانية.",
      ctaText: "تواصل معنا عبر واتساب",
      ctaMessage:
        "السلام عليكم، جاهز أبدأ مشروعي مع Daly Dev وعايز أستفسر عن الخطوات والتفاصيل.",
    },
    footer: {
      description:
        "استوديو تطوير مواقع ومتاجر إلكترونية مبنية بـ Next.js وتطبيقات الويب المخصصة للسوق المصري.",
      quickLinksTitle: "صفحات الموقع",
      contactTitle: "تواصل مباشر",
      chatText: "محادثة واتساب مباشرة",
      location: "القاهرة، مصر",
      bottomTagline: "Daly Dev | تصميم وبرمجة المواقع والمتاجر الإلكترونية",
      copyright: "© 2026 Daly Dev. جميع الحقوق محفوظة.",
    },
    floatingWhatsApp: {
      ariaLabel: "محادثة واتساب مباشرة",
      buttonText: "تواصل عبر واتساب",
      message: "السلام عليكم، حابب أستفسر عن خدمات وتصميم المواقع من Daly Dev.",
    },
    seo: {
      title: "Daly Dev | استوديو تطوير المواقع والمتاجر الإلكترونية في مصر",
      tagline: "تصميم وبرمجة مواقع ومتاجر إلكترونية وأنظمة مخصصة",
      description:
        "تصميم وبرمجة مخصصة بأحدث التقنيات (Next.js & Shopify)، متوافقة مع الجوال، مع ربط InstaPay والدفع عند الاستلام (COD) ودومين .online مجاني للسنة الأولى.",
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
      title: "حلول برمجية متطورة مصممة لتنمية نشاطك",
      subtitle:
        "نبني مواقع ومتاجر إلكترونية بكود مخصص بدلاً من القوالب الثقيلة، لتوفير أداء مستقر وتجربة واضحة للزائر على الجوال.",
      intro:
        "في Daly Dev نركز على القيمة الحقيقية: موقع سريع، شكل براند موثوق، وتجربة شراء بدون تعقيد تناسب سلوك المستهلك المصري.",
      catalog: [
        {
          id: "ecommerce",
          title: "متاجر إلكترونية",
          line: "سلة سريعة ومخزون ولوحة طلبات بدفع محلي يناسب السوق المصري.",
          techIds: ["nextjs", "instapay"],
          expandedSummary:
            "متجر متكامل بصفحات تفتح بسلاسة على الموبايل وتظهر بوضوح في محركات البحث، مع سلة مشتريات ومخزون ولوحة طلبات وربط الدفع عند الاستلام وتأكيد التحويلات.",
          need: "تحويل عرض منتجاتك إلى متجر فعلي يستقبل الطلبات بوضوح على الجوال دون الاعتماد على الرسائل اليدوية.",
          problem: "المتاجر المبنية بقوالب ثقيلة تبطئ التصفح على باقات الهاتف وتربك المشتري بخطوات دفع غير مألوفة.",
          built: "واجهة متجر مخصصة بـ Next.js مع فلاتر واضحة، سلة شراء سريعة، وتدفق طلب يدعم الدفع عند الاستلام وInstaPay.",
          delivered: "متجر جاهز للنشر ولوحة لإدارة الطلبات والمنتجات، مع تدريب عملي على التشغيل.",
          chips: ["Next.js", "COD", "InstaPay"],
          timeline: formatDeliveryWindow("ar"),
        },
        {
          id: "corporate",
          title: "مواقع شركات",
          line: "حضور رقمي موثوق لشركتك أو عيادتك يظهر بوضوح في جوجل.",
          techIds: ["nextjs", "tailwindcss"],
          expandedSummary:
            "موقع تعريفي متكامل لشركتك بواجهات متجاوبة مصممة بـ Tailwind CSS على الموبايل والتابلت والكمبيوتر، مع صفحات منظمة لخدماتك وظهور واضح في محركات البحث.",
          need: "تمثيل احترافي لنشاط الشركة أو العيادة وبناء ثقة فورية لدى العملاء والشركاء.",
          problem: "غياب موقع منظم أو الاعتماد على صفحات اجتماعية فقط يجعل عرض الخدمات وطلب المواعيد غير مهيكل.",
          built: "موقع متعدد الصفحات متجاوب بالكامل مع هيكلة SEO نظيفة ونماذج تواصل وحجز موصولة مباشرة ببريدك وواتساب.",
          delivered: "موقع رسمي باسم نشاطك مع تهيئة محركات البحث الأساسية وربط النطاق والاستضافة.",
          chips: ["Next.js", "SEO", "React"],
          timeline: formatDeliveryWindow("ar"),
        },
        {
          id: "landing-pages",
          title: "صفحات هبوط",
          line: "صفحة واحدة مركّزة مصممة لتحويل الزيارات إلى طلبات واتساب مباشرة.",
          techIds: ["nextjs", "meta", "whatsapp"],
          expandedSummary:
            "صفحة هبوط مخصصة تفتح بسرعة على باقات الموبايل، مربوطة بأحداث التتبع لقياس الزيارات والطلبات، مع أزرار WhatsApp مباشرة لاستقبال طلبات العملاء فوراً.",
          need: "إطلاق عرض محدد أو منتج رئيسي بسرعة وتوجيه الزوار مباشرة لطلب الخدمة أو الشراء.",
          problem: "تشتت الزائر داخل مواقع عامة أو بطء التحميل يقلل نسبة من يكملون خطوة التواصل أو الطلب.",
          built: "صفحة هبوط خفيفة وسريعة بتسلسل إقناع واضح، أزرار واتساب جاهزة بالرسالة، وتهيئة لأدوات قياس الزيارات.",
          delivered: "صفحة منشورة جاهزة للربط مع نطاقك وقياس التحويلات، مع تسليم كامل الكود.",
          chips: ["Next.js", "Tracking", "WhatsApp"],
          timeline: formatDeliveryWindow("ar"),
        },
        {
          id: "shopify",
          title: "تطوير Shopify",
          line: "تخصيص ثيمات Liquid وسلة شراء سريعة لرفع أداء متجرك على الجوال.",
          techIds: ["shopify"],
          expandedSummary:
            "نخصص ثيم متجرك على منصة Shopify بلغة Liquid ونبني سلة منزلقة مخصصة بدلاً من القالب الافتراضي، مع تحسين عرض المنتجات وتجربة الشراء على الموبايل.",
          need: "تطوير واجهة متجرك القائم على Shopify ليتماشى مع هوية علامتك التجارية دون قيود القالب الافتراضي.",
          problem: "الثيمات الجاهزة وإضافاتها الثقيلة تسبب بطء الموبايل وضعف تنسيق اللغة العربية RTL أو سلة مربكة.",
          built: "أقسام مخصصة بلغة Liquid، سلة شراء منزلقة سريعة، وضبط عرض المقاسات والخطوط العربية.",
          delivered: "تحديثات كود نظيفة مباشرة داخل ثيم متجرك على Shopify دون اشتراكات تطبيقات إضافية.",
          chips: ["Shopify", "Liquid", "Mobile UX"],
          timeline: formatDeliveryWindow("ar"),
        },
        {
          id: "sales-systems",
          title: "أنظمة المبيعات ولوحات التحكم",
          line: "متابعة المخزون والعملاء والفواتير في لوحة تشغيل مخصصة لنشاطك.",
          techIds: ["nextjs", "supabase", "typescript"],
          expandedSummary:
            "نظام مبيعات ولوحة تحكم مخصصة لإدارة العملاء والطلبات والمخزون، مع قاعدة بيانات وتسجيل دخول بصلاحيات عبر Supabase وبنية برمجية مكتوبة بـ TypeScript.",
          need: "توحيد متابعة العملاء المحتملين أو حركة المخزون والفواتير بدلاً من الملفات المتفرقة.",
          problem: "الاعتماد على جداول إكسل اليدوية أو برامج جامدة لا تناسب دورة عملك يسبب أخطاء وتأخيراً في المتابعة.",
          built: "تطبيق ويب مخصص بلوحة تحكم فورية، قاعدة بيانات مؤمنة، صلاحيات للموظفين، وتقارير تشغيلية واضحة.",
          delivered: "منظومة تشغيل خاصة بنشاطك مع صلاحيات كاملة وتدريب للفريق على الاستخدام اليومي.",
          chips: ["ERP", "CRM", "Reports"],
          timeline: formatDeliveryWindow("ar"),
        },
      ],
      items: [
        {
          id: "ecommerce",
          number: "01",
          title: "المتاجر الإلكترونية المخصصة (Next.js & React)",
          tagline: "بنية سريعة مصممة لتصفح الكتالوج بسلاسة على الموبايل وإتمام الطلب بدون تعقيد",
          description:
            "نطوّر متاجرك الإلكترونية باستخدام Next.js و Tailwind CSS، مع سلة مشتريات منزلقة ذكية لا تتطلب إعادة تحميل الصفحة، وربط كامل مع InstaPay والدفع عند الاستلام.",
          features: [
            "تصفح كتالوج فائق السرعة وفلاتر ذكية حسب السعر والمقاس واللون",
            "سلة منزلقة Cart Drawer ذكية تسرّع مراجعة الطلب وتعديله بوضوح",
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
          timeline: formatDeliveryWindow("ar"),
        },
        {
          id: "shopify",
          number: "02",
          title: "تطوير وتخصيص متاجر Shopify الاحترافية",
          tagline: "تعديلات برمجية عميقة وتحسين واجهات الموبايل لزيادة مبيعات متجرك القائم",
          description:
            "إذا كنت تعتمد على Shopify، فنحن نساعدك على تجاوز قيود الثيمات المجانية من خلال بناء سيكشنز مخصصة بلغة Liquid، وسلة Cart Drawer سريعة، وتحسين تجربة الجوال.",
          features: [
            "برمجة سيكشنز مخصصة في الثيم باستخدام Liquid و JavaScript",
            "تطوير سلة منزلقة Cart Drawer مع مؤشر للشحن المجاني",
            "حل مشاكل العرض والتنسيق على مختلف مقاسات الهواتف",
            "ربط أدوات قياس الزيارات والتحويلات دون إبطاء المتجر",
          ],
          deliverables: [
            "كود Liquid نظيف متوافق مع معايير شوبيفاي",
            "تحسين بنية العرض واستجابة المتجر على الجوال",
            "تعديل وتنسيق الخطوط العربية والاتجاه RTL",
          ],
          techStack: ["Shopify Liquid", "HTML5", "CSS3 / Sass", "JavaScript"],
          idealFor: "أصحاب متاجر Shopify الذين يعانون من بطء المتجر أو ضعف تنسيق الموبايل",
          timeline: formatDeliveryWindow("ar"),
        },
        {
          id: "corporate",
          number: "03",
          title: "مواقع الشركات، العيادات، والخدمات المهنية",
          tagline: "واجهات مؤسسية تعكس احترافية شركتك وتبني الثقة مع عملائك وشركائك",
          description:
            "موقع الشركة ليس مجرد كارت شخصي، بل أداة لإقناع العميل بجدارتك. نصمم واجهات راقية للشركات والعيادات ومكاتب الاستشارات مع نماذج حجز واستفسار مهيأة للـ SEO.",
          features: [
            "تصميم واجهات براند تعكس الهوية المؤسسية بوضوح",
            "تهيئة محركات البحث الأساسية (Technical & On-Page SEO)",
            "نماذج تواصل وحجز مواعيد سريعة موصولة مباشرة بواتساب وبريدك",
            "دعم كامل للغتين العربية والإنجليزية مع ضبط الخطوط والاتجاهات",
          ],
          deliverables: [
            "موقع متعدد الصفحات (الرئيسية، عنا، الخدمات، اتصل بنا)",
            "تهيئة خرائط الموقع Sitemap وبيانات Schema للمؤسسات",
            "دومين .online مجاني للسنة الأولى (للمشاريع الجديدة عند توفر الاسم)",
          ],
          techStack: ["Next.js", "Tailwind CSS", "Framer Motion", "SEO Schema"],
          idealFor: "الشركات، العيادات الطبية، المكاتب الهندسية، ومقدمي الخدمات",
          timeline: formatDeliveryWindow("ar"),
        },
        {
          id: "landing-pages",
          number: "04",
          title: "صفحات الهبوط والتحويل المباشر",
          tagline: "صفحات سريعة مصممة لإبراز منتج أو خدمة محددة وتوجيه الزائر مباشرة نحو الطلب",
          description:
            "التحميل السريع والرسالة الواضحة هما أساس تحويل الزائر إلى عميل. نبني صفحات هبوط خفيفة تركز على منتج واحد أو عرض محدد مع مسار طلب مباشر عبر واتساب أو نموذج الحجز.",
          features: [
            "هيكلية خفيفة وسريعة الفتح متوافقة مع باقات الجوال",
            "هيكلية بصرية تركز على إبراز المنتج وعرض القيمة وتفاصيل الضمان",
            "أزرار Call-to-Action واضحة تفتح واتساب برسالة مجهزة مسبقاً",
            "جاهزية كاملة لربط أدوات قياس الزيارات مثل Google Tag Manager و Meta Pixel",
          ],
          deliverables: [
            "صفحة هبوط خفيفة ومتوافقة مع الموبايل",
            "دومين .online مجاني للسنة الأولى (للمشاريع الجديدة عند توفر الاسم)",
            "إعداد أحداث التحويل Conversion Events",
          ],
          techStack: ["Next.js", "Tailwind CSS", "Analytics Integration"],
          idealFor: "أصحاب المنتجات الواحدة، العروض الموسمية، والخدمات السريعة",
          timeline: formatDeliveryWindow("ar"),
        },
      ],
      comparisonTitle: "ليه كود Daly Dev يتفوق على ووردبريس والقوالب الجاهزة؟",
      comparisonSubtitle:
        "مقارنة عملية بين أسلوبنا الهندسي الحديث وبناء المواقع بالطرق التقليدية القديمة",
      comparisonRows: [
        {
          aspect: "الأداء على الجوال",
          dalyDev: "بنية مخصصة خفيفة (Next.js) بدون تضخم إضافات",
          traditional: "تعتمد على قوالب وإضافات متعددة تزيد وزن الصفحة",
        },
        {
          aspect: "تجربة المستخدم والدفع المحلي",
          dalyDev: "مخصصة للمشتري المصري (دعم InstaPay و COD وسلة سريعة)",
          traditional: "قوالب عامة بتخصيص محدود لتدفق الدفع المحلي",
        },
        {
          aspect: "الاعتمادية والصيانة",
          dalyDev: "اعتماد أقل على الإضافات الخارجية وتحديثات أوضح للكود",
          traditional: "كثرة الإضافات تزيد تعقيد الصيانة والتعارضات",
        },
        {
          aspect: "مدة التنفيذ",
          dalyDev: "تُحدد المدة حسب نطاق ومتطلبات المشروع بوضوح منذ البداية",
          traditional: "مدة أطول مع تعدد مراحل القوالب والمراجعات",
        },
        {
          aspect: "التكلفة والمصاريف اللاحقة",
          dalyDev: "نطاق سعر واضح لمرحلة البناء دون رسوم إضافات شهرية إجبارية",
          traditional: "تراكم اشتراكات القوالب والإضافات المدفوعة مع الوقت",
        },
      ],
      processTitle: "كيف نضمن جودة التنفيذ في كل مرحلة؟",
      processSubtitle: "منهجية واضحة ومحددة تبدأ من الفكرة وتستمر حتى ما بعد الإطلاق",
      ctaHeadline: "هل تود مناقشة تفاصيل مشروعك معنا؟",
      ctaDescription:
        "تواصل معنا الآن عبر واتساب للحصول على استشارة فنية مجانية وتحديد أفضل حل يناسب طبيعة نشاطك.",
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
          metrics: ["تحميل سريع على الموبايل", "توافق كامل مع الموبايل", "تصفح عربي / إنجليزي"],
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
            "موقع لشركة خدمات صيانة منزلية وتكييفات، مصمم خصيصاً لاستقبال طلبات الصيانة المباشرة عبر الهاتف وواتساب مع حضور منظم في نتائج البحث.",
          challenge:
            "العميل يحتاج إلى تحويل أكبر عدد ممكن من الباحثين عن خدمات الصيانة العاجلة إلى اتصالات هاتفية ومحادثات واتساب فورية.",
          solution:
            "بناء صفحات هبوط سريعة جداً مع أزرار اتصال وواتساب عائمة وظاهرة دائماً، وتهيئة متكاملة لمحركات البحث المحلية (SEO).",
          tags: ["Next.js", "SEO", "Lead Conversion", "Mobile UX"],
          image: "/projects/mg-home.webp",
          metrics: ["تهيئة سريعة لباقات الجوال", "أزرار اتصال وواتساب مباشرة", "بنية مهيأة لمحركات البحث المحلية"],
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
            "موقع متكامل لخدمات النظافة والتعقيم الفندقي بجدة، مصمم لحجز المواعيد الفوري والاتصال المباشر.",
          challenge:
            "الحصول على حجوزات فورية وسريعة من عملاء المنازل والشركات والفنادق في جدة مع سهولة اختيار الباقة والخدمة.",
          solution:
            "واجهة سريعة ومريحة مع مؤشرات ثقة واضحة (ضمان ذهبي، مواد آمنة) وأزرار حجز فوري عبر واتساب والاتصال.",
          tags: ["Next.js", "SEO", "Lead Generation", "Mobile UX"],
          image: "/projects/lamaat-jeddah.webp",
          metrics: ["حجز فوري في 3 خطوات", "عرض واضح للباقات والخدمات", "اتصال هاتفي مباشر"],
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
          title: "نظام الدالي (Eldaly Wood ERP)",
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
          metrics: ["متابعة حركات المخزون", "تنظيم الفواتير والحسابات", "إدارة الموردين والعملاء"],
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
            "الثيم السابق كان بطيئاً وسلة المشتريات غير واضحة على الهاتف مما يصعّب إتمام الطلب.",
          solution:
            "أعدنا برمجة سيكشنز مخصصة بـ Liquid، وأضفنا Cart Drawer سريع بلمسة واحدة مع مؤشر للشحن المجاني، وضبطنا القائمة على الشاشات الصغيرة.",
          tags: ["Shopify", "Liquid", "Cart Drawer", "Mobile UX"],
          image: "/projects/disney-kidz.webp",
          metrics: ["واجهة Liquid مخصصة", "سلة منزلقة فورية", "تنسيق واضح للمقاسات على الجوال"],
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
            "متجر إلكتروني لأحدث تشكيلات الأحذية الرياضية، يركز على العرض المرئي الواضح وسهولة التنقل بين المنتجات.",
          challenge:
            "عرض زوايا وتفاصيل الأحذية بوضوح على شاشات الهاتف دون تعقيد تجربة الطلب.",
          solution:
            "تصميم واجهات داكنة مريحة للعين مع ضغط الصور بصيغة WebP، ودعم الطلب المباشر عبر واتساب و COD.",
          tags: ["Next.js", "React", "Tailwind CSS", "E-Commerce"],
          image: "/projects/kemo.webp",
          metrics: ["عرض منتجات متجاوب", "طلب سريع عبر واتساب و COD", "تصفح سلس بين الأقسام"],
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
          metrics: ["واجهة تفاعلية فورية", "لوحة تحكم تحليلي متقدم", "تصميم Dark Mode احترافي"],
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
      ctaHeadline: "يمكن أن يكون مشروعك القادم قصة النجاح التالية",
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
        "بدأت Daly Dev من ملاحظة فجوة واضحة في السوق المصري: أصحاب الأعمال إما أن يدفعوا مبالغ طائلة لوكالات تقليدية تسلمهم مواقع بطيئة مبنية على قوالب ووردبريس ممتلئة بالإضافات، أو يلجأوا لخيارات غير موثوقة تنتهي بمشاريع غير مكتملة ودعم منقطع.",
        "قررت أن أقدّم بديلاً عملياً: استوديو بقيادة هندسية يركز على الكود النظيف، الأداء المستقر، والتواصل المباشر مع الفريق الذي يبني المشروع.",
        "اليوم، نستخدم Next.js و React و Tailwind و Shopify لنبني مواقع ومتاجر تفتح بسلاسة على هواتف المستخدمين في مصر، مع دعم الدفع عند الاستلام وInstaPay، ودومين .online مجاني للسنة الأولى عند توفر الاسم.",
      ],
      principlesBadge: "مبادئنا الأساسية",
      principlesTitle: "4 ركائز نلتزم بها في كل سطر كود",
      principles: [
        {
          number: "01",
          title: "كود نقي بدون حشو",
          description: "كود مخصص سريع التحميل وخالٍ من إضافات القوالب الثقيلة.",
        },
        {
          number: "02",
          title: "مصمم للسوق المصري",
          description: "سرعة على باقات الموبايل ودعم الدفع المحلي وواتساب.",
        },
        {
          number: "03",
          title: "تسعير شفاف ومحدد",
          description: "نطاق عمل موثق وبنود واضحة بدون تكاليف مفاجئة.",
        },
        {
          number: "04",
          title: "تواصل هندسي مباشر",
          description: "متابعة ومراجعة مباشرة مع الفريق المنفذ في كل مرحلة.",
        },
      ],
      pillarsUi: {
        codeEditor: {
          floatingChip: "0 إضافات",
          statusRight: "0 اعتماديات زائدة",
        },
        checkout: {
          orderLabel: "طلب #204",
          item1Name: "تيشيرت قطن",
          item1Price: "550 ج.م",
          item2Name: "حقيبة قماش",
          item2Price: "320 ج.م",
          subtotalLabel: "المجموع",
          subtotalValue: "870 ج.م",
          shippingLabel: "الشحن",
          shippingValue: "50 ج.م",
          totalLabel: "الإجمالي",
          totalValue: "920 ج.م",
          paymentTitle: "طريقة الدفع",
          methodCod: "الدفع عند الاستلام",
          methodInstapay: "InstaPay",
          methodCard: "بطاقة بنكية",
          soonTag: "قريباً",
          confirmCta: "تأكيد الطلب",
          toastText: "تم تأكيد الطلب عبر واتساب",
        },
        pricingDoc: {
          floatingChip: "سعر محدد",
          projectTitle: "موقع شركة متكامل",
          statusApproved: "معتمد",
          scopeTitle: "بنود النطاق",
          rows: [
            { name: "تصميم الواجهات", note: "حتى 5 صفحات", price: "5,000 ج.م" },
            { name: "تطوير Next.js و SEO", note: "بناء متجاوب", price: "7,500 ج.م" },
            { name: "ربط النماذج والتسليم", note: "البريد وواتساب", price: "2,500 ج.م" },
          ],
          totalLabel: "الإجمالي",
          totalValue: "15,000 ج.م",
          deliverablesTitle: "المخرجات",
          deliverables: ["كود مصدري كامل", "ربط الدومين والإطلاق"],
          approvedLabel: "معتمد من العميل",
          clientInitials: "ع.م",
          dateLabel: "مثال توضيحي",
        },
        chat: {
          updateChip: "تم نشر التحديث",
          engineerName: "رضوان · التطوير",
          engineerInitials: "ر",
          clientLabel: "العميل",
          clientInitials: "ع",
          messages: [
            { sender: "client", text: "هل تم ضبط زر واتساب على الموبايل؟", time: "10:12" },
            { sender: "engineer", text: "نعم، ورفعت رابط المعاينة للمراجعة.", time: "10:14" },
            { sender: "client", text: "ممتاز، التصميم والأداء سريعان.", time: "10:18" },
          ],
          progressTitle: "تقدم المرحلة",
          progressPercent: "75%",
          steps: ["النطاق", "التصميم", "البرمجة"],
          reviewLabel: "مراجعة العميل",
          approveBtn: "اعتماد",
          requestChangeBtn: "تعديل",
        },
      },
      stats: [
        { value: "مباشر", label: "تنفيذ بقيادة هندسية مباشرة" },
        { value: "حسب النطاق", label: "جدول تسليم واضح ومتفق عليه" },
        { value: "RTL/LTR", label: "بناء ثنائي اللغة عربي وإنجليزي" },
        { value: "كامل", label: "ملكية كاملة للكود والبيانات" },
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
          description: "كتابة كود بنوعية بيانات دقيقة تقلل الأخطاء البرمجية وتسهّل الصيانة على المدى الطويل.",
        },
        {
          name: "Vercel Cloud",
          category: "Infrastructure",
          description: "استضافة سحابية عالمية تدعم سرعة الوصول للمستخدمين في مصر والمنطقة.",
        },
      ],
      ctaHeadline: "لنتحدث عن مشروعك القادم",
      ctaDescription:
        "تواصل معنا الآن مباشرة عبر واتساب لمناقشة أفكارك وتحديد الخطوات العملية لتحويلها لموقع يعمل.",
    },
    pricingPage: {
      badge: "الأسعار والباقات",
      title: "باقات واضحة تناسب مرحلة نمو مشروعك",
      subtitle:
        "باقات متكاملة ومصممة لتناسب مختلف مراحل نمو مشروعك، تشمل التصميم والبرمجة وإعداد الدومين والاستضافة.",
      popularBadge: SHARED_PACKAGES.ar.popularBadge,
      guarantees: [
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
            "متابعة فنية وتنسيق عبر واتساب خلال ساعات العمل",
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
      tiers: SHARED_PACKAGES.ar.items,
      addonsBadge: "خدمات إضافية وتطويرات",
      addonsTitle: "خيارات إضافية لتوسيع إمكانيات موقعك",
      addonsSubtitle: "يمكنك إضافة أي من هذه المزايا لباقاتك حسب متطلبات نشاطك المحددة",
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
            "طريقة الدفع واضحة ومريحة: 50% دفعة أولى لبدء العمل وإعداد النطاق والاستضافة، والـ 50% المتبقية بعد مراجعة الموقع وتجربته واعتماده بالكامل قبل الإطلاق النهائي.",
        },
        {
          question: "هل توجد مصاريف شهرية أو رسوم تجديد لاحقة؟",
          answer:
            "لا توجد أي رسوم بناء شهرية. تشمل الباقات دومين .online مجاني للسنة الأولى (للمشاريع الجديدة عند توفر الاسم)، ويدفع العميل تجديد الدومين من السنة الثانية بالسعر الرسمي لمسجّل النطاقات، كما تُوضَّح شروط الاستضافة بعد الإطلاق حسب نطاق المشروع عند التعاقد.",
        },
        {
          question: "هل يمكنني تعديل أو ترقية الباقة لاحقاً؟",
          answer:
            "نعم بالتأكيد. يمكنك البدء بصفحة هبوط أو باقة البداية، ثم التوسع وإضافة صفحات إضافية أو تحويلها لمتجر إلكتروني متكامل مع نمو مبيعاتك.",
        },
      ],
      ctaHeadline: "هل تحتاج إلى مساعدة في اختيار الباقة الأنسب لمشروعك؟",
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
        { id: "landing", label: "صفحة هبوط لمنتج أو خدمة" },
        { id: "shopify", label: "تطوير أو تعديل متجر شوبيفاي قائم" },
        { id: "systems", label: "نظام مخصص أو لوحة تحكم إدارة عمليات" },
      ],
      step2Title: "2. ما هو الموعد المستهدف للإطلاق؟",
      timelines: [
        { id: "urgent", label: "أولوية قصوى (يُحدد حسب الجاهزية والنطاق)" },
        { id: "standard", label: "جدول تنفيذ قياسي حسب الباقة" },
        { id: "flexible", label: "مرن (في مرحلة التخطيط)" },
      ],
      step3Title: "3. ما هي الباقة أو النطاق المناسب لمشروعك؟",
      budgets: [
        { id: "starter", label: "باقة البداية (تبدأ من 7,000 ج.م)" },
        { id: "business", label: "باقة الأعمال (تبدأ من 15,000 ج.م)" },
        { id: "store", label: "باقة المتاجر (تبدأ من 30,000 ج.م)" },
        { id: "custom", label: "ميزانية خاصة حسب المواصفات" },
      ],
      step4Title: "4. هل لديك أي تفاصيل إضافية تحب توضيحها؟ (اختياري)",
      notesPlaceholder: "اكتب هنا نوع نشاطك، رابط موقعك الحالي إن وجد، أو أي ميزة خاصة تريد إضافتها...",
      sendWhatsAppButton: "إرسال ملخص المشروع عبر واتساب مباشرة",
      directContactTitle: "قنوات التواصل المباشر",
      directContactSubtitle: "يمكنك أيضاً محادثتنا أو الاتصال بنا عبر القنوات التالية",
      chatPrompt: "تواصل مباشر عبر واتساب",
      callPrompt: "اتصال هاتفي مباشر",
      workingHoursLabel: "ساعات العمل والتواصل:",
      workingHoursValue: "متاحون على مدار 24 ساعة، طوال أيام الأسبوع.",
      locationLabel: "الموقع الجغرافي:",
      locationValue: "القاهرة، جمهورية مصر العربية",
    },
    systemsPage: {
      badge: "الأنظمة البرمجية ولوحات التحكم",
      title: "هندسة أنظمة تشغيل ولوحات تحكم مخصصة لإدارة العمليات والمبيعات",
      subtitle: "نبني أنظمة ويب متكاملة، ولوحات متابعة فورية، وأنظمة ERP مخصصة لتقليل أخطاء الجرد اليدوي وربط المبيعات والتقارير بدورة عملك الفعلية.",
      introHeadline: "أنظمة مصممة حول طريقة عمل فريقك الفعلية.",
      intro: "صلاحيات للموظفين، مزامنة المخزون والحسابات لحظياً، وتنبيهات واتساب.",
      discussCta: "استشارة لبناء نظام شركتك",
      tabLabel: "استكشف أنظمتنا",
      viewProjectCta: "عرض المشروع",
      items: [
        {
          id: "eldaly-wood",
          slug: "eldaly-wood",
          title: "نظام الدالي لتجارة وتصنيع الأخشاب",
          shortTitle: "نظام الأخشاب ERP",
          client: "مصانع ومخازن الدالي للأخشاب (دمياط - القاهرة)",
          sector: "مصانع الأخشاب، دمياط",
          tagline: "نظام ERP لتكعيب الأخشاب وإدارة المخازن والحسابات بدقة.",
          description: "يستبدل الدفاتر اليدوية بحسابات التكعيب الآلية ودفاتر الموردين والعملاء ومزامنة المخزون اللحظية عبر الفروع.",
          image: "/projects/eldaly-wood.webp",
          accent: "#D97706",
          accentTone: "amber",
          badge: "نظام تشغيل تجاري نشط",
          floatingChip: "مزامنة لحظية",
          architecture: {
            frontend: "Next.js 15 & Tailwind CSS",
            backend: "Node.js Edge & Server Actions",
            database: "PostgreSQL & Prisma ORM",
            realtime: "WebSockets للمخزون اللحظي",
            backendChips: ["Node.js Edge", "Server Actions"],
            realtimeChips: ["WebSockets"],
          },
          metrics: [
            { label: "وحدة القياس", value: "التكعيب الآلي", change: "بالمتر المكعب" },
            { label: "متابعة المخزون", value: "وارد ومنصرف", change: "تحديث فوري" },
            { label: "الحسابات والعملاء", value: "سجل مزدوج", change: "نقدي وآجل" },
            { label: "المستندات والتنبيهات", value: "أذون وواتساب", change: "تقارير دورية" },
          ],
          shortFeatures: [
            "تكعيب الخشب آلياً",
            "دفتر حسابات مزدوج",
            "تنبيهات واتساب",
          ],
          keyFeatures: [
            "تسعير المقاسات والأطوال التجارية للزان والموسكي",
            "متابعة الشيكات الآجلة ومديونيات الموردين والعملاء",
            "توليد فواتير ضريبية وأذون صرف بالباركود",
            "إرسال كشوف الحساب تلقائياً عبر واتساب",
            "صلاحيات دقيقة لأمناء المخازن والمحاسبين والإدارة",
          ],
          workflow: [
            "تسجيل وارد الأخشاب بالمخازن",
            "تحديد الأسعار ونسب الخصم",
            "إصدار إذن صرف بالباركود",
            "مزامنة الأرصدة والتقرير اليومي",
          ],
        },
        {
          id: "mg-dashboard",
          slug: "mg-dashboard",
          title: "لوحة متابعة الطلبات والعمليات MG Home",
          shortTitle: "لوحة متابعة الطلبات",
          client: "MG Home لخدمات الصيانة والتكييفات",
          sector: "صيانة التكييفات والأجهزة",
          tagline: "لوحة تشغيل مركزية لربط طلبات الصيانة وتوزيع الفنيين ميدانياً.",
          description: "توثق نقرات الهاتف وواتساب في الموقع وتوزع الطلبات على الفنيين حسب المنطقة مع متابعة الضمان.",
          image: "/projects/mg-dashboard.webp",
          accent: "#2563EB",
          accentTone: "blue",
          badge: "لوحة تشغيل ومتابعة الطلبات",
          floatingChip: "توزيع مباشر",
          architecture: {
            frontend: "React 19 & Next.js Suite",
            backend: "Server Actions & Webhooks",
            database: "ClickHouse / PostgreSQL",
            realtime: "Server-Sent Events للتنبيهات",
            backendChips: ["Next.js Server Actions", "Attribution Webhooks"],
            realtimeChips: ["Server-Sent Events (SSE)"],
          },
          metrics: [
            { label: "قنوات الاستقبال", value: "واتساب والهاتف", change: "توثيق تلقائي" },
            { label: "التوجيه الميداني", value: "حسب المنطقة", change: "توزيع الفنيين" },
            { label: "متابعة التذاكر", value: "حالة الطلب", change: "من الفتح للإغلاق" },
            { label: "الضمان والسجل", value: "أرشيف كامل", change: "تقارير دورية" },
          ],
          shortFeatures: [
            "توثيق واتساب والاتصال",
            "توزيع حسب المنطقة",
            "أرشيف الضمان",
          ],
          keyFeatures: [
            "ربط مصدر الزيارة بنقرات الاتصال وواتساب",
            "جدولة زيارات الصيانة وتعيين أقرب فني",
            "قياس سرعة الرد ومعدل إغلاق البلاغات",
            "حفظ تقييمات العملاء وتاريخ أجهزة الصيانة",
            "تنبيهات تصعيد فورية للطلبات العاجلة",
          ],
          workflow: [
            "توثيق طلب العميل ومصدره",
            "توجيه التذكرة للمشرف الميداني",
            "تحديث حالة الصيانة والضمان",
            "مراجعة تقارير زمن الاستجابة",
          ],
        },
        {
          id: "vantage-telemetry",
          slug: "vantage-telemetry",
          title: "نظام Vantage لإدارة الملاعب وتحليل أداء الرياضيين",
          shortTitle: "نظام النادي الرياضي",
          client: "أكاديمية Vantage للتنس والرياضات التنافسية",
          sector: "أكاديمية تنس تنافسية",
          tagline: "منصة ذكية لحجز الملاعب واشتراكات InstaPay وتتبع أداء اللاعبين.",
          description: "تجمع جدول حجز الملاعب الفوري وتأكيد مدفوعات InstaPay وسجلات سرعة الضربات واللياقة في منصة موحدة.",
          image: "/projects/vantage.webp",
          accent: "#059669",
          accentTone: "green",
          badge: "منصة تشغيل للأندية الرياضية",
          floatingChip: "قياسات الملاعب",
          architecture: {
            frontend: "Next.js & Telemetry Charts",
            backend: "Node.js Edge & Redis Queues",
            database: "PostgreSQL & Supabase Auth",
            realtime: "WebSockets لجدول الملاعب",
            backendChips: ["Node.js Edge", "Redis Queues"],
            realtimeChips: ["WebSockets"],
          },
          metrics: [
            { label: "جدولة الملاعب", value: "فحص التعارض", change: "لحظي ومنظم" },
            { label: "سداد الاشتراكات", value: "InstaPay", change: "مراجعة الإيصال" },
            { label: "سجل اللاعبين", value: "الأداء واللياقة", change: "متابعة المدرب" },
            { label: "تنظيم الجلسات", value: "تقويم مركزي", change: "تنبيهات مجدولة" },
          ],
          shortFeatures: [
            "منع تعارض الملاعب",
            "مراجعة إيصال InstaPay",
            "مؤشرات أداء اللاعب",
          ],
          keyFeatures: [
            "حجز ملاعب فوري يمنع تداخل المواعيد",
            "مراجعة آلية لإيصالات التحويل وتجديد الباقات",
            "تتبع سرعة الإرسال واللياقة وتقارير المباريات",
            "تذكير تلقائي بمواعيد التمارين والبطولات القادمة",
            "إدارة جداول المدربين ونسب الحصص الخاصة",
          ],
          workflow: [
            "اختيار الملعب والساعة المتاحة",
            "سداد الرسوم عبر InstaPay",
            "تحديث تقويم المدرب تلقائياً",
            "تسجيل مؤشرات الأداء بعد التدريب",
          ],
        },
      ],
      architectureTitle: "معاييرنا الهندسية في بناء الأنظمة السحابية",
      architectureSubtitle: "نبني أنظمة ويب مخصصة ببنية حديثة تركز على استقرار البيانات، صلاحيات المستخدمين، ووضوح متابعة العمليات اليومية.",
      ctaHeadline: "هل تحتاج إلى نظام مخصص لإدارة مخزونك ومبيعاتك وعملياتك؟",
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
      googleBusinessUrl: EXTERNAL_PROFILES.googleBusinessUrl,
      linkedinUrl: "https://linkedin.com/in/radwan-eldaly-a0b079353",
      behanceUrl: EXTERNAL_PROFILES.behanceUrl,
      upworkUrl: EXTERNAL_PROFILES.upworkUrl,
      siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://dalydev.online",
      logoPath: "/brand/logo.png",
      freeDomainNote: SHARED_PACKAGES.en.domainNote,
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
        "Custom mobile-first design and engineering with Cash on Delivery (COD) and InstaPay integration, plus a free .online domain for the first year (for new projects, subject to availability).",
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
      badge: "Why Daly Dev",
      title: "Why businesses choose Daly Dev over off-the-shelf templates",
      subtitle:
        "Three practical standards that turn your site from a static brochure into a reliable sales and operations tool",
      seeWorkLink: "See our work",
      visualLabels: {
        design: {
          rtlGlyph: "أ",
          ltrGlyph: "A",
          directionTag: "RTL + LTR",
        },
        technical: {
          speedLabel: "PageSpeed Mobile",
          speedUnit: "/ 100",
          stackChips: ["Next.js", "TypeScript"],
        },
        market: {
          chips: [
            { id: "cod", label: "Cash on Delivery" },
            { id: "instapay", label: "InstaPay" },
            { id: "whatsapp", label: "WhatsApp" },
          ],
        },
      },
      items: [
        {
          id: "design-quality",
          title: "Design Quality & Clear Messaging",
          description:
            "Disciplined visual hierarchy across Arabic RTL and English LTR that communicates your value clearly and guides visitors directly to inquiry or checkout.",
        },
        {
          id: "technical-quality",
          title: "Technical Quality & Real Mobile Speed",
          description:
            "Hand-written Next.js and TypeScript code without bloated template plugins, delivering fast loads over cellular networks and predictable stability.",
        },
        {
          id: "business-understanding",
          title: "Practical Egyptian Market Understanding",
          description:
            "Built around how local buyers and teams actually operate: Cash on Delivery, InstaPay confirmation, direct WhatsApp handoffs, and structured admin panels.",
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
          title: "Focused Conversion Landing Pages",
          description:
            "Fast, focused single-page experiences built around one product or offer to turn mobile visits into direct WhatsApp orders.",
          deliverables: [
            "Clean mobile-first load speed without visual clutter",
            "Conversion-focused narrative structure",
            "Direct WhatsApp & analytics event routing",
            "Consistent cross-device layout",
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
            "Appliance and HVAC maintenance platform designed for rapid inquiry conversion via direct phone calls and WhatsApp.",
          tags: ["Next.js", "SEO", "Lead Conversion"],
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
            "Hotel-grade cleaning and sanitation services platform in Jeddah, built for direct appointment booking and inquiry routing.",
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
      badge: "Studio Engineering",
      title: "Studio Leadership & Execution Team",
      subtitle: "Direct collaboration with Founder & Lead Developer Radwan Eldaly and our execution team—clear scope, direct engineering, and structured delivery.",
      members: [
        {
          number: "01",
          name: "Radwan Eldaly",
          role: "Founder & Lead Developer",
          image: "/founder.webp",
          initials: "RE",
          badge: "Studio Founder",
          specialties: ["Next.js & React", "Shopify Stores", "Web ERP Systems", "Code Architecture"],
          bio: "Web developer leading software planning, storefront architecture, and custom business systems.",
        },
        {
          number: "02",
          name: "Ali Mohammed",
          role: "Google Ads Manager",
          image: "/ali-mohammed.webp",
          initials: "AM",
          badge: "Google Ads",
          specialties: ["Google Ads", "Conversion Tracking"],
          bio: "Manages Google Ads and campaign conversion tracking as a supporting service when requested after launch.",
        },
      ],
    },
    founder: {
      badge: "About the Founder",
      title: "Who leads execution at Daly Dev?",
      name: "Radwan Eldaly",
      role: "Founder & Lead Developer",
      lead: "Cairo-based web developer leading design and engineering at Daly Dev.",
      leadMuted: "Direct engineering collaboration from scope through production launch.",
      bio: "I'm Radwan Eldaly, a Cairo-based web developer leading design and engineering at Daly Dev alongside our team. We collaborate directly with you from scoping through launch to deliver practical websites, online stores, and custom business systems.",
      imagePath: "/founder.jpg",
      storyLink: "Read Studio Story & Ethos",
      facts: [
        { label: "Based in", value: "Cairo" },
        { label: "Focus", value: "Web & Systems" },
        { label: "Stack", value: "Next.js · Shopify" },
      ],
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
      subtitle: "A structured workflow defining your inputs, our engineering actions, concrete deliverables, and clear approval checkpoints",
      steps: [
        {
          step: "01",
          title: "Business Alignment & Scope",
          description:
            "Working session to map out your operational goals, customer journey, and core conversion priorities.",
          clientInput: "Business overview, reference sites you like, and your core services or product catalog.",
          ourAction: "Map buyer flows and lock technical architecture, deliverables, and realistic milestones.",
          deliverable: "Written scope sheet with defined pages and functional features.",
          approvalPoint: "Client sign-off on scope and deliverables before design begins.",
        },
        {
          step: "02",
          title: "UI Architecture & Interactive Preview",
          description:
            "Structuring mobile and desktop layouts, messaging hierarchy, and inquiry paths before full engineering.",
          clientInput: "Brand logo files, real photography, and key product or service details.",
          ourAction: "Design responsive RTL/LTR layouts and organize visual copy and conversion prompts.",
          deliverable: "Interactive preview prototype testable across phone and desktop viewports.",
          approvalPoint: "Visual layout and user journey approval prior to full development.",
        },
        {
          step: "03",
          title: "Engineering & Local Payment Wiring",
          description:
            "Writing clean production code, integrating WhatsApp, COD & InstaPay checkout flows, and setting up your domain.",
          clientInput: "Preferred domain name, business WhatsApp line, and payment/shipping instructions.",
          ourAction: "Build production application, connect admin/database modules, and configure hosting + .online.",
          deliverable: "Live staging URL to test every form, cart drawer action, and workflow step.",
          approvalPoint: "Full functional review and launch readiness confirmation.",
        },
        {
          step: "04",
          title: "Performance Audit & Handover",
          description:
            "Verifying mobile speed, responsiveness, and links before publishing live and transferring complete ownership.",
          clientInput: "Final go-live approval and short handover walkthrough session.",
          ourAction: "Deploy to production, audit Core Web Vitals and links, and transfer accounts & source code.",
          deliverable: "Live production site/system, full repository code, and admin access.",
          approvalPoint: "Signed completion handover confirming operational readiness.",
        },
      ],
    },
    packages: {
      badge: "Packages & Scope",
      title: "Choose the package tailored to your growth stage",
      subtitle: "Comprehensive solutions covering design, engineering, domain setup, and hosting",
      popularBadgeDefault: SHARED_PACKAGES.en.popularBadge,
      packageIncludesLabel: SHARED_PACKAGES.en.includesLabel,
      note: SHARED_PACKAGES.en.domainNote,
      items: SHARED_PACKAGES.en.items,
    },
    faq: {
      badge: "FAQ",
      title: "Everything you need to know before we begin",
      subtitle: "Transparent answers regarding turnaround times, pricing, and handover",
      items: [
        {
          question: "How long does it take to deliver a website or store?",
          answer:
            "Delivery time depends on project scope and requirements once all project details and content are finalized.",
        },
        {
          question: "Do I need to purchase hosting or a domain separately?",
          answer: SHARED_PACKAGES.en.domainNote,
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
        "Engineering studio building Next.js websites, online stores, and custom web applications for the Egyptian market.",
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
      tagline: "Websites, Online Stores & Custom Systems",
      description:
        "Custom design and engineering with modern technologies (Next.js & Shopify), mobile-first layout, Cash on Delivery (COD) and InstaPay workflows, plus a free .online domain for the first year.",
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
          line: "Fast cart, inventory control, and local checkout tailored for Egypt.",
          techIds: ["nextjs", "instapay"],
          expandedSummary:
            "Server-rendered store pages that load smoothly on mobile and index cleanly in search engines, complete with cart, inventory, and COD / InstaPay order confirmation.",
          need: "Turn your catalog into a structured storefront taking mobile orders without manual DM bottlenecks.",
          problem: "Heavy templates slow down cellular browsing and lose buyers inside unfamiliar multi-step checkouts.",
          built: "Custom Next.js storefront with clear filtering, slide-out cart drawer, and COD + InstaPay verification.",
          delivered: "Live production store plus product/order dashboard and team handover.",
          chips: ["Next.js", "COD", "InstaPay"],
          timeline: formatDeliveryWindow("en"),
        },
        {
          id: "corporate",
          title: "Company Sites",
          line: "Credible web presence, Core SEO, and fast mobile loading.",
          techIds: ["nextjs", "tailwindcss"],
          expandedSummary:
            "We build pages in Next.js so they are server-rendered for speed and search visibility, and style interfaces with Tailwind CSS for consistent layouts across mobile, tablet, and desktop.",
          need: "Present your company, clinic, or practice credibly and make booking straightforward.",
          problem: "Relying solely on social pages or outdated templates hides your expertise and scatters inquiries.",
          built: "Responsive multi-page website with clean technical SEO and forms wired straight to email and WhatsApp.",
          delivered: "Branded production website with search indexing basics, domain setup, and cloud hosting.",
          chips: ["Next.js", "SEO", "React"],
          timeline: formatDeliveryWindow("en"),
        },
        {
          id: "landing-pages",
          title: "Landing Pages",
          line: "Focused single-page sites engineered to turn visits into WhatsApp orders.",
          techIds: ["nextjs", "meta", "whatsapp"],
          expandedSummary:
            "Built with Next.js to load quickly on mobile data, wired with analytics events to measure traffic and orders, and connected to pre-filled WhatsApp inquiry buttons.",
          need: "Launch a focused offer or flagship product quickly and send visitors straight to order.",
          problem: "Sending targeted traffic to cluttered homepages causes drop-offs before visitors reach contact actions.",
          built: "Lightweight, persuasion-structured landing page with pre-filled WhatsApp CTAs and event tracking.",
          delivered: "Live fast-loading page wired to your domain and conversion metrics with full code handover.",
          chips: ["Next.js", "Tracking", "WhatsApp"],
          timeline: formatDeliveryWindow("en"),
        },
        {
          id: "shopify",
          title: "Shopify Dev",
          line: "Custom Liquid themes and faster mobile checkout without heavy apps.",
          techIds: ["shopify"],
          expandedSummary:
            "Custom Shopify Liquid sections and a slide-out cart drawer built around your store's mobile shopping flow instead of an out-of-the-box template.",
          need: "Upgrade your existing Shopify store layout and mobile buying journey beyond stock theme limits.",
          problem: "Bloated pre-built themes and third-party scripts slow down mobile carts and break Arabic RTL alignment.",
          built: "Bespoke Liquid theme sections, fast slide-out cart drawer, and polished RTL/LTR mobile sizing.",
          delivered: "Clean Shopify theme code directly integrated into your store with zero extra app fees.",
          chips: ["Shopify", "Liquid", "Mobile UX"],
          timeline: formatDeliveryWindow("en"),
        },
        {
          id: "sales-systems",
          title: "Sales & Inventory Systems",
          line: "Track leads, stock movements, and invoices in one custom dashboard.",
          techIds: ["nextjs", "supabase", "typescript"],
          expandedSummary:
            "We build the interface with Next.js, use Supabase for the database and role authentication, and write the codebase in TypeScript for dependable daily operations.",
          need: "Centralize customer leads, stock balances, invoices, and team updates inside one operational platform.",
          problem: "Disconnected spreadsheets and rigid legacy tools create inventory drift and slow reporting.",
          built: "Custom web dashboard with role permissions, real-time stock/ledger logic, and clean TypeScript code.",
          delivered: "Private internal system tailored to your daily workflow with team access and onboarding.",
          chips: ["ERP", "CRM", "Reports"],
          timeline: formatDeliveryWindow("en"),
        },
      ],
      items: [
        {
          id: "ecommerce",
          number: "01",
          title: "Custom E-Commerce Stores (Next.js & React)",
          tagline: "High-performance architecture built for fast mobile browsing and friction-free checkout",
          description:
            "We engineer custom online stores with Next.js and Tailwind CSS featuring instant Cart Drawers without page reloads, and streamlined checkout supporting InstaPay and Cash on Delivery.",
          features: [
            "Lightning-fast product catalog browsing with instant filtering",
            "Slide-out Cart Drawer engineered for fast mobile cart review and quantity edits",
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
          timeline: formatDeliveryWindow("en"),
        },
        {
          id: "shopify",
          number: "02",
          title: "Professional Shopify Development & Customization",
          tagline: "Deep code refinements and mobile UX enhancements to support your existing storefront",
          description:
            "If your store is on Shopify, we help you overcome template constraints by authoring bespoke Liquid sections, instant cart drawers, and fine-tuning mobile navigation.",
          features: [
            "Custom Liquid sections built for your store's branding",
            "Slide-out Cart Drawer with free shipping indicators",
            "Viewport and layout refinements across mobile screen dimensions",
            "Clean analytics and conversion tracking integration without performance penalty",
          ],
          deliverables: [
            "Clean, Shopify-standard Liquid code",
            "Mobile layout and loading optimizations",
            "Arabic RTL typography and font pairing adjustments",
          ],
          techStack: ["Shopify Liquid", "HTML5", "CSS3 / Sass", "JavaScript"],
          idealFor: "Shopify merchants seeking cleaner layouts and responsive mobile experiences",
          timeline: formatDeliveryWindow("en"),
        },
        {
          id: "corporate",
          number: "03",
          title: "Corporate, Clinic & Professional Practice Websites",
          tagline: "Authoritative digital presence establishing clarity and client confidence",
          description:
            "A corporate website is your primary business asset. We design clean, responsive websites for companies, clinics, and consultancies with technical SEO structure and booking forms.",
          features: [
            "Custom visual layout built around your company's services",
            "On-page and technical SEO structure for search visibility",
            "Direct inquiry and consultation scheduling routing to WhatsApp & email",
            "Full bilingual Arabic & English support with balanced typography",
          ],
          deliverables: [
            "Multi-page platform (Home, About, Services, Case Studies, Contact)",
            "XML Sitemap, Schema markup, and Google Search Console indexing",
            "Free .online domain for the first year (for new projects when available)",
          ],
          techStack: ["Next.js", "Tailwind CSS", "Framer Motion", "SEO Schema"],
          idealFor: "Businesses, medical clinics, legal practices, and consulting firms",
          timeline: formatDeliveryWindow("en"),
        },
        {
          id: "landing-pages",
          number: "04",
          title: "Focused Conversion Landing Pages",
          tagline: "Lean single-page experiences built around one product or service to turn visits into inquiries",
          description:
            "Clarity and fast mobile rendering drive action. We build lightweight landing pages around a focused value proposition and clear path directly to WhatsApp or inquiry submission.",
          features: [
            "Lightweight asset architecture designed for fast mobile loading",
            "Visual hierarchy emphasizing core product value and clear scope details",
            "Prominent Call-to-Action buttons launching pre-filled WhatsApp chats",
            "Clean event wiring for Google Tag Manager and conversion tracking tools",
          ],
          deliverables: [
            "Responsive mobile-first landing page",
            "Free .online domain for the first year (for new projects when available)",
            "Conversion tracking event architecture",
          ],
          techStack: ["Next.js", "Tailwind CSS", "Analytics Integration"],
          idealFor: "Single-product launches, seasonal offers, and direct service bookings",
          timeline: formatDeliveryWindow("en"),
        },
      ],
      comparisonTitle: "Why Daly Dev Custom Code Outperforms WordPress Templates",
      comparisonSubtitle:
        "A practical comparison between modern software engineering and traditional agency methods",
      comparisonRows: [
        {
          aspect: "Mobile Architecture & Weight",
          dalyDev: "Lean custom codebase (Next.js) without template plugin bloat",
          traditional: "Heavier page payloads caused by multiple bundled plugins",
        },
        {
          aspect: "Regional UX & Checkout Workflows",
          dalyDev: "Built for Egyptian buyers (InstaPay, Cash on Delivery, clear cart flow)",
          traditional: "Generic translated templates with limited local checkout customization",
        },
        {
          aspect: "Maintainability & Stability",
          dalyDev: "Clean codebase with minimal third-party plugin dependencies",
          traditional: "Higher maintenance risk when overlapping plugins update",
        },
        {
          aspect: "Delivery Schedule",
          dalyDev: "Delivery time depends on project scope and agreed milestones",
          traditional: "Multi-week turnarounds across template layers and handoffs",
        },
        {
          aspect: "Cost Clarity",
          dalyDev: "Scoped build investment with no mandatory plugin subscriptions",
          traditional: "Recurring third-party builder and premium plugin license renewals",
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
          metrics: ["Fast Mobile Load", "Mobile Optimized", "Bilingual AR / EN"],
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
            "Lead-generation platform for home appliance and HVAC maintenance, optimized for rapid conversion via direct calls and WhatsApp inquiries.",
          challenge:
            "The client required maximum phone and WhatsApp inquiries from local homeowners searching for urgent appliance and air conditioning repairs.",
          solution:
            "Lightweight Next.js landing architecture with persistent 1-tap call and WhatsApp buttons, paired with structured local SEO data.",
          tags: ["Next.js", "SEO", "Lead Conversion", "Mobile UX"],
          image: "/projects/mg-home.webp",
          metrics: ["Fast Mobile-First Architecture", "Instant Call & WhatsApp Actions", "Local SEO Structure"],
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
            "Hotel-grade cleaning and sanitation services platform in Jeddah, built for direct appointment booking and inquiry routing.",
          challenge:
            "Converting visitors searching for urgent home or commercial cleaning services into confirmed bookings and calls.",
          solution:
            "Rapid-load interface featuring prominent trust badges (Gold Guarantee, Safe Materials) and seamless WhatsApp / Call routing.",
          tags: ["Next.js", "SEO", "Lead Generation", "Mobile UX"],
          image: "/projects/lamaat-jeddah.webp",
          metrics: ["3-Step Instant Booking", "Clear Package Breakdown", "Direct Call Routing"],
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
          metrics: ["Stock Movement Logs", "Customer & Supplier Ledgers", "Invoice Management"],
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
            "Comprehensive Shopify storefront development for a children's apparel brand, focusing on clearer mobile product browsing and checkout.",
          challenge:
            "The previous off-the-shelf theme created friction on smartphones due to a heavy, confusing mobile cart flow.",
          solution:
            "We programmed bespoke Liquid sections and integrated a lightweight Cart Drawer with free shipping indicators and responsive size selectors.",
          tags: ["Shopify", "Liquid", "Cart Drawer", "Mobile UX"],
          image: "/projects/disney-kidz.webp",
          metrics: ["Bespoke Liquid Sections", "Slide-Out Cart Drawer", "Intuitive Mobile Sizing"],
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
            "An e-commerce storefront for sportswear and athletic footwear, emphasizing clean product imagery and straightforward mobile browsing.",
          challenge:
            "Displaying multi-angle footwear photos clearly while keeping cellular browsing responsive.",
          solution:
            "Next-gen WebP image delivery pipeline with a dark product aesthetic and direct WhatsApp & COD ordering.",
          tags: ["Next.js", "React", "Tailwind CSS", "E-Commerce"],
          image: "/projects/kemo.webp",
          metrics: ["Optimized WebP Imagery", "Direct WhatsApp & COD Flow", "Clean Category Navigation"],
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
        "I wanted to offer a structured alternative: an engineer-led studio where you collaborate directly with Radwan Eldaly and the team building your product, using modern software stacks built for clean mobile performance.",
        "Today, we leverage Next.js, React, Tailwind, and Shopify to build websites and storefronts designed for Egyptian mobile networks, complete with localized checkout workflows (InstaPay & COD) and a free .online domain for the first year when available.",
      ],
      principlesBadge: "Core Principles",
      principlesTitle: "4 Pillars Behind Every Line of Code We Ship",
      principles: [
        {
          number: "01",
          title: "Zero Bloat Engineering",
          description: "Purpose-built Next.js code without heavy page builders or plugins.",
        },
        {
          number: "02",
          title: "Egyptian Market-First UX",
          description: "Tuned for cellular speeds, Cash on Delivery, and InstaPay.",
        },
        {
          number: "03",
          title: "Radical Pricing Transparency",
          description: "Documented scope with fixed tiers and zero hidden fees.",
        },
        {
          number: "04",
          title: "Direct Engineering Access",
          description: "Collaborate directly with the developer building every milestone.",
        },
      ],
      pillarsUi: {
        codeEditor: {
          floatingChip: "0 plugins",
          statusRight: "0 unused deps",
        },
        checkout: {
          orderLabel: "Order #204",
          item1Name: "Cotton Oversized Tee",
          item1Price: "550 EGP",
          item2Name: "Canvas Tote Bag",
          item2Price: "320 EGP",
          subtotalLabel: "Subtotal",
          subtotalValue: "870 EGP",
          shippingLabel: "Shipping",
          shippingValue: "50 EGP",
          totalLabel: "Total",
          totalValue: "920 EGP",
          paymentTitle: "Payment method",
          methodCod: "Cash on Delivery",
          methodInstapay: "InstaPay",
          methodCard: "Card",
          soonTag: "Soon",
          confirmCta: "Confirm order",
          toastText: "Order confirmed via WhatsApp",
        },
        pricingDoc: {
          floatingChip: "Fixed price",
          projectTitle: "Business Website",
          statusApproved: "Approved",
          scopeTitle: "Project scope",
          rows: [
            { name: "UI Architecture", note: "Up to 5 pages", price: "5,000 EGP" },
            { name: "Next.js & SEO Build", note: "Mobile-first", price: "7,500 EGP" },
            { name: "Forms & Handover", note: "Email + WhatsApp", price: "2,500 EGP" },
          ],
          totalLabel: "Total",
          totalValue: "15,000 EGP",
          deliverablesTitle: "Deliverables",
          deliverables: ["Full source code", "Live domain launch"],
          approvedLabel: "Approved by client",
          clientInitials: "CL",
          dateLabel: "Sample quote",
        },
        chat: {
          updateChip: "Update posted",
          engineerName: "Radwan · Dev",
          engineerInitials: "RE",
          clientLabel: "Client",
          clientInitials: "CL",
          messages: [
            { sender: "client", text: "Is the mobile WhatsApp flow wired up?", time: "10:12" },
            { sender: "engineer", text: "Yes—live preview link is ready to review.", time: "10:14" },
            { sender: "client", text: "Looks great, loads fast on cellular.", time: "10:18" },
          ],
          progressTitle: "Build milestone",
          progressPercent: "75%",
          steps: ["Scope", "Design", "Engineering"],
          reviewLabel: "Client review",
          approveBtn: "Approve",
          requestChangeBtn: "Request change",
        },
      },
      stats: [
        { value: "Direct", label: "Engineer-Led Team Execution" },
        { value: "Scoped", label: "Schedule Agreed Before Kickoff" },
        { value: "RTL/LTR", label: "Full Bilingual Engineering" },
        { value: "Full", label: "Code & Asset Ownership" },
      ],
      stackBadge: "Our Technology Stack",
      stackTitle: "Modern Tools for Durable Digital Platforms",
      stackItems: [
        {
          name: "Next.js 16",
          category: "Framework",
          description: "Modern framework engineered for structured, SEO-friendly web applications.",
        },
        {
          name: "React 19",
          category: "UI Library",
          description: "Responsive interface architecture built for smooth desktop and mobile interaction.",
        },
        {
          name: "Tailwind CSS v4",
          category: "Styling",
          description: "Streamlined utility-first styling delivering compact production stylesheets.",
        },
        {
          name: "Shopify Liquid",
          category: "E-Commerce",
          description: "Authoring custom sections and storefront refinements tailored to your brand.",
        },
        {
          name: "TypeScript",
          category: "Language",
          description: "Strong typing that catches bugs early and keeps codebases easier to maintain over time.",
        },
        {
          name: "Vercel Edge",
          category: "Infrastructure",
          description: "Global cloud hosting supporting responsive delivery across Egypt and MENA.",
        },
      ],
      ctaHeadline: "Let's discuss your upcoming project",
      ctaDescription:
        "Message us directly on WhatsApp to discuss your website, online store, or custom web system.",
    },
    pricingPage: {
      badge: "Packages & Pricing",
      title: "Clear Packages Built Around Your Growth Stage",
      subtitle:
        "Comprehensive turnkey packages tailored for every business stage, including design, development, domain provisioning, and hosting.",
      popularBadge: SHARED_PACKAGES.en.popularBadge,
      guarantees: [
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
            "Technical support via WhatsApp during working hours",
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
      tiers: SHARED_PACKAGES.en.items,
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
            "We use a clear 50/50 model: 50% deposit upon kickoff to initiate design, hosting configuration, and domain setup, and 50% upon final client sign-off prior to launch.",
        },
        {
          question: "Are there any recurring fees or renewal costs?",
          answer:
            "There are no mandatory build subscriptions. Packages include a free .online domain for the first year (for new projects, subject to availability), with year-two renewal paid by the client at the registrar's official rate. Post-launch hosting terms are confirmed by project scope at kickoff.",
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
        { id: "corporate", label: "Company, clinic, or service website" },
        { id: "landing", label: "Focused single-product landing page" },
        { id: "shopify", label: "Shopify development or customization" },
        { id: "systems", label: "Custom business system or operations dashboard" },
      ],
      step2Title: "2. What is your target launch timeline?",
      timelines: [
        { id: "urgent", label: "Priority (depends on scope & asset readiness)" },
        { id: "standard", label: "Standard (agreed schedule per package)" },
        { id: "flexible", label: "Flexible (currently in planning phase)" },
      ],
      step3Title: "3. What scope or package fits your budget?",
      budgets: [
        { id: "starter", label: "Starter (From 7,000 EGP)" },
        { id: "business", label: "Business (From 15,000 EGP)" },
        { id: "store", label: "Online Store (From 30,000 EGP)" },
        { id: "custom", label: "Custom scope based on requirements" },
      ],
      step4Title: "4. Any additional context or links? (Optional)",
      notesPlaceholder: "Tell us about your industry, current website link if any, or key features you require...",
      sendWhatsAppButton: "Send Project Brief via WhatsApp Directly",
      directContactTitle: "Direct Studio Channels",
      directContactSubtitle: "You can also message or call us through the channels below",
      chatPrompt: "Direct WhatsApp Chat",
      callPrompt: "Direct Phone Call",
      workingHoursLabel: "Working Hours:",
      workingHoursValue: "Available 24 hours a day, 7 days a week.",
      locationLabel: "Location:",
      locationValue: "Cairo, Egypt",
    },
    systemsPage: {
      badge: "Enterprise Systems & Dashboards",
      title: "Engineered Internal Systems & Real-Time Operational Dashboards",
      subtitle: "We build custom ERP modules, sales and inventory dashboards, and internal tools tailored around your daily business operations.",
      introHeadline: "Systems built around how your team actually works.",
      intro: "Staff permissions, live stock and ledger sync, WhatsApp alerts.",
      discussCta: "Discuss a Business System",
      tabLabel: "Explore our systems",
      viewProjectCta: "View project",
      items: [
        {
          id: "eldaly-wood",
          slug: "eldaly-wood",
          title: "Eldaly Wood Manufacturing & Timber ERP",
          shortTitle: "Timber ERP",
          client: "Eldaly Timber Mills & Warehouses (Damietta - Cairo)",
          sector: "Timber mills, Damietta",
          tagline: "Volumetric timber ERP for lumber mills and multi-branch warehouses.",
          description: "Replaces manual notebooks with automated cubic-meter calculations, dual supplier-client ledgers, and instant stock sync across branches.",
          image: "/projects/eldaly-wood.webp",
          accent: "#D97706",
          accentTone: "amber",
          badge: "Active Industrial ERP",
          floatingChip: "Live stock sync",
          architecture: {
            frontend: "Next.js 15 & Tailwind CSS",
            backend: "Node.js Edge & Server Actions",
            database: "PostgreSQL & Prisma ORM",
            realtime: "WebSockets",
            backendChips: ["Node.js Edge", "Server Actions"],
            realtimeChips: ["WebSockets"],
          },
          metrics: [
            { label: "Measurement Engine", value: "Volumetric Calc", change: "Cubic Meters" },
            { label: "Inventory Logs", value: "In / Out Sync", change: "Stock Tracking" },
            { label: "Financial Ledgers", value: "Double-Entry", change: "Cash & Credit" },
            { label: "Reporting & Alerts", value: "Dispatch & WhatsApp", change: "Statements" },
          ],
          shortFeatures: [
            "Volumetric lumber math",
            "Double-entry ledger",
            "WhatsApp alerts",
          ],
          keyFeatures: [
            "Multi-thickness trade size and grade pricing",
            "Check receivables and buyer credit limits",
            "Barcode tax invoices and release slips",
            "Automated WhatsApp Cloud balance reminders",
            "Role access for warehousemen and directors",
          ],
          workflow: [
            "Log incoming lumber shipments",
            "Lock client credit pricing",
            "Issue barcode dispatch release",
            "Sync daily branch ledger",
          ],
        },
        {
          id: "mg-dashboard",
          slug: "mg-dashboard",
          title: "MG Home Operations & Dispatch Dashboard",
          shortTitle: "Dispatch Dashboard",
          client: "MG Home HVAC & Appliance Services",
          sector: "HVAC & appliance service",
          tagline: "Central dispatch dashboard routing service requests from call to close.",
          description: "Captures every website phone call and WhatsApp inquiry, assigns field technicians by zone, and tracks warranty status.",
          image: "/projects/mg-dashboard.webp",
          accent: "#2563EB",
          accentTone: "blue",
          badge: "Service Dispatch & Operations",
          floatingChip: "Dispatch live",
          architecture: {
            frontend: "React 19 & Next.js Suite",
            backend: "Server Actions & Webhooks",
            database: "ClickHouse / PostgreSQL",
            realtime: "Server-Sent Events (SSE)",
            backendChips: ["Next.js Server Actions", "Attribution Webhooks"],
            realtimeChips: ["Server-Sent Events (SSE)"],
          },
          metrics: [
            { label: "Intake Channels", value: "Call & WhatsApp", change: "Logged Requests" },
            { label: "Field Assignment", value: "Zone Routing", change: "Technician Queue" },
            { label: "Ticket Tracking", value: "Status Lifecycle", change: "Open to Closed" },
            { label: "Service History", value: "Warranty Archive", change: "Ops Reports" },
          ],
          shortFeatures: [
            "Call & WhatsApp log",
            "Zone dispatch queue",
            "Warranty archive",
          ],
          keyFeatures: [
            "Campaign attribution per inbound service click",
            "Nearest zone technician dispatch queue",
            "Response-time and queue SLA analytics",
            "Customer service rating and repair history",
            "Urgent alerts for unhandled repair calls",
          ],
          workflow: [
            "Capture inquiry and source",
            "Route ticket to supervisor",
            "Log repair and warranty status",
            "Review SLA completion reports",
          ],
        },
        {
          id: "vantage-telemetry",
          slug: "vantage-telemetry",
          title: "Vantage Tennis Court Telemetry & Club ERP",
          shortTitle: "Club ERP",
          client: "Vantage Tennis Academy & Competitive Club",
          sector: "Competitive tennis academy",
          tagline: "Conflict-free court scheduling, InstaPay billing, and player performance telemetry.",
          description: "Unifies mobile court reservations, automated InstaPay receipt checks, coach schedules, and athlete serve-speed metrics in one platform.",
          image: "/projects/vantage.webp",
          accent: "#059669",
          accentTone: "green",
          badge: "Athletic Operations Platform",
          floatingChip: "Court telemetry",
          architecture: {
            frontend: "Next.js & Telemetry Charts",
            backend: "Node.js Edge & Redis Queues",
            database: "PostgreSQL & Supabase Auth",
            realtime: "WebSockets",
            backendChips: ["Node.js Edge", "Redis Queues"],
            realtimeChips: ["WebSockets"],
          },
          metrics: [
            { label: "Court Scheduling", value: "Conflict Checks", change: "Interactive Grid" },
            { label: "Membership Billing", value: "InstaPay Flows", change: "Receipt Review" },
            { label: "Athlete Profiles", value: "Match & Fitness", change: "Coach Logs" },
            { label: "Session Alerts", value: "Central Calendar", change: "Auto Reminders" },
          ],
          shortFeatures: [
            "Conflict-free courts",
            "InstaPay receipt sync",
            "Athlete metrics",
          ],
          keyFeatures: [
            "Mobile slot booking with instant pass",
            "Automated receipt parsing for monthly renewals",
            "Serve speed and conditioning progress logs",
            "Match and tournament reminder notifications",
            "Trainer timesheets and private lesson splits",
          ],
          workflow: [
            "Reserve court slot on mobile",
            "Verify InstaPay fee payment",
            "Sync trainer calendar pass",
            "Record post-match athlete telemetry",
          ],
        },
      ],
      architectureTitle: "Our Engineering Standards for Custom Systems",
      architectureSubtitle: "We build tailored web platforms focused on reliable data workflows, clear user permissions, and structured operational reporting.",
      ctaHeadline: "Ready to build a custom operating system for your business?",
      ctaDescription: "Connect directly with our lead software architect at Daly Dev. We will dissect your workflow and engineer a high-performance system built specifically for your operations.",
    },
  },
};

export function getSiteContent(locale: Locale = "ar"): SiteContentData {
  return siteContent[locale] || siteContent.ar;
}
