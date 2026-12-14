"use client";

import { useCallback, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { Layers, Route, Trophy, type LucideIcon } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { SystemAccentTone } from "@/content/site";
import { ArrowButton } from "@/components/ui/ArrowButton";
import { FadeIn } from "@/components/ui/FadeIn";
import { SystemPatternBackdrop } from "@/components/sections/SystemPatternBackdrop";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

interface SystemsShowcaseProps {
  activeId?: string;
  onSelectSystem?: (id: string) => void;
  /** Target link for "View project" CTA inside the preview panel. */
  detailsHref?: string;
}

const ACCENT_MAP: Record<
  SystemAccentTone,
  {
    Icon: LucideIcon;
    fromVar: string;
    toVar: string;
    tintVar: string;
    dotColor: string;
  }
> = {
  amber: {
    Icon: Layers,
    fromVar: "var(--sys-1-from)",
    toVar: "var(--sys-1-to)",
    tintVar: "var(--sys-1-tint)",
    dotColor: "#92400E",
  },
  blue: {
    Icon: Route,
    fromVar: "var(--sys-2-from)",
    toVar: "var(--sys-2-to)",
    tintVar: "var(--sys-2-tint)",
    dotColor: "#2563EB",
  },
  green: {
    Icon: Trophy,
    fromVar: "var(--sys-3-from)",
    toVar: "var(--sys-3-to)",
    tintVar: "var(--sys-3-tint)",
    dotColor: "#16A34A",
  },
};

export function SystemsShowcase({
  activeId: controlledId,
  onSelectSystem,
  detailsHref,
}: SystemsShowcaseProps) {
  const { content, locale } = useLanguage();
  const { systemsPage } = content;
  const isAr = locale === "ar";
  const items = systemsPage.items;

  const [internalId, setInternalId] = useState<string>(
    items[0]?.id || "eldaly-wood"
  );
  const activeId = controlledId ?? internalId;
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const selectTab = useCallback(
    (id: string) => {
      if (controlledId === undefined) {
        setInternalId(id);
      }
      onSelectSystem?.(id);
    },
    [controlledId, onSelectSystem]
  );

  const currentSystem =
    items.find((item) => item.id === activeId) || items[0];
  const isDefaultTab = currentSystem.id === items[0]?.id;
  const activeAccent =
    ACCENT_MAP[currentSystem.accentTone] ?? ACCENT_MAP.amber;

  const resolvedDetailsHref =
    detailsHref ?? (isAr ? "/systems#system-details" : "/en/systems#system-details");

  const consultationWhatsAppUrl = buildWhatsAppUrl(
    isAr
      ? `السلام عليكم، مهتم بالاطلاع على تفاصيل ${currentSystem.title} وبناء منظومة أعمال مخصصة مع Daly Dev.`
      : `Hello, I am interested in ${currentSystem.title} and want to discuss custom enterprise software with Daly Dev.`
  );

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = items.length;
    if (count === 0) return;

    const nextKey = isAr ? "ArrowLeft" : "ArrowRight";
    const prevKey = isAr ? "ArrowRight" : "ArrowLeft";
    let nextIndex: number | null = null;

    if (e.key === nextKey) {
      nextIndex = (index + 1) % count;
    } else if (e.key === prevKey) {
      nextIndex = (index - 1 + count) % count;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = count - 1;
    }

    if (nextIndex !== null) {
      e.preventDefault();
      const targetItem = items[nextIndex];
      if (targetItem) {
        selectTab(targetItem.id);
        tabRefs.current[nextIndex]?.focus();
      }
    }
  };

  const panelBackground = `radial-gradient(circle at var(--sys-highlight-pos, 0% 0%), var(--sys-highlight) 0%, transparent 56%), linear-gradient(var(--sys-angle, 135deg), ${activeAccent.fromVar} 0%, ${activeAccent.toVar} 100%)`;

  return (
    <div className="systems-scope">
      {/* 1) Intro Card (compact vertical padding, start-aligned, 24px gap to CTA) */}
      <FadeIn className="mb-10 sm:mb-12">
        <div className="card-classic bg-surface py-6 px-6 sm:px-8 text-start">
          <div className="max-w-2xl">
            <h2
              className={cn(
                "text-xl sm:text-2xl lg:text-[28px] font-bold text-main [text-wrap:balance]",
                isAr ? "leading-[1.4] tracking-normal" : "leading-[1.25] tracking-tight"
              )}
            >
              {systemsPage.introHeadline}
            </h2>
            <p
              className={cn(
                "mt-2 text-sm sm:text-base text-secondary",
                isAr ? "leading-[1.7] tracking-normal" : "leading-relaxed"
              )}
            >
              {systemsPage.intro}
            </p>

            <div className="mt-6 flex justify-start">
              <ArrowButton
                variant="whatsapp"
                size="md"
                href={consultationWhatsAppUrl}
                whatsAppSource="systems"
              >
                {systemsPage.discussCta}
              </ArrowButton>
            </div>
          </div>
        </div>
      </FadeIn>

      {/* 2) Visual Tab Selector */}
      <div className="mb-6">
        <p
          id="systems-tablist-label"
          className={cn(
            "text-xs sm:text-sm font-medium text-muted mb-4 text-start",
            isAr && "leading-[1.7] tracking-normal"
          )}
        >
          {systemsPage.tabLabel}
        </p>

        <div
          role="tablist"
          aria-labelledby="systems-tablist-label"
          className="flex items-stretch gap-3 overflow-x-auto snap-x snap-mandatory -mx-4 sm:-mx-6 px-4 sm:px-6 py-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:px-0 md:py-0 md:grid md:grid-cols-3 md:gap-4 md:overflow-visible md:snap-none"
        >
          {items.map((item, idx) => {
            const isActive = item.id === currentSystem.id;
            const style = ACCENT_MAP[item.accentTone] ?? ACCENT_MAP.amber;
            const IconComp = style.Icon;
            const tabGradient = `linear-gradient(var(--sys-angle, 135deg), ${style.fromVar} 0%, ${style.toVar} 100%)`;

            return (
              <button
                key={item.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                id={`tab-${item.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`panel-${item.id}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => selectTab(item.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                style={
                  isActive
                    ? { background: tabGradient }
                    : ({ "--sys-hover-tint": style.tintVar } as React.CSSProperties)
                }
                className={cn(
                  "w-[78%] max-w-[280px] shrink-0 snap-start md:w-auto md:max-w-none flex items-start gap-3 text-start p-3.5 lg:p-4 rounded-[var(--radius-card)] cursor-pointer select-none min-h-[84px]",
                  "transition-all duration-300 ease-out [@media(hover:hover)]:motion-safe:hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#090D10]",
                  isActive
                    ? "text-white border border-white/15 shadow-[0_12px_26px_rgba(9,13,16,0.14)]"
                    : "systems-tab-inactive bg-surface text-main border border-border hover:border-border-strong"
                )}
              >
                <span
                  aria-hidden="true"
                  style={isActive ? undefined : { background: tabGradient }}
                  className={cn(
                    "h-9 w-9 rounded-[10px] flex items-center justify-center shrink-0 mt-0.5 transition-colors duration-200 motion-reduce:transition-none text-white",
                    isActive ? "bg-white/20" : ""
                  )}
                >
                  <IconComp className="h-[18px] w-[18px]" strokeWidth={2} />
                </span>

                <span className="min-w-0 flex-1">
                  <span
                    className={cn(
                      "block text-sm lg:text-[15px] font-bold leading-snug",
                      isActive ? "text-white" : "text-main",
                      isAr && "leading-[1.5] tracking-normal"
                    )}
                  >
                    {item.shortTitle}
                  </span>
                  <span
                    className={cn(
                      "mt-0.5 block text-xs lg:text-[13px] leading-snug",
                      isActive ? "text-white/90" : "text-muted",
                      isAr && "leading-[1.7] tracking-normal"
                    )}
                  >
                    {item.sector}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3) Active System Preview Panel (gradient + radial highlight + SVG pattern + grain) */}
      <div
        role="tabpanel"
        id={`panel-${currentSystem.id}`}
        aria-labelledby={`tab-${currentSystem.id}`}
        tabIndex={0}
        className="bento-card-grain relative overflow-hidden rounded-[20px] sm:rounded-[24px] p-6 sm:p-8 lg:p-10 border border-black/10 min-h-[420px] sm:min-h-[440px] lg:min-h-[380px] flex items-stretch focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#090D10]"
        style={{ background: panelBackground }}
      >
        {/* Decorative inline SVG sector pattern (8-12% white opacity) */}
        <SystemPatternBackdrop tone={currentSystem.accentTone} />

        <div
          key={currentSystem.id}
          className="systems-panel-enter relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center"
        >
          {/* Start side: full name, client line, 3 translucent chips, View project CTA */}
          <div className="lg:col-span-5 text-start flex flex-col items-start justify-center">
            <h3
              className={cn(
                "text-xl sm:text-2xl lg:text-[26px] font-bold text-white [text-wrap:balance]",
                isAr ? "leading-[1.4] tracking-normal" : "leading-[1.25] tracking-tight"
              )}
            >
              {currentSystem.title}
            </h3>

            <p
              className={cn(
                "mt-2 text-sm sm:text-[15px] text-white/90",
                isAr ? "leading-[1.7] tracking-normal" : "leading-relaxed"
              )}
            >
              {currentSystem.client}
            </p>

            <ul className="mt-5 flex flex-wrap gap-2">
              {currentSystem.shortFeatures.slice(0, 3).map((feat) => (
                <li
                  key={feat}
                  className={cn(
                    "rounded-full bg-white/[0.14] border border-white/25 px-3 py-1.5 text-xs font-medium text-white",
                    isAr && "tracking-normal"
                  )}
                >
                  {feat}
                </li>
              ))}
            </ul>

            <div className="mt-6">
              <ArrowButton
                variant="secondary"
                size="md"
                href={resolvedDetailsHref}
                className="px-0 !text-white hover:!text-white/90 focus-visible:!outline-white"
              >
                {systemsPage.viewProjectCta}
              </ArrowButton>
            </div>
          </div>

          {/* End side: layered dashboard card + floating accent chip (LTR locked, bleeding off edge) */}
          <div className="relative lg:col-span-7 self-end pt-3 w-[calc(100%+1.5rem)] sm:w-[calc(100%+2rem)] lg:w-[calc(100%+2.5rem)] -me-6 sm:-me-8 lg:-me-10 -mb-6 sm:-mb-8 lg:-mb-10">
            <div className="bento-floating-chip absolute start-4 sm:start-6 -top-1 z-20 inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-medium">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full shrink-0"
                style={{ backgroundColor: activeAccent.dotColor }}
              />
              <span className="whitespace-nowrap">{currentSystem.floatingChip}</span>
            </div>

            <div
              dir="ltr"
              className="systems-dashboard-card aspect-[16/10] w-full overflow-hidden rounded-ss-[14px] sm:rounded-ss-[18px]"
            >
              <Image
                src={currentSystem.image}
                alt={currentSystem.title}
                width={996}
                height={624}
                sizes="(max-width: 1024px) 100vw, 680px"
                priority={isDefaultTab}
                loading={isDefaultTab ? undefined : "lazy"}
                className="w-full h-full object-cover object-top block"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
