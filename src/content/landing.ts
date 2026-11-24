import type { Locale } from "@/content/site";

/**
 * Short, scannable copy used ONLY by the landing page sections.
 * The long-form copy in site.ts is untouched and still powers /services, /pricing, /portfolio...
 */
export interface LandingCopy {
  hero: {
    badge: string;
    heading: string;
    highlight: string;
    sub: string;
    cta: string;
    secondary: string;
    proof: string[];
    stack: string[];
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
      badge: "نستقبل مشاريع جديدة",
      heading: "موقعك وإعلاناتك ونظام مبيعاتك. في مكان واحد.",
      highlight: "في مكان واحد.",
      sub: "نبني مواقع ومتاجر مبرمجة بالكود، ندير حملات إعلانات جوجل، ونسلّمك داشبورد لمتابعة العملاء والمبيعات.",
      cta: "ابدأ مشروعك",
      secondary: "تواصل عبر واتساب",
      proof: ["دومين .online مجاني", "COD + InstaPay"],
      stack: ["Next.js", "React", "TypeScript", "Shopify"],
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
        { id: "landing-page", name: "صفحة هبوط", line: "لمنتج أو حملة", features: ["صفحة سريعة جاهزة لاستقبال طلبات الإعلانات", "دومين .online مجاني", "واتساب مباشر"] },
        { id: "business-pro", name: "موقع شركة", line: "للشركات والعيادات", features: ["عدة صفحات", "SEO أساسي", "لوحة تحكم سهلة"] },
        { id: "ecommerce", name: "متجر", line: "بيع وإدارة أوردرات", features: ["سلة شراء سريعة", "الدفع عند الاستلام و InstaPay", "إدارة المخزون"] },
      ],
    },
    faq: {
      title: "أسئلة سريعة",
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
      badge: "Now accepting new projects",
      heading: "Your website, ads and sales system. Built in one place.",
      highlight: "Built in one place.",
      sub: "We build hand-coded websites and stores, run Google Ads campaigns, and hand you a dashboard to track leads and sales.",
      cta: "Start a project",
      secondary: "Chat on WhatsApp",
      proof: ["Free .online domain", "COD + InstaPay"],
      stack: ["Next.js", "React", "TypeScript", "Shopify"],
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
        { id: "landing-page", name: "Landing page", line: "One product or campaign", features: ["Fast page ready for ad traffic and orders", "Free .online domain", "Direct WhatsApp"] },
        { id: "business-pro", name: "Company site", line: "Companies and clinics", features: ["Multi-page site", "Basic SEO", "Easy dashboard"] },
        { id: "ecommerce", name: "Store", line: "Sell and manage orders", features: ["Fast shopping cart", "COD and InstaPay", "Stock management"] },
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
