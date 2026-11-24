import type { Metadata } from "next";
import { siteContent } from "@/content/site";
import { PageLayout } from "@/components/layout/PageLayout";
import { PricingView } from "@/components/pages/PricingView";

const content = siteContent.ar;

export const metadata: Metadata = {
  title: "الباقات والأسعار الشفافة",
  description: content.pricingPage.subtitle,
  alternates: {
    canonical: "/pricing",
    languages: {
      ar: "/pricing",
      en: "/en/pricing",
      "x-default": "/pricing",
    },
  },
  openGraph: {
    title: "باقات وأسعار تطوير المواقع والمتاجر في مصر",
    description: content.pricingPage.subtitle,
    url: `${content.brand.siteUrl}/pricing`,
    siteName: content.brand.name,
    locale: "ar_EG",
    type: "website",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "الباقات والأسعار الشفافة",
    description: content.pricingPage.subtitle,
    images: ["/opengraph-image"],
  },
};

export default function PricingPage() {
  return (
    <PageLayout
      locale="ar"
      breadcrumb="الباقات والأسعار"
      badge={content.pricingPage.badge}
      title={content.pricingPage.title}
      subtitle={content.pricingPage.subtitle}
    >
      <PricingView />
    </PageLayout>
  );
}
