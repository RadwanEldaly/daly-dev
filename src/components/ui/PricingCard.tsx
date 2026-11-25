"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { PackageTier } from "@/content/site";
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
  ctaLabel,
  popularBadgeLabel,
  includesLabel = "Includes",
  isAr = true,
}: PricingCardProps) {
  const isFeatured = Boolean(tier.isPopular);
  const shouldReduce = useReducedMotion();
  const [canPlayVideo, setCanPlayVideo] = useState(false);

  useEffect(() => {
    if (!isFeatured || typeof window === "undefined") return;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isSaveData = Boolean(
      "connection" in navigator &&
        (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
    );
    setCanPlayVideo(!prefersReducedMotion && !isSaveData);
  }, [isFeatured]);

  const whatsappUrl = buildWhatsAppUrl(tier.whatsappMessage);

  let displayName = tier.name;
  const match = tier.name.match(/^(.*?)\s*\((.*?)\)$/);
  if (match) {
    displayName = match[1].trim();
  }

  const headingId = `pricing-card-${tier.id}`;

  return (
    <motion.article
      aria-labelledby={headingId}
      initial={shouldReduce ? false : { opacity: 0, y: isFeatured ? 36 : 24, scale: isFeatured ? 0.96 : 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={VIEWPORT_CONFIG}
      transition={{
        duration: shouldReduce ? 0.01 : 0.7,
        ease: EASE_OUT_EXPO,
      }}
      className={cn(
        "relative overflow-hidden rounded-[14px] p-6 sm:p-8 flex flex-col justify-between transition-colors duration-200 border",
        isFeatured
          ? [
              "lg:-my-4 lg:py-10 bg-black text-white border-white/20",
              "focus-within:ring-2 focus-within:ring-whatsapp",
            ]
          : ["h-full bg-surface text-main border-border hover:border-border-strong"]
      )}
    >
      {/* Hero Background Video on Featured Card */}
      {isFeatured && (
        <div className="pointer-events-none absolute inset-0 w-full h-full overflow-hidden" aria-hidden="true">
          {canPlayVideo ? (
            <video
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              poster="/hero/beam-poster.webp"
              className="w-full h-full object-cover object-center opacity-80"
            >
              <source src="/hero/beam.mp4" type="video/mp4" />
            </video>
          ) : (
            <div
              className="w-full h-full bg-cover bg-center opacity-70"
              style={{ backgroundImage: "url('/hero/beam-poster.webp')" }}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-black/80" />
        </div>
      )}

      <div className="relative z-10">
        {isFeatured && (
          <p className="text-xs font-medium mb-2 text-neutral-200">
            {tier.popularBadge ||
              popularBadgeLabel ||
              (isAr ? "الأكثر طلباً" : "Most Requested")}
          </p>
        )}

        <h3
          id={headingId}
          className={cn(
            "text-2xl sm:text-[26px] leading-8 font-bold mb-2",
            isFeatured ? "text-white" : "text-main"
          )}
        >
          {displayName}
        </h3>

        <p
          className={cn(
            "text-sm sm:text-[15px] leading-relaxed mb-6 min-h-[44px]",
            isFeatured ? "text-neutral-200" : "text-secondary"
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
                      isFeatured ? "text-white" : "text-main"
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
                    isFeatured ? "text-neutral-300" : "text-muted"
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
              isFeatured ? "text-neutral-300" : "text-muted"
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
                  isFeatured ? "text-neutral-100" : "text-secondary"
                )}
              >
                {renderBidiText(feature)}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relative z-10 pt-4 mt-auto">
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
    </motion.article>
  );
}
