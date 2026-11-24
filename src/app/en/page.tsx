import type { Metadata } from "next";
import { siteContent } from "@/content/site";
import { LandingPage } from "@/components/LandingPage";

const content = siteContent.en;

export const metadata: Metadata = {
  title: {
    absolute: content.seo.title,
  },
  description: content.seo.description,
  keywords: content.seo.keywords,
  alternates: {
    canonical: "/en",
    languages: {
      ar: "/",
      en: "/en",
      "x-default": "/",
    },
  },
  openGraph: {
    title: content.seo.title,
    description: content.seo.description,
    url: `${content.brand.siteUrl}/en`,
    siteName: content.brand.name,
    locale: "en_US",
    type: "website",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: content.seo.title,
    description: content.seo.description,
    images: ["/opengraph-image"],
  },
};

export default function EnglishHome() {
  return <LandingPage locale="en" />;
}
