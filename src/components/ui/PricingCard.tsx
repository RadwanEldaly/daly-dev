"use client";

import { Check } from "lucide-react";
import { PackageTier } from "@/content/site";
import { PRICE_RANGES } from "@/content/pricing";
import { ArrowButton } from "@/components/ui/ArrowButton";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { renderBidiText } from "@/lib/format-bidi";
import { cn } from "@/lib/utils";

interface PricingCardProps {
  tier: PackageTier;
  index: number;
  source: "pricing_card" | "pricing_page";
  sectionTheme?: "dark" | "light";
  ctaLabel?: string;
  popularBadgeLabel?: string;
  isAr?: boolean;
}

export function PricingCard({
  tier,
  source,
  sectionTheme = "light",
  ctaLabel,
  popularBadgeLabel,
  isAr = true,
}: PricingCardProps) {
  const isFeatured = Boolean(tier.isPopular);
  const featuredIsWhite = isFeatured && sectionTheme === "dark";
  const featuredIsDark = isFeatured && sectionTheme === "light";

  const whatsappUrl = buildWhatsAppUrl(tier.whatsappMessage);
  const priceConfig = PRICE_RANGES[tier.id as keyof typeof PRICE_RANGES];

  const pricePrefix = priceConfig
    ? isAr
      ? priceConfig.prefixAr
      : priceConfig.prefixEn
    : "";
  const priceNumber = priceConfig ? priceConfig.amountFormatted : tier.priceLabel || tier.price || "";
  const priceCurrency = priceConfig
    ? isAr
      ? priceConfig.currencyAr
      : priceConfig.currencyEn
    : "";

  const headingId = `pricing-card-${tier.id}`;
  const badgeText =
    tier.popularBadge ||
    popularBadgeLabel ||
    (isAr ? "الأكثر طلباً" : "Most Popular");

  const surfaceClasses = featuredIsDark
    ? "bg-black text-white border-white/20 hover:border-white/40"
    : featuredIsWhite
      ? "bg-white text-neutral-950 border-black/15 hover:border-black/35"
      : "bg-surface text-main border-border hover:border-border-strong";

  const mutedTextClass = featuredIsDark
    ? "text-neutral-400"
    : featuredIsWhite
      ? "text-neutral-600"
      : "text-muted";

  const secondaryTextClass = featuredIsDark
    ? "text-neutral-300"
    : featuredIsWhite
      ? "text-neutral-600"
      : "text-secondary";

  const primaryTextClass = featuredIsDark
    ? "text-white"
    : featuredIsWhite
      ? "text-neutral-950"
      : "text-main";

  return (
    <article
      aria-labelledby={headingId}
      className={cn(
        "relative rounded-[var(--radius-card)] p-6 sm:p-7 border grid grid-cols-1 lg:grid-rows-subgrid lg:row-span-7 gap-y-4 transition-all duration-300 ease-out motion-reduce:transition-none hover:-translate-y-1 motion-reduce:hover:translate-y-0",
        isFeatured && "order-first lg:order-none lg:z-10 lg:scale-[1.03]",
        surfaceClasses
      )}
    >
      {/* 1. Plan Name + Most Popular Pill Badge */}
      <div className="flex items-center justify-between gap-3">
        <h3 id={headingId} className={cn("text-base font-medium leading-snug", primaryTextClass)}>
          {renderBidiText(tier.name)}
        </h3>

        {isFeatured && (
          <span
            className={cn(
              "inline-flex items-center rounded-full px-3 py-1 text-[11px] font-semibold shrink-0",
              featuredIsDark ? "bg-white text-[#090D10]" : "bg-[#090D10] text-white"
            )}
          >
            {renderBidiText(badgeText)}
          </span>
        )}
      </div>

      {/* 2. Short One-Line Tagline */}
      <p className={cn("text-sm leading-snug", secondaryTextClass)}>
        {renderBidiText(tier.tagline)}
      </p>

      {/* 3. Hero Price */}
      <div className="pt-1 pb-1 flex items-baseline gap-2 flex-wrap">
        {pricePrefix && (
          <span className={cn("text-xs font-medium", secondaryTextClass)}>
            {pricePrefix}
          </span>
        )}
        <span
          dir="ltr"
          className={cn(
            "font-latin text-5xl sm:text-[56px] leading-none font-bold tracking-tight tabular-nums",
            primaryTextClass
          )}
        >
          {priceNumber}
        </span>
        {priceCurrency && (
          <span className={cn("text-sm font-medium", secondaryTextClass)}>
            {priceCurrency}
          </span>
        )}
      </div>

      {/* 4. Thin Divider */}
      <div
        aria-hidden="true"
        className={cn(
          "h-px w-full self-center",
          featuredIsDark ? "bg-white/15" : featuredIsWhite ? "bg-neutral-200" : "bg-border"
        )}
      />

      {/* 5. Exactly 3 Tight Single-Line Checklist Items */}
      <ul className="space-y-2.5 self-start">
        {tier.features.slice(0, 3).map((feature, idx) => (
          <li
            key={idx}
            className={cn(
              "flex items-center gap-2 text-sm leading-snug lg:whitespace-nowrap",
              featuredIsDark
                ? "text-neutral-100"
                : featuredIsWhite
                  ? "text-neutral-800"
                  : "text-secondary"
            )}
          >
            <Check
              className={cn("h-4 w-4 shrink-0 stroke-[2]", primaryTextClass)}
              aria-hidden="true"
            />
            <span>{renderBidiText(feature)}</span>
          </li>
        ))}
      </ul>

      {/* 6. One Muted Not-Included Line */}
      <p className={cn("text-xs leading-relaxed self-end", mutedTextClass)}>
        {tier.notIncluded ? renderBidiText(tier.notIncluded) : null}
      </p>

      {/* 7. CTA ArrowButton Pinned to Bottom */}
      <div className="pt-1 self-end">
        <ArrowButton
          variant="whatsapp"
          size="md"
          fullWidth
          href={whatsappUrl}
          whatsAppSource={source}
          whatsAppPlan={tier.id}
          aria-label={
            isAr
              ? `طلب ${tier.name} عبر واتساب (يفتح في نافذة جديدة)`
              : `Ask about ${tier.name} on WhatsApp (opens in a new tab)`
          }
        >
          {ctaLabel || tier.ctaText}
        </ArrowButton>
      </div>
    </article>
  );
}
