"use client";

import { RevealText } from "@/components/motion/RevealText";
import { useLanguage } from "@/context/LanguageContext";
import { landingCopy } from "@/content/landing";
import { HeroBackground } from "@/components/sections/HeroBackground";
import { cn } from "@/lib/utils";

/**
 * Minimal Hero Section.
 * Contains only: full-bleed background (HeroBackground) and the H1.
 * Height 100svh, centered on both axes.
 */
export function Hero() {
  const { locale } = useLanguage();
  const copy = landingCopy[locale].hero;
  const isAr = locale === "ar";

  return (
    <section
      id="hero"
      className="relative w-full h-[100svh] min-h-[100svh] flex items-center justify-center overflow-hidden bg-bg text-main px-4 sm:px-6 lg:px-8 select-none"
    >
      {/* Full-bleed background with one-time scale entrance */}
      <HeroBackground />

      {/* Centered H1 Container */}
      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center justify-center text-center">
        <RevealText
          as="h1"
          immediate
          text={copy.heading}
          highlight={copy.highlight}
          className={cn(
            "text-[clamp(1.75rem,4.2vw,3.5rem)] font-bold text-main leading-[1.25] [text-wrap:balance] md:whitespace-nowrap",
            isAr ? "" : "tracking-tight"
          )}
        />
      </div>
    </section>
  );
}
