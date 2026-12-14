"use client";

import { useLanguage } from "@/context/LanguageContext";
import { FadeIn } from "@/components/ui/FadeIn";
import { SHARED_PACKAGES } from "@/content/pricing";
import { PricingCard } from "@/components/ui/PricingCard";
import { Faq } from "@/components/sections/Faq";
import { renderBidiText } from "@/lib/format-bidi";

export function PricingView() {
  const { content, locale } = useLanguage();
  const { pricingPage } = content;
  const sharedPackages = SHARED_PACKAGES[locale];
  const isAr = locale === "ar";

  return (
    <div className="py-6 bg-bg text-main">
      {/* Guarantee Strip */}
      {pricingPage.guarantees && (
        <FadeIn className="mb-10 sm:mb-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 p-4 sm:p-5 rounded-xl bg-surface border border-border">
            {pricingPage.guarantees.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center justify-center sm:justify-start gap-2.5 text-sm font-semibold text-main"
              >
                <span>{item}</span>
              </div>
            ))}
          </div>
        </FadeIn>
      )}

      {/* 3-Column Subgrid on Desktop >= 1024px; Stacked on Mobile with Business First */}
      <div className="grid grid-cols-1 lg:grid-cols-3 lg:grid-rows-[auto_auto_auto_auto_1fr_auto_auto] gap-6 lg:gap-8 items-stretch mb-8">
        {sharedPackages.items.map((tier, index) => (
          <PricingCard
            key={tier.id}
            tier={tier}
            index={index}
            source="pricing_page"
            sectionTheme="light"
            ctaLabel={tier.ctaText}
            popularBadgeLabel={tier.popularBadge || sharedPackages.popularBadge}
            isAr={isAr}
          />
        ))}
      </div>

      <p className="text-center text-xs sm:text-sm text-muted mb-3">
        {renderBidiText(sharedPackages.deliveryNote)}
      </p>

      <p className="text-center text-xs sm:text-sm text-secondary mb-14 sm:mb-20">
        {renderBidiText(sharedPackages.domainNote)}
      </p>

      {/* Embedded FAQ */}
      <Faq />
    </div>
  );
}
