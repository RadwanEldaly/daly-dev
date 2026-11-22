import type { Metadata } from "next";
import { siteContent } from "@/content/site";
import { PageLayout } from "@/components/layout/PageLayout";
import { PortfolioView } from "@/components/pages/PortfolioView";

const content = siteContent.en;

export const metadata: Metadata = {
  title: `Case Studies & Portfolio | ${content.brand.name}`,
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
    title: `Daly Dev Production Portfolio | Real Web & Storefront Case Studies`,
    description: content.portfolioPage.subtitle,
    url: `${content.brand.siteUrl}/en/portfolio`,
    siteName: content.brand.name,
    locale: "en_US",
    type: "website",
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
