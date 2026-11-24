"use client";

import { useLanguage } from "@/context/LanguageContext";
import { TechLogo } from "@/components/ui/TechLogo";
import { getTech, type TechId } from "@/content/tech";
import { cn } from "@/lib/utils";

const MARQUEE_TECH_IDS: TechId[] = [
  "nextjs",
  "shopify",
  "supabase",
  "typescript",
  "tailwindcss",
];

// Repeat 4x per group (~3,400px+ wide) so 1920px and 2560px viewports never show empty edges.
const REPEATED_GROUP: TechId[] = [
  ...MARQUEE_TECH_IDS,
  ...MARQUEE_TECH_IDS,
  ...MARQUEE_TECH_IDS,
  ...MARQUEE_TECH_IDS,
];

function MarqueeItem({ id, isExtra }: { id: TechId; isExtra: boolean }) {
  const tech = getTech(id);

  return (
    <div
      className={cn(
        "inline-flex items-center px-6 sm:px-8 text-[20px] sm:text-[22px] font-medium text-main select-none shrink-0",
        isExtra && "tech-marquee-extra"
      )}
    >
      <span className="inline-flex items-center gap-2.5">
        <TechLogo id={id} size={30} surface="light" withLabel />
        <span>{tech.name}</span>
      </span>
    </div>
  );
}

export function TechStrip() {
  const { locale } = useLanguage();
  const isAr = locale === "ar";

  return (
    <section className="w-full py-14 sm:py-18 bg-bg text-main transition-colors">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 mb-8">
        <p className="text-center text-sm sm:text-base text-secondary font-normal">
          {isAr ? "نُطوّر بتقنيات حديثة" : "Built with modern technology"}
        </p>

        {/* Screen-Reader Accessible Single List */}
        <ul className="sr-only">
          {MARQUEE_TECH_IDS.map((id) => (
            <li key={id}>{getTech(id).name}</li>
          ))}
        </ul>
      </div>

      {/* Full-width Seamless CSS Marquee (dir="ltr" on viewport so RTL never anchors right edge) */}
      <div className="tech-marquee-viewport py-2 w-full" dir="ltr" aria-hidden="true">
        <div className="tech-marquee-track">
          <div className="flex items-center shrink-0">
            {REPEATED_GROUP.map((id, i) => (
              <MarqueeItem key={`g1-${i}`} id={id} isExtra={i >= MARQUEE_TECH_IDS.length} />
            ))}
          </div>

          <div className="tech-marquee-dup flex items-center shrink-0">
            {REPEATED_GROUP.map((id, i) => (
              <MarqueeItem key={`g2-${i}`} id={id} isExtra={true} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
