import type { Metadata } from "next";
import { siteContent } from "@/content/site";
import { PageLayout } from "@/components/layout/PageLayout";
import { PrivacyView } from "@/components/pages/PrivacyView";

const content = siteContent.en;

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy covering contact form data and analytics tools used on Daly Dev.",
  alternates: {
    canonical: "/en/privacy",
    languages: {
      ar: "/privacy",
      en: "/en/privacy",
      "x-default": "/privacy",
    },
  },
  openGraph: {
    title: "Privacy Policy | Daly Dev",
    description: "Privacy policy covering contact form data and analytics tools used on Daly Dev.",
    url: `${content.brand.siteUrl}/en/privacy`,
    siteName: content.brand.name,
    locale: "en_US",
    type: "website",
  },
};

export default function EnPrivacyPage() {
  return (
    <PageLayout
      locale="en"
      breadcrumb="Privacy Policy"
      badge="Privacy"
      title="Privacy Policy"
      subtitle="How we handle contact form submissions and analytics tools on this site."
    >
      <PrivacyView />
    </PageLayout>
  );
}
