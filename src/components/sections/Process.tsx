"use client";

import { useLanguage } from "@/context/LanguageContext";
import { FadeIn } from "@/components/ui/FadeIn";
import { RevealText } from "@/components/motion/RevealText";
import { MessageSquareText, PanelsTopLeft, Code2, Rocket } from "lucide-react";

export function Process() {
  const { content } = useLanguage();
  const process = content.howWeWork;

  return (
    <section id="process" className="section-pad bg-bg text-main transition-colors">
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5">
          {process.steps.map((step, idx) => {
            const StepIcon = [MessageSquareText, PanelsTopLeft, Code2, Rocket][idx] || Code2;
            return (
              <FadeIn key={step.step} delay={0.05 * Math.min(idx, 5)}>
                <article className="process-step-card">
                  <div className="process-step-card__rail">
                    <span className="process-step-card__number">{step.step}</span>
                    <span className="process-step-card__icon"><StepIcon className="h-5 w-5" strokeWidth={1.7} /></span>
                  </div>
                  <div className="process-step-card__content">
                    <h3 className="text-lg sm:text-xl font-bold text-main">{step.title}</h3>
                    <p className="text-sm sm:text-base text-secondary leading-relaxed">{step.description}</p>
                  </div>
                  <span className="process-step-card__index">0{idx + 1}</span>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
