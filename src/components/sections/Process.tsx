"use client";

import { useLanguage } from "@/context/LanguageContext";
import { FadeIn } from "@/components/ui/FadeIn";
import { RevealText } from "@/components/motion/RevealText";

export function Process() {
  const { content } = useLanguage();
  const process = content.howWeWork;

  return (
    <section id="process" className="py-16 sm:py-24 lg:py-32 bg-bg text-main transition-colors">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-14 lg:mb-16">
          <RevealText
            as="h2"
            text={process.title}
            className="text-[clamp(1.75rem,3.4vw,2.85rem)] font-bold text-main leading-[1.2] mb-3"
          />
          <p className="text-base text-secondary leading-relaxed">
            {process.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
          {process.steps.map((step, idx) => (
            <FadeIn key={step.step} delay={0.07 * Math.min(idx, 5)}>
              <div className="space-y-3">
                <h3 className="text-xl sm:text-2xl font-semibold text-main">
                  {step.title}
                </h3>
                <p className="text-sm sm:text-base text-secondary leading-relaxed">
                  {step.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
