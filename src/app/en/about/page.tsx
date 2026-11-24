import type { Metadata } from "next";
import { siteContent } from "@/content/site";
import { PageLayout } from "@/components/layout/PageLayout";
import { AboutView } from "@/components/pages/AboutView";

const content = siteContent.en;

export const metadata: Metadata = {
  title: "About the Studio & Founder",
  description: content.aboutPage.subtitle,
  alternates: {
    canonical: "/en/about",
    languages: {
      ar: "/about",
      en: "/en/about",
      "x-default": "/about",
    },
  },
  openGraph: {
    title: "About the Studio & Radwan Eldaly",
    description: content.aboutPage.subtitle,
    url: `${content.brand.siteUrl}/en/about`,
    siteName: content.brand.name,
    locale: "en_US",
    type: "website",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "About the Studio & Founder",
    description: content.aboutPage.subtitle,
    images: ["/opengraph-image"],
  },
};

export default function EnglishAboutPage() {
  return (
    <PageLayout
      locale="en"
      breadcrumb="About"
      badge={content.aboutPage.badge}
      title={content.aboutPage.title}
      subtitle={content.aboutPage.subtitle}
    >
      <AboutView />
    </PageLayout>
  );
}
