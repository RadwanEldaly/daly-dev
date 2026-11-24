import type { Metadata } from "next";
import { siteContent } from "@/content/site";
import { PageLayout } from "@/components/layout/PageLayout";
import { SystemsView } from "@/components/pages/SystemsView";

const content = siteContent.en;

export const metadata: Metadata = {
  title: "Enterprise Systems & Dashboards",
  description: content.systemsPage.subtitle,
  alternates: {
    canonical: "/en/systems",
    languages: {
      ar: "/systems",
      en: "/en/systems",
      "x-default": "/systems",
    },
  },
  openGraph: {
    title: "Custom Internal Systems & Operations Dashboards",
    description: content.systemsPage.subtitle,
    url: `${content.brand.siteUrl}/en/systems`,
    siteName: content.brand.name,
    locale: "en_US",
    type: "website",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Enterprise Systems & Dashboards",
    description: content.systemsPage.subtitle,
    images: ["/opengraph-image"],
  },
};

export default function EnglishSystemsPage() {
  return (
    <PageLayout
      locale="en"
      breadcrumb="Systems & Dashboards"
      badge={content.systemsPage.badge}
      title={content.systemsPage.title}
      subtitle={content.systemsPage.subtitle}
    >
      <SystemsView />
    </PageLayout>
  );
}
