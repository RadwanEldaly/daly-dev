import type { Metadata } from "next";
import { siteContent } from "@/content/site";
import { PageLayout } from "@/components/layout/PageLayout";
import { ContactView } from "@/components/pages/ContactView";

const content = siteContent.en;

export const metadata: Metadata = {
  title: "Contact Us & Start Your Project",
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
    title: "Contact Us | Rapid Consultation & Interactive Brief",
    description: content.contactPage.subtitle,
    url: `${content.brand.siteUrl}/en/contact`,
    siteName: content.brand.name,
    locale: "en_US",
    type: "website",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us & Start Your Project",
    description: content.contactPage.subtitle,
    images: ["/opengraph-image"],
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
