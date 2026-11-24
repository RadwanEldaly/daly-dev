import type { Metadata } from "next";
import { siteContent } from "@/content/site";
import { PageLayout } from "@/components/layout/PageLayout";
import { ContactView } from "@/components/pages/ContactView";

const content = siteContent.ar;

export const metadata: Metadata = {
  title: "تواصل معنا وابدأ مشروعك",
  description: content.contactPage.subtitle,
  alternates: {
    canonical: "/contact",
    languages: {
      ar: "/contact",
      en: "/en/contact",
      "x-default": "/contact",
    },
  },
  openGraph: {
    title: "تواصل معنا | استشارة سريعة وتحديد مواصفات المشروع",
    description: content.contactPage.subtitle,
    url: `${content.brand.siteUrl}/contact`,
    siteName: content.brand.name,
    locale: "ar_EG",
    type: "website",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "تواصل معنا وابدأ مشروعك",
    description: content.contactPage.subtitle,
    images: ["/opengraph-image"],
  },
};

export default function ContactPage() {
  return (
    <PageLayout
      locale="ar"
      breadcrumb="تواصل معنا"
      badge={content.contactPage.badge}
      title={content.contactPage.title}
      subtitle={content.contactPage.subtitle}
      showFinalCta={false}
    >
      <ContactView />
    </PageLayout>
  );
}
