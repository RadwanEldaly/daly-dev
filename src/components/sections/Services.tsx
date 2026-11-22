"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpLeft, ArrowUpRight, Check, Zap, Gauge, Layers } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { landingCopy } from "@/content/landing";
import { FadeIn } from "@/components/ui/FadeIn";
import { RevealText } from "@/components/motion/RevealText";
import { cn } from "@/lib/utils";

/**
 * Live Monochrome Micro-UI Widget 1: Interactive B&W Checkout Switcher (InstaPay <-> COD)
 */
function EcommerceMicroWidget({ isAr }: { isAr: boolean }) {
  const [method, setMethod] = useState<"instapay" | "cod">("instapay");

  return (
    <div className="w-full p-4 rounded-xl border border-black/[0.08] dark:border-white/[0.1] bg-neutral-50 dark:bg-neutral-900/60 font-mono text-xs select-none">
      {/* Switcher Toggle Bar */}
      <div className="flex items-center justify-between mb-3.5 pb-2.5 border-b border-black/[0.06] dark:border-white/[0.08]">
        <span className="text-[10px] uppercase tracking-wider text-muted font-semibold">
          {isAr ? "نظام الدفع المباشر" : "Checkout Engine"}
        </span>
        <div className="flex items-center gap-1 bg-black/[0.06] dark:bg-white/[0.08] p-0.5 rounded-lg" dir="ltr">
          <button
            type="button"
            onClick={() => setMethod("instapay")}
            className={cn(
              "px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all cursor-pointer",
              method === "instapay"
                ? "bg-black text-white dark:bg-white dark:text-black shadow-xs"
                : "text-muted hover:text-main"
            )}
          >
            InstaPay
          </button>
          <button
            type="button"
            onClick={() => setMethod("cod")}
            className={cn(
              "px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all cursor-pointer",
              method === "cod"
                ? "bg-black text-white dark:bg-white dark:text-black shadow-xs"
                : "text-muted hover:text-main"
            )}
          >
            COD
          </button>
        </div>
      </div>

      {/* Dynamic State Feedback */}
      {method === "instapay" ? (
        <div className="space-y-1.5 text-[11px] text-secondary">
          <div className="flex items-center justify-between">
            <span className="text-muted">{isAr ? "المسار:" : "Route:"}</span>
            <span className="font-semibold text-main font-latin" dir="ltr">@dalydev.ipn</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted">{isAr ? "زمن التحقق:" : "Latency:"}</span>
            <span className="text-main flex items-center gap-1">
              <Zap className="w-3 h-3 text-neutral-400 dark:text-neutral-500" />
              <span>18ms</span>
            </span>
          </div>
          <div className="pt-1 flex items-center gap-1.5 text-[10px] text-neutral-500 dark:text-neutral-400">
            <Check className="w-3 h-3 stroke-[3]" />
            <span>{isAr ? "تأكيد لحظي عبر الإشعار البنكي" : "Instant Bank Webhook Verified"}</span>
          </div>
        </div>
      ) : (
        <div className="space-y-1.5 text-[11px] text-secondary">
          <div className="flex items-center justify-between">
            <span className="text-muted">{isAr ? "طريقة التحصيل:" : "Settlement:"}</span>
            <span className="font-semibold text-main">{isAr ? "عند الاستلام" : "Cash On Delivery"}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted">{isAr ? "تأكيد الطلب:" : "Verification:"}</span>
            <span className="text-main">SMS + WhatsApp</span>
          </div>
          <div className="pt-1 flex items-center gap-1.5 text-[10px] text-neutral-500 dark:text-neutral-400">
            <Check className="w-3 h-3 stroke-[3]" />
            <span>{isAr ? "تحديث تلقائي لحالة الشحنة" : "Auto Courier Sync Active"}</span>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * Live Monochrome Micro-UI Widget 2: Dashboard Analytics Readout & Sparkline
 */
function DashboardMicroWidget({ isAr }: { isAr: boolean }) {
  return (
    <div className="w-full p-4 rounded-xl border border-black/[0.08] dark:border-white/[0.1] bg-neutral-50 dark:bg-neutral-900/60 font-mono text-xs select-none">
      <div className="flex items-center justify-between mb-2 pb-2 border-b border-black/[0.06] dark:border-white/[0.08]">
        <span className="text-[10px] uppercase tracking-wider text-muted font-semibold">
          {isAr ? "لوحة الإدارة والتحليلات" : "Executive Telemetry"}
        </span>
        <span className="flex items-center gap-1.5 text-[10px] text-neutral-500 dark:text-neutral-400">
          <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 dark:bg-white animate-pulse" />
          <span>Live 12ms</span>
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-2.5">
        <div>
          <span className="text-[10px] text-muted block mb-0.5">{isAr ? "الطلبات النشطة" : "Active Orders"}</span>
          <span className="text-sm font-bold text-main font-latin" dir="ltr">1,428 <span className="text-[10px] font-normal text-muted">+38%</span></span>
        </div>
        <div>
          <span className="text-[10px] text-muted block mb-0.5">{isAr ? "صافي المبيعات" : "Net Volume"}</span>
          <span className="text-sm font-bold text-main font-latin" dir="ltr">EGP 482k</span>
        </div>
      </div>

      {/* Pure SVG Sparkline Chart */}
      <div className="h-8 w-full relative pt-1" dir="ltr">
        <svg viewBox="0 0 200 32" className="w-full h-full overflow-visible">
          <path
            d="M 0,26 Q 30,22 60,24 T 120,14 T 160,8 L 200,4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="text-neutral-800 dark:text-neutral-200"
          />
          <circle cx="200" cy="4" r="2.5" className="fill-black dark:fill-white" />
        </svg>
      </div>
    </div>
  );
}

/**
 * Live Monochrome Micro-UI Widget 3: Lighthouse Performance 100 & Zero-Bloat Gauge
 */
function LighthouseMicroWidget({ isAr }: { isAr: boolean }) {
  return (
    <div className="w-full p-4 rounded-xl border border-black/[0.08] dark:border-white/[0.1] bg-neutral-50 dark:bg-neutral-900/60 font-mono text-xs select-none">
      <div className="flex items-center justify-between mb-3 pb-2 border-b border-black/[0.06] dark:border-white/[0.08]">
        <span className="text-[10px] uppercase tracking-wider text-muted font-semibold">
          {isAr ? "مؤشرات السرعة الفائقة" : "Core Web Vitals"}
        </span>
        <span className="text-[10px] font-bold text-main">Score 100/100</span>
      </div>

      <div className="flex items-center justify-between gap-3">
        {/* Score Ring */}
        <div className="w-12 h-12 rounded-full border-2 border-black dark:border-white flex flex-col items-center justify-center shrink-0">
          <span className="text-sm font-bold text-main font-latin leading-none">100</span>
          <span className="text-[8px] text-muted uppercase font-latin">Perf</span>
        </div>

        {/* Metric Badges */}
        <div className="flex-1 space-y-1 text-[11px]">
          <div className="flex items-center justify-between text-secondary">
            <span className="text-muted">LCP</span>
            <span className="font-semibold text-main font-latin" dir="ltr">&lt; 0.4s</span>
          </div>
          <div className="flex items-center justify-between text-secondary">
            <span className="text-muted">CLS</span>
            <span className="font-semibold text-main font-latin" dir="ltr">0.000</span>
          </div>
          <div className="flex items-center justify-between text-secondary">
            <span className="text-muted">FID</span>
            <span className="font-semibold text-main font-latin" dir="ltr">2ms</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Live Monochrome Micro-UI Widget 4: Rapid 4-Node Delivery Timeline Rail
 */
function TimelineMicroWidget({ isAr }: { isAr: boolean }) {
  const steps = isAr
    ? [
        { day: "يوم 1", label: "التخطيط" },
        { day: "يوم 3", label: "البرمجة" },
        { day: "يوم 5", label: "الاختبار" },
        { day: "يوم 7", label: "الإطلاق" },
      ]
    : [
        { day: "Day 1", label: "Scope" },
        { day: "Day 3", label: "Code" },
        { day: "Day 5", label: "QA" },
        { day: "Day 7", label: "Launch" },
      ];

  return (
    <div className="w-full p-4 rounded-xl border border-black/[0.08] dark:border-white/[0.1] bg-neutral-50 dark:bg-neutral-900/60 font-mono text-xs select-none">
      <div className="flex items-center justify-between mb-3 pb-2 border-b border-black/[0.06] dark:border-white/[0.08]">
        <span className="text-[10px] uppercase tracking-wider text-muted font-semibold">
          {isAr ? "دورة التسليم السريع" : "Sprint Velocity"}
        </span>
        <span className="text-[10px] font-bold text-main">3–7 Days</span>
      </div>

      <div className="relative pt-2 pb-1">
        {/* Rail Line */}
        <div className="absolute top-4 inset-x-2 h-px bg-black/15 dark:bg-white/20" />

        <div className="grid grid-cols-4 gap-1 relative z-10 text-center">
          {steps.map((st, i) => (
            <div key={i} className="flex flex-col items-center">
              <span className="w-2.5 h-2.5 rounded-full bg-black dark:bg-white ring-4 ring-neutral-50 dark:ring-neutral-900/90 mb-1.5" />
              <span className="text-[10px] font-bold text-main">{st.day}</span>
              <span className="text-[9px] text-muted truncate max-w-full">{st.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Services() {
  const { locale } = useLanguage();
  const copy = landingCopy[locale].services;
  const isAr = locale === "ar";
  const Arrow = isAr ? ArrowUpLeft : ArrowUpRight;
  const servicesHref = isAr ? "/services" : "/en/services";

  return (
    <section id="services" className="py-20 lg:py-28 bg-white dark:bg-black transition-colors">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Section Header: Swiss Architectural typography */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12 lg:mb-16">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-xs uppercase tracking-widest text-muted">
                02 // {isAr ? "القدرات الهندسية" : "Capabilities"}
              </span>
            </div>
            <RevealText
              as="h2"
              text={copy.title}
              className="text-[clamp(1.75rem,3vw,2.75rem)] font-semibold text-main leading-tight mb-2"
            />
            <p className="text-base text-secondary max-w-2xl">
              {isAr
                ? "برمجيات مخصصة ومصممة بأعلى معايير الدقة والسرعة لمساعدة الشركات على التوسع ومضاعفة المبيعات."
                : "Engineered software architectures designed for uncompromising speed, conversion, and business scale."}
            </p>
          </div>

          <Link href={servicesHref} className="btn-secondary shrink-0 hidden sm:inline-flex">
            <span>{copy.more}</span>
            <Arrow className="w-4 h-4 shrink-0" />
          </Link>
        </div>

        {/* Swiss Architectural Hairline Grid with Crosshairs */}
        <div className="relative border-t border-s border-neutral-200 dark:border-neutral-800 grid grid-cols-1 md:grid-cols-2">
          {/* Subtle + Crosshairs at outer intersections */}
          <span className="absolute -top-1.5 -start-1.5 font-mono text-[11px] text-neutral-400 dark:text-neutral-600 select-none pointer-events-none">+</span>
          <span className="absolute -top-1.5 -end-1.5 font-mono text-[11px] text-neutral-400 dark:text-neutral-600 select-none pointer-events-none">+</span>
          <span className="absolute -bottom-1.5 -start-1.5 font-mono text-[11px] text-neutral-400 dark:text-neutral-600 select-none pointer-events-none">+</span>
          <span className="absolute -bottom-1.5 -end-1.5 font-mono text-[11px] text-neutral-400 dark:text-neutral-600 select-none pointer-events-none">+</span>

          {copy.items.map((s, i) => {
            const indexStr = `0${i + 1}`;

            return (
              <FadeIn
                key={s.id}
                delay={0.05 * i}
                className="border-b border-e border-neutral-200 dark:border-neutral-800 p-6 sm:p-8 lg:p-10 flex flex-col justify-between relative group hover:bg-neutral-50/50 dark:hover:bg-neutral-900/30 transition-colors"
              >
                <div>
                  {/* Card Header: Index Number & Title */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs font-semibold uppercase tracking-widest text-muted" dir="ltr">
                      {indexStr}
                    </span>
                    <Link
                      href={servicesHref}
                      className="p-1 rounded-md text-muted hover:text-main transition-colors"
                      aria-label={s.title}
                    >
                      <Arrow className="w-4 h-4 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                    </Link>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-main mb-2">
                    {s.title}
                  </h3>
                  <p className="text-sm text-secondary leading-relaxed mb-6">
                    {s.line}
                  </p>
                </div>

                {/* Embedded Live Monochrome Micro-UI Widget */}
                <div className="mt-2 mb-6">
                  {s.id === "ecommerce" && <EcommerceMicroWidget isAr={isAr} />}
                  {s.id === "corporate" && <DashboardMicroWidget isAr={isAr} />}
                  {s.id === "landing-pages" && <LighthouseMicroWidget isAr={isAr} />}
                  {s.id === "shopify" && <TimelineMicroWidget isAr={isAr} />}
                </div>

                <Link
                  href={servicesHref}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-main hover:text-secondary transition-colors self-start font-mono uppercase tracking-wider"
                >
                  <span>{isAr ? "عرض المواصفات" : "View Specs"}</span>
                  <Arrow className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                </Link>
              </FadeIn>
            );
          })}
        </div>

        {/* Mobile View All Link */}
        <div className="mt-8 text-center sm:hidden">
          <Link href={servicesHref} className="btn-secondary w-full">
            <span>{copy.more}</span>
            <Arrow className="w-4 h-4 shrink-0" />
          </Link>
        </div>
      </div>
    </section>
  );
}
