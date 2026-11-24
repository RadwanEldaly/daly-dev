"use client";

import { Check } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { FadeIn } from "@/components/ui/FadeIn";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { PackageTier } from "@/content/site";
import { Faq } from "@/components/sections/Faq";
import { renderBidiText } from "@/lib/format-bidi";
import { cn } from "@/lib/utils";

export function PricingView() {
  const { content, locale } = useLanguage();
  const { pricingPage, packages } = content;
  const isAr = locale === "ar";

  return (
    <div className="py-6 bg-bg text-main">
      {/* Guarantee Strip */}
      {pricingPage.guarantees && (
        <FadeIn className="mb-10 sm:mb-14">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 p-4 sm:p-5 rounded-xl bg-surface border border-border shadow-xs">
            {pricingPage.guarantees.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center justify-center sm:justify-start gap-2.5 text-xs sm:text-sm font-semibold text-main"
              >
                <span>{item}</span>
              </div>
            ))}
          </div>
        </FadeIn>
      )}

      {/* Packages 3-Tier Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch mb-14 sm:mb-20">
        {pricingPage.tiers.map((tier: PackageTier, index: number) => {
          const isHighlighted = tier.isPopular;
          const cardWhatsAppUrl = buildWhatsAppUrl(tier.whatsappMessage);
          const badgeLabel = tier.popularBadge || pricingPage.popularBadge;

          return (
            <FadeIn key={tier.id} delay={0.06 * (index + 1)}>
              <div
                className={cn(
                  "card-classic p-6 sm:p-8 flex flex-col justify-between h-full bg-surface relative",
                  isHighlighted && "border-2 border-brand shadow-md md:col-span-2 lg:col-span-1"
                )}
              >
                {/* Popular Label */}
                {isHighlighted && (
                  <div className="text-xs font-medium text-brand mb-2">
                    {badgeLabel}
                  </div>
                )}

                <div>
                  {/* Header */}
                  <div className="pb-5 mb-5 border-b border-border">
                    <span className="text-xs text-brand font-mono font-bold block mb-1">
                      0{index + 1}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-bold text-main mb-2">
                      {tier.name}
                    </h2>
                    <p className="text-xs sm:text-sm text-secondary leading-relaxed min-h-[40px]">
                      {tier.tagline}
                    </p>
                  </div>

                  {/* Features List */}
                  <div className="space-y-3 mb-8">
                    <span className="text-xs font-semibold uppercase tracking-wider text-muted block font-mono">
                      {packages.packageIncludesLabel}
                    </span>
                    <ul className="space-y-3">
                      {tier.features.map((feature, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-secondary"
                        >
                          <Check className="w-4 h-4 text-whatsapp shrink-0 mt-0.5" />
                          <span>{renderBidiText(feature)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* WhatsApp CTA Action */}
                <div className="pt-5 border-t border-border">
                  <WhatsAppLink
                    href={cardWhatsAppUrl}
                    source="pricing_page"
                    plan={tier.id}
                    className="w-full btn-whatsapp"
                  >
                    <WhatsAppIcon className="w-4 h-4 fill-current shrink-0 text-white" />
                    <span>{tier.ctaText}</span>
                  </WhatsAppLink>
                </div>
              </div>
            </FadeIn>
          );
        })}
      </div>

      {/* Embedded FAQ */}
      <Faq />
    </div>
  );
}
