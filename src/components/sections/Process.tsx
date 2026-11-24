"use client";

import { useLanguage } from "@/context/LanguageContext";
import { FadeIn } from "@/components/ui/FadeIn";
import { RevealText } from "@/components/motion/RevealText";

export function Process() {
  const { content } = useLanguage();
  const process = content.howWeWork;

  return (
    <section id="process" className="py-20 lg:py-28 bg-bg text-main transition-colors">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Head */}
        <div className="max-w-2xl mb-14 lg:mb-16">
          <p className="font-mono text-xs uppercase tracking-widest text-muted mb-3">
            {process.badge}
          </p>
          <RevealText
            as="h2"
            text={process.title}
            className="text-[clamp(1.75rem,3.4vw,2.85rem)] font-bold text-main leading-tight mb-3"
          />
          <p className="text-base text-secondary leading-relaxed">
            {process.subtitle}
          </p>
        </div>

        {/* Hairline Rows with Oversized Mono Numerals */}
        <div className="border-b border-border">
          {process.steps.map((step, idx) => {
            const num = String(idx + 1).padStart(2, "0");
            return (
              <FadeIn key={step.step} delay={0.07 * Math.min(idx, 5)}>
                <div className="border-t border-border py-8 sm:py-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline">
                  <div className="md:col-span-3">
                    <span
                      className="font-mono text-[clamp(48px,7vw,96px)] font-bold leading-none text-muted tabular-nums select-none block"
                      dir="ltr"
                    >
                      {num}
                    </span>
                  </div>

                  <div className="md:col-span-9 space-y-2">
                    <h3 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-main">
                      {step.title}
                    </h3>
                    <p className="text-sm sm:text-base text-secondary leading-relaxed max-w-2xl">
                      {step.description}
                    </p>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
