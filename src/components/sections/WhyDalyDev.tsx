"use client";

import { useEffect, useRef } from "react";
import { Banknote, Gauge, Palette, Store, Zap } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { ensureGsap } from "@/lib/gsap";
import { renderBidiText } from "@/lib/format-bidi";
import { HorizontalCollection } from "@/components/ui/HorizontalCollection";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";

// TODO: Replace null with your verified Lighthouse Mobile PageSpeed score (0-100).
export const SPEED_SCORE: number | null = null;

export function WhyDalyDev() {
  const { content, locale } = useLanguage();
  const { whyUs } = content;
  const isAr = locale === "ar";
  const portfolioHref = isAr ? "/portfolio" : "/en/portfolio";
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const { gsap } = ensureGsap();
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-why-scrub]",
          { opacity: 0.14, y: 24, scale: 0.985 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            stagger: 0.1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 88%",
              end: "center 58%",
              scrub: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const numericSpeed =
    typeof SPEED_SCORE === "number"
      ? Math.max(0, Math.min(100, SPEED_SCORE))
      : null;

  return (
    <section
      ref={sectionRef}
      id="why-daly-dev"
      className="section-pad bg-bg text-main transition-colors"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div
          data-why-scrub
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 lg:mb-14 will-change-[transform,opacity]"
        >
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-muted mb-3">
              {renderBidiText(whyUs.badge)}
            </p>
            <h2 className="text-[clamp(1.75rem,3.4vw,2.75rem)] font-bold text-main leading-[1.2] mb-3">
              {renderBidiText(whyUs.title)}
            </h2>
            <p className="text-base text-secondary leading-relaxed">
              {renderBidiText(whyUs.subtitle)}
            </p>
          </div>

          <Button
            variant="secondary"
            size="md"
            href={portfolioHref}
            className="shrink-0 self-start sm:self-auto"
          >
            {whyUs.seeWorkLink}
          </Button>
        </div>

        <HorizontalCollection
          label={whyUs.title}
          breakpoint="lg"
          className="lg:gap-8"
        >
          {whyUs.items.map((item, idx) => {
            const numberText = String(idx + 1).padStart(2, "0");
            const isMiddleDark = idx === 1 || item.id === "technical-quality";
            const isDesignCard = idx === 0 || item.id === "design-quality";
            const isMarketCard = idx === 2 || item.id === "business-understanding";

            const accentColor = isDesignCard
              ? "#3B82F6"
              : isMiddleDark
                ? "#22C55E"
                : "#D97706";

            const CardIcon = isDesignCard ? Palette : isMiddleDark ? Gauge : Store;

            return (
              <div
                key={item.id}
                data-why-scrub
                className="h-full will-change-[transform,opacity]"
              >
                <article
                  className={cn(
                    "relative overflow-hidden h-full p-6 sm:p-7 rounded-2xl border flex flex-col gap-4 transition-all duration-300 ease-out hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0",
                    isMiddleDark
                      ? "bg-black text-white border-white/20 hover:border-[#22C55E]"
                      : isDesignCard
                        ? "bg-surface text-main border-border hover:border-[#3B82F6]"
                        : "bg-surface text-main border-border hover:border-[#D97706]"
                  )}
                >
                  {/* Large Corner Watermark (mirrored via logical end-* in RTL/LTR) */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none select-none absolute top-4 end-5 text-[52px] sm:text-[60px] leading-none font-bold tabular-nums font-latin",
                      isMiddleDark ? "text-white/[0.08]" : "text-black/[0.06]"
                    )}
                  >
                    <bdi dir="ltr">{numberText}</bdi>
                  </span>

                  {/* Icon + Single Calm Accent Bar */}
                  <div className="relative z-10 flex items-center gap-3">
                    <CardIcon
                      className="h-5 w-5 shrink-0"
                      style={{ color: accentColor }}
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />
                    <span
                      aria-hidden="true"
                      className="h-[2px] w-10 rounded-full"
                      style={{ backgroundColor: accentColor }}
                    />
                  </div>

                  {/* Card Heading & Copy */}
                  <div className="relative z-10 space-y-2.5 pe-12">
                    <h3
                      className={cn(
                        "text-lg sm:text-xl font-semibold leading-snug",
                        isMiddleDark ? "text-white" : "text-main"
                      )}
                    >
                      {renderBidiText(item.title)}
                    </h3>
                    <p
                      className={cn(
                        "text-sm sm:text-base leading-relaxed",
                        isMiddleDark ? "text-neutral-300" : "text-secondary"
                      )}
                    >
                      {renderBidiText(item.description)}
                    </p>
                  </div>

                  {/* Per-Card Visual Element */}
                  <div
                    className={cn(
                      "relative z-10 mt-auto pt-4 border-t",
                      isMiddleDark ? "border-white/15" : "border-border"
                    )}
                  >
                    {isDesignCard && (
                      <div className="flex flex-wrap items-center justify-between gap-2.5">
                        <div className="flex items-center gap-2">
                          <div
                            dir="rtl"
                            className="flex items-center gap-2 rounded-lg border border-border bg-surface-2/80 px-2.5 py-1.5"
                          >
                            <span className="text-sm font-bold text-main leading-none">
                              {whyUs.visualLabels.design.rtlGlyph}
                            </span>
                            <span className="flex flex-col gap-1" aria-hidden="true">
                              <span className="h-1 w-5 rounded-full bg-current opacity-30" />
                              <span className="h-1 w-3.5 rounded-full bg-current opacity-20 ms-auto" />
                            </span>
                          </div>

                          <div
                            dir="ltr"
                            className="flex items-center gap-2 rounded-lg border border-border bg-surface-2/80 px-2.5 py-1.5"
                          >
                            <span className="font-latin text-sm font-bold text-main leading-none">
                              {whyUs.visualLabels.design.ltrGlyph}
                            </span>
                            <span className="flex flex-col gap-1" aria-hidden="true">
                              <span className="h-1 w-5 rounded-full bg-current opacity-30" />
                              <span className="h-1 w-3.5 rounded-full bg-current opacity-20 me-auto" />
                            </span>
                          </div>
                        </div>

                        <span
                          dir="ltr"
                          className="font-latin inline-flex items-center rounded-full border border-border bg-surface-2 px-2.5 py-1 text-[11px] font-semibold text-secondary"
                        >
                          {whyUs.visualLabels.design.directionTag}
                        </span>
                      </div>
                    )}

                    {isMiddleDark && (
                      <div className="space-y-3">
                        <div className="flex items-baseline justify-between gap-3">
                          <div className="flex items-baseline gap-1.5" dir="ltr">
                            <span className="font-latin text-3xl sm:text-4xl font-bold tabular-nums tracking-tight text-white">
                              {numericSpeed !== null ? numericSpeed : "--"}
                            </span>
                            <span className="font-latin text-xs font-medium tabular-nums text-neutral-400">
                              {whyUs.visualLabels.technical.speedUnit}
                            </span>
                          </div>

                          <span className="text-xs font-medium text-neutral-300">
                            {renderBidiText(whyUs.visualLabels.technical.speedLabel)}
                          </span>
                        </div>

                        <div
                          className="h-1 w-full rounded-full bg-white/15 overflow-hidden"
                          aria-hidden="true"
                        >
                          <div
                            className="h-full rounded-full bg-[#22C55E] transition-all duration-300 ease-out motion-reduce:transition-none"
                            style={{ width: numericSpeed !== null ? `${numericSpeed}%` : "0%" }}
                          />
                        </div>

                        <div className="flex flex-wrap items-center gap-2 pt-0.5">
                          {whyUs.visualLabels.technical.stackChips.map((chip) => (
                            <span
                              key={chip}
                              dir="ltr"
                              className="font-latin inline-flex items-center rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-1 text-[11px] font-medium text-neutral-200"
                            >
                              {chip}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {isMarketCard && (
                      <div className="flex flex-wrap items-center gap-2">
                        {whyUs.visualLabels.market.chips.map((chip) => {
                          const ChipIcon =
                            chip.id === "cod"
                              ? Banknote
                              : chip.id === "instapay"
                                ? Zap
                                : WhatsAppIcon;

                          return (
                            <span
                              key={chip.id}
                              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-2/85 px-2.5 py-1 text-xs font-medium text-main"
                            >
                              <ChipIcon
                                className="h-3.5 w-3.5 shrink-0 text-[#D97706]"
                                aria-hidden="true"
                              />
                              <span>{renderBidiText(chip.label)}</span>
                            </span>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </article>
              </div>
            );
          })}
        </HorizontalCollection>
      </div>
    </section>
  );
}
