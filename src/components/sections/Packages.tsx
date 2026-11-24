"use client";

import Link from "next/link";
import { Check, ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { FadeIn } from "@/components/ui/FadeIn";
import { RevealText } from "@/components/motion/RevealText";
import { StaggerGrid, StaggerItem } from "@/components/motion/Reveal";
import { renderBidiText } from "@/lib/format-bidi";
import { useLanguage } from "@/context/LanguageContext";
import { landingCopy } from "@/content/landing";
import { cn } from "@/lib/utils";

export function Packages() {
  const { content, locale } = useLanguage();
  const copy = landingCopy[locale].packages;
  const isAr = locale === "ar";
  const Arrow = isAr ? ArrowUpLeft : ArrowUpRight;
  const pricingHref = isAr ? "/pricing" : "/en/pricing";

  return (
    <section id="packages" className="py-20 lg:py-28 bg-surface-2 transition-colors">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Head */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-14 lg:mb-16">
          <div>
            <p className="text-xs text-muted font-medium uppercase tracking-wider mb-2">
              {isAr ? "الأسعار والباقات" : "Pricing & Scope"}
            </p>
            <RevealText
              as="h2"
              text={copy.title}
              className="text-[clamp(1.75rem,3vw,2.75rem)] font-semibold text-main leading-tight mb-2"
            />
            <p className="text-base text-secondary">
              {isAr
                ? "باقات واضحة ومحددة تناسب مختلف أحجام الأنشطة التجارية والمشروعات."
                : "Transparent, scoped packages designed for growing businesses and startups."}
            </p>
          </div>

          <Link href={pricingHref} className="btn-secondary shrink-0 hidden sm:inline-flex">
            <span>{copy.more}</span>
            <Arrow className="w-4 h-4 shrink-0" />
          </Link>
        </div>

        {/* 3 Columns (Desktop grid / Mobile horizontal snap row) */}
        <StaggerGrid className="flex md:grid md:grid-cols-3 gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory -mx-4 px-4 sm:mx-0 sm:px-0 pb-4 md:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {copy.items.map((tier) => {
            const source = content.packages.items.find((t) => t.id === tier.id);
            const popular = Boolean(source?.isPopular);

            return (
              <StaggerItem
                key={tier.id}
                className="w-[82vw] sm:w-[70vw] md:w-auto shrink-0 snap-center h-full"
              >
                <div
                  className={cn(
                    "card-classic p-6 sm:p-8 flex flex-col justify-between h-full bg-surface rounded-[24px]",
                    popular && "border-border-strong ring-1 ring-border-strong"
                  )}
                >
                  <div>
                    {/* Popular text label (plain small text line, NO box/badge!) */}
                    {popular && (
                      <span className="text-xs text-muted font-medium block mb-1">
                        {copy.popular}
                      </span>
                    )}

                    <h3 className="text-xl sm:text-2xl font-semibold text-main mb-1">
                      {tier.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-secondary mb-6 leading-relaxed">
                      {tier.line}
                    </p>

                    <div className="pt-4 border-t border-border mb-8">
                      <ul className="space-y-3">
                        {tier.features.map((f) => (
                          <li key={f} className="flex items-center gap-2.5 text-xs sm:text-sm text-secondary">
                            <Check className="w-4 h-4 text-neutral-400 dark:text-neutral-500 shrink-0 stroke-[2]" />
                            <span>{renderBidiText(f)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div>
                    <WhatsAppLink
                      href={buildWhatsAppUrl(source?.whatsappMessage ?? "")}
                      source="pricing_card"
                      plan={tier.id}
                      className="btn-whatsapp w-full"
                    >
                      <WhatsAppIcon className="w-4 h-4 fill-current shrink-0 text-white" />
                      <span>{copy.cta}</span>
                    </WhatsAppLink>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGrid>

        {/* Note and Link */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-muted">
          <p>{copy.note}</p>
          <Link href={pricingHref} className="btn-secondary w-full sm:w-auto">
            <span>{copy.more}</span>
            <Arrow className="w-4 h-4 shrink-0" />
          </Link>
        </div>
      </div>
    </section>
  );
}
