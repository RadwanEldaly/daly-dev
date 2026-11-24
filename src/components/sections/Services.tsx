"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpLeft,
  ArrowUpRight,
  Check,
  Zap,
  ShoppingBag,
  Building2,
  Rocket,
  Layers,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLanguage } from "@/context/LanguageContext";
import { landingCopy } from "@/content/landing";
import { RevealText } from "@/components/motion/RevealText";
import { EASE_OUT_EXPO } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

type ServiceId = "ecommerce" | "corporate" | "landing-pages" | "shopify";

const SERVICE_ICONS: Record<ServiceId, React.ElementType> = {
  ecommerce: ShoppingBag,
  corporate: Building2,
  "landing-pages": Rocket,
  shopify: Layers,
};

/**
 * Stage Preview 1: Interactive Checkout & Instant Verification (InstaPay / COD)
 */
function EcommerceStage({ isAr }: { isAr: boolean }) {
  const [method, setMethod] = useState<"instapay" | "cod">("instapay");

  return (
    <div className="relative w-full max-w-[460px] mx-auto select-none">
      {/* Floating Top Micro-Badge */}
      <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl border border-border-strong bg-surface shadow-md text-[11px] font-mono text-main absolute -top-4 -end-3 z-20">
        <span className="w-2 h-2 rounded-full bg-whatsapp animate-pulse" />
        <span>{isAr ? "تأكيد تلقائي 18ms" : "Auto-Verified 18ms"}</span>
      </div>

      {/* Main Elevated Preview Card */}
      <div className="rounded-2xl border border-border-strong bg-surface p-5 sm:p-6 shadow-xl relative z-10">
        {/* Header + Live Switcher */}
        <div className="flex items-center justify-between gap-3 pb-4 mb-4 border-b border-border">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-wider text-muted block">
              {isAr ? "بوابة الدفع المباشر" : "Checkout Engine"}
            </span>
            <span className="text-sm font-bold text-main">
              {isAr ? "إتمام الطلب السريع" : "Express Order Flow"}
            </span>
          </div>

          <div
            className="flex items-center gap-1 bg-surface-2 border border-border p-1 rounded-xl font-mono"
            dir="ltr"
          >
            <button
              type="button"
              onClick={() => setMethod("instapay")}
              className={cn(
                "px-3 py-1 rounded-lg text-[11px] font-semibold transition-all cursor-pointer",
                method === "instapay"
                  ? "bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 shadow-xs"
                  : "text-muted hover:text-main"
              )}
            >
              InstaPay
            </button>
            <button
              type="button"
              onClick={() => setMethod("cod")}
              className={cn(
                "px-3 py-1 rounded-lg text-[11px] font-semibold transition-all cursor-pointer",
                method === "cod"
                  ? "bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 shadow-xs"
                  : "text-muted hover:text-main"
              )}
            >
              COD
            </button>
          </div>
        </div>

        {/* Simulated Order Rows */}
        <div className="space-y-3 font-mono text-xs">
          <div className="flex items-center justify-between p-3 rounded-xl bg-surface-2 border border-border">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-main/10 border border-border flex items-center justify-center text-main">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <div>
                <span className="text-main font-semibold block text-xs">
                  {method === "instapay"
                    ? isAr
                      ? "تحويل InstaPay مباشر"
                      : "Instant IPN Transfer"
                    : isAr
                      ? "الدفع عند الاستلام"
                      : "Cash On Delivery"}
                </span>
                <span className="text-[11px] text-muted" dir="ltr">
                  {method === "instapay" ? "@dalydev.ipn" : "SMS + WhatsApp OTP"}
                </span>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-whatsapp/10 text-whatsapp text-[10px] font-semibold">
              <Check className="w-3 h-3 stroke-[2.5]" />
              {isAr ? "جاهز" : "Ready"}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5 text-[11px]">
            <div className="p-3 rounded-xl bg-surface-2 border border-border flex items-center justify-between">
              <span className="text-muted">{isAr ? "الاستجابة" : "Latency"}</span>
              <span className="font-bold text-main flex items-center gap-1" dir="ltr">
                <Zap className="w-3 h-3 text-muted" />
                18ms
              </span>
            </div>
            <div className="p-3 rounded-xl bg-surface-2 border border-border flex items-center justify-between">
              <span className="text-muted">{isAr ? "المخزون" : "Stock"}</span>
              <span className="font-bold text-main">
                {isAr ? "مزامنة فورية" : "Real-time"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Bottom-Start Trust Chip */}
      <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl border border-border-strong bg-surface shadow-md text-[11px] font-mono text-secondary absolute -bottom-4 -start-3 z-20">
        <ShieldCheck className="w-3.5 h-3.5 text-main" />
        <span>{isAr ? "ربط كامل مع لوحة الطلبات" : "Synced with Order Panel"}</span>
      </div>
    </div>
  );
}

