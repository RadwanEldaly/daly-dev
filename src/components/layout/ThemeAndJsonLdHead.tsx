import { siteContent, Locale } from "@/content/site";

export function ThemeAndJsonLdHead({ locale }: { locale: Locale }) {
  const content = siteContent[locale];

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: content.brand.name,
    alternateName: `${content.brand.name} ${content.brand.englishTitle}`,
    url: content.brand.siteUrl,
    logo: `${content.brand.siteUrl}${content.brand.logoPath}`,
    description: content.footer.description,
    telephone: content.brand.phoneFormatted,
    address: {
      "@type": "PostalAddress",
      addressCountry: "EG",
      addressLocality: "Cairo",
    },
    sameAs: [
      content.brand.facebookUrl,
      content.brand.instagramUrl,
      content.brand.portfolioUrl,
    ],
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: content.brand.name,
    url: content.brand.siteUrl,
    description: content.seo.description,
    inLanguage: ["ar", "en"],
  };

  return (
    <>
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
    </>
  );
}
