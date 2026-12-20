"use client";

import { useState, type ComponentType } from "react";
import { Factory, ChartNoAxesCombined, Trophy, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { FadeIn } from "@/components/ui/FadeIn";
import { ScrollImageReveal } from "@/components/motion/ScrollImageReveal";
import { TechName } from "@/components/ui/TechLogo";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

type SystemVisual = {
  kind: "wood" | "marketing" | "sports";
  shortLabel: string;
  Icon: ComponentType<{ className?: string; strokeWidth?: number }>;
};

function getSystemVisual(id: string): SystemVisual {
  if (id === "eldaly-wood") return { kind: "wood", shortLabel: "INVENTORY / ERP", Icon: Factory };
  if (id === "mg-dashboard") return { kind: "marketing", shortLabel: "GROWTH / DATA", Icon: ChartNoAxesCombined };
  return { kind: "sports", shortLabel: "COURTS / ATHLETES", Icon: Trophy };
}

export function SystemsView() {
  const { content, locale } = useLanguage();
  const { systemsPage } = content;
  const isAr = locale === "ar";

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
              <p className="text-base sm:text-lg text-secondary leading-relaxed font-medium">
                {systemsPage.intro}
              </p>
            </div>

            <div className="shrink-0 flex items-center gap-3">
              <WhatsAppLink
                href={consultationWhatsAppUrl}
                source="systems"
                className="btn-whatsapp"
              >
                <WhatsAppIcon className="w-4 h-4 fill-current shrink-0 text-white" />
                <span>{isAr ? "استشارة تقنية لنظامك" : "Consult Software Architect"}</span>
              </WhatsAppLink>
            </div>
          </div>
        </div>
      </FadeIn>

      {/* System Selector Tab Strip */}
      <div className="mb-8 sm:mb-12">
        <label className="block text-sm font-semibold text-muted mb-4">
          {systemsPage.tabLabel}
        </label>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5">
          {systemsPage.items.map((item, index) => {
            const isActive = item.id === activeId;
            const visual = getSystemVisual(item.id);
            const VisualIcon = visual.Icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                aria-pressed={isActive}
                className={cn(
                  "system-selector group text-start rounded-2xl border transition-all duration-300 cursor-pointer select-none",
                  isActive ? "system-selector--active" : ""
                )}
                style={{ "--system-accent": item.accent } as React.CSSProperties}
              >
                <div className={`system-selector__art system-selector__art--${visual.kind}`} aria-hidden="true">
                  <div className="system-selector__art-grid" />
                  <div className="system-selector__art-orb" />
                  <div className="system-selector__art-icon">
                    <VisualIcon className="h-8 w-8" strokeWidth={1.45} />
                  </div>
                  <div className="system-selector__art-chip">{visual.shortLabel}</div>
                  {visual.kind === "wood" && (
                    <div className="system-art-wood">
                      <i /><i /><i /><i />
                    </div>
                  )}
                  {visual.kind === "marketing" && (
                    <div className="system-art-chart">
                      <i /><i /><i /><i /><i />
                      <svg viewBox="0 0 112 48" preserveAspectRatio="none">
                        <path d="M2 37 L23 29 L39 33 L57 15 L75 21 L94 7 L110 11" />
                      </svg>
                    </div>
                  )}
                  {visual.kind === "sports" && (
                    <div className="system-art-tennis">
                      <span />
                    </div>
                  )}
                  <span className="system-selector__art-index">0{index + 1}</span>
                </div>

                <div className="system-selector__content">
                  <div className="system-selector__eyebrow">
                    <span className="system-selector__status-dot" />
                    <span>{item.badge}</span>
                    {isActive && <span className="system-selector__selected">{isAr ? "محدد" : "Selected"}</span>}
                  </div>
                  <h3 className="system-selector__title">{item.title}</h3>
                  <p className="system-selector__description">{item.client}</p>
                  <span className="system-selector__open" aria-hidden="true">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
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
            <span className="flex items-center gap-1.5" aria-hidden="true"><i className="h-2 w-2 rounded-full bg-white/25" /><i className="h-2 w-2 rounded-full bg-white/25" /><i className="h-2 w-2 rounded-full bg-white/25" /></span>
            <span className="tabular-nums text-[11px] text-muted truncate" dir="ltr">
              {currentSystem.slug}.app.dalydev.internal
            </span>
          </div>

          {/* Viewport Screenshot Screen */}
          <ScrollImageReveal className="relative aspect-[16/9] w-full overflow-hidden bg-[#0b0d0f] p-2 sm:p-4">
            <Image
              src={currentSystem.image}
              alt={currentSystem.title}
              fill
              sizes="(max-width: 1280px) 100vw, 1200px"
              className="object-contain object-top"
              priority
            />
          </ScrollImageReveal>

          {/* Telemetry Status Bar below Dashboard */}
          <div className="px-4 sm:px-6 py-4 bg-surface-2 border-t border-border grid grid-cols-2 sm:grid-cols-4 gap-4">
            {currentSystem.metrics.map((metric, i) => (
              <div key={i} className="flex flex-col">
                <span className="text-xs text-muted mb-0.5">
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
              <h3 className="text-xl sm:text-2xl font-bold text-main mb-4 leading-snug">
                {currentSystem.tagline}
              </h3>
              <p className="text-sm sm:text-base text-secondary leading-relaxed mb-6">
                {currentSystem.description}
              </p>

              <h4 className="text-xs font-semibold text-muted mb-3">
                {isAr ? "الميزات الوظيفية المدمجة:" : "Core Functional Modules:"}
              </h4>
              <ul className="space-y-2.5">
                {currentSystem.keyFeatures.map((feat, idx) => (
                  <li key={idx} className="text-sm text-secondary leading-relaxed">
                    {feat}
                  </li>
                ))}
              </ul>
            </div>

            {/* Real-world Operational Workflow */}
            <div className="card-classic bg-surface-2 p-6 sm:p-8">
              <h4 className="text-sm font-bold text-main mb-4">
                {isAr ? "دورة العمل الفعلية داخل النظام" : "Operational Lifecycle"}
              </h4>

              <div className="space-y-3">
                {currentSystem.workflow.map((step, sIdx) => (
                  <p key={sIdx} className="text-sm text-secondary leading-relaxed">
                    {step}
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Architectural Stack & Security Specs */}
          <div className="lg:col-span-5 space-y-6">
            <div className="card-classic bg-surface p-6 sm:p-8 space-y-6">
              <h4 className="text-sm font-bold text-main pb-2">
                {isAr ? "البنية التقنية والمواصفات" : "Architectural Specifications"}
              </h4>

              <div className="space-y-4 text-xs sm:text-sm">
                <div>
                  <span className="text-muted block text-xs mb-1">{isAr ? "الواجهة والفرونت إند" : "Frontend Architecture"}</span>
                  <div className="flex flex-wrap items-center gap-4 font-semibold text-main">
                    <TechName id="nextjs" size={20} />
                    <TechName id="typescript" size={20} />
                    <TechName id="tailwindcss" size={20} />
                  </div>
                </div>

                <div>
                  <span className="text-muted block text-xs mb-1">{isAr ? "قواعد البيانات" : "Database & Engine"}</span>
                  <div className="flex flex-wrap items-center gap-4 font-semibold text-main">
                    <TechName id="supabase" size={20} />
                  </div>
                </div>

                <div>
                  <span className="text-muted block text-xs">{isAr ? "الخوادم والباك إند" : "Backend Architecture"}</span>
                  <span className="font-semibold text-main font-latin">{currentSystem.architecture.backend}</span>
                </div>

                <div>
                  <span className="text-muted block text-xs">{isAr ? "المزامنة اللحظية" : "Realtime Engine"}</span>
                  <span className="font-semibold text-main font-latin">{currentSystem.architecture.realtime}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
