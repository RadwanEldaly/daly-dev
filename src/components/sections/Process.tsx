"use client";

import { useLanguage } from "@/context/LanguageContext";
import { FadeIn } from "@/components/ui/FadeIn";
import { RevealText } from "@/components/motion/RevealText";

export function Process() {
  const { content, locale } = useLanguage();
  const process = content.howWeWork;
  const isAr = locale === "ar";

  return (
    <section id="process" className="py-20 lg:py-28 bg-surface-2 transition-colors">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Head */}
        <div className="max-w-2xl mb-14 lg:mb-16">
          <p className="text-xs text-muted font-medium uppercase tracking-wider mb-2">
            {process.badge}
          </p>
          <RevealText
            as="h2"
            text={process.title}
            className="text-[clamp(1.75rem,3vw,2.75rem)] font-semibold text-main leading-tight mb-3"
          />
          <p className="text-base text-secondary">
            {process.subtitle}
          </p>
        </div>

        {/* Pure CSS Sticky Stacked Cards */}
        <div className="relative space-y-6 sm:space-y-8">
          {process.steps.map((step, idx) => (
            <div
              key={step.step}
              style={{ "--stack-idx": idx } as React.CSSProperties}
              className="stack-card card-classic p-8 sm:p-12 bg-surface rounded-[24px] shadow-sm flex flex-col justify-between"
            >
              <div>
                <span className="font-mono text-2xl sm:text-3xl font-medium text-neutral-400 dark:text-neutral-600 block mb-4" dir="ltr">
                  {idx + 1}
                </span>
                <h3 className="text-xl sm:text-3xl font-semibold text-main mb-3">
                  {step.title}
                </h3>
                <p className="text-sm sm:text-base text-secondary leading-relaxed max-w-2xl">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
