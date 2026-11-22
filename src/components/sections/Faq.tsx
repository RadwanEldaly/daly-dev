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
    <section id="faq" className="py-14 sm:py-20 bg-surface overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealText text={copy.title} className="text-[clamp(1.75rem,6vw,2.75rem)] font-bold leading-[1.3] mb-6 sm:mb-10" />

        <div className="border-t border-subtle divide-y divide-subtle border-b">
          {copy.items.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={i}>
                <button
                  type="button"
                  id={`faq-q-${i}`}
                  aria-expanded={isOpen}
                  aria-controls={`faq-a-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full min-h-14 py-4 flex items-center justify-between gap-4 text-start text-base sm:text-lg font-medium hover:text-brand transition-colors"
                >
                  <span className={isOpen ? "text-brand" : undefined}>{item.q}</span>
                  {isOpen ? <Minus className="w-4 h-4 shrink-0 text-brand" /> : <Plus className="w-4 h-4 shrink-0 text-muted" />}
                </button>
                {/* height animation with CSS grid: 0fr -> 1fr */}
                <div
                  id={`faq-a-${i}`}
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
                  inert={!isOpen ? true : undefined}
                  className={cn("grid transition-[grid-template-rows] duration-300", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}
                >
                  <div className="overflow-hidden">
                    <p className="pb-4 text-sm sm:text-base text-secondary leading-relaxed">{item.a}</p>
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
