import type { Locale } from "@/content/site";

/**
 * Short, scannable copy used ONLY by the landing page sections.
 * The long-form copy in site.ts is untouched and still powers /services, /pricing, /portfolio...
 */
export interface LandingCopy {
  hero: {
    badge: string;
    headingLead: string;
    headingAccent: string;
    headingTail: string;
    scrollLabel: string;
    rotatingWords: string[];
    sub: string;
    cta: string;
    secondary: string;
    stats: { value: string; label: string }[];
  };
  about: {
    eyebrow: string;
    heading: string;
    statement: string;
    capabilities: string[];
    linkText: string;
  };
  marquee: string[];
  projects: { title: string; more: string };
  services: { title: string; more: string; items: { id: string; title: string; line: string }[] };
  team: { title: string; focus: string };
  packages: {
    title: string;
    more: string;
    cta: string;
    note: string;
    popular: string;
    items: { id: string; name: string; line: string; features: string[] }[];
  };
  faq: { title: string; items: { q: string; a: string }[] };
  cta: { headline: string; button: string; secondary: string };
}

export const landingCopy: Record<Locale, LandingCopy> = {
  ar: {
    hero: {
      badge: "ويب ومتاجر وأنظمة في فريق واحد",
      headingLead: "مواقع ومتاجر",
      headingAccent: "تُبنى",
      headingTail: "ببساطة واحتراف.",
      scrollLabel: "اكتشف دالي ديف",
      rotatingWords: ["موقعًا", "متجرًا", "نظامًا", "تطبيقًا"],
      sub: "مواقع ومتاجر مبنية بالكود، وإعلانات، ولوحة تحكم. كل ده في مكان واحد.",
      cta: "ابدأ مشروعك",
      secondary: "شوف أعمالنا",
      stats: [
        { value: "3–7 أيام", label: "مدة التنفيذ حسب نطاق المشروع" },
        { value: "سنة كاملة", label: "دومين .online مجاني" },
        { value: "COD + InstaPay", label: "طرق دفع تناسب عملاءك" },
      ],
    },
    about: {
      eyebrow: "عن دالي ديف",
      heading: "تطوير واضح من أول خطوة",
      statement: "دالي ديف رحلة تطوير بسيطة وواضحة لأصحاب المشاريع اللي عايزين شغل يبان محترم من أول نظرة.",
      capabilities: ["فهم احتياج المشروع", "تنفيذ باهتمام", "تجربة سهلة لعملائك"],
      linkText: "اعرف دالي ديف",
    },
    about: {
      eyebrow: "ABOUT DALY DEV",
      heading: "Clear development from the first step",
      statement: "Daly Dev makes the development journey simple and clear for businesses that want work they can be proud to show.",
      capabilities: ["Understand the project", "Build with care", "Make it easy for customers"],
      linkText: "Get to know Daly Dev",
    },
    marquee: ["Next.js", "React", "Shopify", "TypeScript", "Tailwind", "InstaPay", "COD"],
    projects: { title: "أعمالنا", more: "كل الأعمال" },
    services: {
      title: "خدماتنا",
      more: "كل الخدمات",
      items: [
        { id: "ecommerce", title: "متاجر إلكترونية", line: "سلة ومخزون ولوحة طلبات." },
        { id: "corporate", title: "مواقع شركات", line: "حضور احترافي وSEO." },
        { id: "landing-pages", title: "صفحات هبوط", line: "مصممة لتحويل زوار الإعلانات لطلبات." },
        { id: "shopify", title: "Shopify", line: "تخصيص وتطوير الثيمات." },
      ],
    },
    team: { title: "الفريق", focus: "التخصص" },
    packages: {
      title: "الباقات",
      more: "قارن الباقات",
      cta: "اسأل عن الباقة",
      note: "الدومين مجاني للسنة الأولى.",
      popular: "الأكثر طلباً",
      items: [
        { id: "landing-page", name: "صفحة هبوط", line: "لمنتج أو حملة", features: ["صفحة مخصصة لاستقبال طلبات الإعلانات", "ربط واتساب مباشر"] },
        { id: "business-pro", name: "موقع شركة", line: "للشركات والعيادات", features: ["عدة صفحات", "SEO أساسي", "لوحة تحكم سهلة"] },
        { id: "ecommerce", name: "متجر", line: "بيع وإدارة طلبات", features: ["سلة شراء مرنة", "الدفع عند الاستلام والتحويل البنكي", "إدارة المخزون"] },
      ],
    },
    faq: {
      title: "أسئلة شائعة",
      items: [
        { q: "كم تستغرق مدة التنفيذ؟", a: "من 3 إلى 7 أيام عمل حسب حجم المشروع." },
        { q: "هل أحتاج إلى حجز دومين أو استضافة؟", a: "لا، الاستضافة مجهزة والدومين مجاني للسنة الأولى." },
        { q: "كيف أستلم المدفوعات من العملاء؟", a: "دفع عند الاستلام وتأكيد تحويلات InstaPay." },
      ],
    },
    cta: { headline: "هل أنت جاهز للبدء؟", button: "تواصل معنا عبر واتساب", secondary: "أرسل تفاصيل مشروعك" },
  },
  en: {
    hero: {
      badge: "Websites, stores and systems — one team",
      headingLead: "Websites and stores",
      headingAccent: "built",
      headingTail: "with clarity and care.",
      scrollLabel: "Discover Daly Dev",
      rotatingWords: ["website", "store", "system", "app"],
      sub: "Hand-coded websites and stores, advertising, and a dashboard. All working together in one place.",
      cta: "Start a project",
      secondary: "See our work",
      stats: [
        { value: "3–7 days", label: "Delivery, based on project scope" },
        { value: "1 full year", label: "Free .online domain" },
        { value: "COD + InstaPay", label: "Payment options your customers know" },
      ],
    },
    marquee: ["Next.js", "React", "Shopify", "TypeScript", "Tailwind", "InstaPay", "COD"],
    projects: { title: "Our work", more: "All projects" },
    services: {
      title: "Services",
      more: "All services",
      items: [
        { id: "ecommerce", title: "Online stores", line: "Cart, stock, order panel." },
        { id: "corporate", title: "Company sites", line: "Pro presence and SEO." },
        { id: "landing-pages", title: "Landing pages", line: "Built to turn ad clicks into orders." },
        { id: "shopify", title: "Shopify", line: "Theme customization." },
      ],
    },
    team: { title: "The team", focus: "Focus" },
    packages: {
      title: "Packages",
      more: "Compare packages",
      cta: "Ask about this plan",
      note: "Domain is free for year one.",
      popular: "Most popular",
      items: [
        { id: "landing-page", name: "Landing page", line: "One product or campaign", features: ["Dedicated page ready for ad traffic and orders", "Direct WhatsApp"] },
        { id: "business-pro", name: "Company site", line: "Companies and clinics", features: ["Multi-page site", "Basic SEO", "Easy dashboard"] },
        { id: "ecommerce", name: "Store", line: "Sell and manage orders", features: ["Smooth shopping cart", "Cash on Delivery & bank transfers", "Stock management"] },
      ],
    },
    faq: {
      title: "Quick answers",
      items: [
        { q: "How long does it take?", a: "3 to 7 business days, depending on scope." },
        { q: "Do I need a domain or hosting?", a: "No. Hosting is set up and the domain is free for year one." },
        { q: "How do I get paid?", a: "Cash on Delivery and InstaPay transfer confirmation." },
      ],
    },
    cta: { headline: "Ready to start?", button: "Chat on WhatsApp", secondary: "Send project details" },
  },
};
