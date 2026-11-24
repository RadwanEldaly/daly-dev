import type { Metadata } from "next";
import { siteContent } from "@/content/site";
import { PageLayout } from "@/components/layout/PageLayout";
import { PortfolioView } from "@/components/pages/PortfolioView";

const content = siteContent.ar;

export const metadata: Metadata = {
  title: "سابقة الأعمال ودراسات الحالة",
  description: content.portfolioPage.subtitle,
  alternates: {
    canonical: "/portfolio",
    languages: {
      ar: "/portfolio",
      en: "/en/portfolio",
      "x-default": "/portfolio",
    },
  },
  openGraph: {
    title: "سابقة الأعمال | متاجر ومواقع ويب حقيقية",
    description: content.portfolioPage.subtitle,
    url: `${content.brand.siteUrl}/portfolio`,
    siteName: content.brand.name,
    locale: "ar_EG",
    type: "website",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "سابقة الأعمال ودراسات الحالة",
    description: content.portfolioPage.subtitle,
    images: ["/opengraph-image"],
  },
};

export default function PortfolioPage() {
  return (
    <PageLayout
      locale="ar"
      breadcrumb="سابقة الأعمال"
      badge={content.portfolioPage.badge}
      title={content.portfolioPage.title}
      subtitle={content.portfolioPage.subtitle}
    >
      <PortfolioView />
    </PageLayout>
  );
}
