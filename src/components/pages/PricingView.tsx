"use client";

import { useLanguage } from "@/context/LanguageContext";
import { KeyRound, PackageCheck } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { PackageTier } from "@/content/site";
import { PricingCard } from "@/components/ui/PricingCard";
import { Faq } from "@/components/sections/Faq";

export function PricingView() {
  const { content, locale } = useLanguage();
  const { pricingPage, packages } = content;
  const isAr = locale === "ar";

  return (
    <div className="py-6 bg-bg text-main">
      {/* Guarantee Strip */}
      {pricingPage.guarantees && (
        <FadeIn className="mb-10 sm:mb-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {pricingPage.guarantees.map((item, idx) => {
              const GuaranteeIcon = idx === 0 ? KeyRound : PackageCheck;
              return (
                <div key={idx} className="pricing-guarantee-card">
                  <span className="pricing-guarantee-card__icon"><GuaranteeIcon className="h-5 w-5" strokeWidth={1.7} /></span>
                  <span className="pricing-guarantee-card__text">{item}</span>
                  <span className="pricing-guarantee-card__index">0{idx + 1}</span>
                </div>
              );
            })}
          </div>
        </FadeIn>
      )}

      {/* Packages 3-Tier Grid: 1 col < 1024px (max 560px), 3 cols >= 1024px (equal height) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 max-w-[560px] lg:max-w-none mx-auto items-stretch mb-14 sm:mb-20">
        {pricingPage.tiers.map((tier: PackageTier, index: number) => {
          return (
            <FadeIn key={tier.id} delay={0.06 * index} className="w-full h-full">
              <PricingCard
                tier={tier}
                index={index}
                source="pricing_page"
                sectionTheme="light"
                ctaLabel={tier.ctaText}
                popularBadgeLabel={tier.popularBadge || pricingPage.popularBadge}
                includesLabel={packages.packageIncludesLabel || (isAr ? "الباقة تشمل:" : "Includes:")}
                isAr={isAr}
              />
            </FadeIn>
          );
        })}
      </div>

      {/* Embedded FAQ */}
      <Faq />
    </div>
  );
}
