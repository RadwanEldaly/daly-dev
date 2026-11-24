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
      "إطار عمل React بنبني بيه المواقع والمتاجر. الصفحات بتتجهز من السيرفر، فبتفتح بسرعة وبتظهر كويس في محركات البحث.",
    descriptionEn:
      "A React framework we use to build websites and online stores. Pages are prepared on the server so they load quickly and index cleanly in search engines.",
  },
  shopify: {
    id: "shopify",
    name: "Shopify",
    logo: "/logos/shopify.svg",
    needsTileOnDark: false,
    descriptionAr:
      "منصة متاجر جاهزة. بنخصص الثيم بلغة Liquid وبنبني سلة منزلقة بدل ما تستخدم قالب جاهز زي ما هو.",
    descriptionEn:
      "A hosted e-commerce platform. We customize the theme in Liquid and build a slide-out cart drawer instead of leaving you with an out-of-the-box template.",
  },
  supabase: {
    id: "supabase",
    name: "Supabase",
    logo: "/logos/supabase.svg",
    needsTileOnDark: false,
    descriptionAr:
      "بنستخدمه لقاعدة البيانات وتسجيل الدخول في الأنظمة واللوحات اللي محتاجة بيانات مخزنة.",
    descriptionEn:
      "We use it for the database and user authentication in management systems and dashboards that store operational records.",
  },
  typescript: {
    id: "typescript",
    name: "TypeScript",
    logo: "/logos/typescript.svg",
    needsTileOnDark: false,
    descriptionAr:
      "بنكتب بيه الكود كله عشان الأخطاء تظهر وإحنا بنشتغل، مش بعد ما الموقع يوصل لك.",
    descriptionEn:
      "We write the codebase in TypeScript so type errors are caught during development rather than after launch.",
  },
  tailwindcss: {
    id: "tailwindcss",
    name: "Tailwind CSS",
    logo: "/logos/tailwindcss.svg",
    needsTileOnDark: false,
    descriptionAr:
      "بنصمم بيه الواجهات بشكل متسق على الموبايل والتابلت والكمبيوتر.",
    descriptionEn:
      "We use it to build consistent layouts across mobile, tablet, and desktop screens.",
  },
  "google-ads": {
    id: "google-ads",
    name: "Google Ads",
    logo: "/logos/google-ads.svg",
    needsTileOnDark: false,
    descriptionAr:
      "بنجهز حملات البحث وPerformance Max ونربط التتبع بـ Google Tag Manager، عشان تعرف كل حملة جابت كام عميل.",
    descriptionEn:
      "We set up Search and Performance Max campaigns and connect conversion tracking through Google Tag Manager so you can see how many leads each campaign brings.",
  },
  "google-tag-manager": {
    id: "google-tag-manager",
    name: "Google Tag Manager",
    logo: "/logos/google-tag-manager.svg",
    needsTileOnDark: false,
    descriptionAr:
      "بنربط بيه أحداث التحويل والبيكسل بدون تعديل متكرر في كود الموقع، لقياس نتائج الإعلانات بدقة.",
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
      "بنربط أزرار الطلب المباشر برسائل جاهزة فيها اسم المنتج أو الخدمة، عشان العميل يبعتلك طلبه في ثانية.",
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
