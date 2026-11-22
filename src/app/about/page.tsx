import type { Metadata } from "next";
import { siteContent } from "@/content/site";
import { PageLayout } from "@/components/layout/PageLayout";
import { AboutView } from "@/components/pages/AboutView";

const content = siteContent.ar;

export const metadata: Metadata = {
  title: `عن الاستوديو والمؤسس | ${content.brand.name}`,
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
    title: `عن استوديو Daly Dev والمطور رضوان الدالي`,
    description: content.aboutPage.subtitle,
    url: `${content.brand.siteUrl}/about`,
    siteName: content.brand.name,
    locale: "ar_EG",
    type: "website",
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
