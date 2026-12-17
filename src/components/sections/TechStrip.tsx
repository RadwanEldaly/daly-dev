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
  "google-ads",
  "google-tag-manager",
  "meta",
  "whatsapp",
];

// Repeat 3x per group (~2,900px+ wide) so 1920px and 2560px viewports never show empty edges
// while keeping DOM node count low for smooth 60/120fps GPU compositing.
const REPEATED_GROUP: TechId[] = [
  ...MARQUEE_TECH_IDS,
  ...MARQUEE_TECH_IDS,
  ...MARQUEE_TECH_IDS,
];

function MarqueeItem({
  id,
  isExtra,
  surface,
}: {
  id: TechId;
  isExtra: boolean;
  surface: "light" | "dark";
}) {
  const tech = getTech(id);

  return (
    <div
      className={cn(
        "inline-flex items-center px-5 sm:px-7 font-medium select-none shrink-0",
        surface === "dark"
          ? "text-sm sm:text-[15px] text-white/75"
          : "text-[20px] sm:text-[22px] text-main",
        isExtra && "tech-marquee-extra"
      )}
    >
      <span className="inline-flex items-center gap-2">
        <TechLogo id={id} size={surface === "dark" ? 20 : 30} surface={surface} withLabel />
        <span>{tech.name}</span>
      </span>
    </div>
  );
}

export function TechStrip({ variant = "section" }: { variant?: "section" | "hero" }) {
  const { locale } = useLanguage();
  const isAr = locale === "ar";
  const isHero = variant === "hero";
  const surface = isHero ? "dark" : "light";

  return (
    <div
      className={cn(
        "w-full relative",
        isHero
          ? "z-20 py-3.5 sm:py-4 text-white/80"
          : "py-14 sm:py-18 bg-bg text-main"
      )}
    >
      {/* Pure backdrop blur layer (no background tint, no border seam) isolated from marquee track */}
      {isHero && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 backdrop-blur-md"
        />
      )}

      <div className={cn("relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6", isHero ? "mb-2.5" : "mb-8")}>
        <p
          className={cn(
            "text-center font-normal",
            isHero ? "text-sm text-white/60" : "text-sm sm:text-base text-secondary"
          )}
        >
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
      <div
        className={cn(
          "tech-marquee-viewport relative z-10 py-1 w-full",
          isHero && "opacity-75 hover:opacity-100 transition-opacity duration-300"
        )}
        dir="ltr"
        aria-hidden="true"
      >
        <div className="tech-marquee-track">
          <div className="flex items-center shrink-0">
            {REPEATED_GROUP.map((id, i) => (
              <MarqueeItem
                key={`g1-${i}`}
                id={id}
                surface={surface}
                isExtra={i >= MARQUEE_TECH_IDS.length}
              />
            ))}
          </div>

          <div className="tech-marquee-dup flex items-center shrink-0">
            {REPEATED_GROUP.map((id, i) => (
              <MarqueeItem key={`g2-${i}`} id={id} surface={surface} isExtra={true} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
