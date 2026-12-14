"use client";

import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { FacebookIcon, InstagramIcon, WhatsAppIcon, LinkedInIcon } from "@/components/ui/Icons";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { Button } from "@/components/ui/Button";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_PAGES, getNavHref } from "@/content/navigation";
import { renderBidiText } from "@/lib/format-bidi";

export function Footer() {
  const { content, locale } = useLanguage();
  const { brand, footer } = content;
  const isAr = locale === "ar";
  const homeHref = isAr ? "/" : "/en";
  const servicesHref = isAr ? "/services" : "/en/services";
  const companyFooterItems = SITE_PAGES.filter(
    (p) => p.id !== "home" && p.id !== "services" && p.id !== "systems"
  );

  const whatsAppUrl = buildWhatsAppUrl(
    isAr
      ? "السلام عليكم، بتواصل معكم من خلال موقع Daly Dev."
      : "Hello, I am contacting you through the Daly Dev website."
  );

  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    }
  };

  return (
    <footer className="bg-surface-2 pt-12 md:pt-16 pb-[calc(5rem+env(safe-area-inset-bottom,0px))] sm:pb-8 overflow-hidden transition-colors">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* 4-Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12">
          {/* Column 1: Brand & Blurb (span 5) */}
          <div className="lg:col-span-5 space-y-4">
            <Link href={homeHref} className="inline-block focus-visible:ring-2 focus-visible:ring-brand rounded-lg">
              <BrandLogo size="footer" />
            </Link>
            <p className="text-sm text-secondary max-w-sm leading-relaxed">
              {renderBidiText(footer.description)}
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-2 pt-2">
              {brand.facebookUrl && (
                <Button
                  variant="icon"
                  size="sm"
                  href={brand.facebookUrl}
                  external
                  aria-label="Facebook"
                >
                  <FacebookIcon className="w-4 h-4" />
                </Button>
              )}
              {brand.instagramUrl && (
                <Button
                  variant="icon"
                  size="sm"
                  href={brand.instagramUrl}
                  external
                  aria-label="Instagram"
                >
                  <InstagramIcon className="w-4 h-4" />
                </Button>
              )}
              {brand.linkedinUrl && (
                <Button
                  variant="icon"
                  size="sm"
                  href={brand.linkedinUrl}
                  external
                  aria-label="LinkedIn"
                >
                  <LinkedInIcon className="w-4 h-4" />
                </Button>
              )}
              <Button
                variant="icon"
                size="sm"
                href={whatsAppUrl}
                whatsAppSource="footer"
                className="hover:!text-[#25D366] hover:!border-[#25D366]/60"
                aria-label="WhatsApp"
              >
                <WhatsAppIcon className="w-4 h-4 fill-current" />
              </Button>
            </div>
          </div>

          {/* Column 2: Services Links (span 2) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-[14px] font-semibold text-main">
              {isAr ? "الخدمات" : "Services"}
            </h4>
            <ul className="space-y-2.5 text-[15px]">
              <li>
                <Link href={`${servicesHref}#ecommerce`} className="text-secondary hover:text-main transition-colors">
                  {isAr ? "متاجر إلكترونية" : "E-Commerce"}
                </Link>
              </li>
              <li>
                <Link href={`${servicesHref}#corporate`} className="text-secondary hover:text-main transition-colors">
                  {isAr ? "مواقع شركات" : "Company Sites"}
                </Link>
              </li>
              <li>
                <Link href={`${servicesHref}#landing-pages`} className="text-secondary hover:text-main transition-colors">
                  {isAr ? "صفحات هبوط" : "Landing Pages"}
                </Link>
              </li>
              <li>
                <Link href={`${servicesHref}#shopify`} className="text-secondary hover:text-main transition-colors">
                  {isAr ? "تطوير Shopify" : "Shopify Dev"}
                </Link>
              </li>
              <li>
                <Link href={`${servicesHref}#sales-systems`} className="text-secondary hover:text-main transition-colors">
                  {isAr ? "أنظمة المبيعات ولوحة التحكم" : "Sales Systems & Dashboards"}
                </Link>
              </li>
              <li>
                <Link href={isAr ? "/systems" : "/en/systems"} className="text-secondary hover:text-main transition-colors">
                  {isAr ? "أنظمة أعمال وبرمجيات" : "Web ERP & Systems"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Pages Links from shared SITE_PAGES (span 2) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-[14px] font-semibold text-main">
              {isAr ? "الشركة والمحتوى" : "Company"}
            </h4>
            <ul className="space-y-2.5 text-[15px]">
              {companyFooterItems.map((item) => (
                <li key={item.id}>
                  <Link
                    href={getNavHref(item, locale, false)}
                    className="text-secondary hover:text-main transition-colors"
                  >
                    {item.title[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Details (span 3) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-[14px] font-semibold text-main">
              {footer.contactTitle}
            </h4>
            <div className="space-y-2.5 text-[15px]">
              <a
                href={`tel:${brand.phoneRaw}`}
                className="flex items-center gap-2 text-secondary hover:text-main transition-colors tabular-nums text-sm"
                dir="ltr"
              >
                <Phone className="w-3.5 h-3.5 text-muted shrink-0" />
                <span>{brand.phoneFormatted}</span>
              </a>

              <WhatsAppLink
                href={whatsAppUrl}
                source="footer"
                className="flex items-center gap-2 text-secondary hover:text-whatsapp transition-colors"
              >
                <WhatsAppIcon className="w-3.5 h-3.5 fill-current text-whatsapp shrink-0" />
                <span>{footer.chatText}</span>
              </WhatsAppLink>

              <div className="flex items-center gap-2 text-sm text-muted pt-1">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                <span>{footer.location}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Credits Bar + Back to top */}
        <div className="pt-8 pb-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-muted">
          <p>{renderBidiText(footer.copyright)}</p>

          <div className="flex items-center gap-6">
            <p className="text-center sm:text-end">
              {renderBidiText(footer.bottomTagline)}
            </p>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              arrowDirection="none"
              onClick={scrollToTop}
              className="shrink-0"
            >
              {isAr ? "العودة للأعلى ↑" : "Back to top ↑"}
            </Button>
          </div>
        </div>
      </div>

      {/* Decorative Oversized Wordmark */}
      <div
        aria-hidden="true"
        className="w-full overflow-hidden select-none pointer-events-none pt-4"
      >
        <p
          className="text-[clamp(64px,18vw,240px)] font-bold leading-[0.9] text-white/[0.07] text-center tracking-tight whitespace-nowrap"
          dir="ltr"
        >
          Daly Dev
        </p>
      </div>
    </footer>
  );
}
