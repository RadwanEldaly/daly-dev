"use client";

import { RevealText } from "@/components/motion/RevealText";
import { ArrowButton } from "@/components/ui/ArrowButton";
import { useLanguage } from "@/context/LanguageContext";
import { landingCopy } from "@/content/landing";
import { SHARED_PACKAGES } from "@/content/pricing";
import { PricingCard } from "@/components/ui/PricingCard";
import { renderBidiText } from "@/lib/format-bidi";

export function Packages() {
  const { locale } = useLanguage();
  const copy = landingCopy[locale].packages;
  const sharedPackages = SHARED_PACKAGES[locale];
  const isAr = locale === "ar";
  const pricingHref = isAr ? "/pricing" : "/en/pricing";

  return (
    <section id="packages" className="section-pad bg-bg text-main transition-colors">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14 lg:mb-16">
          <div>
            <RevealText
              as="h2"
              text={copy.title}
              className="text-[clamp(2rem,4.5vw,3.5rem)] font-bold text-main leading-[1.1] tracking-tight mb-3"
            />
            <p className="text-sm sm:text-base text-secondary max-w-xl leading-relaxed">
              {isAr
                ? "باقات واضحة ومحددة تناسب مختلف أحجام الأنشطة التجارية والمشروعات."
                : "Clear, scoped packages designed for growing businesses and startups."}
            </p>
          </div>

          <ArrowButton
            variant="secondary"
            size="md"
            href={pricingHref}
            className="shrink-0 hidden sm:inline-flex"
          >
            {copy.more}
          </ArrowButton>
        </div>

        {/* 3-Column Subgrid on Desktop >= 1024px; Stacked on Mobile with Business First */}
        <div className="grid grid-cols-1 lg:grid-cols-3 lg:grid-rows-[auto_auto_auto_auto_1fr_auto_auto] gap-6 lg:gap-7 items-stretch">
          {sharedPackages.items.map((tier, idx) => (
            <PricingCard
              key={tier.id}
              tier={tier}
              index={idx}
              source="pricing_card"
              sectionTheme="light"
              ctaLabel={tier.ctaText}
              popularBadgeLabel={tier.popularBadge || sharedPackages.popularBadge}
              isAr={isAr}
            />
          ))}
        </div>

        {/* Single Centered Delivery Scope Line Under All Three Cards */}
        <p className="mt-8 sm:mt-10 text-center text-xs sm:text-sm text-muted">
          {renderBidiText(sharedPackages.deliveryNote)}
        </p>

        <div className="mt-6 flex justify-center sm:hidden">
          <ArrowButton variant="secondary" size="md" href={pricingHref}>
            {copy.more}
          </ArrowButton>
        </div>
      </div>
    </section>
  );
}
