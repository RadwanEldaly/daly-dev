"use client";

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

  const whatsappUrl = buildWhatsAppUrl(tier.whatsappMessage);

  let displayName = tier.name;
  const match = tier.name.match(/^(.*?)\s*\((.*?)\)$/);
  if (match) {
    displayName = match[1].trim();
  }

  const headingId = `pricing-card-${tier.id}`;

  return (
    <article
      aria-labelledby={headingId}
      className={cn(
        "rounded-[14px] p-6 sm:p-8 flex flex-col justify-between transition-colors duration-200 border",
        featuredIsWhite && [
          "lg:-my-4 lg:py-10 bg-white text-neutral-950 border-black/15",
          "focus-within:ring-2 focus-within:ring-whatsapp",
        ],
        featuredIsBlack && [
          "lg:-my-4 lg:py-10 bg-black text-white border-white/20",
          "focus-within:ring-2 focus-within:ring-whatsapp",
        ],
        !isFeatured && [
          "h-full bg-surface text-main border-border hover:border-border-strong",
        ]
      )}
    >
      <div>
        {isFeatured && (
          <p
            className={cn(
              "text-xs font-medium mb-2",
              featuredIsWhite ? "text-neutral-600" : "text-neutral-300"
            )}
          >
            {tier.popularBadge ||
              popularBadgeLabel ||
              (isAr ? "الأكثر طلباً" : "Most Requested")}
          </p>
        )}

        <h3
          id={headingId}
          className={cn(
            "text-2xl sm:text-[26px] leading-8 font-bold mb-2",
            featuredIsWhite
              ? "text-neutral-950"
              : featuredIsBlack
                ? "text-white"
                : "text-main"
          )}
        >
          {displayName}
        </h3>

        <p
          className={cn(
            "text-sm sm:text-[15px] leading-relaxed mb-6 min-h-[44px]",
            featuredIsWhite
              ? "text-neutral-600"
              : featuredIsBlack
                ? "text-neutral-300"
                : "text-secondary"
          )}
        >
          {tier.tagline}
        </p>

        <div className="mb-6">
          {(tier.priceLabel || tier.price || tier.timeline) && (
            <div className="mb-5 space-y-1">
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
                <p
                  className={cn(
                    "text-xs font-medium",
                    featuredIsWhite
                      ? "text-neutral-500"
                      : featuredIsBlack
                        ? "text-neutral-400"
                        : "text-muted"
                  )}
                >
                  {tier.timeline}
                </p>
              )}
            </div>
          )}

          <p
            className={cn(
              "text-xs font-medium mb-3",
              featuredIsWhite
                ? "text-neutral-500"
                : featuredIsBlack
                  ? "text-neutral-400"
                  : "text-muted"
            )}
          >
            {includesLabel}
          </p>

          <ul className="space-y-2.5">
            {tier.features.map((feature, idx) => (
              <li
                key={idx}
                className={cn(
                  "text-sm leading-normal",
                  featuredIsWhite
                    ? "text-neutral-700"
                    : featuredIsBlack
                      ? "text-neutral-200"
                      : "text-secondary"
                )}
              >
                {renderBidiText(feature)}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="pt-4 mt-auto">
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
            "w-full h-12 px-5 rounded-[10px] font-semibold text-sm inline-flex items-center justify-center gap-2.5 transition-colors duration-150",
            isFeatured
              ? "bg-[#15803D] hover:bg-[#166534] text-white"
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
