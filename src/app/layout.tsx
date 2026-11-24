import type { Metadata, Viewport } from "next";
import { ibmPlexArabic, inter, jetbrainsMono } from "./fonts";
import "./globals.css";
import { siteContent } from "@/content/site";
import { Analytics } from "@/components/analytics/Analytics";
import { ThemeProvider } from "@/context/ThemeContext";

const defaultContent = siteContent.ar;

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
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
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
      className={`dark ${ibmPlexArabic.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Anti-FOUC inline theme script: Default to dark, respect stored user choice */}
        <script
          id="theme-script"
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var stored = localStorage.getItem('daly-theme');
                  if (stored === 'light') {
                    document.documentElement.classList.add('light');
                    document.documentElement.classList.remove('dark');
                  } else {
                    document.documentElement.classList.add('dark');
                    document.documentElement.classList.remove('light');
                  }
                  if (window.location.pathname.startsWith('/en')) {
                    document.documentElement.lang = 'en';
                    document.documentElement.dir = 'ltr';
                    document.documentElement.classList.add('locale-en');
                    document.documentElement.classList.remove('locale-ar');
                  } else {
                    document.documentElement.lang = 'ar';
                    document.documentElement.dir = 'rtl';
                    document.documentElement.classList.add('locale-ar');
                    document.documentElement.classList.remove('locale-en');
                  }
                } catch (e) {
                  document.documentElement.classList.add('dark');
                }
              })();
            `,
          }}
        />
        <noscript>
          <style>{`#site-preloader { display: none !important; }`}</style>
        </noscript>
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
