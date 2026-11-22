import type { Metadata } from "next";
import { siteContent } from "@/content/site";
import { PageLayout } from "@/components/layout/PageLayout";
import { ServicesView } from "@/components/pages/ServicesView";

const content = siteContent.en;

export const metadata: Metadata = {
  title: `Core Services | ${content.brand.name}`,
  description: content.servicesPage.subtitle,
  alternates: {
    canonical: "/en/services",
    languages: {
      ar: "/services",
      en: "/en/services",
      "x-default": "/services",
    },
  },
  openGraph: {
    title: `Web & E-Commerce Engineering Services | ${content.brand.name}`,
    description: content.servicesPage.subtitle,
    url: `${content.brand.siteUrl}/en/services`,
    siteName: content.brand.name,
    locale: "en_US",
    type: "website",
  },
};

export default function EnglishServicesPage() {
  return (
    <PageLayout
      locale="en"
      breadcrumb="Services"
      badge={content.servicesPage.badge}
      title={content.servicesPage.title}
      subtitle={content.servicesPage.subtitle}
    >
      <ServicesView />
    </PageLayout>
  );
}
