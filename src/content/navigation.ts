import type { Locale } from "@/content/site";

export type NavGroupId = "core" | "company" | "other";

export type NavIconName =
  | "home"
  | "briefcase"
  | "layout-dashboard"
  | "layers"
  | "tag"
  | "git-branch"
  | "users"
  | "message-square"
  | "book-open"
  | "shield";

export interface SitePageItem {
  id: string;
  group: NavGroupId;
  /** Route path relative to locale prefix ("" = home, "/services", etc.). */
  path: string;
  /** Optional in-page hash when used from the home page. */
  hash?: string;
  icon: NavIconName;
  title: Record<Locale, string>;
  descriptor: Record<Locale, string>;
  /** Include in sitemap (excludes anchor-only items like #process). */
  inSitemap?: boolean;
  sitemapPriority?: number;
  sitemapFreq?: "weekly" | "monthly" | "yearly";
}

export const NAV_GROUP_LABELS: Record<Locale, Record<NavGroupId, string>> = {
  ar: {
    core: "الأساسية",
    company: "الاستوديو",
    other: "أخرى",
  },
  en: {
    core: "Core",
    company: "Company",
    other: "Resources",
  },
};

export const SITE_PAGES: SitePageItem[] = [
  {
    id: "home",
    group: "core",
    path: "",
    icon: "home",
    title: { ar: "الرئيسية", en: "Home" },
    descriptor: { ar: "نظرة عامة وحلول الاستوديو", en: "Studio overview and highlights" },
    inSitemap: true,
    sitemapPriority: 1.0,
    sitemapFreq: "weekly",
  },
  {
    id: "services",
    group: "core",
    path: "/services",
    icon: "briefcase",
    title: { ar: "خدماتنا", en: "Services" },
    descriptor: { ar: "مواقع ومتاجر وأنظمة مخصصة", en: "Websites, stores & ERP systems" },
    inSitemap: true,
    sitemapPriority: 0.9,
    sitemapFreq: "monthly",
  },
  {
    id: "systems",
    group: "core",
    path: "/systems",
    icon: "layout-dashboard",
    title: { ar: "الأنظمة ولوحات التحكم", en: "Systems & Dashboards" },
    descriptor: { ar: "أنظمة ERP ومتابعة لحظية", en: "Custom ERP & live tracking" },
    inSitemap: true,
    sitemapPriority: 0.85,
    sitemapFreq: "monthly",
  },
  {
    id: "portfolio",
    group: "core",
    path: "/portfolio",
    icon: "layers",
    title: { ar: "أعمالنا", en: "Work" },
    descriptor: { ar: "مشاريع حقيقية منفذة", en: "Selected live client projects" },
    inSitemap: true,
    sitemapPriority: 0.9,
    sitemapFreq: "weekly",
  },
  {
    id: "pricing",
    group: "core",
    path: "/pricing",
    icon: "tag",
    title: { ar: "الأسعار", en: "Pricing" },
    descriptor: { ar: "باقات واضحة بالجنيه المصري", en: "Scoped tiers in EGP" },
    inSitemap: true,
    sitemapPriority: 0.85,
    sitemapFreq: "monthly",
  },
  {
    id: "process",
    group: "company",
    path: "/#process",
    hash: "#process",
    icon: "git-branch",
    title: { ar: "كيف نعمل", en: "Process" },
    descriptor: { ar: "أربع مراحل تسليم واضحة", en: "Four scoped delivery stages" },
    inSitemap: false,
  },
  {
    id: "about",
    group: "company",
    path: "/about",
    icon: "users",
    title: { ar: "عن الاستوديو", en: "About" },
    descriptor: { ar: "استوديو هندسي بقيادة رضوان", en: "Founder-led Cairo web studio" },
    inSitemap: true,
    sitemapPriority: 0.8,
    sitemapFreq: "monthly",
  },
  {
    id: "contact",
    group: "company",
    path: "/contact",
    icon: "message-square",
    title: { ar: "تواصل معنا", en: "Contact" },
    descriptor: { ar: "ابدأ مشروعك أو اطلب عرضاً", en: "Start a project or quote" },
    inSitemap: true,
    sitemapPriority: 0.85,
    sitemapFreq: "monthly",
  },
  {
    id: "blog",
    group: "other",
    path: "/blog",
    icon: "book-open",
    title: { ar: "المدونة", en: "Blog" },
    descriptor: { ar: "أدلة ومقالات تقنية", en: "Web & e-commerce guides" },
    inSitemap: true,
    sitemapPriority: 0.7,
    sitemapFreq: "monthly",
  },
  {
    id: "privacy",
    group: "other",
    path: "/privacy",
    icon: "shield",
    title: { ar: "سياسة الخصوصية", en: "Privacy Policy" },
    descriptor: { ar: "معايير حماية البيانات", en: "Data protection & standards" },
    inSitemap: true,
    sitemapPriority: 0.4,
    sitemapFreq: "yearly",
  },
];

export function getNavHref(
  item: SitePageItem,
  locale: Locale,
  isHome: boolean
): string {
  const base = locale === "ar" ? "" : "/en";
  if (item.id === "home") {
    return locale === "ar" ? "/" : "/en";
  }
  if (item.hash && isHome) {
    return item.hash;
  }
  return `${base}${item.path}`;
}

export function isNavItemActive(
  item: SitePageItem,
  pathname: string,
  locale: Locale,
  activeSection: string
): boolean {
  const cleanCurrent = (pathname || (locale === "ar" ? "/" : "/en")).replace(/\/$/, "") || "/";
  const homeRoot = locale === "ar" ? "/" : "/en";
  const isHome = cleanCurrent === homeRoot;

  if (item.id === "home") {
    return isHome && activeSection !== "process";
  }
  if (item.id === "process") {
    return isHome && activeSection === "process";
  }

  const targetHref = `${locale === "ar" ? "" : "/en"}${item.path}`.replace(/\/$/, "");
  return (
    cleanCurrent === targetHref ||
    (targetHref !== "" && cleanCurrent.startsWith(`${targetHref}/`))
  );
}
