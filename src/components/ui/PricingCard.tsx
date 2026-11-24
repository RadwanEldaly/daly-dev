"use client";

import { Clock, Check, ArrowUpLeft, ArrowUpRight } from "lucide-react";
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
  const Arrow = isAr ? ArrowUpLeft : ArrowUpRight;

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
        "rounded-[24px] p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 relative overflow-hidden border",
        isFeatured
          ? [
              // Finlytix-inspired taller featured card with atmospheric monochrome depth
              "lg:-my-3 lg:py-10 shadow-2xl",
              "bg-gradient-to-b from-neutral-900 via-neutral-950 to-black border-white/20 text-white",
              "[.light_&]:bg-gradient-to-b [.light_&]:from-white [.light_&]:via-neutral-50 [.light_&]:to-neutral-100 [.light_&]:border-neutral-900/20 [.light_&]:text-neutral-950",
              "focus-within:ring-2 focus-within:ring-whatsapp",
            ]
          : [
              // Clean grounded side cards
              "h-full bg-surface border-border hover:border-border-strong text-main",
            ]
      )}
    >
      {/* Atmospheric top radial glow & subtle dot texture on Featured card */}
      {isFeatured && (
        <>
          <div
            aria-hidden="true"
            className="absolute inset-x-0 -top-24 h-64 bg-[radial-gradient(circle_at_50%_20%,rgba(255,255,255,0.14),transparent_70%)] [.light_&]:bg-[radial-gradient(circle_at_50%_20%,rgba(0,0,0,0.06),transparent_70%)] pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-[0.12] [.light_&]:opacity-[0.22] pointer-events-none"
            style={{
              backgroundImage:
                "radial-gradient(currentColor 1px, transparent 1px)",
              backgroundSize: "20px 20px",
            }}
          />
        </>
      )}

      <div className="relative z-10">
        {/* Eyebrow: index + Popular badge */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <span
            className={cn(
              "font-mono text-xs font-semibold uppercase tracking-wider",
              isFeatured
                ? "text-neutral-400 [.light_&]:text-neutral-500"
                : "text-muted"
            )}
          >
            {cardIndex}
          </span>

          {isFeatured && (
            <span
              className={cn(
                "inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full border",
                "bg-white/10 text-white border-white/20 [.light_&]:bg-neutral-950 [.light_&]:text-white [.light_&]:border-neutral-950"
              )}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-whatsapp animate-pulse" />
              <span>
                {tier.popularBadge ||
                  popularBadgeLabel ||
                  (isAr ? "الأكثر طلباً" : "Most Requested")}
              </span>
            </span>
          )}
        </div>

        {/* Title & Tagline */}
        <div className="mb-2">
          <h3
            id={headingId}
            className={cn(
              "text-2xl sm:text-[26px] leading-8 font-bold",
              isFeatured ? "text-white [.light_&]:text-neutral-950" : "text-main"
            )}
          >
            {displayName}
          </h3>
          {latinTag && (
            <span
              className={cn(
                "block font-mono text-xs mt-1",
                isFeatured
                  ? "text-neutral-400 [.light_&]:text-neutral-500"
                  : "text-muted"
              )}
            >
              {latinTag}
            </span>
          )}
        </div>

        <p
          className={cn(
            "text-sm sm:text-[15px] leading-relaxed mb-5 min-h-[44px]",
            isFeatured
              ? "text-neutral-300 [.light_&]:text-neutral-600"
              : "text-secondary"
          )}
        >
          {tier.tagline}
        </p>

        {/* Hairline */}
        <div
          className={cn(
            "pt-5 border-t mb-5",
            isFeatured
              ? "border-white/15 [.light_&]:border-neutral-200"
              : "border-border"
          )}
        >
          {/* Price or Scope Display */}
          {(tier.priceLabel || tier.price || tier.timeline) && (
            <div className="mb-5 space-y-1.5">
              {(tier.priceLabel || tier.price) && (
                <div className="flex items-baseline gap-1 font-latin">
                  <span
                    className={cn(
                      "text-[32px] leading-10 font-bold tabular-nums",
                      isFeatured
                        ? "text-white [.light_&]:text-neutral-950"
                        : "text-main"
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
                    isFeatured
                      ? "text-neutral-400 [.light_&]:text-neutral-500"
                      : "text-muted"
                  )}
                >
                  <Clock className="w-3.5 h-3.5 shrink-0" />
                  <span>{tier.timeline}</span>
                </div>
              )}
            </div>
          )}

          {/* Finlytix-style Pill CTA with Circular Badge */}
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
              "w-full h-12 ps-5 pe-1.5 rounded-full font-semibold text-sm inline-flex items-center justify-between gap-3 transition-all duration-200 active:translate-y-[1px] group",
              isFeatured
                ? "bg-[#15803D] hover:bg-[#166534] text-white shadow-lg"
                : "bg-surface-2 hover:bg-bg text-main border border-border hover:border-border-strong"
            )}
          >
            <span className="flex items-center gap-2">
              <WhatsAppIcon className="w-4 h-4 fill-current shrink-0" />
              <span>{ctaLabel || tier.ctaText}</span>
            </span>

            <span
              className={cn(
                "w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105",
                isFeatured
                  ? "bg-white text-[#15803D]"
                  : "bg-neutral-950 text-white dark:bg-white dark:text-neutral-950"
              )}
            >
              <Arrow className="w-4 h-4" />
            </span>
          </WhatsAppLink>
        </div>

        {/* Features List */}
        <div>
          <span
            className={cn(
              "text-[11px] font-mono uppercase tracking-wider block mb-3",
              isFeatured
                ? "text-neutral-400 [.light_&]:text-neutral-500"
                : "text-muted"
            )}
          >
            {includesLabel}
          </span>

          <ul className="space-y-3">
            {tier.features.map((feature, idx) => (
              <li
                key={idx}
                className={cn(
                  "flex items-start gap-2.5 text-sm leading-normal",
                  isFeatured
                    ? "text-neutral-200 [.light_&]:text-neutral-700"
                    : "text-secondary"
                )}
              >
                <Check
                  className={cn(
                    "w-4 h-4 shrink-0 mt-0.5",
                    isFeatured
                      ? "text-whatsapp"
                      : "text-main"
                  )}
                />
                <span>{renderBidiText(feature)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
