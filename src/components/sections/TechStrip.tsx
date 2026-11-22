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
        { label: "تسليم ٣–٧ أيام", code: "3–7 DAYS" },
        { label: "أداء +99", code: "99+ SCORE" },
        { label: "كود مخصص 100%", code: "100% HAND-CODED" },
        { label: "الدفع عند الاستلام و InstaPay", code: "COD & INSTAPAY" },
      ]
    : [
        { label: "3–7 Days Delivery", code: "3–7 DAYS" },
        { label: "99+ Performance", code: "99+ SCORE" },
        { label: "100% Hand-Coded", code: "100% HAND-CODED" },
        { label: "COD & InstaPay Ready", code: "COD & INSTAPAY" },
      ];

  return (
    <section className="w-full bg-white dark:bg-black border-y border-black/[0.08] dark:border-white/[0.08] transition-colors">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <FadeIn className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x lg:rtl:divide-x-reverse divide-black/[0.08] dark:divide-white/[0.08]">
          {/* Left Column (span 7): Tech Stack Rail */}
          <div className="lg:col-span-7 py-5 sm:py-6 lg:pe-8 flex flex-col sm:flex-row items-center sm:items-center justify-between gap-4">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted shrink-0">
              {isAr ? "نُطوّر باستخدام //" : "ENGINEERED WITH //"}
            </span>

            <div
              className="flex flex-wrap items-center justify-center sm:justify-end gap-x-5 gap-y-2 text-xs font-mono text-neutral-400 dark:text-neutral-500"
              dir="ltr"
            >
              {TECH_STACK.map((tech) => {
                const Icon = tech.icon;
                return (
                  <div
                    key={tech.name}
                    className="inline-flex items-center gap-1.5 opacity-60 hover:opacity-100 text-neutral-500 dark:text-neutral-400 hover:text-black dark:hover:text-white transition-all duration-200 select-none group cursor-default"
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:scale-110" />
                    <span className="text-[12px] font-medium tracking-tight">{tech.name}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column (span 5): Architectural Engineering Metrics */}
          <div className="lg:col-span-5 py-5 sm:py-6 lg:ps-8 flex items-center justify-between sm:justify-around gap-3">
            {metrics.map((m, idx) => (
              <div key={idx} className="flex flex-col text-center sm:text-start">
                <span className="font-mono text-[10px] sm:text-[11px] font-bold text-main tracking-tight uppercase" dir="ltr">
                  {m.code}
                </span>
                <span className="text-[10px] text-muted truncate max-w-[120px]">
                  {m.label}
                </span>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
