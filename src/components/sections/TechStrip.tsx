"use client";

import { useLanguage } from "@/context/LanguageContext";
import { FadeIn } from "@/components/ui/FadeIn";
import { CountUp } from "@/components/motion/CountUp";
import {
  NextjsIcon,
  ShopifyIcon,
  SupabaseIcon,
  TypeScriptIcon,
  TailwindIcon,
} from "@/components/ui/Icons";

const TECH_STACK = [
  { name: "Next.js", icon: NextjsIcon },
  { name: "Shopify", icon: ShopifyIcon },
  { name: "Supabase", icon: SupabaseIcon },
  { name: "TypeScript", icon: TypeScriptIcon },
  { name: "Tailwind CSS", icon: TailwindIcon },
];

const REPEATED_GROUP = [...TECH_STACK, ...TECH_STACK, ...TECH_STACK, ...TECH_STACK];

export function TechStrip() {
  const { locale } = useLanguage();
  const isAr = locale === "ar";

  return (
    <section className="w-full py-10 sm:py-12 bg-bg text-main transition-colors">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Eyebrow Label */}
        <p
          className="text-center font-mono text-[11px] sm:text-xs uppercase tracking-[0.18em] text-muted mb-6"
          dir={isAr ? "rtl" : "ltr"}
        >
          {isAr ? "نُطوّر بتقنيات حديثة" : "BUILT WITH MODERN TECHNOLOGY"}
        </p>

        {/* Screen-Reader Accessible Single List */}
        <ul className="sr-only">
          {TECH_STACK.map((t) => (
            <li key={t.name}>{t.name}</li>
          ))}
        </ul>

        {/* Pure CSS Infinite Marquee (LTR track so -50% seam never flips) */}
        <div className="tech-marquee-viewport py-2" aria-hidden="true">
          <div className="tech-marquee-track" dir="ltr">
            {/* Group 1 (4x repeated > 1440px) */}
            <div className="flex items-center shrink-0">
              {REPEATED_GROUP.map((tech, i) => {
                const Icon = tech.icon;
                return (
                  <div
                    key={`g1-${i}`}
                    className="inline-flex items-center gap-2.5 px-6 sm:px-8 text-xl sm:text-2xl font-medium text-muted hover:text-main transition-colors duration-200 select-none shrink-0"
                  >
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
                    <span className="tracking-tight">{tech.name}</span>
                  </div>
                );
              })}
            </div>

            {/* Group 2 (Identical duplicate for seamless -50% loop) */}
            <div className="tech-marquee-dup flex items-center shrink-0">
              {REPEATED_GROUP.map((tech, i) => {
                const Icon = tech.icon;
                return (
                  <div
                    key={`g2-${i}`}
                    className="inline-flex items-center gap-2.5 px-6 sm:px-8 text-xl sm:text-2xl font-medium text-muted hover:text-main transition-colors duration-200 select-none shrink-0"
                  >
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
                    <span className="tracking-tight">{tech.name}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom 2-Column Stats */}
        <FadeIn className="mt-8 pt-6 border-t border-border">
          <div className="grid grid-cols-2 divide-x rtl:divide-x-reverse divide-border max-w-xl mx-auto text-center">
            <div className="px-4">
              <span
                className="font-mono text-sm sm:text-base font-bold text-main tracking-tight uppercase block"
                dir="ltr"
              >
                <CountUp target={99} suffix="+ SCORE" />
              </span>
              <span className="text-xs text-muted block mt-0.5">
                {isAr ? "أداء فائق معتمد" : "Verified Performance"}
              </span>
            </div>

            <div className="px-4">
              <span
                className="font-mono text-sm sm:text-base font-bold text-main tracking-tight uppercase block"
                dir="ltr"
              >
                <CountUp target={100} suffix="% HAND-CODED" />
              </span>
              <span className="text-xs text-muted block mt-0.5">
                {isAr ? "كود مخصص 100%" : "Custom Engineering"}
              </span>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
