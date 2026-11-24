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

  // Split name and parenthesised Latin tag if present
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
        "rounded-[24px] p-6 sm:p-8 flex flex-col justify-between transition-all duration-200 relative overflow-hidden border",
        isFeatured
          ? [
              // Featured card: SOLID BLACK, taller, subtle white top radial glow only (no dot texture)
              "lg:-my-4 lg:py-10 bg-black text-white border-white/20 shadow-2xl",
              "focus-within:ring-2 focus-within:ring-whatsapp",
            ]
          : [
              // Side cards: pure white, 1px border-strong, hover turns black + translateY(-2px)
              "h-full bg-white text-neutral-950 border-border-strong hover:border-black hover:-translate-y-0.5",
            ]
      )}
    >
      {/* Subtle white radial glow at the top ONLY on Featured card */}
      {isFeatured && (
        <div
          aria-hidden="true"
          className="absolute inset-x-0 -top-24 h-56 bg-[radial-gradient(ellipse_70%_55%_at_50%_20%,rgba(255,255,255,0.14),transparent_70%)] pointer-events-none"
        />
      )}

      <div className="relative z-10">
        {/* Eyebrow: card index + Most Requested badge */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <span
            className={cn(
              "font-mono text-xs font-semibold uppercase tracking-wider",
              isFeatured ? "text-neutral-400" : "text-neutral-500"
            )}
          >
            {cardIndex}
          </span>

          {isFeatured && (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-white text-black">
              <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-pulse" />
              <span>
                {tier.popularBadge ||
                  popularBadgeLabel ||
                  (isAr ? "الأكثر طلباً" : "Most Requested")}
              </span>
            </span>
          )}
        </div>

        {/* Name & Mono Latin tag */}
        <div className="mb-2">
          <h3
            id={headingId}
            className={cn(
              "text-2xl sm:text-[26px] leading-8 font-bold",
              isFeatured ? "text-white" : "text-neutral-950"
            )}
          >
            {displayName}
          </h3>
          {latinTag && (
            <span
              className={cn(
                "block font-mono text-xs mt-1",
                isFeatured ? "text-neutral-400" : "text-neutral-500"
              )}
            >
              {latinTag}
            </span>
          )}
        </div>

        {/* Tagline */}
        <p
          className={cn(
            "text-sm sm:text-[15px] leading-relaxed mb-5 min-h-[44px]",
            isFeatured ? "text-neutral-300" : "text-neutral-600"
          )}
        >
          {tier.tagline}
        </p>

        {/* Price / Timeline + Hairline */}
        <div
          className={cn(
            "pt-5 border-t mb-5",
            isFeatured ? "border-white/15" : "border-black/10"
          )}
        >
          {(tier.priceLabel || tier.price || tier.timeline) && (
            <div className="mb-5 space-y-1.5">
              {(tier.priceLabel || tier.price) && (
                <div className="flex items-baseline gap-1 font-latin">
                  <span
                    className={cn(
                      "text-[32px] leading-10 font-bold tabular-nums",
                      isFeatured ? "text-white" : "text-neutral-950"
                    )}
                  >
                    {tier.priceLabel || tier.price}
                  </span>
                </div>
              )}
              {tier.timeline && (
                <div
                  className={cn(
                    "flex items-center gap-1.5 text-xs font-mono font-medium",
                    isFeatured ? "text-neutral-400" : "text-neutral-500"
                  )}
                >
                  <Clock className="w-3.5 h-3.5 shrink-0" />
                  <span>{tier.timeline}</span>
                </div>
              )}
            </div>
          )}

          {/* Includes Label */}
          <span
            className={cn(
              "text-[11px] font-mono uppercase tracking-wider block mb-3.5",
              isFeatured ? "text-neutral-400" : "text-neutral-500"
            )}
          >
            {includesLabel}
          </span>

          {/* Features Checklist */}
          <ul className="space-y-3">
            {tier.features.map((feature, idx) => (
              <li
                key={idx}
                className={cn(
                  "flex items-start gap-2.5 text-sm leading-normal",
                  isFeatured ? "text-neutral-200" : "text-neutral-700"
                )}
              >
                <Check
                  className={cn(
                    "w-4 h-4 shrink-0 mt-0.5 stroke-[1.75]",
                    isFeatured ? "text-white" : "text-neutral-950"
                  )}
                />
                <span>{renderBidiText(feature)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* CTA: Green WhatsApp button ONLY on Featured card; crisp Black Outline on side cards */}
      <div className="relative z-10 pt-5 mt-auto border-t border-transparent">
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
            "w-full h-12 px-5 rounded-xl font-semibold text-sm inline-flex items-center justify-center gap-2.5 transition-all duration-200 active:translate-y-[1px]",
            isFeatured
              ? "bg-[#15803D] hover:bg-[#166534] text-white shadow-md"
              : "bg-transparent border border-neutral-950 text-neutral-950 hover:bg-neutral-950 hover:text-white"
          )}
        >
          <WhatsAppIcon className="w-4 h-4 fill-current shrink-0" />
          <span>{ctaLabel || tier.ctaText}</span>
        </WhatsAppLink>
      </div>
    </article>
  );
}
