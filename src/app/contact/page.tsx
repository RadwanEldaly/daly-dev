import type { Metadata } from "next";
import { siteContent } from "@/content/site";
import { PageLayout } from "@/components/layout/PageLayout";
import { ContactView } from "@/components/pages/ContactView";

const content = siteContent.ar;

export const metadata: Metadata = {
  title: `تواصل معنا وابدأ مشروعك | ${content.brand.name}`,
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
    title: `تواصل مع Daly Dev | استشارة سريعة وتحديد مواصفات المشروع`,
    description: content.contactPage.subtitle,
    url: `${content.brand.siteUrl}/contact`,
    siteName: content.brand.name,
    locale: "ar_EG",
    type: "website",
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
