import type { Metadata } from "next";
import { siteContent } from "@/content/site";
import { PageLayout } from "@/components/layout/PageLayout";
import { AboutView } from "@/components/pages/AboutView";

const content = siteContent.ar;

export const metadata: Metadata = {
  title: "عن الاستوديو والمؤسس",
  description: content.aboutPage.subtitle,
  alternates: {
    canonical: "/about",
    languages: {
      ar: "/about",
      en: "/en/about",
      "x-default": "/about",
    },
  },
  openGraph: {
    title: "عن الاستوديو والمؤسس رضوان الدالي",
    description: content.aboutPage.subtitle,
    url: `${content.brand.siteUrl}/about`,
    siteName: content.brand.name,
    locale: "ar_EG",
    type: "website",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "عن الاستوديو والمؤسس",
    description: content.aboutPage.subtitle,
    images: ["/opengraph-image"],
  },
};

export default function AboutPage() {
  return (
    <PageLayout
      locale="ar"
      breadcrumb="عن الاستوديو"
      badge={content.aboutPage.badge}
      title={content.aboutPage.title}
      subtitle={content.aboutPage.subtitle}
    >
      <AboutView />
    </PageLayout>
  );
}
