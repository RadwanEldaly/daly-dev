"use client";

import { useState } from "react";
import Image from "next/image";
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
import { buildWhatsAppUrl } from "@/lib/whatsapp";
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
    <div className="py-6 bg-bg text-main">
      {/* Intro Standards Bar */}
      <FadeIn className="mb-10 sm:mb-14">
        <div className="card-classic bg-surface p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-soft text-brand text-xs font-semibold mb-2">
                <Activity className="w-3.5 h-3.5" />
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
        <label className="block text-xs font-semibold text-muted uppercase tracking-wider mb-4 font-mono">
          {systemsPage.tabLabel}
        </label>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {systemsPage.items.map((item, idx) => {
            const isActive = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                className={cn(
                  "text-start p-4 sm:p-5 rounded-xl border transition-all duration-200 cursor-pointer select-none",
                  isActive
                    ? "bg-surface border-brand shadow-xs"
                    : "bg-surface-2 border-border hover:border-border-strong text-secondary"
                )}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-semibold",
                      isActive ? "bg-brand-soft text-brand" : "text-muted"
                    )}
                  >
                    <span
                      className={cn(
                        "w-1.5 h-1.5 rounded-full",
                        isActive ? "bg-brand" : "bg-muted"
                      )}
                    />
                    <span>{item.badge}</span>
                  </span>

                  <span className="text-[11px] font-mono text-muted">0{idx + 1}</span>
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
      <div className="space-y-10">
        {/* 1. Main Dashboard Viewport Screen */}
        <div className="card-classic bg-surface text-main overflow-hidden">
          {/* Browser / System Header */}
          <div className="px-4 sm:px-6 py-3 border-b border-border bg-surface-2 flex items-center justify-between gap-4 text-xs">
            {/* Traffic dots */}
            <div className="flex items-center gap-2 shrink-0" aria-hidden="true">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
              <span className="ms-2 font-mono text-[11px] text-muted hidden sm:inline" dir="ltr">
                {currentSystem.slug}.app.dalydev.internal
              </span>
            </div>

            {/* Secure SSL Pill */}
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-surface border border-border text-[11px] text-whatsapp font-mono">
              <Lock className="w-3 h-3 shrink-0" />
              <span>256-Bit TLS · Low Latency (24ms)</span>
            </div>

            {/* Active Indicator */}
            <div className="flex items-center gap-2 shrink-0">
              <span className="w-2 h-2 rounded-full bg-whatsapp" />
              <span className="text-[11px] text-secondary hidden sm:inline font-mono">System Active</span>
            </div>
          </div>

          {/* Viewport Screenshot Screen */}
          <div className="relative aspect-[16/9] w-full bg-surface-2 overflow-hidden">
            <Image
              src={currentSystem.image}
              alt={currentSystem.title}
              fill
              sizes="(max-width: 1280px) 100vw, 1200px"
              className="object-cover object-top"
              priority
            />
          </div>

          {/* Telemetry Status Bar below Dashboard */}
          <div className="px-4 sm:px-6 py-4 bg-surface-2 border-t border-border grid grid-cols-2 sm:grid-cols-4 gap-4">
            {currentSystem.metrics.map((metric, i) => (
              <div key={i} className="flex flex-col">
                <span className="text-[11px] text-muted uppercase tracking-wider mb-0.5 font-mono">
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
            <div className="card-classic bg-surface p-6 sm:p-8">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-soft text-brand text-xs font-semibold mb-3">
                <span>{isAr ? "نظرة عامة على النظام" : "System Overview"}</span>
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-main mt-1 mb-4 leading-snug">
                {currentSystem.tagline}
              </h3>
              <p className="text-sm sm:text-base text-secondary leading-relaxed mb-6">
                {currentSystem.description}
              </p>

              <h4 className="text-xs font-semibold text-muted uppercase tracking-wider mb-3 font-mono">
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
            <div className="card-classic bg-surface-2 p-6 sm:p-8">
              <h4 className="text-sm font-bold text-main uppercase tracking-wider mb-4 flex items-center gap-2 font-mono">
                <Zap className="w-4 h-4 text-brand" />
                <span>{isAr ? "دورة العمل الحقيقية داخل المنظومة" : "Live Operational Lifecycle"}</span>
              </h4>

              <div className="space-y-3">
                {currentSystem.workflow.map((step, sIdx) => (
                  <div key={sIdx} className="flex items-start gap-3 text-xs sm:text-sm text-secondary">
                    <span className="font-mono text-xs font-bold text-brand bg-surface border border-border px-2 py-0.5 rounded shrink-0">
                      0{sIdx + 1}
                    </span>
                    <p className="leading-relaxed">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Architectural Stack & Security Specs */}
          <div className="lg:col-span-5 space-y-6">
            <div className="card-classic bg-surface p-6 sm:p-8 space-y-6">
              <h4 className="text-sm font-bold text-main uppercase tracking-wider border-b border-border pb-3 font-mono">
                {isAr ? "البنية التقنية والمواصفات" : "Architectural Specifications"}
              </h4>

              <div className="space-y-4 text-xs sm:text-sm">
                <div className="flex items-start gap-3">
                  <Server className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                  <div>
                    <span className="text-muted block text-xs">{isAr ? "الواجهة والفرونت إند" : "Frontend Architecture"}</span>
                    <span className="font-semibold text-main font-latin">{currentSystem.architecture.frontend}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Database className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                  <div>
                    <span className="text-muted block text-xs">{isAr ? "قواعد البيانات" : "Database & Engine"}</span>
                    <span className="font-semibold text-main font-latin">{currentSystem.architecture.database}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Cpu className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                  <div>
                    <span className="text-muted block text-xs">{isAr ? "الخوادم والباك إند" : "Backend Architecture"}</span>
                    <span className="font-semibold text-main font-latin">{currentSystem.architecture.backend}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                  <div>
                    <span className="text-muted block text-xs">{isAr ? "المزامنة اللحظية" : "Realtime Engine"}</span>
                    <span className="font-semibold text-main font-latin">{currentSystem.architecture.realtime}</span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-4 border-t border-border">
                <a
                  href={consultationWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp w-full"
                >
                  <WhatsAppIcon className="w-4 h-4 fill-current shrink-0 text-white" />
                  <span>{isAr ? "طلب منظومة مماثلة لشركتك" : "Build a Similar System"}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
