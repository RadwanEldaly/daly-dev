import type { Locale } from "./site";

export interface DeliveryWindow {
  min: number;
  max: number;
}

export interface PriceRangeConfig {
  id: "landing-page" | "business-pro" | "ecommerce";
  // TODO(owner): confirm exact EGP min/max price bounds before final launch
  minEgp: number;
  maxEgp: number | null;
  amountFormatted: string;
  prefixAr: string;
  currencyAr: string;
  prefixEn: string;
  currencyEn: string;
  labelAr: string;
  labelEn: string;
  formOptionAr: string;
  formOptionEn: string;
}

// Single source of truth for package price ranges (based on existing form budget tiers: 7,000 / 15,000 / 30,000 EGP).
export const PRICE_RANGES: Record<PriceRangeConfig["id"], PriceRangeConfig> = {
  "landing-page": {
    id: "landing-page",
    minEgp: 7000, // TODO(owner): confirm
    maxEgp: null, // TODO(owner): confirm
    amountFormatted: "7,000",
    prefixAr: "تبدأ من",
    currencyAr: "ج.م",
    prefixEn: "From",
    currencyEn: "EGP",
    labelAr: "تبدأ من 7,000 ج.م", // TODO(owner): confirm
    labelEn: "From 7,000 EGP", // TODO(owner): confirm
    formOptionAr: "باقة صفحة هبوط (تبدأ من 7,000 ج.م)",
    formOptionEn: "Landing Page (From 7,000 EGP)",
  },
  "business-pro": {
    id: "business-pro",
    minEgp: 15000, // TODO(owner): confirm
    maxEgp: null, // TODO(owner): confirm
    amountFormatted: "15,000",
    prefixAr: "تبدأ من",
    currencyAr: "ج.م",
    prefixEn: "From",
    currencyEn: "EGP",
    labelAr: "تبدأ من 15,000 ج.م", // TODO(owner): confirm
    labelEn: "From 15,000 EGP", // TODO(owner): confirm
    formOptionAr: "باقة موقع شركة (تبدأ من 15,000 ج.م)",
    formOptionEn: "Company Site (From 15,000 EGP)",
  },
  ecommerce: {
    id: "ecommerce",
    minEgp: 30000, // TODO(owner): confirm
    maxEgp: null, // TODO(owner): confirm
    amountFormatted: "30,000",
    prefixAr: "تبدأ من",
    currencyAr: "ج.م",
    prefixEn: "From",
    currencyEn: "EGP",
    labelAr: "تبدأ من 30,000 ج.م", // TODO(owner): confirm
    labelEn: "From 30,000 EGP", // TODO(owner): confirm
    formOptionAr: "متجر إلكتروني / مشروع مخصص (تبدأ من 30,000 ج.م)",
    formOptionEn: "Online Store / Custom (From 30,000 EGP)",
  },
};

export function getFormBudgetOptions(locale: Locale) {
  return (Object.values(PRICE_RANGES) as PriceRangeConfig[]).map((r) => ({
    value: locale === "ar" ? r.formOptionAr : r.formOptionEn,
    label: locale === "ar" ? r.formOptionAr : r.formOptionEn,
  }));
}

// Single source of truth for delivery windows — unified scope-based wording pending owner confirmation of exact fixed days.
// Legacy per-package and per-service windows flagged for Radwan's confirmation:
// - Packages previously showed: landing-page (3d), business-pro (4–6d), ecommerce (5–7d)
// - Services previously showed: ecommerce (5–7d), corporate (5–8d), landing-pages (3–4d), shopify (3–5d), sales-systems (7–14d)
export const PACKAGE_DELIVERY: Record<"landing-page" | "business-pro" | "ecommerce", DeliveryWindow> = {
  "landing-page": { min: 3, max: 7 },
  "business-pro": { min: 3, max: 7 },
  ecommerce: { min: 3, max: 7 },
};

export const SERVICE_DELIVERY: Record<
  "ecommerce" | "corporate" | "landing-pages" | "shopify" | "sales-systems",
  DeliveryWindow
> = {
  ecommerce: { min: 3, max: 7 },
  corporate: { min: 3, max: 7 },
  "landing-pages": { min: 3, max: 7 },
  shopify: { min: 3, max: 7 },
  "sales-systems": { min: 3, max: 7 },
};

export function getPackageDeliveryBounds(): DeliveryWindow {
  return { min: 3, max: 7 };
}

export function formatDeliveryWindow(locale: Locale, _window?: DeliveryWindow, includeLabel = false): string {
  if (locale === "ar") {
    return includeLabel
      ? "التسليم: يُحدد حسب نطاق ومتطلبات المشروع"
      : "تُحدد مدة التسليم حسب نطاق ومتطلبات المشروع";
  }
  return includeLabel
    ? "Delivery: Depends on project scope and requirements"
    : "Delivery time depends on project scope and requirements";
}

export const FIRST_YEAR_DOMAIN_CHIP: Record<Locale, string> = {
  ar: "دومين .online مجاني للسنة الأولى",
  en: "Free .online domain for the first year",
};

