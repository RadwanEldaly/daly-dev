"use client";

import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { PackageTier } from "@/content/site";
import { PRICE_RANGES, PACKAGE_DELIVERY, formatDeliveryWindow } from "@/content/pricing";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { EASE_OUT_EXPO, VIEWPORT_CONFIG } from "@/components/motion/Reveal";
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
  sectionTheme = "light",
  ctaLabel,
  popularBadgeLabel,
  includesLabel = "Includes",
  isAr = true,
}: PricingCardProps) {
  const isFeatured = Boolean(tier.isPopular);
  const shouldReduce = useReducedMotion();
  const [canPlayDesktopVideo, setCanPlayDesktopVideo] = useState(false);

  const featuredIsWhite = isFeatured && sectionTheme === "dark";
  const featuredIsDark = isFeatured && sectionTheme === "light";

  useEffect(() => {
    if (!featuredIsDark || typeof window === "undefined") return;
    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isSaveData = Boolean(
      "connection" in navigator &&
        (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
    );
    setCanPlayDesktopVideo(isDesktop && !prefersReducedMotion && !isSaveData);
  }, [featuredIsDark]);

  const whatsappUrl = buildWhatsAppUrl(tier.whatsappMessage);
  const locale = isAr ? "ar" : "en";

  const priceConfig = PRICE_RANGES[tier.id as keyof typeof PRICE_RANGES];
  const priceLabel = priceConfig
    ? isAr
      ? priceConfig.labelAr
      : priceConfig.labelEn
    : tier.priceLabel || tier.price;

  const deliveryConfig = PACKAGE_DELIVERY[tier.id as keyof typeof PACKAGE_DELIVERY];
  const deliveryLabel = deliveryConfig
    ? formatDeliveryWindow(locale, deliveryConfig, true)
    : tier.timeline;

  let displayName = tier.name;
  const match = tier.name.match(/^(.*?)\s*\((.*?)\)$/);
  if (match) {
    displayName = match[1].trim();
  }

  const headingId = `pricing-card-${tier.id}`;

  return (
    <motion.article
      aria-labelledby={headingId}
      initial={shouldReduce ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_CONFIG}
      transition={{
        duration: shouldReduce ? 0.01 : 0.6,
        ease: EASE_OUT_EXPO,
      }}
      className={cn(
        "pricing-card relative overflow-hidden h-full rounded-[var(--radius-card)] p-6 sm:p-8 flex flex-col justify-between transition-colors duration-300 border",
        featuredIsWhite && [
          "pricing-card--featured bg-white text-neutral-950 border-black/15",
          "focus-within:ring-2 focus-within:ring-whatsapp",
        ],
        featuredIsDark && [
          "pricing-card--featured pricing-card--featured-dark bg-black text-white border-white/20",
          "focus-within:ring-2 focus-within:ring-whatsapp",
        ],
        !isFeatured && ["bg-surface text-main border-border hover:border-border-strong"]
      )}
    >
      {/* Optional subtle Hero Video on lg+ dark featured card only (never on mobile / reduced-motion) */}
      {featuredIsDark && canPlayDesktopVideo && (
        <div
          className="hidden lg:block pointer-events-none absolute inset-0 w-full h-full overflow-hidden"
          aria-hidden="true"
        >
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            poster="/hero/beam-poster.webp"
            className="w-full h-full object-cover object-center opacity-70"
          >
            <source src="/hero/beam.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/60 to-black/85" />
        </div>
      )}

      <div className="relative z-10">
        {isFeatured && (
          <p
            className={cn(
              "text-sm font-medium mb-2",
              featuredIsWhite ? "text-neutral-600" : "text-neutral-300"
            )}
          >
            {tier.popularBadge ||
              popularBadgeLabel ||
              (isAr ? "الأكثر طلباً" : "Most Popular")}
          </p>
        )}

        <h3
          id={headingId}
          className={cn(
            "text-2xl sm:text-[26px] leading-8 font-bold mb-2",
            featuredIsWhite
              ? "text-neutral-950"
              : featuredIsDark
                ? "text-white"
                : "text-main"
          )}
        >
          {displayName}
        </h3>

        <p
          className={cn(
            "text-sm sm:text-[15px] leading-relaxed mb-5",
            featuredIsWhite
              ? "text-neutral-600"
              : featuredIsDark
                ? "text-neutral-300"
                : "text-secondary"
          )}
        >
          {renderBidiText(tier.tagline)}
        </p>

        <div className="mb-6">
          {(priceLabel || deliveryLabel) && (
            <div className="mb-5 space-y-1">
              {priceLabel && (
                <p
                  className={cn(
                    "text-xl sm:text-2xl font-bold tabular-nums",
                    featuredIsWhite
                      ? "text-neutral-950"
                      : featuredIsDark
                        ? "text-white"
                        : "text-main"
                  )}
                >
                  {renderBidiText(priceLabel)}
                </p>
              )}
              {deliveryLabel && (
                <p
                  className={cn(
                    "text-sm font-medium",
                    featuredIsWhite
                      ? "text-neutral-600"
                      : featuredIsDark
                        ? "text-neutral-300"
                        : "text-secondary"
                  )}
                >
                  {renderBidiText(deliveryLabel)}
                </p>
              )}
            </div>
          )}

          <p
            className={cn(
              "text-sm font-medium mb-3",
              featuredIsWhite
                ? "text-neutral-600"
                : featuredIsDark
                  ? "text-neutral-300"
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
                  "flex items-start gap-2.5 text-sm leading-normal",
                  featuredIsWhite
                    ? "text-neutral-800"
                    : featuredIsDark
                      ? "text-neutral-100"
                      : "text-secondary"
                )}
              >
                <Check
                  className={cn(
                    "w-4 h-4 shrink-0 mt-0.5 stroke-[2]",
                    featuredIsWhite
                      ? "text-neutral-950"
                      : featuredIsDark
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
            "w-full h-12 px-5 rounded-[var(--radius-button)] font-semibold text-sm inline-flex items-center justify-center gap-2.5 transition-colors duration-150",
            isFeatured
              ? "bg-[#15803D] hover:bg-[#166534] text-white"
              : "bg-transparent border border-border-strong text-main hover:bg-text-main hover:text-bg"
          )}
        >
          <WhatsAppIcon className="w-4 h-4 fill-current shrink-0" />
          <span>{ctaLabel || tier.ctaText}</span>
        </WhatsAppLink>
      </div>
    </motion.article>
  );
}
