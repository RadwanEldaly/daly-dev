import type { Metadata } from "next";
import { siteContent } from "@/content/site";
import { PageLayout } from "@/components/layout/PageLayout";
import { ContactView } from "@/components/pages/ContactView";

const content = siteContent.en;

export const metadata: Metadata = {
  title: `Contact Us & Start Your Project | ${content.brand.name}`,
  description: content.contactPage.subtitle,
  alternates: {
    canonical: "/en/contact",
    languages: {
      ar: "/contact",
      en: "/en/contact",
      "x-default": "/contact",
    },
  },
  openGraph: {
    title: `Contact Daly Dev | Rapid Consultation & Interactive Project Brief`,
    description: content.contactPage.subtitle,
    url: `${content.brand.siteUrl}/en/contact`,
    siteName: content.brand.name,
    locale: "en_US",
    type: "website",
  },
};

export default function EnglishContactPage() {
  return (
    <PageLayout
      locale="en"
      breadcrumb="Contact"
      badge={content.contactPage.badge}
      title={content.contactPage.title}
      subtitle={content.contactPage.subtitle}
      showFinalCta={false}
    >
      <ContactView />
    </PageLayout>
  );
}
