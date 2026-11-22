"use client";

import { useLanguage } from "@/context/LanguageContext";
import { FadeIn } from "@/components/ui/FadeIn";
import { RevealText } from "@/components/motion/RevealText";

export function Process() {
  const { content } = useLanguage();
  const process = content.howWeWork;

  return (
    <section id="process" className="py-16 md:py-24 bg-surface-2 border-b border-border transition-colors">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Head */}
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-surface text-brand border border-border mb-4">
            <span>{process.badge}</span>
          </div>
          <RevealText
            as="h2"
            text={process.title}
            className="text-[clamp(1.75rem,3.2vw,2.5rem)] font-bold text-main leading-tight mb-3"
          />
          <p className="text-base text-secondary">
            {process.subtitle}
          </p>
        </div>

        {/* 4 Steps in a row on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {process.steps.map((step, idx) => (
            <FadeIn key={step.step} delay={0.08 * idx} className="h-full">
              <div className="card-classic p-6 bg-surface h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xl font-bold text-brand" dir="ltr">
                      {step.step}
                    </span>
                    <span className="w-2 h-2 rounded-full bg-brand/30" />
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-main mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-secondary leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
