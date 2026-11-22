"use client";

import { useLanguage } from "@/context/LanguageContext";
import { FadeIn } from "@/components/ui/FadeIn";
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

export function TechStrip() {
  const { locale } = useLanguage();
  const isAr = locale === "ar";

  const metrics = isAr
    ? [
        { label: "أداء فائق معتمد", code: "99+ SCORE" },
        { label: "كود مخصص 100%", code: "100% HAND-CODED" },
      ]
    : [
        { label: "Lighthouse Performance", code: "99+ SCORE" },
        { label: "100% Custom Engineering", code: "100% HAND-CODED" },
      ];

  return (
    <section className="w-full bg-white dark:bg-black border-y border-black/[0.08] dark:border-white/[0.08] transition-colors">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <FadeIn className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x lg:rtl:divide-x-reverse divide-black/[0.08] dark:divide-white/[0.08]">
          {/* Left Column (span 8): Tech Stack Rail */}
          <div className="lg:col-span-8 py-5 sm:py-6 lg:pe-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs sm:text-[13px] font-medium text-neutral-500 dark:text-neutral-400 shrink-0">
              {isAr ? "نُطوّر باستخدام" : "Engineered with"}
            </span>

            <div
              className="flex flex-wrap items-center justify-center sm:justify-end gap-x-5 sm:gap-x-6 gap-y-2.5 text-xs font-mono text-neutral-400 dark:text-neutral-500"
              dir="ltr"
            >
              {TECH_STACK.map((tech) => {
                const Icon = tech.icon;
                return (
                  <div
                    key={tech.name}
                    className="inline-flex items-center gap-1.5 opacity-65 hover:opacity-100 text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white transition-all duration-200 select-none group cursor-default"
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:scale-110" />
                    <span className="text-[12px] font-medium tracking-tight">{tech.name}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column (span 4): Unique Engineering Metrics (Breathable 2-col on mobile, spacious on desktop) */}
          <div className="lg:col-span-4 py-4 sm:py-6 lg:ps-8 flex items-center justify-center lg:justify-end">
            <div className="w-full grid grid-cols-2 divide-x rtl:divide-x-reverse divide-black/[0.08] dark:divide-white/[0.08]">
              {metrics.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col text-center ${
                    idx === 0 ? "pe-4 sm:pe-6" : "ps-4 sm:ps-6"
                  }`}
                >
                  <span
                    className="font-mono text-xs sm:text-[11px] font-bold text-main tracking-tight uppercase"
                    dir="ltr"
                  >
                    {m.code}
                  </span>
                  <span className="text-[11px] text-neutral-500 dark:text-neutral-400 truncate mt-0.5">
                    {m.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
