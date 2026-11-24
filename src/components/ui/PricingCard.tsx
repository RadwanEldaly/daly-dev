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
  sectionTheme?: "dark" | "light";
  ctaLabel?: string;
  popularBadgeLabel?: string;
  includesLabel?: string;
  isAr?: boolean;
}

export function PricingCard({
  tier,
  index,
  source,
  sectionTheme = "dark",
  ctaLabel,
  popularBadgeLabel,
  includesLabel = "Includes",
  isAr = true,
}: PricingCardProps) {
  const isFeatured = Boolean(tier.isPopular);
  // Featured card sits in the OPPOSITE color of its section:
  // On dark section -> white card with black text
  // On light section -> black card with white text
  const featuredIsWhite = isFeatured && sectionTheme === "dark";
  const featuredIsBlack = isFeatured && sectionTheme === "light";

  const cardIndex = String(index + 1).padStart(2, "0");
  const whatsappUrl = buildWhatsAppUrl(tier.whatsappMessage);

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
        "rounded-[24px] p-6 sm:p-8 flex flex-col justify-between transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] relative overflow-hidden border",
        featuredIsWhite && [
          "lg:-my-4 lg:py-10 bg-white text-neutral-950 border-black/15 shadow-2xl",
          "focus-within:ring-2 focus-within:ring-whatsapp",
        ],
        featuredIsBlack && [
          "lg:-my-4 lg:py-10 bg-black text-white border-white/20 shadow-2xl",
          "focus-within:ring-2 focus-within:ring-whatsapp",
        ],
        !isFeatured && [
          "h-full bg-surface text-main border-border hover:border-border-strong hover:-translate-y-1",
        ]
      )}
    >
      {/* Subtle top glow only on featured card (no dot texture) */}
      {isFeatured && (
        <div
          aria-hidden="true"
          className={cn(
            "absolute inset-x-0 -top-24 h-56 pointer-events-none",
            featuredIsWhite
              ? "bg-[radial-gradient(ellipse_70%_55%_at_50%_20%,rgba(0,0,0,0.06),transparent_70%)]"
              : "bg-[radial-gradient(ellipse_70%_55%_at_50%_20%,rgba(255,255,255,0.14),transparent_70%)]"
          )}
        />
      )}

      <div className="relative z-10">
        {/* Eyebrow: index + Most Requested badge */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <span
            className={cn(
              "font-mono text-xs font-semibold uppercase tracking-wider",
              featuredIsWhite
                ? "text-neutral-500"
                : featuredIsBlack
                  ? "text-neutral-400"
                  : "text-muted"
            )}
          >
            {cardIndex}
          </span>

          {isFeatured && (
            <span
              className={cn(
                "inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full",
                featuredIsWhite ? "bg-black text-white" : "bg-white text-black"
              )}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-pulse" />
              <span>
                {tier.popularBadge ||
                  popularBadgeLabel ||
                  (isAr ? "الأكثر طلباً" : "Most Requested")}
              </span>
            </span>
          )}
        </div>

        {/* Name & Mono Latin Tag */}
        <div className="mb-2">
          <h3
            id={headingId}
            className={cn(
              "text-2xl sm:text-[26px] leading-8 font-bold",
              featuredIsWhite
                ? "text-neutral-950"
                : featuredIsBlack
                  ? "text-white"
                  : "text-main"
            )}
          >
            {displayName}
          </h3>
          {latinTag && (
            <span
              className={cn(
                "block font-mono text-xs mt-1",
                featuredIsWhite
                  ? "text-neutral-500"
                  : featuredIsBlack
                    ? "text-neutral-400"
                    : "text-muted"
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
            featuredIsWhite
              ? "text-neutral-600"
              : featuredIsBlack
                ? "text-neutral-300"
                : "text-secondary"
          )}
        >
          {tier.tagline}
        </p>

        {/* Hairline + Price/Timeline + Checklist */}
        <div
          className={cn(
            "pt-5 border-t mb-5",
            featuredIsWhite
              ? "border-black/10"
              : featuredIsBlack
                ? "border-white/15"
                : "border-border"
          )}
        >
          {(tier.priceLabel || tier.price || tier.timeline) && (
            <div className="mb-5 space-y-1.5">
              {(tier.priceLabel || tier.price) && (
                <div className="flex items-baseline gap-1 font-latin">
                  <span
                    className={cn(
                      "text-[32px] leading-10 font-bold tabular-nums",
                      featuredIsWhite
                        ? "text-neutral-950"
                        : featuredIsBlack
                          ? "text-white"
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
                    featuredIsWhite
                      ? "text-neutral-500"
                      : featuredIsBlack
                        ? "text-neutral-400"
                        : "text-muted"
                  )}
                >
                  <Clock className="w-3.5 h-3.5 shrink-0" />
                  <span>{tier.timeline}</span>
                </div>
              )}
            </div>
          )}

          <span
            className={cn(
              "text-[11px] font-mono uppercase tracking-wider block mb-3.5",
              featuredIsWhite
                ? "text-neutral-500"
                : featuredIsBlack
                  ? "text-neutral-400"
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
                  featuredIsWhite
                    ? "text-neutral-700"
                    : featuredIsBlack
                      ? "text-neutral-200"
                      : "text-secondary"
                )}
              >
                <Check
                  className={cn(
                    "w-4 h-4 shrink-0 mt-0.5 stroke-[1.75]",
                    featuredIsWhite
                      ? "text-neutral-950"
                      : featuredIsBlack
                        ? "text-white"
                        : "text-main"
                  )}
                />
                <span>{renderBidiText(feature)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* CTA: Only green WhatsApp button on featured; outline button on side cards */}
      <div className="relative z-10 pt-5 mt-auto">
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
            "w-full h-12 px-5 rounded-xl font-semibold text-sm inline-flex items-center justify-center gap-2.5 transition-all duration-150 active:translate-y-0",
            isFeatured
              ? "bg-[#15803D] hover:bg-[#166534] text-white shadow-md"
              : "bg-transparent border border-border-strong text-main hover:bg-text-main hover:text-bg"
          )}
        >
          <WhatsAppIcon className="w-4 h-4 fill-current shrink-0" />
          <span>{ctaLabel || tier.ctaText}</span>
        </WhatsAppLink>
      </div>
    </article>
  );
}
