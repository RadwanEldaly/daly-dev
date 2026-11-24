export type TechId =
  | "nextjs"
  | "shopify"
  | "supabase"
  | "typescript"
  | "tailwindcss"
  | "google-ads"
  | "google-tag-manager"
  | "meta"
  | "whatsapp"
  | "instapay";

export interface TechItem {
  id: TechId;
  name: string;
  /** Path under /public/logos/ or null when asset is pending (e.g. InstaPay). */
  logo: string | null;
  needsTileOnDark: boolean;
  descriptionAr: string;
  descriptionEn: string;
}

// TODO(owner): /public/logos/instapay.svg is missing — provide the official SVG and set logo: "/logos/instapay.svg" below.
export const TECH_REGISTRY: Record<TechId, TechItem> = {
  nextjs: {
    id: "nextjs",
    name: "Next.js",
    logo: "/logos/nextjs.svg",
    needsTileOnDark: true,
    descriptionAr:
      "إطار عمل React نطوّر به المواقع والمتاجر، حيث تُجهَّز الصفحات من السيرفر لتفتح بسرعة وتظهر بوضوح في محركات البحث.",
    descriptionEn:
      "A React framework we use to build websites and online stores. Pages are prepared on the server so they load quickly and index cleanly in search engines.",
  },
  shopify: {
    id: "shopify",
    name: "Shopify",
    logo: "/logos/shopify.svg",
    needsTileOnDark: false,
    descriptionAr:
      "منصة متاجر جاهزة نخصص فيها الثيم بلغة Liquid ونبني سلة منزلقة بدلاً من الاعتماد على القالب الافتراضي.",
    descriptionEn:
      "A hosted e-commerce platform. We customize the theme in Liquid and build a slide-out cart drawer instead of leaving you with an out-of-the-box template.",
  },
  supabase: {
    id: "supabase",
    name: "Supabase",
    logo: "/logos/supabase.svg",
    needsTileOnDark: false,
    descriptionAr:
      "نستخدمه لقاعدة البيانات وتسجيل الدخول في الأنظمة ولوحات التحكم التي تحتاج إلى تخزين البيانات وإدارتها.",
    descriptionEn:
      "We use it for the database and user authentication in management systems and dashboards that store operational records.",
  },
  typescript: {
    id: "typescript",
    name: "TypeScript",
    logo: "/logos/typescript.svg",
    needsTileOnDark: false,
    descriptionAr:
      "نكتب به الكود بالكامل لاكتشاف الأخطاء أثناء التطوير قبل وصول الموقع إلى العميل.",
    descriptionEn:
      "We write the codebase in TypeScript so type errors are caught during development rather than after launch.",
  },
  tailwindcss: {
    id: "tailwindcss",
    name: "Tailwind CSS",
    logo: "/logos/tailwindcss.svg",
    needsTileOnDark: false,
    descriptionAr:
      "نصمم به الواجهات بشكل متسق على الموبايل والتابلت والكمبيوتر.",
    descriptionEn:
      "We use it to build consistent layouts across mobile, tablet, and desktop screens.",
  },
  "google-ads": {
    id: "google-ads",
    name: "Google Ads",
    logo: "/logos/google-ads.svg",
    needsTileOnDark: false,
    descriptionAr:
      "نجهز حملات البحث وPerformance Max ونربط التتبع عبر Google Tag Manager لمعرفة عدد العملاء من كل حملة.",
    descriptionEn:
      "We set up Search and Performance Max campaigns and connect conversion tracking through Google Tag Manager so you can see how many leads each campaign brings.",
  },
  "google-tag-manager": {
    id: "google-tag-manager",
    name: "Google Tag Manager",
    logo: "/logos/google-tag-manager.svg",
    needsTileOnDark: false,
    descriptionAr:
      "نربط به أحداث التحويل والبيكسل دون تعديل متكرر في كود الموقع، لقياس نتائج الإعلانات بدقة.",
    descriptionEn:
      "We manage conversion events and tracking pixels through Tag Manager so ad results are measured accurately without repeated code changes.",
  },
  meta: {
    id: "meta",
    name: "Meta",
    logo: "/logos/meta.svg",
    needsTileOnDark: false,
    descriptionAr:
      "بنربط Meta Pixel مع صفحات الهبوط والمتاجر لتتبع الزيارات وطلبات الشراء من إعلانات فيسبوك وإنستجرام.",
    descriptionEn:
      "We connect Meta Pixel to landing pages and stores to track visits and purchase orders from Facebook and Instagram ads.",
  },
  whatsapp: {
    id: "whatsapp",
    name: "WhatsApp",
    logo: "/logos/whatsapp.svg",
    needsTileOnDark: false,
    descriptionAr:
      "نربط أزرار الطلب المباشر برسائل جاهزة تتضمن اسم المنتج أو الخدمة، ليرسل العميل طلبه فوراً.",
    descriptionEn:
      "We wire direct order buttons with pre-filled messages containing the product or service name so customers can message you immediately.",
  },
  instapay: {
    id: "instapay",
    name: "InstaPay",
    logo: null,
    needsTileOnDark: false,
    descriptionAr:
      "بنجهز خطوة الدفع بتأكيد تحويلات InstaPay مع الدفع عند الاستلام لتسهيل الشراء لعملاء مصر.",
    descriptionEn:
      "We support InstaPay transfer confirmation alongside Cash on Delivery for Egyptian shoppers.",
  },
};

export function getTech(id: TechId): TechItem {
  return TECH_REGISTRY[id];
}