/**
 * Stage Preview 2: Executive Telemetry & SEO Visibility
 */
function CorporateStage({ isAr }: { isAr: boolean }) {
  return (
    <div className="relative w-full max-w-[460px] mx-auto select-none">
      {/* Floating SEO Pill */}
      <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl border border-border-strong bg-surface shadow-md text-[11px] font-mono text-main absolute -top-4 -end-3 z-20">
        <TrendingUp className="w-3.5 h-3.5 text-whatsapp" />
        <span>{isAr ? "ظهور أول في Google SEO" : "Google SEO Ranked #1"}</span>
      </div>

      <div className="rounded-2xl border border-border-strong bg-surface p-5 sm:p-6 shadow-xl relative z-10 font-mono">
        <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-border">
          <div>
            <span className="text-[10px] uppercase tracking-wider text-muted block">
              {isAr ? "لوحة الإدارة والتحليلات" : "Executive Telemetry"}
            </span>
            <span className="text-sm font-bold text-main font-sans">
              {isAr ? "نمو الزيارات والطلبات" : "Traffic & Lead Velocity"}
            </span>
          </div>
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-surface-2 border border-border text-[10px] text-main">
            <span className="w-1.5 h-1.5 rounded-full bg-whatsapp animate-pulse" />
            <span>Live 12ms</span>
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-5">
          <div className="p-3.5 rounded-xl bg-surface-2 border border-border">
            <span className="text-[10px] text-muted block mb-1">
              {isAr ? "الطلبات النشطة" : "Active Leads"}
            </span>
            <div className="flex items-baseline gap-2" dir="ltr">
              <span className="text-lg sm:text-xl font-bold text-main">1,428</span>
              <span className="text-[10px] font-semibold text-whatsapp">+38%</span>
            </div>
          </div>
          <div className="p-3.5 rounded-xl bg-surface-2 border border-border">
            <span className="text-[10px] text-muted block mb-1">
              {isAr ? "صافي المبيعات" : "Net Volume"}
            </span>
            <span className="text-lg sm:text-xl font-bold text-main block" dir="ltr">
              EGP 482k
            </span>
          </div>
        </div>

        {/* SVG Sparkline with subtle gradient */}
        <div className="h-20 w-full relative pt-2 px-1 rounded-xl bg-surface-2 border border-border overflow-hidden" dir="ltr">
          <svg viewBox="0 0 240 56" className="w-full h-full overflow-visible">
            <defs>
              <linearGradient id="serviceChartGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="currentColor" stopOpacity="0.18" />
                <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M 0,46 Q 40,38 75,40 T 145,22 T 195,12 L 240,6 L 240,56 L 0,56 Z"
              fill="url(#serviceChartGrad)"
              className="text-main"
            />
            <path
              d="M 0,46 Q 40,38 75,40 T 145,22 T 195,12 L 240,6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-main"
            />
            <circle cx="240" cy="6" r="3.5" className="fill-neutral-950 dark:fill-white" />
          </svg>
        </div>
      </div>
    </div>
  );
}

/**
 * Stage Preview 3: Core Web Vitals 100/100 Performance Gauge
 */
