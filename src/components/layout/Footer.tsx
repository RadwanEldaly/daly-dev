"use client";

import Link from "next/link";
import { Phone, MapPin } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { FacebookIcon, InstagramIcon, WhatsAppIcon, LinkedInIcon } from "@/components/ui/Icons";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { useLanguage } from "@/context/LanguageContext";

export function Footer() {
  const { content, locale } = useLanguage();
  const { brand, footer } = content;
  const isAr = locale === "ar";
  const homeHref = isAr ? "/" : "/en";
  const servicesHref = isAr ? "/services" : "/en/services";
  const portfolioHref = isAr ? "/portfolio" : "/en/portfolio";
  const pricingHref = isAr ? "/pricing" : "/en/pricing";
  const aboutHref = isAr ? "/about" : "/en/about";
  const blogHref = isAr ? "/blog" : "/en/blog";

  const whatsAppUrl = buildWhatsAppUrl(
    isAr
      ? "السلام عليكم، بتواصل معكم من خلال موقع Daly Dev."
      : "Hello, I am contacting you through the Daly Dev website."
  );

  return (
    <footer className="bg-surface-2 border-t border-border pt-16 pb-12 transition-colors">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* 4-Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-border">
          {/* Column 1: Brand & Blurb (span 5) */}
          <div className="lg:col-span-5 space-y-4">
            <Link href={homeHref} className="inline-block focus-visible:ring-2 focus-visible:ring-brand rounded-lg">
              <BrandLogo size="footer" />
            </Link>
            <p className="text-sm text-secondary max-w-sm leading-relaxed">
              {footer.description}
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-2 pt-2">
              {brand.facebookUrl && (
                <a
                  href={brand.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-surface border border-border flex items-center justify-center text-secondary hover:text-brand hover:border-brand transition-colors"
                  aria-label="Facebook"
                >
                  <FacebookIcon className="w-4 h-4" />
                </a>
              )}
              {brand.instagramUrl && (
                <a
                  href={brand.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-surface border border-border flex items-center justify-center text-secondary hover:text-brand hover:border-brand transition-colors"
                  aria-label="Instagram"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
              )}
              {brand.linkedinUrl && (
                <a
                  href={brand.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-surface border border-border flex items-center justify-center text-secondary hover:text-brand hover:border-brand transition-colors"
                  aria-label="LinkedIn"
                >
                  <LinkedInIcon className="w-4 h-4" />
                </a>
              )}
              <WhatsAppLink
                href={whatsAppUrl}
                source="footer"
                className="w-8 h-8 rounded-lg bg-surface border border-border flex items-center justify-center text-secondary hover:text-whatsapp hover:border-whatsapp transition-colors"
                aria-label="WhatsApp"
              >
                <WhatsAppIcon className="w-4 h-4 fill-current" />
              </WhatsAppLink>
            </div>
          </div>

          {/* Column 2: Services Links (span 2) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-main font-mono">
              {isAr ? "الخدمات" : "Services"}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href={`${servicesHref}#ecommerce`} className="text-secondary hover:text-brand transition-colors">
                  {isAr ? "متاجر إلكترونية" : "E-Commerce"}
                </Link>
              </li>
              <li>
                <Link href={`${servicesHref}#corporate`} className="text-secondary hover:text-brand transition-colors">
                  {isAr ? "مواقع شركات" : "Corporate Sites"}
                </Link>
              </li>
              <li>
                <Link href={`${servicesHref}#landing-pages`} className="text-secondary hover:text-brand transition-colors">
                  {isAr ? "صفحات هبوط" : "Landing Pages"}
                </Link>
              </li>
              <li>
                <Link href={`${servicesHref}#shopify`} className="text-secondary hover:text-brand transition-colors">
                  {isAr ? "تطوير Shopify" : "Shopify Dev"}
                </Link>
              </li>
              <li>
                <Link href={isAr ? "/systems" : "/en/systems"} className="text-secondary hover:text-brand transition-colors">
                  {isAr ? "منظومات أعمال وسوفتوير" : "Web ERP & Systems"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Company Links (span 2) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-main font-mono">
              {isAr ? "الشركة" : "Company"}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href={aboutHref} className="text-secondary hover:text-brand transition-colors">
                  {isAr ? "عن الاستوديو" : "About Us"}
                </Link>
              </li>
              <li>
                <Link href={portfolioHref} className="text-secondary hover:text-brand transition-colors">
                  {isAr ? "أعمالنا" : "Portfolio"}
                </Link>
              </li>
              <li>
                <Link href={pricingHref} className="text-secondary hover:text-brand transition-colors">
                  {isAr ? "الأسعار والباقات" : "Pricing"}
                </Link>
              </li>
              <li>
                <Link href={blogHref} className="text-secondary hover:text-brand transition-colors flex items-center gap-1.5">
                  <span>{isAr ? "المدونة" : "Blog"}</span>
                  <span className="text-[10px] text-muted font-mono">(new)</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Details (span 3) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-main font-mono">
              {footer.contactTitle}
            </h4>
            <div className="space-y-2.5 text-sm">
              <a
                href={`tel:${brand.phoneRaw}`}
                className="flex items-center gap-2 text-secondary hover:text-brand transition-colors font-mono text-xs sm:text-sm"
                dir="ltr"
              >
                <Phone className="w-3.5 h-3.5 text-muted shrink-0" />
                <span>{brand.phoneFormatted}</span>
              </a>

              <WhatsAppLink
                href={whatsAppUrl}
                source="footer"
                className="flex items-center gap-2 text-secondary hover:text-whatsapp transition-colors text-xs sm:text-sm"
              >
                <WhatsAppIcon className="w-3.5 h-3.5 fill-current text-whatsapp shrink-0" />
                <span>{footer.chatText}</span>
              </WhatsAppLink>

              <div className="flex items-center gap-2 text-xs text-muted pt-1">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                <span>{footer.location}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Credits Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted">
          <p>{footer.copyright}</p>
          <p className="text-center sm:text-end">
            {footer.bottomTagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
