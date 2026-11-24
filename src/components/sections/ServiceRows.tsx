"use client";

import { useState } from "react";
import { ArrowUpLeft, ArrowUpRight } from "lucide-react";
import type { ServiceCatalogItem } from "@/content/site";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { renderBidiText } from "@/lib/format-bidi";
import { cn } from "@/lib/utils";

interface ServiceRowsProps {
  items: ServiceCatalogItem[];
  isAr: boolean;
  source?: "services" | "hero";
}

export function ServiceRows({ items, isAr, source = "services" }: ServiceRowsProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const Arrow = isAr ? ArrowUpLeft : ArrowUpRight;

  return (
    <div onMouseLeave={() => setActiveId(null)}>
      {items.map((item, idx) => {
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
              "transition-opacity duration-300",
              idx > 0 && "border-t border-border",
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
                <h3 className="text-[clamp(26px,3.8vw,48px)] font-semibold leading-[1.2] text-main">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-secondary leading-relaxed md:ms-auto md:max-w-md">
                  {renderBidiText(item.line)}
                </p>
              </div>

              <Arrow
                className={cn(
                  "w-5 h-5 shrink-0 text-main transition-transform duration-300",
                  isExpanded
                    ? "rotate-45 rtl:-rotate-45"
                    : "group-hover:translate-x-[3px] rtl:group-hover:-translate-x-[3px]"
                )}
              />
            </button>

            <div
              id={panelId}
              className={cn(
                "grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                isExpanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              )}
            >
              <div className="overflow-hidden">
                <div className="pb-8 pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                  <div className="space-y-2">
                    <p className="text-sm sm:text-base text-secondary leading-relaxed max-w-2xl">
                      {isAr
                        ? `تشمل التنفيذ الكامل باستخدام ${item.chips.join(" و ")}، والتسليم: ${item.timeline}.`
                        : `Includes full build with ${item.chips.join(", ")}. Delivery: ${item.timeline}.`}
                    </p>
                  </div>

                  <WhatsAppLink
                    href={whatsAppUrl}
                    source={source}
                    className="btn-whatsapp shrink-0 self-start sm:self-auto"
                  >
                    <WhatsAppIcon className="w-4 h-4 fill-current shrink-0 text-white" />
                    <span>{isAr ? "اطلب الخدمة" : "Order Service"}</span>
                  </WhatsAppLink>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
