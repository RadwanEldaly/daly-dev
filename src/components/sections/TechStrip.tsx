"use client";

import { useLanguage } from "@/context/LanguageContext";
import { FadeIn } from "@/components/ui/FadeIn";

const STACK = [
  { name: "Next.js", label: "Framework" },
  { name: "React", label: "UI" },
  { name: "TypeScript", label: "Type Safety" },
  { name: "Shopify", label: "E-Commerce" },
  { name: "Tailwind CSS", label: "Styling" },
];

export function TechStrip() {
  const { locale } = useLanguage();
  const isAr = locale === "ar";

  return (
    <section className="py-6 sm:py-8 bg-surface-2 border-b border-border transition-colors">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <FadeIn className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-8">
          <p className="text-xs sm:text-sm font-medium text-muted shrink-0 text-center md:text-start">
            {isAr
              ? "التقنيات الحديثة والمعايير الهندسية التي نعتمد عليها:"
              : "Modern engineering standards & technologies we build with:"}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            {STACK.map((tech) => (
              <div
                key={tech.name}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-surface border border-border text-xs sm:text-sm font-semibold font-latin text-main shadow-xs"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-brand" />
                <span>{tech.name}</span>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
