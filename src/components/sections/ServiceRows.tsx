"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpLeft, ArrowUpRight } from "lucide-react";
import type { ServiceCatalogItem } from "@/content/site";
import { SERVICE_DELIVERY, formatDeliveryWindow } from "@/content/pricing";
import { getTech } from "@/content/tech";
import { ensureGsap } from "@/lib/gsap";
import { TechLogo } from "@/components/ui/TechLogo";
import { renderBidiText } from "@/lib/format-bidi";
import { cn } from "@/lib/utils";

interface ServiceRowsProps {
  items: ServiceCatalogItem[];
  isAr: boolean;
  surface?: "light" | "dark";
}

export function ServiceRows({
  items,
  isAr,
  surface = "light",
}: ServiceRowsProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const Arrow = isAr ? ArrowUpLeft : ArrowUpRight;
  const locale = isAr ? "ar" : "en";

  useEffect(() => {
    if (!listRef.current) return;
    const { gsap } = ensureGsap();
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const rows = gsap.utils.toArray<HTMLElement>("[data-service-row]");
        rows.forEach((row, idx) => {
          const staggerShift = (idx % 3) * 2;
          gsap.fromTo(
            row,
            { opacity: 0.14, y: 28 + idx * 3, scale: 0.985 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: row,
                start: `top ${94 + staggerShift}%`,
                end: `top ${66 + staggerShift}%`,
                scrub: 0.6,
              },
            }
          );
        });
      });
    }, listRef);

    return () => ctx.revert();
  }, [items.length]);

  useEffect(() => {
    const { ScrollTrigger } = ensureGsap();
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 80);
    return () => window.clearTimeout(id);
  }, [activeId]);

  return (
    <div ref={listRef} onMouseLeave={() => setHoveredId(null)}>
      {items.map((item, idx) => {
        const isExpanded = activeId === item.id;
        const isDimmed = hoveredId !== null ? hoveredId !== item.id : activeId !== null && !isExpanded;
        const panelId = `service-panel-${item.id}`;
        const delivery = SERVICE_DELIVERY[item.id]
          ? formatDeliveryWindow(locale, SERVICE_DELIVERY[item.id], true)
          : item.timeline;

        return (
          <div
            key={item.id}
            data-service-row
            className={cn(
              "will-change-[transform,opacity]",
              idx > 0 && "border-t border-border"
            )}
          >
            <div
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
              className={cn(
                "transition-opacity duration-300",
                isDimmed ? "opacity-65" : "opacity-100"
              )}
            >
              <button
                type="button"
                aria-expanded={isExpanded}
                aria-controls={panelId}
                onClick={() => setActiveId(isExpanded ? null : item.id)}
                className="w-full py-5 sm:py-7 flex items-center justify-between gap-4 sm:gap-8 text-start cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-lg min-h-11"
              >
                <div className="flex flex-col md:flex-row md:items-baseline gap-1.5 md:gap-8 flex-1 min-w-0">
                  <h3 className="text-[clamp(22px,3.6vw,44px)] font-semibold leading-[1.2] text-main">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-secondary leading-relaxed md:ms-auto md:max-w-md">
                    {renderBidiText(item.line)}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 shrink-0 text-sm text-secondary md:text-main">
                  <span className="text-sm sm:hidden">{isAr ? "التفاصيل" : "Details"}</span>
                  <Arrow
                    className={cn(
                      "w-5 h-5 shrink-0 text-main transition-transform duration-300",
                      isExpanded
                        ? "rotate-45 rtl:-rotate-45"
                        : "group-hover:translate-x-[3px] rtl:group-hover:-translate-x-[3px]"
                    )}
                  />
                </span>
              </button>

              <div
                id={panelId}
                hidden={!isExpanded}
                aria-hidden={!isExpanded}
                className="overflow-hidden"
              >
                <div className="pb-7 pt-2 space-y-5 max-w-4xl">
                  {/* 1. Related technology logos with names */}
                  <div className="flex flex-wrap items-center gap-5">
                    {item.techIds.map((techId) => {
                      const tech = getTech(techId);
                      return (
                        <div key={techId} className="inline-flex items-center gap-2.5">
                          <TechLogo id={techId} size={32} surface={surface} withLabel />
                          <span className="text-sm sm:text-base font-medium text-main">
                            {tech.name}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {/* 2. Client Need -> Problem -> What We Build -> What You Receive */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {[
                      { label: isAr ? "احتياج العميل" : "Client Need", value: item.need },
                      { label: isAr ? "التحدي الأساسي" : "Core Problem", value: item.problem },
                      { label: isAr ? "ما نبنيه لك" : "What Is Built", value: item.built },
                      { label: isAr ? "ما تستلمه" : "What You Receive", value: item.delivered },
                    ].map((entry) => (
                      <div
                        key={entry.label}
                        className="p-3.5 rounded-lg bg-surface-2/70 border border-border space-y-1"
                      >
                        <p className="text-sm font-semibold text-main">
                          {entry.label}
                        </p>
                        <p className="text-sm text-secondary leading-relaxed">
                          {renderBidiText(entry.value)}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* 3. Delivery time from central config */}
                  <p className="text-sm font-medium text-main">
                    {renderBidiText(delivery)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
