import type { Metadata } from "next";
import { siteContent } from "@/content/site";
import { PageLayout } from "@/components/layout/PageLayout";
import { PortfolioView } from "@/components/pages/PortfolioView";

const content = siteContent.en;

export const metadata: Metadata = {
  title: "Case Studies & Portfolio",
  description: content.portfolioPage.subtitle,
  alternates: {
    canonical: "/en/portfolio",
    languages: {
      ar: "/portfolio",
      en: "/en/portfolio",
      "x-default": "/portfolio",
    },
  },
  openGraph: {
    title: "Production Portfolio | Real Web & Storefront Case Studies",
    description: content.portfolioPage.subtitle,
    url: `${content.brand.siteUrl}/en/portfolio`,
    siteName: content.brand.name,
    locale: "en_US",
    type: "website",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Case Studies & Portfolio",
    description: content.portfolioPage.subtitle,
    images: ["/opengraph-image"],
  },
};

export default function EnglishPortfolioPage() {
  return (
    <PageLayout
      locale="en"
      breadcrumb="Portfolio"
      badge={content.portfolioPage.badge}
      title={content.portfolioPage.title}
      subtitle={content.portfolioPage.subtitle}
    >
      <PortfolioView />
    </PageLayout>
  );
}