function LandingStage({ isAr }: { isAr: boolean }) {
  const vitals = [
    { key: "LCP", val: "< 0.4s", pct: "96%" },
    { key: "CLS", val: "0.000", pct: "100%" },
    { key: "FID", val: "2ms", pct: "98%" },
  ];

  return (
    <div className="relative w-full max-w-[460px] mx-auto select-none font-mono">
      <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl border border-border-strong bg-surface shadow-md text-[11px] text-main absolute -top-4 -end-3 z-20">
        <Zap className="w-3.5 h-3.5 text-whatsapp" />
        <span>{isAr ? "تحويل أعلى لإعلاناتك" : "Ad-Ready Conversion"}</span>
      </div>

      <div className="rounded-2xl border border-border-strong bg-surface p-5 sm:p-6 shadow-xl relative z-10">
        <div className="flex items-center justify-between pb-3.5 mb-5 border-b border-border">
          <div>
            <span className="text-[10px] uppercase tracking-wider text-muted block">
              Core Web Vitals
            </span>
            <span className="text-sm font-bold text-main font-sans">
              {isAr ? "أداء فائق بدون أي بطء" : "Zero-Bloat Architecture"}
            </span>
          </div>
          <span className="px-2.5 py-1 rounded-lg bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 text-[11px] font-bold" dir="ltr">
            100 / 100
          </span>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-5">
          {/* Circular Score Ring */}
          <div className="w-20 h-20 rounded-full border-[3px] border-neutral-950 dark:border-white flex flex-col items-center justify-center shrink-0 bg-surface-2 shadow-inner">
            <span className="text-2xl font-bold text-main leading-none">100</span>
            <span className="text-[9px] text-muted uppercase mt-1 tracking-wider">Perf</span>
          </div>

          {/* Metric Bars */}
          <div className="flex-1 w-full space-y-3 text-xs">
            {vitals.map((v) => (
              <div key={v.key} className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-muted font-semibold">{v.key}</span>
                  <span className="font-bold text-main" dir="ltr">
                    {v.val}
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-surface-2 overflow-hidden border border-border">
                  <div className="h-full bg-neutral-950 dark:bg-white rounded-full" style={{ width: v.pct }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Stage Preview 4: Shopify Liquid & 7-Day Launch Pipeline
 */
function ShopifyStage({ isAr }: { isAr: boolean }) {
  const steps = isAr
    ? [
        { day: "يوم 1", label: "التخطيط", status: "مكتمل" },
        { day: "يوم 3", label: "تخصيص Liquid", status: "نشط" },
        { day: "يوم 5", label: "Cart Drawer", status: "جاهز" },
        { day: "يوم 7", label: "الإطلاق", status: "مباشر" },
      ]
    : [
        { day: "Day 1", label: "Architecture", status: "Done" },
        { day: "Day 3", label: "Custom Liquid", status: "Active" },
        { day: "Day 5", label: "Cart Drawer", status: "Ready" },
        { day: "Day 7", label: "Live Launch", status: "Shipped" },
      ];

  return (
    <div className="relative w-full max-w-[460px] mx-auto select-none font-mono">
      <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl border border-border-strong bg-surface shadow-md text-[11px] text-main absolute -top-4 -end-3 z-20">
        <Layers className="w-3.5 h-3.5 text-main" />
        <span>Shopify OS 2.0</span>
      </div>

      <div className="rounded-2xl border border-border-strong bg-surface p-5 sm:p-6 shadow-xl relative z-10">
        <div className="flex items-center justify-between pb-3.5 mb-5 border-b border-border">
          <div>
            <span className="text-[10px] uppercase tracking-wider text-muted block">
              {isAr ? "دورة التسليم السريع" : "Sprint Pipeline"}
            </span>
            <span className="text-sm font-bold text-main font-sans">
              {isAr ? "تطوير وتخصيص ثيمات Shopify" : "Custom Theme Engineering"}
            </span>
          </div>
          <span className="text-[11px] font-bold text-main px-2.5 py-1 rounded-lg bg-surface-2 border border-border" dir="ltr">
            3–7 Days
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {steps.map((st, idx) => (
            <div
              key={idx}
              className={cn(
                "p-3 rounded-xl border text-center flex flex-col items-center justify-between gap-1.5",
                idx === 3
                  ? "bg-neutral-950 text-white border-neutral-950 dark:bg-white dark:text-neutral-950 dark:border-white"
                  : "bg-surface-2 text-main border-border"
              )}
            >
              <span
                className={cn(
                  "text-[10px] font-bold",
                  idx === 3 ? "text-bg/80" : "text-muted"
                )}
              >
                {st.day}
              </span>
              <span className="text-[11px] font-semibold font-sans leading-tight">
                {st.label}
              </span>
              <span
                className={cn(
                  "text-[9px] px-1.5 py-0.5 rounded font-semibold",
                  idx === 3
                    ? "bg-bg/15 text-bg"
                    : "bg-surface border border-border text-secondary"
                )}
              >
                {st.status}
              </span>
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
  const shouldReduce = useReducedMotion();

  const [activeId, setActiveId] = useState<ServiceId>(
    (copy.items[0]?.id as ServiceId) || "ecommerce"
  );

  return (
    <section
      id="services"
      className="py-20 lg:py-28 bg-bg transition-colors"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Centered Premium Section Header (matching reference structure) */}
        <div className="text-center max-w-2xl mx-auto mb-14 lg:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-border bg-surface text-xs font-medium text-secondary mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-neutral-950 dark:bg-white" />
            <span>{isAr ? "القدرات الهندسية" : "Capabilities"}</span>
          </div>

          <RevealText
            as="h2"
            text={copy.title}
            className="text-[clamp(1.85rem,3.4vw,2.85rem)] font-semibold text-main leading-tight mb-3"
          />

          <p className="text-sm sm:text-base text-secondary leading-relaxed">
            {isAr
              ? "برمجيات مخصصة ومصممة بأعلى معايير الدقة والسرعة لمساعدة الشركات على التوسع ومضاعفة المبيعات."
              : "Engineered software architectures designed for uncompromising speed, conversion, and business scale."}
          </p>
        </div>

        {/* 2-Column Interactive Feature Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Interactive Service Selector List */}
          <div
            className="lg:col-span-5 flex flex-col gap-2.5"
            role="tablist"
            aria-label={copy.title}
          >
            {copy.items.map((s) => {
              const id = s.id as ServiceId;
              const isActive = activeId === id;
              const Icon = SERVICE_ICONS[id] || Layers;

              return (
                <div
                  key={s.id}
                  className={cn(
                    "w-full text-start rounded-2xl transition-all duration-200",
                    isActive
                      ? "p-5 sm:p-6 bg-surface border border-border-strong shadow-sm"
                      : "bg-transparent border border-transparent hover:bg-surface/60 hover:border-border"
                  )}
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveId(id)}
                    className={cn(
                      "w-full text-start flex items-center gap-3.5 cursor-pointer rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand",
                      !isActive && "px-5 py-4"
                    )}
                  >
                    <div
                      className={cn(
                        "w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors",
                        isActive
                          ? "bg-neutral-950 text-white dark:bg-white dark:text-neutral-950"
                          : "bg-surface-2 border border-border text-muted"
                      )}
                    >
                      <Icon className="w-4 h-4" />
                    </div>

                    <span
                      className={cn(
                        "text-base sm:text-lg transition-colors",
                        isActive ? "font-bold text-main" : "font-medium text-secondary"
                      )}
                    >
                      {s.title}
                    </span>
                  </button>

                  {isActive && (
                    <div className="mt-3 ps-[50px] space-y-3">
                      <p className="text-sm text-secondary leading-relaxed">
                        {s.line}
                      </p>
                      <Link
                        href={servicesHref}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-main hover:text-secondary transition-colors font-mono uppercase tracking-wider"
                      >
                        <span>{isAr ? "عرض المواصفات" : "View Specs"}</span>
                        <Arrow className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right/End Atmospheric Showcase Stage */}
          <div className="lg:col-span-7">
            <div className="relative rounded-[24px] border border-border bg-surface-2 overflow-hidden p-6 sm:p-10 lg:p-12 min-h-[360px] sm:min-h-[420px] flex items-center justify-center">
              {/* Architectural Dot Matrix Backdrop */}
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-[0.35] dark:opacity-[0.18] pointer-events-none"
                style={{
                  backgroundImage:
                    "radial-gradient(var(--border-strong) 1px, transparent 1px)",
                  backgroundSize: "20px 20px",
                }}
              />

              {/* Soft Monochrome Atmospheric Glow */}
              <div
                aria-hidden="true"
                className="absolute -top-24 -end-24 w-72 h-72 rounded-full bg-neutral-950/[0.04] dark:bg-white/[0.05] blur-3xl pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-24 -start-24 w-72 h-72 rounded-full bg-neutral-950/[0.03] dark:bg-white/[0.04] blur-3xl pointer-events-none"
              />

              {/* Animated Preview Stage */}
              <div className="relative z-10 w-full">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeId}
                    initial={shouldReduce ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={shouldReduce ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
                    transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                  >
                    {activeId === "ecommerce" && <EcommerceStage isAr={isAr} />}
                    {activeId === "corporate" && <CorporateStage isAr={isAr} />}
                    {activeId === "landing-pages" && <LandingStage isAr={isAr} />}
                    {activeId === "shopify" && <ShopifyStage isAr={isAr} />}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <Link href={servicesHref} className="btn-secondary inline-flex">
            <span>{copy.more}</span>
            <Arrow className="w-4 h-4 shrink-0" />
          </Link>
        </div>
      </div>
    </section>
  );
}
