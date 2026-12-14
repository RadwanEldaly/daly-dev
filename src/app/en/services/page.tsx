import type { Metadata } from "next";
import { siteContent } from "@/content/site";
import { PageLayout } from "@/components/layout/PageLayout";
import { ServicesView } from "@/components/pages/ServicesView";

const content = siteContent.en;

export const metadata: Metadata = {
  title: "Core Services",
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
    title: "Web & E-Commerce Engineering Services",
    description: content.servicesPage.subtitle,
    url: `${content.brand.siteUrl}/en/services`,
    siteName: content.brand.name,
    locale: "en_US",
    type: "website",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Core Services",
    description: content.servicesPage.subtitle,
    images: ["/opengraph-image"],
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
      fullBleed
      contentTheme="dark"
      headerAmbientGlow
    >
      <ServicesView />
    </PageLayout>
  );
}
