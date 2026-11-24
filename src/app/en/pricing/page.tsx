import type { Metadata } from "next";
import { siteContent } from "@/content/site";
import { PageLayout } from "@/components/layout/PageLayout";
import { PricingView } from "@/components/pages/PricingView";

const content = siteContent.en;

export const metadata: Metadata = {
  title: "Packages & Transparent Pricing",
  description: content.pricingPage.subtitle,
  alternates: {
    canonical: "/en/pricing",
    languages: {
      ar: "/pricing",
      en: "/en/pricing",
      "x-default": "/pricing",
    },
  },
  openGraph: {
    title: "Transparent Web & E-Commerce Packages",
    description: content.pricingPage.subtitle,
    url: `${content.brand.siteUrl}/en/pricing`,
    siteName: content.brand.name,
    locale: "en_US",
    type: "website",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Packages & Transparent Pricing",
    description: content.pricingPage.subtitle,
    images: ["/opengraph-image"],
  },
};

export default function EnglishPricingPage() {
  return (
    <PageLayout
      locale="en"
      breadcrumb="Pricing"
      badge={content.pricingPage.badge}
      title={content.pricingPage.title}
      subtitle={content.pricingPage.subtitle}
    >
      <PricingView />
    </PageLayout>
  );
}
