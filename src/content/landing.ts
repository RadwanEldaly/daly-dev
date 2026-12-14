import type { Locale } from "@/content/site";
import { SHARED_PACKAGES } from "@/content/pricing";

/**
 * Short, scannable copy used ONLY by the landing page sections.
 * Long-form details live in site.ts and pricing.ts.
 */
export interface HeroVisualOrder {
  id: string;
  item: string;
  price: string;
  status: string;
  tone: "paid" | "cod" | "shipped";
  swatch: string;
}

export interface HeroVisualProduct {
  kind: "tee" | "tote" | "bottle" | "cap";
  name: string;
  price: string;
}

export interface HeroVisualCopy {
  dashboardTitle: string;
  dashboardPeriod: string;
  statOrdersLabel: string;
  statOrdersValue: string;
  statPendingLabel: string;
  statPendingValue: string;
  statShippedLabel: string;
  statShippedValue: string;
  chartTitle: string;
  orders: [HeroVisualOrder, HeroVisualOrder, HeroVisualOrder, HeroVisualOrder];
  storeTitle: string;
  bannerTitle: string;
  bannerSub: string;
  products: [HeroVisualProduct, HeroVisualProduct, HeroVisualProduct, HeroVisualProduct];
  ctaButton: string;
  waTitle: string;
  waSub: string;
}

export type HeroStackKey =
  | "nextjs"
  | "react"
  | "typescript"
  | "tailwindcss"
  | "shopify"
  | "liquid"
  | "supabase"
  | "postgresql"
  | "nodejs";