export interface SharedPackageItem {
  id: PriceRangeConfig["id"];
  name: string;
  tagline: string;
  bestFor?: string;
  scopeBoundary?: string;
  features: string[];
  notIncluded: string;
  ctaText: string;
  whatsappMessage: string;
  isPopular: boolean;
  popularBadge?: string;
}

export interface SharedPackagesConfig {
  popularBadge: string;
  includesLabel: string;
  scopeBoundaryLabel: string;
  deliveryNote: string;
  domainNote: string;
  items: SharedPackageItem[];
}

// Single source of truth for package tiers rendered on BOTH /pricing (/en/pricing) and Home (#packages).
export const SHARED_PACKAGES: Record<Locale, SharedPackagesConfig> = {
  ar: {
    popularBadge: "الأكثر طلباً",
    includesLabel: "محتويات الباقة:",
    scopeBoundaryLabel: "نطاق وحدود الباقة:",
    deliveryNote: "تُحدد مدة التسليم حسب نطاق ومتطلبات المشروع",
    domainNote:
      "تشمل الباقات دومين .online مجاني للسنة الأولى (للمشاريع الجديدة عند توفر الاسم)، والتجديد السنوي من السنة الثانية على العميل بالسعر الرسمي لمسجّل النطاقات.",
    items: [
      {
        id: "landing-page",
        name: "باقة البداية",
        tagline: "موقع من صفحة واحدة لعرض واحد",
        features: [
          "تصميم مخصص وسريع التحميل",
          "زر واتساب مباشر",
          "إعداد أدوات التتبع",
        ],
        notIncluded: "غير مشمول: صفحة واحدة فقط",
        ctaText: "استفسر عن باقة البداية",
        whatsappMessage:
          "السلام عليكم، حابب أستفسر عن باقة البداية (صفحة واحدة) من Daly Dev.",
        isPopular: false,
      },
      {
        id: "business-pro",
        name: "باقة الأعمال",
        tagline: "موقع متكامل متعدد الصفحات للشركات",
        features: [
          "حتى 5 صفحات أساسية",
          "تهيئة للظهور في جوجل",
          "نماذج للبريد وواتساب",
        ],
        notIncluded: "غير مشمول: الصفحات الإضافية منفصلة",
        ctaText: "استفسر عن باقة الأعمال",
        whatsappMessage:
          "السلام عليكم، حابب أستفسر عن باقة الأعمال (موقع شركة متكامل) من Daly Dev.",
        isPopular: true,
        popularBadge: "الأكثر طلباً",
      },
      {
        id: "ecommerce",
        name: "باقة المتاجر",
        tagline: "متجر بسلة شراء وإتمام طلب",
        features: [
          "أقسام وبحث وتصفية للمنتجات",
          "دفع عند الاستلام وتحويل بنكي",
          "لوحة تحكم للطلبات والمخزون",
        ],
        notIncluded: "غير مشمول: بوابات البطاقات كإضافة",
        ctaText: "استفسر عن باقة المتاجر",
        whatsappMessage:
          "السلام عليكم، حابب أستفسر عن باقة المتاجر الإلكترونية من Daly Dev.",
        isPopular: false,
      },
    ],
  },
  en: {
    popularBadge: "Most Popular",
    includesLabel: "Package Scope:",
    scopeBoundaryLabel: "Scope boundary:",
    deliveryNote: "Delivery depends on project scope and requirements",
    domainNote:
      "Includes a free .online domain for year one (for new projects, subject to name availability); annual renewal from year two onward is paid directly by the client at standard registrar rates.",
    items: [
      {
        id: "landing-page",
        name: "Starter",
        tagline: "One-page site for one offer",
        features: [
          "Custom, fast-loading design",
          "WhatsApp button",
          "Analytics setup",
        ],
        notIncluded: "Not included: Single page only",
        ctaText: "Ask about Starter",
        whatsappMessage:
          "Hello, I'd like to ask about the Starter single-page package from Daly Dev.",
        isPopular: false,
      },
      {
        id: "business-pro",
        name: "Business",
        tagline: "Full multi-page company site",
        features: [
          "Up to 5 pages",
          "SEO for Google visibility",
          "Forms to email & WhatsApp",
        ],
        notIncluded: "Not included: Extra pages sold separately",
        ctaText: "Ask about Business",
        whatsappMessage:
          "Hello, I'd like to ask about the Business multi-page package from Daly Dev.",
        isPopular: true,
        popularBadge: "Most Popular",
      },
      {
        id: "ecommerce",
        name: "Online Store",
        tagline: "Store with cart & checkout",
        features: [
          "Categories, search, filters",
          "COD & bank transfer",
          "Orders & inventory dashboard",
        ],
        notIncluded: "Not included: Card gateways are add-ons",
        ctaText: "Ask about Online Store",
        whatsappMessage:
          "Hello, I'd like to ask about the Online Store package from Daly Dev.",
        isPopular: false,
      },
    ],
  },
};
