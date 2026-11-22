"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import {
  Server,
  Database,
  Cpu,
  Layers,
  Activity,
  CheckCircle2,
  Lock,
  ArrowUpLeft,
  ArrowUpRight,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { FadeIn } from "@/components/ui/FadeIn";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { AnimatedCounter } from "@/components/motion/AnimatedCounter";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { SystemShowcaseItem } from "@/content/site";
import { cn } from "@/lib/utils";

export function SystemsView() {
  const { content, locale } = useLanguage();
  const { systemsPage } = content;
  const isAr = locale === "ar";
  const ArrowIcon = isAr ? ArrowUpLeft : ArrowUpRight;

  const [activeId, setActiveId] = useState<string>(systemsPage.items[0]?.id || "eldaly-wood");

  const currentSystem =
    systemsPage.items.find((item) => item.id === activeId) || systemsPage.items[0];

  const consultationWhatsAppUrl = buildWhatsAppUrl(
    isAr
      ? `السلام عليكم، مهتم بالاطلاع على تفاصيل ${currentSystem.title} وبناء منظومة أعمال مخصصة مع Daly Dev.`
      : `Hello, I am interested in ${currentSystem.title} and want to discuss custom enterprise software with Daly Dev.`
  );

  return (
    <div className="py-12 sm:py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Intro Manifesto Bar */}
        <FadeIn className="mb-10 sm:mb-14">
          <div className="p-6 sm:p-8 rounded-2xl bg-surface border border-subtle shadow-xs">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="max-w-3xl">
                <span className="eyebrow-label">
                  <Activity className="w-3.5 h-3.5 text-brand" />
                  <span>{isAr ? "معايير المنظومات التشغيلية" : "Operational Standards"}</span>
                </span>
                <p className="text-base sm:text-lg text-secondary leading-relaxed mt-2 font-medium">
                  {systemsPage.intro}
                </p>
              </div>

              <div className="shrink-0 flex items-center gap-3">
                <a
                  href={consultationWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp"
                >
                  <WhatsAppIcon className="w-4 h-4 fill-current shrink-0 text-white" />
                  <span>{isAr ? "استشارة تقنية لمنظومتك" : "Consult Software Architect"}</span>
                </a>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* System Selector Tab Strip */}
        <div className="mb-8 sm:mb-12">
          <label className="block text-xs font-semibold text-muted uppercase tracking-wider mb-4">
            {systemsPage.tabLabel}
          </label>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {systemsPage.items.map((item) => {
              const isActive = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className={cn(
                    "text-start p-4 sm:p-5 rounded-xl border transition-all duration-300 relative select-none",
                    isActive
                      ? "bg-surface border-brand shadow-sm"
                      : "bg-surface-2 border-subtle hover:border-brand-border text-secondary"
                  )}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span
                      className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-semibold"
                      style={{
                        backgroundColor: isActive ? "var(--brand-soft)" : "transparent",
                        color: isActive ? "var(--brand)" : "inherit",
                      }}
                    >
                      <span
                        className={cn(
                          "w-1.5 h-1.5 rounded-full",
                          isActive ? "bg-brand animate-pulse" : "bg-muted"
                        )}
                      />
                      <span>{item.badge}</span>
                    </span>

                    <span className="text-[11px] font-mono text-muted">0{systemsPage.items.indexOf(item) + 1}</span>
                  </div>

                  <h3 className="text-sm sm:text-base font-bold text-main mb-1 line-clamp-1">
                    {item.title}
                  </h3>

                  <p className="text-xs text-secondary line-clamp-2 leading-relaxed">
                    {item.client}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active System Showcase Display */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSystem.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-10"
          >
            {/* 1. Main Dashboard Viewport Screen */}
            <div className="rounded-2xl border border-subtle bg-surface/90 backdrop-blur-xl text-main overflow-hidden card-glass shadow-2xl">
              {/* Browser / System Header */}
              <div className="px-4 sm:px-6 py-3 border-b border-subtle bg-surface-2 flex items-center justify-between gap-4 text-xs">
                {/* Traffic dots */}
                <div className="flex items-center gap-2 shrink-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#19E3C8]" />
                  <span className="ms-2 font-mono text-[11px] text-muted hidden sm:inline">
                    {currentSystem.slug}.app.dalydev.internal
                  </span>
                </div>

                {/* Secure SSL Pill */}
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-surface border border-subtle text-[11px] text-[#19E3C8] font-latin">
                  <Lock className="w-3 h-3 shrink-0" />
                  <span>256-Bit TLS · Low Latency (24ms)</span>
                </div>

                {/* Active Indicator */}
                <div className="flex items-center gap-2 shrink-0">
                  <span className="w-2 h-2 rounded-full bg-[#19E3C8] animate-ping" />
                  <span className="text-[11px] text-secondary hidden sm:inline">System Active</span>
                </div>
              </div>

              {/* Viewport Screenshot Screen */}
              <div className="relative aspect-[16/9] w-full bg-surface-2 overflow-hidden">
                <Image
                  src={currentSystem.image}
                  alt={currentSystem.title}
                  fill
                  sizes="(max-width: 1280px) 100vw, 1200px"
                  className="object-cover object-top transition-transform duration-700 hover:scale-[1.01]"
                  priority
                />
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/80 to-transparent pointer-events-none" />
              </div>

              {/* Telemetry Status Bar below Dashboard */}
              <div className="px-4 sm:px-6 py-4 bg-surface-2 border-t border-subtle grid grid-cols-2 sm:grid-cols-4 gap-4">
                {currentSystem.metrics.map((metric, i) => (
                  <div key={i} className="flex flex-col">
                    <span className="text-[11px] text-muted uppercase tracking-wider mb-0.5">
                      {metric.label}
                    </span>
                    <div className="flex items-baseline gap-2">
                      <span className="text-lg sm:text-2xl font-bold font-latin text-main">
                        {metric.value}
                      </span>
                      {metric.change && (
                        <span className="text-[11px] font-semibold text-brand">
                          {metric.change}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 2. Deep Dive: Description & Capabilities */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: Detailed Scope & Real Workflow */}
              <div className="lg:col-span-7 space-y-6">
                <div className="p-6 sm:p-8 rounded-2xl bg-surface border border-subtle">
                  <span className="eyebrow-label">
                    <span>{isAr ? "نظرة عامة على النظام" : "System Overview"}</span>
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-main mt-1 mb-4 leading-snug">
                    {currentSystem.tagline}
                  </h3>
                  <p className="text-sm sm:text-base text-secondary leading-relaxed mb-6">
                    {currentSystem.description}
                  </p>

                  <h4 className="text-xs font-semibold text-muted uppercase tracking-wider mb-3">
                    {isAr ? "الميزات الوظيفية المدمجة:" : "Core Functional Modules:"}
                  </h4>
                  <ul className="space-y-2.5">
                    {currentSystem.keyFeatures.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-secondary">
                        <CheckCircle2 className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Real-world Operational Workflow */}
                <div className="p-6 sm:p-8 rounded-2xl bg-surface-2 border border-subtle">
                  <h4 className="text-sm font-bold text-main uppercase tracking-wider mb-4 flex items-center gap-2">
                    <Zap className="w-4 h-4 text-brand" />
                    <span>{isAr ? "دورة العمل الحقيقية داخل المنظومة" : "Live Operational Lifecycle"}</span>
                  </h4>

                  <div className="space-y-3">
                    {currentSystem.workflow.map((step, sIdx) => (
                      <div key={sIdx} className="flex items-start gap-3 text-xs sm:text-sm text-secondary">
                        <span className="w-5 h-5 rounded-full bg-surface border border-subtle text-brand font-mono text-xs flex items-center justify-center shrink-0 mt-0.5">
                          {sIdx + 1}
                        </span>
                        <span className="leading-relaxed">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Architectural Blueprint & CTA */}
              <div className="lg:col-span-5 space-y-6">
                <div className="p-6 sm:p-8 rounded-2xl bg-surface border border-subtle">
                  <h4 className="text-xs font-semibold text-muted uppercase tracking-wider mb-4 flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-brand" />
                    <span>{isAr ? "البنية التقنية المعتمدة" : "Architectural Blueprint"}</span>
                  </h4>

                  <div className="space-y-4">
                    <div className="p-3.5 rounded-xl bg-surface-2 border border-subtle">
                      <div className="flex items-center gap-2 text-xs font-semibold text-main mb-1">
                        <Layers className="w-3.5 h-3.5 text-brand" />
                        <span>Frontend & UI Engine</span>
                      </div>
                      <p className="text-xs font-mono text-secondary">
                        {currentSystem.architecture.frontend}
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-surface-2 border border-subtle">
                      <div className="flex items-center gap-2 text-xs font-semibold text-main mb-1">
                        <Server className="w-3.5 h-3.5 text-brand" />
                        <span>Edge Runtime & API</span>
                      </div>
                      <p className="text-xs font-mono text-secondary">
                        {currentSystem.architecture.backend}
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-surface-2 border border-subtle">
                      <div className="flex items-center gap-2 text-xs font-semibold text-main mb-1">
                        <Database className="w-3.5 h-3.5 text-brand" />
                        <span>Database & Security Layer</span>
                      </div>
                      <p className="text-xs font-mono text-secondary">
                        {currentSystem.architecture.database}
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-surface-2 border border-subtle">
                      <div className="flex items-center gap-2 text-xs font-semibold text-main mb-1">
                        <Zap className="w-3.5 h-3.5 text-brand" />
                        <span>Realtime & Synchronization</span>
                      </div>
                      <p className="text-xs font-mono text-secondary">
                        {currentSystem.architecture.realtime}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Direct Action Box */}
                <div className="p-6 sm:p-7 rounded-2xl bg-surface/90 text-main border border-subtle card-glass shadow-xl">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[11px] font-semibold bg-brand-soft text-brand mb-3 border border-brand-border">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#19E3C8]" />
                    <span>{isAr ? "كود مخصص 100% ملكية لك" : "100% Custom Source Code"}</span>
                  </span>

                  <h4 className="text-lg font-bold text-main mb-2">
                    {systemsPage.ctaHeadline}
                  </h4>

                  <p className="text-xs text-secondary leading-relaxed mb-6">
                    {systemsPage.ctaDescription}
                  </p>

                  <a
                    href={consultationWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full btn-primary justify-center shadow-md"
                  >
                    <span>{isAr ? "اطلب دراسة وتكلفة منظومتك" : "Request System Proposal"}</span>
                    <ArrowIcon className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
