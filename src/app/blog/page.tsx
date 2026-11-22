import type { Metadata } from "next";
import { siteContent } from "@/content/site";
import { PageLayout } from "@/components/layout/PageLayout";
import { BlogView } from "@/components/pages/BlogView";

const content = siteContent.ar;

export const metadata: Metadata = {
  title: `المدونة التقنية | ${content.brand.name}`,
  description: "مقالات متخصصة وموجزة عن تطوير وبرمجة المواقع والمتاجر الإلكترونية في مصر.",
  alternates: {
    canonical: "/blog",
    languages: {
      ar: "/blog",
      en: "/en/blog",
      "x-default": "/blog",
    },
  },
  openGraph: {
    title: `المدونة التقنية | ${content.brand.name}`,
    description: "مقالات متخصصة وموجزة عن تطوير وبرمجة المواقع والمتاجر الإلكترونية في مصر.",
    url: `${content.brand.siteUrl}/blog`,
    siteName: content.brand.name,
    locale: "ar_EG",
    type: "website",
  },
};

export default function BlogPage() {
  return (
    <PageLayout
      locale="ar"
      breadcrumb="المدونة"
      badge="المدونة التقنية"
      title="مقالات ورؤى هندسية"
      subtitle="نشارك تجاربنا في بناء مواقع ومتاجر إلكترونية سريعة ومربحة."
    >
      <BlogView />
    </PageLayout>
  );
}
