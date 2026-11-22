"use client";

import Link from "next/link";
import { Phone, ExternalLink } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { FacebookIcon, InstagramIcon, WhatsAppIcon, LinkedInIcon } from "@/components/ui/Icons";
import { SpeedAuditCta } from "@/components/ui/SpeedAuditCta";
import { useLanguage } from "@/context/LanguageContext";

export function Footer() {
  const { content, locale } = useLanguage();
  const { brand, navigation, footer } = content;
  const isAr = locale === "ar";
  const homeHref = isAr ? "/" : "/en";
  const blogHref = isAr ? "/blog" : "/en/blog";
  const whatsAppUrl = buildWhatsAppUrl(
    isAr
      ? "السلام عليكم، بتواصل معكم من خلال موقع Daly Dev."
      : "Hello, I am contacting you through the Daly Dev website."
  );

  return (
    <footer className="bg-bg pt-12 sm:pt-16 pb-10 border-t border-subtle transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Free Speed Audit Lead Magnet in Footer */}
        <div className="mb-12 sm:mb-16">
          <SpeedAuditCta />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-10 sm:pb-12 border-b border-subtle">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <Link href={homeHref} className="inline-block focus-visible:rounded-md">
              <BrandLogo size="footer" />
            </Link>
            <p className="text-sm text-secondary max-w-sm leading-relaxed">
              {footer.description}
            </p>

            {/* Social & Proof Links: Render only if URL is set (no dead links) */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {brand.facebookUrl && (
                <a
                  href={brand.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-surface border border-subtle flex items-center justify-center text-secondary hover:text-brand hover:border-brand-border transition-colors"
                  aria-label="Facebook"
                >
                  <FacebookIcon className="w-3.5 h-3.5" />
                </a>
              )}
              {brand.instagramUrl && (
                <a
                  href={brand.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-surface border border-subtle flex items-center justify-center text-secondary hover:text-brand hover:border-brand-border transition-colors"
                  aria-label="Instagram"
                >
                  <InstagramIcon className="w-3.5 h-3.5" />
                </a>
              )}
              {brand.linkedinUrl && (
                <a
                  href={brand.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-surface border border-subtle flex items-center justify-center text-secondary hover:text-brand hover:border-brand-border transition-colors"
                  aria-label="LinkedIn"
                >
                  <LinkedInIcon className="w-3.5 h-3.5" />
                </a>
              )}
              {brand.googleBusinessUrl && (
                <a
                  href={brand.googleBusinessUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-surface border border-subtle flex items-center justify-center text-secondary hover:text-brand hover:border-brand-border transition-colors"
                  aria-label="Google Business Profile"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              {brand.behanceUrl && (
                <a
                  href={brand.behanceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-surface border border-subtle flex items-center justify-center text-secondary hover:text-brand hover:border-brand-border transition-colors"
                  aria-label="Behance"
                >
                  <span className="text-[11px] font-bold font-latin">Bē</span>
                </a>
              )}
              {brand.upworkUrl && (
                <a
                  href={brand.upworkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-surface border border-subtle flex items-center justify-center text-secondary hover:text-brand hover:border-brand-border transition-colors"
                  aria-label="Upwork"
                >
                  <span className="text-[11px] font-bold font-latin">Up</span>
                </a>
              )}
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-surface border border-subtle flex items-center justify-center text-secondary hover:text-brand hover:border-brand-border transition-colors"
                aria-label="WhatsApp"
              >
                <WhatsAppIcon className="w-3.5 h-3.5 fill-current" />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted font-mono">
              {footer.quickLinksTitle}
            </h4>
            <ul className="space-y-2.5 text-sm">
              {navigation.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-secondary hover:text-brand transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              {/* Blog Link (Footer only) */}
              <li>
                <Link
                  href={blogHref}
                  className="text-secondary hover:text-brand transition-colors flex items-center gap-1.5"
                >
                  <span>{isAr ? "المدونة التقنية" : "Tech Blog"}</span>
                  <span className="text-[10px] px-1.5 py-0.2 rounded bg-brand-soft text-brand font-mono">
                    new
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted font-mono">
              {footer.contactTitle}
            </h4>
            <div className="space-y-2 text-sm">
              <a
                href={`tel:${brand.phoneRaw}`}
                className="flex items-center gap-2 text-secondary hover:text-brand transition-colors font-mono text-xs sm:text-sm"
                dir="ltr"
              >
                <Phone className="w-3.5 h-3.5 text-muted" />
                <span>{brand.phoneFormatted}</span>
              </a>
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-secondary hover:text-brand transition-colors text-xs sm:text-sm"
              >
                <WhatsAppIcon className="w-3.5 h-3.5 fill-current text-brand" />
                <span>{footer.chatText}</span>
              </a>
            </div>
            <div className="pt-2 text-xs text-muted">
              {footer.location}
            </div>
          </div>
        </div>

        {/* Bottom Credits Strip */}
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
