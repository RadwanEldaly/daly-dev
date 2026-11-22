import type { Metadata, Viewport } from "next";
import { ibmPlexArabic, inter } from "./fonts";
import "./globals.css";
import { siteContent } from "@/content/site";
import { Analytics } from "@/components/analytics/Analytics";
import { ThemeProvider } from "@/context/ThemeContext";

const defaultContent = siteContent.ar;

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#060B1F" },
    { media: "(prefers-color-scheme: light)", color: "#F4F7FE" },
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
    canonical: "/",
    languages: {
      ar: "/",
      en: "/en",
      "x-default": "/",
    },
  },
  openGraph: {
    title: defaultContent.seo.title,
    description: defaultContent.seo.description,
    url: defaultContent.brand.siteUrl,
    siteName: defaultContent.brand.name,
    locale: "ar_EG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: defaultContent.seo.title,
    description: defaultContent.seo.description,
  },
  icons: {
    icon: "/brand/logo.png",
    shortcut: "/brand/logo.png",
    apple: "/brand/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: defaultContent.brand.name,
    alternateName: `${defaultContent.brand.name} ${defaultContent.brand.englishTitle}`,
    url: defaultContent.brand.siteUrl,
    logo: `${defaultContent.brand.siteUrl}${defaultContent.brand.logoPath}`,
    description: defaultContent.footer.description,
    telephone: defaultContent.brand.phoneFormatted,
    address: {
      "@type": "PostalAddress",
      addressCountry: "EG",
      addressLocality: "Cairo",
    },
    sameAs: [
      defaultContent.brand.facebookUrl,
      defaultContent.brand.instagramUrl,
      defaultContent.brand.portfolioUrl,
    ],
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: defaultContent.brand.name,
    url: defaultContent.brand.siteUrl,
    description: defaultContent.seo.description,
    inLanguage: ["ar", "en"],
  };

  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${ibmPlexArabic.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Synchronous preloader check to prevent repeat flash */}
        <script
          id="preloader-check"
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var seen = sessionStorage.getItem('daly-preloader-seen');
                  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                  if (seen === '1' || reduced) {
                    document.documentElement.setAttribute('data-preloader', 'skip');
                  } else {
                    document.documentElement.dataset.pre = '1';
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
        {/* Anti-FOUC inline theme script executing synchronously before paint */}
        <script
          id="theme-script"
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var stored = localStorage.getItem('daly-theme');
                  var systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  if (stored === 'light' || (!stored && !systemDark)) {
                    document.documentElement.classList.add('light');
                    document.documentElement.classList.remove('dark');
                  } else {
                    document.documentElement.classList.add('dark');
                    document.documentElement.classList.remove('light');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body
        className="min-h-screen bg-bg text-main antialiased selection:bg-brand-soft selection:text-brand"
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
