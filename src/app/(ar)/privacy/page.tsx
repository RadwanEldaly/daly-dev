import type { Metadata } from "next";
import { siteContent } from "@/content/site";
import { PageLayout } from "@/components/layout/PageLayout";
import { PrivacyView } from "@/components/pages/PrivacyView";

const content = siteContent.ar;

export const metadata: Metadata = {
  title: "سياسة الخصوصية",
  description: "سياسة الخصوصية وبيانات التواصل وأدوات القياس المستخدمة في موقع Daly Dev.",
  alternates: {
    canonical: "/privacy",
    languages: {
      ar: "/privacy",
      en: "/en/privacy",
      "x-default": "/privacy",
    },
  },
  openGraph: {
    title: "سياسة الخصوصية | Daly Dev",
    description: "سياسة الخصوصية وبيانات التواصل وأدوات القياس المستخدمة في موقع Daly Dev.",
    url: `${content.brand.siteUrl}/privacy`,
    siteName: content.brand.name,
    locale: "ar_EG",
    type: "website",
  },
};

export default function PrivacyPage() {
  return (
    <PageLayout
      locale="ar"
      breadcrumb="سياسة الخصوصية"
      badge="الخصوصية"
      title="سياسة الخصوصية"
      subtitle="توضيح لكيفية تعاملنا مع بيانات التواصل وأدوات القياس على الموقع."
    >
      <PrivacyView />
    </PageLayout>
  );
}
