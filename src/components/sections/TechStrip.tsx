"use client";

import { useLanguage } from "@/context/LanguageContext";
import { FadeIn } from "@/components/ui/FadeIn";

const STACK = ["Next.js", "React", "TypeScript", "Shopify", "Tailwind CSS"];

export function TechStrip() {
  const { locale } = useLanguage();
  const isAr = locale === "ar";

  return (
    <section className="py-10 sm:py-12 bg-surface transition-colors">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <FadeIn className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-start">
          <p className="text-xs sm:text-sm text-muted font-medium shrink-0">
            {isAr
              ? "معايير التطوير والتقنيات الأساسية:"
              : "Core technologies & engineering standards:"}
          </p>

          <div
            className="flex flex-wrap items-center justify-center sm:justify-end gap-x-3 gap-y-2 text-xs sm:text-sm font-latin font-medium text-secondary"
            dir="ltr"
          >
            {STACK.map((tech, idx) => (
              <span key={tech} className="inline-flex items-center gap-3">
                <span className="text-main">{tech}</span>
                {idx < STACK.length - 1 && <span className="text-muted/60">·</span>}
              </span>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
