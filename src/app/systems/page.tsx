import type { Metadata } from "next";
import { siteContent } from "@/content/site";
import { PageLayout } from "@/components/layout/PageLayout";
import { SystemsView } from "@/components/pages/SystemsView";

const content = siteContent.ar;

export const metadata: Metadata = {
  title: `الأنظمة السحابية ولوحات التحكم | ${content.brand.name}`,
  description: content.systemsPage.subtitle,
  alternates: {
    canonical: "/systems",
    languages: {
      ar: "/systems",
      en: "/en/systems",
      "x-default": "/systems",
    },
  },
  openGraph: {
    title: `هندسة أنظمة التشغيل والداشبورد | ${content.brand.name}`,
    description: content.systemsPage.subtitle,
    url: `${content.brand.siteUrl}/systems`,
    siteName: content.brand.name,
    locale: "ar_EG",
    type: "website",
  },
};

export default function SystemsPage() {
  return (
    <PageLayout
      locale="ar"
      breadcrumb="الأنظمة والداشبورد"
      badge={content.systemsPage.badge}
      title={content.systemsPage.title}
      subtitle={content.systemsPage.subtitle}
    >
      <SystemsView />
    </PageLayout>
  );
}