export interface LandingCopy {
  hero: {
    badge: string;
    heading: string;
    highlight: string;
    sub: string;
    cta: string;
    secondary: string;
    bigType: string;
    visual: HeroVisualCopy;
    trustItems: { icon: "delivery" | "domain" | "payments" | "direct"; label: string }[];
    stackOrder: HeroStackKey[];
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
      badge: "مواقع ومتاجر وأنظمة أعمال مخصصة",
      heading: "مواقع ومتاجر وأنظمة أعمال تقود نموك.",
      highlight: "تقود نموك.",
      sub: "نصمم ونبرمج مواقع احترافية ومتاجر إلكترونية وأنظمة إدارة مخصصة للأعمال النامية في مصر.",
      cta: "تواصل عبر واتساب",
      secondary: "اطلب عرض سعر",
      bigType: "مواقع · متاجر · أنظمة",
      visual: {
        dashboardTitle: "إدارة المتجر",
        dashboardPeriod: "اليوم",
        statOrdersLabel: "طلبات اليوم",
        statOrdersValue: "18",
        statPendingLabel: "عند الاستلام",
        statPendingValue: "4",
        statShippedLabel: "تم الشحن",
        statShippedValue: "14",
        chartTitle: "الطلبات الأسبوعية",
        orders: [
          { id: "#408", item: "تيشيرت قطن", price: "450 ج.م", status: "مدفوع", tone: "paid", swatch: "#FF5A1F" },
          { id: "#409", item: "حقيبة قماش", price: "320 ج.م", status: "استلام", tone: "cod", swatch: "#D97706" },
          { id: "#410", item: "زجاجة حرارية", price: "580 ج.م", status: "شُحن", tone: "shipped", swatch: "#27272A" },
          { id: "#411", item: "طقم قطن وحقيبة", price: "770 ج.م", status: "مدفوع", tone: "paid", swatch: "#FF5A1F" },
        ],
        storeTitle: "المتجر اليومي",
        bannerTitle: "أساسيات يومية",
        bannerSub: "شحن للقاهرة · دفع عند الاستلام",
        products: [
          { kind: "tee", name: "تيشيرت قطن", price: "450 ج.م" },
          { kind: "tote", name: "حقيبة قماش", price: "320 ج.م" },
          { kind: "bottle", name: "زجاجة حرارية", price: "580 ج.م" },
          { kind: "cap", name: "كاب قطن", price: "240 ج.م" },
        ],
        ctaButton: "أضف للسلة · عند الاستلام",
        waTitle: "تم تأكيد الطلب",
        waSub: "#409 · 320 ج.م",
      },
      trustItems: [
        { icon: "delivery", label: "تسليم حسب النطاق" },
        { icon: "domain", label: "دومين .online مجاني" },
        { icon: "payments", label: "دفع عند الاستلام و InstaPay" },
        { icon: "direct", label: "مباشرة مع المهندس" },
      ],
      stackOrder: [
        "nextjs",
        "react",
        "typescript",
        "tailwindcss",
        "shopify",
        "liquid",
        "supabase",
        "postgresql",
        "nodejs",
      ],
    },
    marquee: ["Next.js", "React", "Shopify", "TypeScript", "Tailwind", "InstaPay", "COD"],
    projects: { title: "أعمالنا", more: "كل الأعمال" },
    services: {
      title: "خدماتنا",
      more: "كل الخدمات",
      items: [
        { id: "ecommerce", title: "متاجر إلكترونية", line: "سلة ومخزون ولوحة طلبات بدفع محلي." },
        { id: "corporate", title: "مواقع شركات", line: "حضور رقمي موثوق ومهيأ لمحركات البحث." },
        { id: "landing-pages", title: "صفحات هبوط", line: "مصممة لتحويل الزيارات إلى طلبات واتساب مباشرة." },
        { id: "shopify", title: "Shopify", line: "تخصيص ثيمات Liquid وتجربة شراء سريعة." },
        { id: "sales-systems", title: "أنظمة المبيعات ولوحات التحكم", line: "إدارة المخزون والفواتير والعملاء في نظام واحد." },
      ],
    },
    team: { title: "الفريق", focus: "التخصص" },
    packages: {
      title: "الباقات",
      more: "قارن الباقات",
      cta: SHARED_PACKAGES.ar.items[0].ctaText,
      note: SHARED_PACKAGES.ar.domainNote,
      popular: SHARED_PACKAGES.ar.popularBadge,
      items: SHARED_PACKAGES.ar.items.map((item) => ({
        id: item.id,
        name: item.name,
        line: item.tagline,
        features: item.features,
      })),
    },
    faq: {
      title: "أسئلة شائعة",
      items: [
        { q: "كم تستغرق مدة التنفيذ؟", a: "تُحدد مدة التسليم حسب نطاق ومتطلبات المشروع بعد استلام كافة التفاصيل والمحتوى." },
        {
          q: "هل أحتاج إلى حجز دومين أو استضافة؟",
          a: "يُجهز موقعك على الاستضافة عند الإطلاق، وتشمل الباقات دومين .online مجاني للسنة الأولى (للمشاريع الجديدة عند توفر الاسم)، والتجديد من السنة الثانية على العميل بالسعر الرسمي لمسجّل النطاقات.",
        },
        { q: "كيف أستلم المدفوعات من العملاء؟", a: "دفع عند الاستلام وتأكيد تحويلات InstaPay." },
      ],
    },
    cta: { headline: "هل أنت جاهز للبدء؟", button: "تواصل معنا عبر واتساب", secondary: "أرسل تفاصيل مشروعك" },
  },
  en: {
    hero: {
      badge: "Websites, E-Commerce & Business Systems",
      heading: "Websites, stores &\u00A0systems built for growth.",
      highlight: "built for growth.",
      sub: "We build professional websites, online stores, and custom business systems for growing businesses in Egypt.",
      cta: "Chat on WhatsApp",
      secondary: "Request a Quote",
      bigType: "Websites · Stores · Systems",
      visual: {
        dashboardTitle: "Store Operations",
        dashboardPeriod: "Today",
        statOrdersLabel: "Orders today",
        statOrdersValue: "18",
        statPendingLabel: "COD pending",
        statPendingValue: "4",
        statShippedLabel: "Dispatched",
        statShippedValue: "14",
        chartTitle: "Weekly orders",
        orders: [
          { id: "#408", item: "Cotton Tee", price: "450 EGP", status: "Paid", tone: "paid", swatch: "#FF5A1F" },
          { id: "#409", item: "Canvas Tote", price: "320 EGP", status: "COD", tone: "cod", swatch: "#D97706" },
          { id: "#410", item: "Steel Bottle", price: "580 EGP", status: "Shipped", tone: "shipped", swatch: "#27272A" },
          { id: "#411", item: "Tee & Tote Set", price: "770 EGP", status: "Paid", tone: "paid", swatch: "#FF5A1F" },
        ],
        storeTitle: "Daily Store",
        bannerTitle: "Everyday Essentials",
        bannerSub: "Cairo · COD ready",
        products: [
          { kind: "tee", name: "Cotton Tee", price: "450 EGP" },
          { kind: "tote", name: "Canvas Tote", price: "320 EGP" },
          { kind: "bottle", name: "Steel Bottle", price: "580 EGP" },
          { kind: "cap", name: "Cotton Cap", price: "240 EGP" },
        ],
        ctaButton: "Add to cart · COD",
        waTitle: "Order confirmed",
        waSub: "#409 · 320 EGP",
      },
      trustItems: [
        { icon: "delivery", label: "Project-based delivery" },
        { icon: "domain", label: "Free .online domain" },
        { icon: "payments", label: "COD & InstaPay" },
        { icon: "direct", label: "Direct with engineer" },
      ],
      stackOrder: [
        "nextjs",
        "react",
        "typescript",
        "tailwindcss",
        "shopify",
        "liquid",
        "supabase",
        "postgresql",
        "nodejs",
      ],
    },
    marquee: ["Next.js", "React", "Shopify", "TypeScript", "Tailwind", "InstaPay", "COD"],
    projects: { title: "Our work", more: "All projects" },
    services: {
      title: "Services",
      more: "All services",
      items: [
        { id: "ecommerce", title: "Online stores", line: "Fast cart, inventory, and local checkout." },
        { id: "corporate", title: "Company sites", line: "Credible web presence and Core SEO." },
        { id: "landing-pages", title: "Landing pages", line: "Built to turn visits into direct WhatsApp orders." },
        { id: "shopify", title: "Shopify", line: "Custom Liquid sections and faster mobile checkout." },
        { id: "sales-systems", title: "Sales & Inventory Systems", line: "Manage orders, stock, and invoices in one place." },
      ],
    },
    team: { title: "The team", focus: "Focus" },
    packages: {
      title: "Packages",
      more: "Compare packages",
      cta: SHARED_PACKAGES.en.items[0].ctaText,
      note: SHARED_PACKAGES.en.domainNote,
      popular: SHARED_PACKAGES.en.popularBadge,
      items: SHARED_PACKAGES.en.items.map((item) => ({
        id: item.id,
        name: item.name,
        line: item.tagline,
        features: item.features,
      })),
    },
    faq: {
      title: "Quick answers",
      items: [
        { q: "How long does it take?", a: "Delivery time depends on project scope and requirements once project details are received." },
        {
          q: "Do I need a domain or hosting?",
          a: "Hosting setup is configured for launch, and packages include a free .online domain for the first year (for new projects, subject to availability); from year 2, renewal is paid by the client at the registrar's official rate.",
        },
        { q: "How do I get paid?", a: "Cash on Delivery and InstaPay transfer confirmation." },
      ],
    },
    cta: { headline: "Ready to start?", button: "Chat on WhatsApp", secondary: "Send project details" },
  },
};
