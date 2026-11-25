"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { RevealText } from "@/components/motion/RevealText";
import { useLanguage } from "@/context/LanguageContext";
import { landingCopy } from "@/content/landing";
import { formatDeliveryWindow, getPackageDeliveryBounds } from "@/content/pricing";
import { cn } from "@/lib/utils";

export function Faq() {
  const { locale } = useLanguage();
  const copy = landingCopy[locale].faq;
  const isAr = locale === "ar";
  const [open, setOpen] = useState<number | null>(0);
  const deliveryWindow = formatDeliveryWindow(locale, getPackageDeliveryBounds());
  const items = copy.items.map((item, idx) =>
    idx === 0
      ? {
          ...item,
          a: isAr
            ? `حسب الباقة: ${deliveryWindow} بعد استلام المحتوى.`
            : `Depending on scope: ${deliveryWindow} after receiving your content.`,
        }
      : item
  );

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <section id="faq" className="section-pad bg-bg text-main transition-colors">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="max-w-[800px] mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <RevealText
            as="h2"
            text={copy.title}
            className="text-[clamp(1.75rem,3.2vw,2.5rem)] font-bold text-main leading-tight mb-2"
          />
          <p className="text-base text-secondary">
            {isAr
              ? "إجابات واضحة على أكثر الاستفسارات شيوعاً حول خدماتنا وآلية العمل."
              : "Clear answers to the most common questions about our services and delivery."}
          </p>
        </div>

        <div className="card-classic overflow-hidden bg-surface">
          {items.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className={cn("px-5 sm:px-6", i > 0 && "border-t border-border")}>
                <button
                  type="button"
                  id={`faq-q-${i}`}
                  aria-expanded={isOpen}
                  aria-controls={`faq-a-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full min-h-14 py-4 flex items-center justify-between gap-4 text-start text-base sm:text-lg font-semibold text-main hover:text-brand transition-colors cursor-pointer"
                >
                  <span className={cn(isOpen && "text-brand")}>{item.q}</span>
                  <span className="w-6 h-6 rounded-md bg-surface-2 border border-border flex items-center justify-center shrink-0 text-muted">
                    <Plus
                      className={cn(
                        "w-3.5 h-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                        isOpen && "rotate-45 text-brand"
                      )}
                    />
                  </span>
                </button>

                <div
                  id={`faq-a-${i}`}
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
                  inert={!isOpen ? true : undefined}
                  className={cn(
                    "grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="pb-5 text-sm sm:text-base text-secondary leading-relaxed">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
