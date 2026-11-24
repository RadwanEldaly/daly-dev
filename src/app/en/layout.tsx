import type { Metadata, Viewport } from "next";
import { ibmPlexArabic, inter, jetbrainsMono } from "@/app/fonts";
import "@/app/globals.css";
import { siteContent } from "@/content/site";
import { Analytics } from "@/components/analytics/Analytics";
import { ThemeProvider } from "@/context/ThemeContext";
import { ThemeAndJsonLdHead } from "@/components/layout/ThemeAndJsonLdHead";

const defaultContent = siteContent.en;

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(defaultContent.brand.siteUrl),
  title: {
    default: defaultContent.seo.title,
    template: `%s | ${defaultContent.brand.name}`,
  },
  description: defaultContent.seo.description,
  keywords: defaultContent.seo.keywords,
  authors: [{ name: "Radwan Eldaly (Daly Dev)" }],
  creator: "Radwan Eldaly",
  publisher: "Daly Dev",
  verification: {
    google: process.env.NEXT_PUBLIC_GSC_VERIFICATION,
  },
  alternates: {
    canonical: "/en",
    languages: {
      ar: "/",
      en: "/en",
      "x-default": "/",
    },
  },
  openGraph: {
    title: defaultContent.seo.title,
    description: defaultContent.seo.description,
    url: `${defaultContent.brand.siteUrl}/en`,
    siteName: defaultContent.brand.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: defaultContent.seo.title,
    description: defaultContent.seo.description,
  },
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
};

export default function EnglishRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`dark locale-en ${ibmPlexArabic.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <ThemeAndJsonLdHead locale="en" />
      </head>
      <body
        className="min-h-screen bg-bg text-main antialiased selection:bg-surface-2 selection:text-main"
        suppressHydrationWarning
      >
        <ThemeProvider>
          {children}
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
