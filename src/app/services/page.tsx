import type { Metadata } from "next";
import { siteContent } from "@/content/site";
import { PageLayout } from "@/components/layout/PageLayout";
import { ServicesView } from "@/components/pages/ServicesView";

const content = siteContent.ar;

export const metadata: Metadata = {
  title: `خدماتنا المتخصصة | ${content.brand.name}`,
  description: content.servicesPage.subtitle,
  alternates: {
    canonical: "/services",
    languages: {
      ar: "/services",
      en: "/en/services",
      "x-default": "/services",
    },
  },
  openGraph: {
    title: `خدمات تطوير المواقع والمتاجر | ${content.brand.name}`,
    description: content.servicesPage.subtitle,
    url: `${content.brand.siteUrl}/services`,
    siteName: content.brand.name,
    locale: "ar_EG",
    type: "website",
  },
};

export default function ServicesPage() {
  return (
    <PageLayout
      locale="ar"
      breadcrumb="خدماتنا"
      badge={content.servicesPage.badge}
      title={content.servicesPage.title}
      subtitle={content.servicesPage.subtitle}
    >
      <ServicesView />
    </PageLayout>
  );
}
