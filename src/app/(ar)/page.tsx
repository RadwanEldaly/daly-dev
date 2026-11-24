import type { Metadata } from "next";
import { siteContent } from "@/content/site";
import { LandingPage } from "@/components/LandingPage";

const content = siteContent.ar;

export const metadata: Metadata = {
  title: content.seo.title,
  description: content.seo.description,
  keywords: content.seo.keywords,
  alternates: {
    canonical: "/",
    languages: {
      ar: "/",
      en: "/en",
      "x-default": "/",
    },
  },
  openGraph: {
    title: content.seo.title,
    description: content.seo.description,
    url: content.brand.siteUrl,
    siteName: content.brand.name,
    locale: "ar_EG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: content.seo.title,
    description: content.seo.description,
  },
};

export default function Home() {
  return <LandingPage locale="ar" />;
}
