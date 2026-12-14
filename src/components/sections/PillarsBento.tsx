"use client";

import { PillarsUiContent, PrincipleItem } from "@/content/site";
import { FadeIn } from "@/components/ui/FadeIn";
import { PillarCodeEditor } from "@/components/ui/bento/PillarCodeEditor";
import { PillarCheckout } from "@/components/ui/bento/PillarCheckout";
import { PillarPricing } from "@/components/ui/bento/PillarPricing";
import { PillarChat } from "@/components/ui/bento/PillarChat";
import { cn } from "@/lib/utils";

interface PillarsBentoProps {
  heading: string;
  principles: PrincipleItem[];
  pillarsUi: PillarsUiContent;
}

const BENTO_LAYOUT = [
  {
    spanClass: "lg:col-span-7",
    bgVar: "var(--bento-code-bg)",
    fgVar: "var(--pillar-1-fg)",
    mutedVar: "var(--pillar-1-muted)",
  },
  {
    spanClass: "lg:col-span-5",
    bgVar: "var(--bento-store-bg)",
    fgVar: "var(--pillar-2-fg)",
    mutedVar: "var(--pillar-2-muted)",
  },
  {
    spanClass: "lg:col-span-5",
    bgVar: "var(--bento-pricing-bg)",
    fgVar: "var(--pillar-3-fg)",
    mutedVar: "var(--pillar-3-muted)",
  },
  {
    spanClass: "lg:col-span-7",
    bgVar: "var(--bento-chat-bg)",
    fgVar: "var(--pillar-4-fg)",
    mutedVar: "var(--pillar-4-muted)",
  },
] as const;

function renderPillarVisual(index: number, pillarsUi: PillarsUiContent) {
  switch (index) {
    case 0:
      return <PillarCodeEditor data={pillarsUi.codeEditor} />;
    case 1:
      return <PillarCheckout data={pillarsUi.checkout} />;
    case 2:
      return <PillarPricing data={pillarsUi.pricingDoc} />;
    default:
      return <PillarChat data={pillarsUi.chat} />;
  }
}

export function PillarsBento({
  heading,
  principles,
  pillarsUi,
}: PillarsBentoProps) {
  return (
    <section id="pillars" className="scroll-mt-24">
      <div className="text-start mb-10">
        <h3 className="text-2xl sm:text-3xl font-bold text-main">
          {heading}
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6 items-stretch">
        {principles.map((principle, index) => {
          const layout = BENTO_LAYOUT[index] ?? BENTO_LAYOUT[3];
          return (
            <FadeIn
              key={principle.number}
              delay={index * 0.08}
              duration={0.36}
              className={cn("h-full", layout.spanClass)}
            >
              <article
                className="bento-card bento-card-grain relative h-full overflow-hidden rounded-[20px] sm:rounded-[24px] p-6 lg:p-8 flex flex-col justify-between gap-6 border border-[var(--pillar-card-border)] transition-shadow duration-300 hover:shadow-[0_24px_48px_rgba(0,0,0,0.16)]"
                style={{ background: layout.bgVar }}
              >
                <div className="relative z-10 text-start">
                  <h4
                    className="text-[20px] sm:text-[22px] font-semibold leading-[1.3]"
                    style={{ color: layout.fgVar }}
                  >
                    {principle.title}
                  </h4>
                  <p
                    className="mt-2 text-[14.5px] sm:text-[15.5px] leading-[1.55] max-w-[46ch]"
                    style={{ color: layout.mutedVar }}
                  >
                    {principle.description}
                  </p>
                </div>

                <div className="relative z-10 flex-1 flex items-end -me-6 lg:-me-8 -mb-6 lg:-mb-8 pt-2">
                  {renderPillarVisual(index, pillarsUi)}
                </div>
              </article>
            </FadeIn>
          );
        })}
      </div>
    </section>
  );
}
