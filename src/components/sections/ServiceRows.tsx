"use client";

import { useState } from "react";
import { ArrowUpLeft, ArrowUpRight, Check, Clock, ShoppingBag } from "lucide-react";
import type { ServiceCatalogItem } from "@/content/site";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { renderBidiText } from "@/lib/format-bidi";
import { cn } from "@/lib/utils";

function ServiceMiniVisual({
  item,
  isAr,
}: {
  item: ServiceCatalogItem;
  isAr: boolean;
}) {
  if (item.id === "ecommerce") {
    return (
      <div
        className="flex items-center gap-3 px-4 py-3 rounded-xl border border-border bg-surface font-mono text-xs"
        dir="ltr"
      >
        <div className="relative w-9 h-9 rounded-lg border border-border-strong flex items-center justify-center text-main">
          <ShoppingBag className="w-4 h-4" />
          <span className="absolute -top-1.5 -end-1.5 w-4 h-4 rounded-full bg-[#15803D] text-white flex items-center justify-center">
            <Check className="w-2.5 h-2.5 stroke-[3]" />
          </span>
        </div>
        <div className="text-[11px] leading-tight">
          <span className="text-main font-semibold block">COD · InstaPay</span>
          <span className="text-muted">{item.timeline}</span>
        </div>
      </div>
    );
  }

  if (item.id === "corporate") {
    return (
      <div
        className="flex items-center gap-3 px-4 py-3 rounded-xl border border-border bg-surface font-mono text-xs"
        dir="ltr"
      >
        <svg viewBox="0 0 64 24" className="w-16 h-6 text-main overflow-visible" aria-hidden="true">
          <path d="M2,20 Q16,18 28,13 T48,6 L62,3" fill="none" stroke="currentColor" strokeWidth="1.75" />
          <circle cx="62" cy="3" r="2.5" fill="currentColor" />
        </svg>
        <div className="text-[11px] leading-tight">
          <span className="text-main font-semibold block">Lighthouse 99+</span>
          <span className="text-muted">Next.js · SEO</span>
        </div>
      </div>
    );
  }

  if (item.id === "landing-pages") {
    return (
      <div
        className="flex items-center gap-3 px-4 py-3 rounded-xl border border-border bg-surface font-mono text-xs"
        dir="ltr"
      >
        <div className="w-9 h-9 rounded-full border-2 border-text-main flex items-center justify-center text-[11px] font-bold text-main">
          99+
        </div>
        <div className="text-[11px] leading-tight">
          <span className="text-main font-semibold block">Pixel · WhatsApp</span>
          <span className="text-muted">{item.timeline}</span>
        </div>
      </div>
    );
  }

  if (item.id === "shopify") {
    return (
      <div
        className="flex items-center gap-2 px-4 py-3 rounded-xl border border-border bg-surface font-mono text-[11px]"
        dir="ltr"
      >
        <span className="px-2 py-0.5 rounded border border-border text-muted">Liquid</span>
        <span className="text-muted">→</span>
        <span className="px-2 py-0.5 rounded border border-border-strong text-main font-semibold">
          Cart Drawer
        </span>
        <span className="text-muted">→</span>
        <span className="px-2 py-0.5 rounded bg-text-main text-bg font-bold">{item.timeline}</span>
      </div>
    );
  }

  if (item.id === "google-ads") {
    return (
      <div
        className="flex items-end gap-3 px-4 py-3 rounded-xl border border-border bg-surface font-mono text-xs"
        dir="ltr"
      >
        <div className="flex items-end gap-1 h-7 text-main" aria-hidden="true">
          <span className="w-1.5 h-2.5 bg-current opacity-30 rounded-t-xs" />
          <span className="w-1.5 h-4 bg-current opacity-50 rounded-t-xs" />
          <span className="w-1.5 h-5 bg-current opacity-75 rounded-t-xs" />
          <span className="w-1.5 h-7 bg-current rounded-t-xs" />
        </div>
        <div className="text-[11px] leading-tight">
          <span className="text-main font-semibold block">Search · PMax</span>
          <span className="text-muted">{item.timeline}</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className="flex items-center gap-2 px-4 py-3 rounded-xl border border-border bg-surface font-mono text-[11px]"
      dir="ltr"
    >
      <span className="px-2 py-0.5 rounded border border-border text-muted">
        {isAr ? "عميل" : "Lead"}
      </span>
      <span className="text-muted">→</span>
      <span className="px-2 py-0.5 rounded border border-border text-secondary">
        {isAr ? "صفقة" : "Deal"}
      </span>
      <span className="text-muted">→</span>
      <span className="px-2 py-0.5 rounded bg-[#15803D] text-white font-semibold">
        {isAr ? "مكتمل" : "Won"}
      </span>
    </div>
  );
}

interface ServiceRowsProps {
  items: ServiceCatalogItem[];
  isAr: boolean;
  source?: "services" | "hero";
}

export function ServiceRows({ items, isAr, source = "services" }: ServiceRowsProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const Arrow = isAr ? ArrowUpLeft : ArrowUpRight;

  return (
    <div className="border-b border-border" onMouseLeave={() => setActiveId(null)}>
      {items.map((item, idx) => {
        const indexLabel = String(idx + 1).padStart(2, "0");
        const isExpanded = activeId === item.id;
        const isDimmed = activeId !== null && !isExpanded;
        const panelId = `service-panel-${item.id}`;
        const whatsAppUrl = buildWhatsAppUrl(
          isAr
            ? `السلام عليكم، حابب أستفسر عن خدمة ${item.title} مع Daly Dev.`
            : `Hello, I'd like to inquire about ${item.title} with Daly Dev.`
        );

        return (
          <div
            key={item.id}
            onMouseEnter={() => setActiveId(item.id)}
            className={cn(
              "border-t border-border transition-opacity duration-300",
              isDimmed ? "opacity-65" : "opacity-100"
            )}
          >
            <button
              type="button"
              aria-expanded={isExpanded}
              aria-controls={panelId}
              onClick={() => setActiveId(isExpanded ? null : item.id)}
              onFocus={() => setActiveId(item.id)}
              className="w-full py-6 sm:py-8 flex items-center justify-between gap-4 sm:gap-8 text-start cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-lg"
            >
              <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-8 flex-1 min-w-0">
                <div className="flex items-baseline gap-4 sm:gap-6">
                  <span className="font-mono text-xs sm:text-sm text-muted shrink-0" dir="ltr">
                    {indexLabel}
                  </span>
                  <h3 className="text-[clamp(28px,4vw,56px)] font-semibold tracking-tight leading-[1.15] text-main">
                    {item.title}
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-secondary leading-relaxed md:ms-auto md:max-w-md truncate sm:whitespace-normal">
                  {renderBidiText(item.line)}
                </p>
              </div>

              <span
                className={cn(
                  "w-11 h-11 rounded-full border border-border flex items-center justify-center shrink-0 transition-all duration-300",
                  isExpanded
                    ? "bg-text-main text-bg border-text-main rotate-45 rtl:-rotate-45"
                    : "text-main group-hover:border-border-strong"
                )}
              >
                <Arrow className="w-4 h-4" />
              </span>
            </button>

            <div
              id={panelId}
              className={cn(
                "grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                isExpanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              )}
            >
              <div className="overflow-hidden">
                <div className="pb-7 pt-1 ps-0 sm:ps-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  <div className="flex flex-wrap items-center gap-3">
                    {item.chips.map((chip) => (
                      <span
                        key={chip}
                        className="px-3 py-1 rounded-full border border-border-strong text-xs font-mono text-secondary"
                      >
                        {chip}
                      </span>
                    ))}

                    <span className="inline-flex items-center gap-1.5 text-xs font-mono text-muted px-2">
                      <Clock className="w-3.5 h-3.5 shrink-0" />
                      <span>{item.timeline}</span>
                    </span>

                    <WhatsAppLink
                      href={whatsAppUrl}
                      source={source}
                      className="btn-whatsapp !h-9 !px-4 !text-xs !rounded-xl"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5 fill-current shrink-0 text-white" />
                      <span>{isAr ? "اطلب الخدمة" : "Order Service"}</span>
                    </WhatsAppLink>
                  </div>

                  <div className="shrink-0">
                    <ServiceMiniVisual item={item} isAr={isAr} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
