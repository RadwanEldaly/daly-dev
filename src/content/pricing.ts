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
    maxEgp: 15000, // TODO(owner): confirm
    labelAr: "من 7,000 إلى 15,000 ج.م", // TODO(owner): confirm
    labelEn: "7,000 – 15,000 EGP", // TODO(owner): confirm
    formOptionAr: "باقة صفحة هبوط (من 7,000 إلى 15,000 ج.م)",
    formOptionEn: "Landing Page (7,000 – 15,000 EGP)",
  },
  "business-pro": {
    id: "business-pro",
    minEgp: 15000, // TODO(owner): confirm
    maxEgp: 30000, // TODO(owner): confirm
    labelAr: "من 15,000 إلى 30,000 ج.م", // TODO(owner): confirm
    labelEn: "15,000 – 30,000 EGP", // TODO(owner): confirm
    formOptionAr: "باقة موقع شركة (من 15,000 إلى 30,000 ج.م)",
    formOptionEn: "Company Site (15,000 – 30,000 EGP)",
  },
  ecommerce: {
    id: "ecommerce",
    minEgp: 30000, // TODO(owner): confirm
    maxEgp: null, // TODO(owner): confirm
    labelAr: "تبدأ من 30,000 ج.م", // TODO(owner): confirm
    labelEn: "From 30,000 EGP", // TODO(owner): confirm
    formOptionAr: "متجر إلكتروني / مشروع مخصص (من 30,000+ ج.م)",
    formOptionEn: "Online Store / Custom (30,000+ EGP)",
  },
};

export function getFormBudgetOptions(locale: Locale) {
  return (Object.values(PRICE_RANGES) as PriceRangeConfig[]).map((r) => ({
    value: locale === "ar" ? r.formOptionAr : r.formOptionEn,
    label: locale === "ar" ? r.formOptionAr : r.formOptionEn,
  }));
}

// Single source of truth for delivery windows (preserving existing per-package and per-service values).
// TODO(owner): confirm unified delivery windows across packages and services
export const PACKAGE_DELIVERY: Record<"landing-page" | "business-pro" | "ecommerce", DeliveryWindow> = {
  "landing-page": { min: 3, max: 3 }, // TODO(owner): confirm
  "business-pro": { min: 4, max: 6 }, // TODO(owner): confirm
  ecommerce: { min: 5, max: 7 }, // TODO(owner): confirm
};

export const SERVICE_DELIVERY: Record<
  "ecommerce" | "corporate" | "landing-pages" | "shopify" | "google-ads" | "sales-systems",
  DeliveryWindow
> = {
  ecommerce: { min: 5, max: 7 }, // TODO(owner): confirm
  corporate: { min: 5, max: 8 }, // TODO(owner): confirm
  "landing-pages": { min: 3, max: 4 }, // TODO(owner): confirm
  shopify: { min: 3, max: 5 }, // TODO(owner): confirm
  "google-ads": { min: 2, max: 3 }, // TODO(owner): confirm
  "sales-systems": { min: 7, max: 14 }, // TODO(owner): confirm
};

export function getPackageDeliveryBounds(): DeliveryWindow {
  const values = Object.values(PACKAGE_DELIVERY);
  return {
    min: Math.min(...values.map((v) => v.min)),
    max: Math.max(...values.map((v) => v.max)),
  };
}

export function formatDeliveryWindow(locale: Locale, window: DeliveryWindow, includeLabel = false): string {
  const { min, max } = window;
  if (locale === "ar") {
    const core = min === max ? `${min} أيام عمل` : `من ${min} إلى ${max} أيام عمل`;
    return includeLabel ? `التسليم: ${core}` : core;
  }
  const core = min === max ? `${min} business days` : `${min}–${max} business days`;
  return includeLabel ? `Delivery: ${core}` : core;
}
