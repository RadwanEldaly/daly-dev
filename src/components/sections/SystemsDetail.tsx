"use client";

import {
  Activity,
  ArrowLeftRight,
  Bell,
  Box,
  Check,
  Database,
  Gauge,
  Server,
  ShieldCheck,
  Wallet,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { SystemAccentTone, SystemShowcaseItem } from "@/content/site";
import { TechLogo } from "@/components/ui/TechLogo";
import { cn } from "@/lib/utils";

interface SystemsDetailProps {
  system: SystemShowcaseItem;
  isAr: boolean;
}

const ACCENT_TOKENS: Record<
  SystemAccentTone,
  {
    fromVar: string;
    toVar: string;
    tintVar: string;
    inkVar: string;
  }
> = {
  amber: {
    fromVar: "var(--sys-1-from)",
    toVar: "var(--sys-1-to)",
    tintVar: "var(--sys-1-tint)",
    inkVar: "var(--sys-1-ink)",
  },
  blue: {
    fromVar: "var(--sys-2-from)",
    toVar: "var(--sys-2-to)",
    tintVar: "var(--sys-2-tint)",
    inkVar: "var(--sys-2-ink)",
  },
  green: {
    fromVar: "var(--sys-3-from)",
    toVar: "var(--sys-3-to)",
    tintVar: "var(--sys-3-tint)",
    inkVar: "var(--sys-3-ink)",
  },
};

const MODULE_ICONS: Record<SystemAccentTone, LucideIcon[]> = {
  amber: [Gauge, ArrowLeftRight, Wallet, Bell],
  blue: [Zap, Activity, ShieldCheck, Box],
  green: [Activity, Wallet, Gauge, Bell],
};

export function SystemsDetail({ system, isAr }: SystemsDetailProps) {
  const tokens = ACCENT_TOKENS[system.accentTone] ?? ACCENT_TOKENS.amber;
  const icons = MODULE_ICONS[system.accentTone] ?? MODULE_ICONS.amber;
  const accentGradient = `linear-gradient(var(--sys-angle, 135deg), ${tokens.fromVar} 0%, ${tokens.toVar} 100%)`;

  return (
    <div id="system-details" className="systems-scope mt-16 lg:mt-24 space-y-16 lg:space-y-24 scroll-mt-24">
      {/* 1. System Banner + 4-Module Strip */}
      <div className="space-y-6">
        <div
          className="rounded-[var(--radius-card)] px-6 py-4 lg:px-8 lg:py-5 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-start"
          style={{ background: accentGradient }}
        >
          <div className="min-w-0">
            <span className={cn("block text-xs font-medium text-white/85", isAr && "leading-[1.7] tracking-normal")}>
              {system.badge}
            </span>
            <h3 className={cn("text-lg sm:text-xl font-bold text-white truncate", isAr && "leading-[1.45] tracking-normal")}>
              {system.shortTitle}
            </h3>
          </div>
          <span className={cn("text-xs sm:text-sm text-white/90 shrink-0", isAr && "leading-[1.7] tracking-normal")}>
            {system.sector}
          </span>
        </div>

        {/* 4 Equal Modules: 2x2 Mobile/Tablet, 4 Columns Desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {system.metrics.slice(0, 4).map((metric, idx) => {
            const IconComp = icons[idx] ?? Gauge;
            return (
              <div
                key={`${system.id}-mod-${idx}`}
                className="card-classic bg-surface p-6 rounded-[var(--radius-card)] flex flex-col justify-start text-start"
              >
                <span
                  aria-hidden="true"
                  className="h-9 w-9 rounded-[10px] flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: tokens.tintVar,
                    color: tokens.inkVar,
                  }}
                >
                  <IconComp className="h-[18px] w-[18px]" strokeWidth={2} />
                </span>

                <p
                  className={cn(
                    "mt-4 text-sm sm:text-base font-bold text-main leading-snug",
                    isAr && "leading-[1.5] tracking-normal"
                  )}
                >
                  {metric.value}
                </p>

                {metric.change && (
                  <p
                    className={cn(
                      "mt-1 text-xs sm:text-[13px] text-muted leading-snug",
                      isAr && "leading-[1.7] tracking-normal"
                    )}
                  >
                    {metric.change}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Two-Column Details: Scope & Features (7/12) + Architectural Specs Chips (5/12) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left / Start Card: Concise Headline, 1 Sentence, 5 Compact Feature Rows */}
        <div className="lg:col-span-7 flex">
          <div className="card-classic bg-surface p-6 lg:p-10 w-full flex flex-col justify-between text-start">
            <div>
              <div
                aria-hidden="true"
                className="h-1 w-12 rounded-full mb-5"
                style={{ background: accentGradient }}
              />

              <h3
                className={cn(
                  "text-xl sm:text-2xl font-bold text-main [text-wrap:balance]",
                  isAr ? "leading-[1.4] tracking-normal" : "leading-[1.25]"
                )}
              >
                {system.tagline}
              </h3>

              <p
                className={cn(
                  "mt-3 text-sm sm:text-base text-secondary",
                  isAr ? "leading-[1.7] tracking-normal" : "leading-relaxed"
                )}
              >
                {system.description}
              </p>
            </div>

            <div className="mt-6 pt-6 border-t border-border">
              <h4
                className={cn(
                  "text-xs font-semibold text-muted mb-4",
                  isAr ? "leading-[1.7] tracking-normal" : "uppercase tracking-wider"
                )}
              >
                {isAr ? "القدرات التشغيلية" : "Operational Capabilities"}
              </h4>

              <ul className="space-y-3">
                {system.keyFeatures.slice(0, 5).map((feat, idx) => (
                  <li
                    key={idx}
                    className={cn(
                      "flex items-center gap-3 text-sm text-main font-medium",
                      isAr && "leading-[1.7] tracking-normal"
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className="h-5 w-5 rounded-md flex items-center justify-center shrink-0"
                      style={{
                        backgroundColor: tokens.tintVar,
                        color: tokens.inkVar,
                      }}
                    >
                      <Check className="h-3.5 w-3.5" strokeWidth={2.4} />
                    </span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Right / End Card: Architectural Specifications as Labeled Grouped Chips */}
        <div className="lg:col-span-5 flex">
          <div className="card-classic bg-surface p-6 lg:p-10 w-full flex flex-col justify-between text-start">
            <div>
              <h4
                className={cn(
                  "text-sm font-bold text-main pb-4 border-b border-border",
                  isAr && "leading-[1.5] tracking-normal"
                )}
              >
                {isAr ? "البنية التقنية والمواصفات" : "Architectural Specifications"}
              </h4>

              <div className="mt-6 space-y-6">
                {/* Group 1: Frontend */}
                <div>
                  <span
                    className={cn(
                      "block text-xs font-medium text-muted mb-2",
                      isAr && "leading-[1.7] tracking-normal"
                    )}
                  >
                    {isAr ? "الواجهة والفرونت إند" : "Frontend"}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-2 rounded-lg border border-border bg-bg px-3 py-1.5 text-xs sm:text-sm font-medium text-main font-latin">
                      <TechLogo id="nextjs" size={20} surface="light" />
                      <span>Next.js</span>
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-lg border border-border bg-bg px-3 py-1.5 text-xs sm:text-sm font-medium text-main font-latin">
                      <TechLogo id="typescript" size={20} surface="light" />
                      <span>TypeScript</span>
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-lg border border-border bg-bg px-3 py-1.5 text-xs sm:text-sm font-medium text-main font-latin">
                      <TechLogo id="tailwindcss" size={20} surface="light" />
                      <span>Tailwind CSS</span>
                    </span>
                  </div>
                </div>

                {/* Group 2: Database */}
                <div>
                  <span
                    className={cn(
                      "block text-xs font-medium text-muted mb-2",
                      isAr && "leading-[1.7] tracking-normal"
                    )}
                  >
                    {isAr ? "قواعد البيانات" : "Database"}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-2 rounded-lg border border-border bg-bg px-3 py-1.5 text-xs sm:text-sm font-medium text-main font-latin">
                      <TechLogo id="supabase" size={20} surface="light" />
                      <span>Supabase</span>
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-lg border border-border bg-bg px-3 py-1.5 text-xs sm:text-sm font-medium text-main font-latin">
                      <Database
                        className="h-4 w-4 shrink-0"
                        style={{ color: tokens.inkVar }}
                        aria-hidden="true"
                      />
                      <span>PostgreSQL</span>
                    </span>
                  </div>
                </div>

                {/* Group 3: Backend */}
                <div>
                  <span
                    className={cn(
                      "block text-xs font-medium text-muted mb-2",
                      isAr && "leading-[1.7] tracking-normal"
                    )}
                  >
                    {isAr ? "الخوادم والباك إند" : "Backend"}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {system.architecture.backendChips.map((chip) => (
                      <span
                        key={chip}
                        className="inline-flex items-center gap-2 rounded-lg border border-border bg-bg px-3 py-1.5 text-xs sm:text-sm font-medium text-main font-latin"
                      >
                        <Server
                          className="h-4 w-4 shrink-0"
                          style={{ color: tokens.inkVar }}
                          aria-hidden="true"
                        />
                        <span>{chip}</span>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Group 4: Realtime */}
                <div>
                  <span
                    className={cn(
                      "block text-xs font-medium text-muted mb-2",
                      isAr && "leading-[1.7] tracking-normal"
                    )}
                  >
                    {isAr ? "المزامنة اللحظية" : "Realtime"}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {system.architecture.realtimeChips.map((chip) => (
                      <span
                        key={chip}
                        className="inline-flex items-center gap-2 rounded-lg border border-border bg-bg px-3 py-1.5 text-xs sm:text-sm font-medium text-main font-latin"
                      >
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 rounded-full shrink-0"
                          style={{ backgroundColor: tokens.inkVar }}
                        />
                        <span>{chip}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Operational Lifecycle Stepper (Horizontal Desktop / Vertical Mobile, white hairline card) */}
      <div className="card-classic bg-surface p-6 lg:p-10 text-start">
        <h4
          className={cn(
            "text-base sm:text-lg font-bold text-main mb-8",
            isAr && "leading-[1.5] tracking-normal"
          )}
        >
          {isAr ? "دورة العمل الفعلية داخل النظام" : "Operational Lifecycle"}
        </h4>

        <ol className="relative grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-6">
          {system.workflow.slice(0, 4).map((step, idx) => {
            const isFirst = idx === 0;
            const stepNum = idx + 1;

            return (
              <li
                key={idx}
                className="relative flex items-start gap-4 lg:flex-col lg:gap-4"
              >
                {/* Horizontal connector line between desktop step markers */}
                {idx < 3 && (
                  <span
                    aria-hidden="true"
                    className="hidden lg:block absolute top-4 start-8 end-0 -me-6 h-px bg-border"
                  />
                )}

                {/* Vertical connector line on mobile */}
                {idx < 3 && (
                  <span
                    aria-hidden="true"
                    className="lg:hidden absolute top-8 start-4 bottom-[-24px] w-px bg-border"
                  />
                )}

                {/* Step Number Marker */}
                <span
                  aria-hidden="true"
                  style={
                    isFirst
                      ? { background: accentGradient }
                      : {
                          backgroundColor: tokens.tintVar,
                          borderColor: tokens.inkVar,
                          color: tokens.inkVar,
                        }
                  }
                  className={cn(
                    "relative z-10 h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold font-latin tabular-nums shrink-0",
                    isFirst ? "text-white" : "border"
                  )}
                >
                  {stepNum}
                </span>

                <div className="pt-1 lg:pt-0">
                  <span
                    className={cn(
                      "block text-xs font-semibold mb-1",
                      isAr ? "leading-[1.5] tracking-normal" : "uppercase tracking-wider"
                    )}
                    style={{ color: isFirst ? tokens.inkVar : "var(--text-3)" }}
                  >
                    {isAr ? `المرحلة 0${stepNum}` : `Stage 0${stepNum}`}
                  </span>
                  <p
                    className={cn(
                      "text-sm sm:text-[15px] font-medium text-main",
                      isAr ? "leading-[1.7] tracking-normal" : "leading-snug"
                    )}
                  >
                    {step}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
