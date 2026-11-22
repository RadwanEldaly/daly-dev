import type { Metadata } from "next";
import { siteContent } from "@/content/site";
import { PageLayout } from "@/components/layout/PageLayout";
import { BlogView } from "@/components/pages/BlogView";

const content = siteContent.en;

export const metadata: Metadata = {
  title: `Tech Blog | ${content.brand.name}`,
  description: "Concise, engineering-focused articles on fast web development and e-commerce.",
  alternates: {
    canonical: "/en/blog",
    languages: {
      ar: "/blog",
      en: "/en/blog",
      "x-default": "/blog",
    },
  },
  openGraph: {
    title: `Tech Blog | ${content.brand.name}`,
    description: "Concise, engineering-focused articles on fast web development and e-commerce.",
    url: `${content.brand.siteUrl}/en/blog`,
    siteName: content.brand.name,
    locale: "en_US",
    type: "website",
  },
};

export default function EnBlogPage() {
  return (
    <PageLayout
      locale="en"
      breadcrumb="Blog"
      badge="Tech Blog"
      title="Engineering & Insights"
      subtitle="Sharing hands-on lessons on high-performance web engineering and conversion."
    >
      <BlogView />
    </PageLayout>
  );
}
