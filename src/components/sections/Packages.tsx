"use client";

import Link from "next/link";
import { ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { RevealText } from "@/components/motion/RevealText";
import { StaggerGrid, StaggerItem } from "@/components/motion/Reveal";
import { useLanguage } from "@/context/LanguageContext";
import { landingCopy } from "@/content/landing";
import { PricingCard } from "@/components/ui/PricingCard";
import type { PackageTier } from "@/content/site";

export function Packages() {
  const { content, locale } = useLanguage();
  const copy = landingCopy[locale].packages;
  const isAr = locale === "ar";
  const Arrow = isAr ? ArrowUpLeft : ArrowUpRight;
  const pricingHref = isAr ? "/pricing" : "/en/pricing";

  return (
    <section id="packages" className="py-20 lg:py-28 bg-surface-2 transition-colors">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Centered Header matching Finlytix & Services */}
        <div className="text-center max-w-2xl mx-auto mb-14 lg:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-border bg-surface text-xs font-medium text-secondary mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-whatsapp" />
            <span>{isAr ? "الأسعار والباقات" : "Pricing"}</span>
          </div>

          <RevealText
            as="h2"
            text={copy.title}
            className="text-[clamp(1.85rem,3.4vw,2.85rem)] font-semibold text-main leading-tight mb-3"
          />

          <p className="text-sm sm:text-base text-secondary leading-relaxed">
            {isAr
              ? "باقات واضحة ومحددة تناسب مختلف أحجام الأنشطة التجارية والمشروعات."
              : "Transparent, scoped packages designed for growing businesses and startups."}
          </p>
        </div>

        {/* 1 Column < 1024px (max 560px centered), 3 Columns >= 1024px (items-center so center card stands taller) */}
        <StaggerGrid className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-7 max-w-[560px] lg:max-w-none mx-auto items-center">
          {copy.items.map((item, idx) => {
            const source = content.packages.items.find((t) => t.id === item.id);
            const tierData: PackageTier = {
              id: item.id,
              name: item.name,
              tagline: item.line,
              features: item.features,
              ctaText: copy.cta,
              whatsappMessage:
                source?.whatsappMessage ||
                (isAr
                  ? `السلام عليكم، حابب أستفسر عن باقة ${item.name} من Daly Dev.`
                  : `Hello, I'd like to ask about the ${item.name} package from Daly Dev.`),
              isPopular: source?.isPopular ?? item.id === "business-pro",
              popularBadge: source?.popularBadge,
              price: source?.price,
              priceLabel: source?.priceLabel,
              timeline: source?.timeline,
            };

            return (
              <StaggerItem key={item.id} className="w-full">
                <PricingCard
                  tier={tierData}
                  index={idx}
                  source="pricing_card"
                  ctaLabel={copy.cta}
                  popularBadgeLabel={copy.popular}
                  includesLabel={
                    content.packages.packageIncludesLabel ||
                    (isAr ? "الباقة تشمل:" : "Includes:")
                  }
                  isAr={isAr}
                />
              </StaggerItem>
            );
          })}
        </StaggerGrid>

        {/* Note and Comparison Link */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-muted">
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
