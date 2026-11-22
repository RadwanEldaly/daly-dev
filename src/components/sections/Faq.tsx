"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { RevealText } from "@/components/motion/RevealText";
import { useLanguage } from "@/context/LanguageContext";
import { landingCopy } from "@/content/landing";
import { cn } from "@/lib/utils";

export function Faq() {
  const { locale } = useLanguage();
  const copy = landingCopy[locale].faq;
  const isAr = locale === "ar";
  const [open, setOpen] = useState<number | null>(0);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: copy.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <section id="faq" className="py-16 md:py-24 bg-surface-2 border-b border-border transition-colors">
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

        <div className="border-t border-border divide-y divide-border border-b bg-surface rounded-xl overflow-hidden shadow-xs">
          {copy.items.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className="px-5 sm:px-6">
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
                    {isOpen ? (
                      <Minus className="w-3.5 h-3.5 text-brand" />
                    ) : (
                      <Plus className="w-3.5 h-3.5" />
                    )}
                  </span>
                </button>

                <div
                  id={`faq-a-${i}`}
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
                  inert={!isOpen ? true : undefined}
                  className={cn(
                    "grid transition-[grid-template-rows] duration-200",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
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
