"use client";

import { Clock, Check } from "lucide-react";
import { PackageTier } from "@/content/site";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { renderBidiText } from "@/lib/format-bidi";
import { cn } from "@/lib/utils";

interface PricingCardProps {
  tier: PackageTier;
  index: number;
  source: "pricing_card" | "pricing_page";
  ctaLabel?: string;
  popularBadgeLabel?: string;
  includesLabel?: string;
  isAr?: boolean;
}

export function PricingCard({
  tier,
  index,
  source,
  ctaLabel,
  popularBadgeLabel,
  includesLabel = "Includes",
  isAr = true,
}: PricingCardProps) {
  const isFeatured = Boolean(tier.isPopular);
  const cardIndex = String(index + 1).padStart(2, "0");
  const whatsappUrl = buildWhatsAppUrl(tier.whatsappMessage);

  // Split name and parenthesised Latin tag if present (e.g. "متجر إلكتروني متكامل (E-Commerce Store)")
  let displayName = tier.name;
  let latinTag: string | null = null;
  const match = tier.name.match(/^(.*?)\s*\((.*?)\)$/);
  if (match) {
    displayName = match[1].trim();
    latinTag = match[2].trim();
  }

  const headingId = `pricing-card-${tier.id}`;

  return (
    <article
      aria-labelledby={headingId}
      className={cn(
        "rounded-[24px] p-6 sm:p-8 flex flex-col justify-between h-full transition-colors relative border",
        isFeatured
          ? [
              // Featured inverted card:
              // Dark mode: #FFFFFF bg, #0A0A0A text, #52525B secondary
              // Light mode: #0A0A0A bg, #FAFAFA text, #A1A1AA secondary
              "bg-white text-neutral-950 [.light_&]:bg-neutral-950 [.light_&]:text-white",
              "border-transparent shadow-lg",
              "focus-within:ring-2 focus-within:ring-whatsapp",
            ]
          : [
              // Standard card: --surface + 1px --border (hover: --border-strong, NO translateY)
              "bg-surface border-border hover:border-border-strong text-main",
            ]
      )}
    >
      <div>
        {/* Eyebrow: index 01 mono 12px muted; featured: text label Most requested */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <span
            className={cn(
              "font-mono text-xs font-semibold uppercase tracking-wider",
              isFeatured ? "text-neutral-500 [.light_&]:text-neutral-400" : "text-muted"
            )}
          >
            {cardIndex}
          </span>
          {isFeatured && (
            <span
              className={cn(
                "text-xs font-bold px-2.5 py-0.5 rounded-full border",
                "bg-neutral-100 text-neutral-900 border-neutral-300 [.light_&]:bg-neutral-900 [.light_&]:text-neutral-100 [.light_&]:border-neutral-700"
              )}
            >
              {tier.popularBadge || popularBadgeLabel || (isAr ? "الأكثر طلباً" : "Most Requested")}
            </span>
          )}
        </div>

        {/* Name: Arabic 24/32, weight 600, with Latin tag on its own line */}
        <div className="mb-2">
          <h3
            id={headingId}
            className={cn(
              "text-2xl sm:text-[24px] leading-8 font-semibold",
              isFeatured ? "text-neutral-950 [.light_&]:text-white" : "text-main"
            )}
          >
            {displayName}
          </h3>
          {latinTag && (
            <span
              className={cn(
                "block font-mono text-xs mt-0.5",
                isFeatured ? "text-neutral-500 [.light_&]:text-neutral-400" : "text-muted"
              )}
            >
              {latinTag}
            </span>
          )}
        </div>

        {/* Audience / Tagline: 15/26, secondary */}
        <p
          className={cn(
            "text-[15px] leading-[26px] mb-5 min-h-[52px]",
            isFeatured ? "text-neutral-600 [.light_&]:text-neutral-300" : "text-secondary"
          )}
        >
          {tier.tagline}
        </p>

        {/* Price block: 32/40, weight 600, tabular numerals + delivery time */}
        {(tier.priceLabel || tier.price || tier.timeline) && (
          <div className="mb-5 space-y-1">
            {(tier.priceLabel || tier.price) && (
              <div className="flex items-baseline gap-1 font-latin">
                <span
                  className={cn(
                    "text-[32px] leading-10 font-semibold tabular-nums",
                    isFeatured ? "text-neutral-950 [.light_&]:text-white" : "text-main"
                  )}
                >
                  {tier.priceLabel || tier.price}
                </span>
              </div>
            )}
            {tier.timeline && (
              <div
                className={cn(
                  "flex items-center gap-1.5 text-xs font-medium",
                  isFeatured ? "text-neutral-500 [.light_&]:text-neutral-400" : "text-muted"
                )}
              >
                <Clock className="w-3.5 h-3.5 shrink-0" />
                <span>{tier.timeline}</span>
              </div>
            )}
          </div>
        )}

        {/* Hairline */}
        <div
          className={cn(
            "pt-5 border-t mb-5",
            isFeatured ? "border-neutral-200 [.light_&]:border-neutral-800" : "border-border"
          )}
        >
          {/* Includes label: 12px mono uppercase */}
          <span
            className={cn(
              "text-xs font-mono uppercase tracking-wider block mb-3.5",
              isFeatured ? "text-neutral-500 [.light_&]:text-neutral-400" : "text-muted"
            )}
          >
            {includesLabel}
          </span>

          {/* Features list: 14-15px, 12px gap, 16px check icon in secondary */}
          <ul className="space-y-3">
            {tier.features.map((feature, idx) => (
              <li
                key={idx}
                className={cn(
                  "flex items-start gap-2.5 text-[14px] sm:text-[15px] leading-normal",
                  isFeatured ? "text-neutral-700 [.light_&]:text-neutral-200" : "text-secondary"
                )}
              >
                <Check
                  className={cn(
                    "w-4 h-4 shrink-0 mt-0.5",
                    isFeatured ? "text-neutral-600 [.light_&]:text-neutral-300" : "text-secondary"
                  )}
                />
                <span>{renderBidiText(feature)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* CTA pinned to bottom (mt-auto) */}
      <div className="pt-6 mt-auto">
        <WhatsAppLink
          href={whatsappUrl}
          source={source}
          plan={tier.id}
          aria-label={
            isAr
              ? `طلب باقة ${displayName} عبر واتساب (يفتح في نافذة جديدة)`
              : `Order ${displayName} plan on WhatsApp (opens in a new tab)`
          }
          className={cn(
            "w-full h-12 px-5 rounded-xl font-semibold text-[15px] inline-flex items-center justify-center gap-2.5 text-center leading-snug transition-colors active:translate-y-[1px]",
            isFeatured
              ? "!bg-[#15803D] hover:!bg-[#166534] !text-white !border-transparent"
              : "btn-whatsapp-outline !h-12 !text-[15px]"
          )}
        >
          <WhatsAppIcon className="w-[18px] h-[18px] fill-current shrink-0" />
          <span>{ctaLabel || tier.ctaText}</span>
        </WhatsAppLink>
      </div>
    </article>
  );
}
