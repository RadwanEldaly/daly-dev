"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import {
  BrowsersIcon,
  CaretLeftIcon,
  CaretRightIcon,
  CheckCircleIcon,
  GaugeIcon,
  PlugsConnectedIcon,
  TargetIcon,
  type Icon as PhosphorIcon,
} from "@phosphor-icons/react";
import { useLanguage } from "@/context/LanguageContext";
import { renderBidiText } from "@/lib/format-bidi";
import { cn } from "@/lib/utils";

// Scoped color tokens for the Process section (aligns with globals.css dark polarity + single Steel Blue accent).
const PROCESS_THEME_VARS = {
  "--process-bg": "#0A0A0A",
  "--process-surface": "#111111",
  "--process-surface-border": "rgba(255, 255, 255, 0.10)",
  "--process-hairline": "rgba(255, 255, 255, 0.12)",
  "--process-text": "#F5F5F5",
  "--process-text-secondary": "#A3A3A3",
  "--process-accent": "#7EBAD1",
} as CSSProperties;

interface StepMeta {
  icon: PhosphorIcon;
  categoryAr: string;
  categoryEn: string;
}

// Keyed by existing step numbers in content/site.ts (howWeWork.steps[].step).
// Semantic stage classification matches the real approved workflow without adding unverified claims.
const STEP_META: Record<string, StepMeta> = {
  "01": {
    icon: TargetIcon,
    categoryAr: "الاستكشاف والنطاق",
    categoryEn: "Discovery & Scope",
  },
  "02": {
    icon: BrowsersIcon,
    categoryAr: "تصميم الواجهات",
    categoryEn: "Interface Design",
  },
  "03": {
    icon: PlugsConnectedIcon,
    categoryAr: "التطوير والربط",
    categoryEn: "Development & Setup",
  },
  "04": {
    icon: GaugeIcon,
    categoryAr: "الفحص والتسليم",
    categoryEn: "Testing & Handover",
  },
};

export function Process() {
  const { content, locale } = useLanguage();
  const isAr = locale === "ar";
  const process = content.howWeWork;
  const steps = process.steps;

  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);
  const rafRef = useRef(0);

  const [mobileActive, setMobileActive] = useState(0);
  const [desktopActive, setDesktopActive] = useState(0);

  const getScrollBehavior = (): ScrollBehavior =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth";

  // Center a mobile horizontal card geometrically so it works identically in RTL and LTR.
  const centerMobileStep = useCallback((index: number, mode?: ScrollBehavior) => {
    const track = trackRef.current;
    if (!track || track.scrollWidth <= track.clientWidth + 2) return;
    const item = track.children[index] as HTMLElement | undefined;
    if (!item) return;

    const tr = track.getBoundingClientRect();
    const ir = item.getBoundingClientRect();
    const delta = ir.left + ir.width / 2 - (tr.left + tr.width / 2);
    if (Math.abs(delta) < 1) return;

    track.scrollTo({
      left: track.scrollLeft + delta,
      behavior: mode ?? getScrollBehavior(),
    });
  }, []);

  const selectMobileStep = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(index, steps.length - 1));
      setMobileActive(clamped);
      centerMobileStep(clamped);
    },
    [centerMobileStep, steps.length]
  );

  // Sync mobile stepper state with natural touch swipe scrolling.
  const syncActiveFromScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track || track.scrollWidth <= track.clientWidth + 2) return;

    const tr = track.getBoundingClientRect();
    const mid = tr.left + tr.width / 2;
    let best = 0;
    let bestDist = Infinity;

    for (let i = 0; i < track.children.length; i++) {
      const rect = (track.children[i] as HTMLElement).getBoundingClientRect();
      const dist = Math.abs(rect.left + rect.width / 2 - mid);
      if (dist < bestDist) {
        bestDist = dist;
        best = i;
      }
    }
    setMobileActive(best);
  }, []);

  const onTrackScroll = () => {
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(syncActiveFromScroll);
  };

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  const onTrackKeyDown = (e: KeyboardEvent<HTMLOListElement>) => {
    const track = trackRef.current;
    if (!track || track.scrollWidth <= track.clientWidth + 2) return;

    const forwardKey = isAr ? "ArrowLeft" : "ArrowRight";
    const backKey = isAr ? "ArrowRight" : "ArrowLeft";
    if (e.key !== forwardKey && e.key !== backKey) return;

    e.preventDefault();
    selectMobileStep(mobileActive + (e.key === forwardKey ? 1 : -1));
  };

  const onStepClick = (e: MouseEvent<HTMLLIElement>, idx: number) => {
    const track = trackRef.current;
    if (!track || track.scrollWidth <= track.clientWidth + 2) return;
    if ((e.target as HTMLElement).closest("a, button")) return;
    if (idx !== mobileActive) selectMobileStep(idx);
  };

  const jumpToDesktopStep = (stepNumber: string, idx: number) => {
    setDesktopActive(idx);
    const target = sectionRef.current?.querySelector<HTMLElement>(
      `[data-process-step="${stepNumber}"]`
    );
    if (!target) return;
    target.scrollIntoView({
      behavior: getScrollBehavior(),
      block: "center",
    });
  };

  // Preserved desktop scroll-sync IntersectionObserver tracking active stage in left list.
  useEffect(() => {
    const root = sectionRef.current;
    if (!root || typeof IntersectionObserver === "undefined") return;

    const stepEls = Array.from(root.querySelectorAll<HTMLElement>("[data-process-step]"));
    if (stepEls.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.innerWidth < 1024) return;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const idxAttr = (entry.target as HTMLElement).dataset.stepIndex;
          const parsed = idxAttr ? Number(idxAttr) : NaN;
          if (!Number.isNaN(parsed)) setDesktopActive(parsed);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.1 }
    );

    stepEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [steps.length]);

  const PrevIcon = isAr ? CaretRightIcon : CaretLeftIcon;
  const NextIcon = isAr ? CaretLeftIcon : CaretRightIcon;
  const stageCountLabel = isAr
    ? `${steps.length} مراحل عمل معتمدة`
    : `${steps.length} Scoped Delivery Stages`;

  return (
    <section
      ref={sectionRef}
      id="process"
      style={PROCESS_THEME_VARS}
      className="section-pad bg-[var(--process-bg)] text-[var(--process-text)] border-y border-[var(--process-hairline)]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 lg:items-start">
          {/* Start Column: Sticky Intro + Desktop Stage Index */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            {process.badge && (
              <p className="text-xs font-medium tracking-wide text-[var(--process-text-secondary)] mb-3">
                {renderBidiText(process.badge)}
              </p>
            )}

            <h2 className="text-[clamp(1.75rem,3.4vw,2.75rem)] font-bold text-[var(--process-text)] leading-[1.18] tracking-tight mb-4">
              {renderBidiText(process.title)}
            </h2>

            <p className="text-sm sm:text-base text-[var(--process-text-secondary)] leading-relaxed max-w-xl">
              {renderBidiText(process.subtitle)}
            </p>

            {/* Desktop Stage Sequence Index (purely reflects actual stages & order) */}
            <div className="hidden lg:block mt-8 pt-6 border-t border-[var(--process-hairline)]">
              <p className="text-xs font-medium text-[var(--process-text-secondary)] mb-4">
                {stageCountLabel}
              </p>

              <nav aria-label={process.title} className="space-y-1">
                {steps.map((step, idx) => {
                  const meta = STEP_META[step.step];
                  const isActive = desktopActive === idx;
                  const categoryLabel = meta
                    ? isAr
                      ? meta.categoryAr
                      : meta.categoryEn
                    : undefined;

                  return (
                    <button
                      key={step.step}
                      type="button"
                      onClick={() => jumpToDesktopStep(step.step, idx)}
                      aria-current={isActive ? "step" : undefined}
                      className={cn(
                        "w-full flex items-baseline gap-3.5 ps-3.5 pe-2 py-2.5 text-start border-s-2 transition-colors duration-150 motion-reduce:transition-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--process-accent)]",
                        isActive
                          ? "border-[var(--process-accent)] text-[var(--process-text)]"
                          : "border-transparent text-[var(--process-text-secondary)] hover:text-[var(--process-text)]"
                      )}
                    >
                      <span
                        dir="ltr"
                        className={cn(
                          "font-latin text-xs font-semibold tabular-nums shrink-0 transition-colors duration-150 motion-reduce:transition-none",
                          isActive
                            ? "text-[var(--process-accent)]"
                            : "text-[var(--process-text-secondary)]"
                        )}
                      >
                        {step.step}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-medium truncate">
                          {renderBidiText(step.title)}
                        </span>
                        {categoryLabel && (
                          <span
                            className={cn(
                              "block text-[11px] truncate transition-colors duration-150 motion-reduce:transition-none",
                              isActive
                                ? "text-[var(--process-accent)]"
                                : "text-[var(--process-text-secondary)]"
                            )}
                          >
                            {categoryLabel}
                          </span>
                        )}
                      </span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>

          {/* End Column: Mobile Sequence Switcher + Track / Desktop Vertical Timeline */}
          <div className="lg:col-span-7 min-w-0">
            {/* Mobile & Tablet Compact Interactive Stepper */}
            <div className="lg:hidden mb-5">
              <div className="flex items-center justify-between gap-3 mb-3">
                <span className="text-xs font-medium text-[var(--process-text-secondary)]">
                  {stageCountLabel}
                </span>
                <span
                  dir="ltr"
                  className="font-latin text-xs font-semibold tabular-nums text-[var(--process-text)]"
                >
                  {String(mobileActive + 1).padStart(2, "0")} /{" "}
                  {String(steps.length).padStart(2, "0")}
                </span>
              </div>

              <div
                role="tablist"
                aria-label={isAr ? "اختيار مرحلة التنفيذ" : "Select workflow stage"}
                className="grid grid-cols-4 gap-2"
              >
                {steps.map((step, idx) => {
                  const meta = STEP_META[step.step];
                  const Icon = meta?.icon;
                  const isActive = mobileActive === idx;
                  const shortLabel = meta
                    ? isAr
                      ? meta.categoryAr
                      : meta.categoryEn
                    : step.title;

                  return (
                    <button
                      key={step.step}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => selectMobileStep(idx)}
                      className={cn(
                        "flex items-center justify-center gap-1.5 min-h-11 rounded-lg border px-2 py-2 text-xs font-semibold bg-[var(--process-surface)] transition-colors duration-150 motion-reduce:transition-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--process-accent)]",
                        isActive
                          ? "border-[var(--process-accent)] text-[var(--process-text)]"
                          : "border-[var(--process-surface-border)] text-[var(--process-text-secondary)] hover:text-[var(--process-text)]"
                      )}
                    >
                      {Icon && (
                        <Icon
                          size={15}
                          weight="duotone"
                          className={cn(
                            "shrink-0 transition-colors duration-150 motion-reduce:transition-none",
                            isActive
                              ? "text-[var(--process-accent)]"
                              : "text-[var(--process-text-secondary)]"
                          )}
                          aria-hidden="true"
                        />
                      )}
                      <span dir="ltr" className="font-latin tabular-nums">
                        {step.step}
                      </span>
                      <span className="sr-only sm:not-sr-only sm:truncate sm:text-[11px] sm:font-medium">
                        {shortLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Responsive Timeline List: Mobile Horizontal Snap Strip -> Desktop Vertical Spine */}
            <div className="relative">
              {/* Desktop Vertical Connecting Spine Line aligned to center of w-12 node */}
              <div
                aria-hidden="true"
                className="hidden lg:block absolute top-6 bottom-12 start-6 w-px bg-[var(--process-hairline)]"
              />

              <ol
                ref={trackRef}
                tabIndex={0}
                aria-label={process.title}
                onScroll={onTrackScroll}
                onKeyDown={onTrackKeyDown}
                className="flex items-stretch gap-4 sm:gap-5 overflow-x-auto overflow-y-hidden overscroll-x-contain snap-x snap-mandatory -mx-4 px-4 sm:-mx-6 sm:px-6 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--process-accent)] lg:block lg:overflow-visible lg:snap-none lg:mx-0 lg:px-0 lg:pb-0"
              >
                {steps.map((step, idx) => {
                  const meta = STEP_META[step.step];
                  const Icon = meta?.icon;
                  const categoryLabel = meta
                    ? isAr
                      ? meta.categoryAr
                      : meta.categoryEn
                    : undefined;
                  const isMobileActive = mobileActive === idx;
                  const isDesktopActive = desktopActive === idx;

                  const details = [
                    {
                      key: "input",
                      label: isAr ? "ما نحتاجه منك" : "Your Input",
                      value: step.clientInput,
                    },
                    {
                      key: "action",
                      label: isAr ? "ما ننفذه" : "What We Do",
                      value: step.ourAction,
                    },
                  ].filter((d): d is { key: string; label: string; value: string } =>
                    Boolean(d.value)
                  );

                  return (
                    <li
                      key={step.step}
                      data-process-step={step.step}
                      data-step-index={idx}
                      onClick={(e) => onStepClick(e, idx)}
                      className="group flex w-[86%] sm:w-[74%] max-w-[440px] shrink-0 snap-center lg:relative lg:w-auto lg:max-w-none lg:snap-align-none lg:flex lg:items-start lg:gap-6 lg:pb-10 lg:last:pb-0"
                    >
                      {/* Desktop Timeline Number Marker */}
                      <div
                        aria-hidden="true"
                        className={cn(
                          "hidden lg:flex relative z-10 h-12 w-12 shrink-0 items-center justify-center rounded-lg border bg-[var(--process-surface)] ring-4 ring-[var(--process-bg)] font-latin text-sm font-semibold tabular-nums transition-colors duration-150 motion-reduce:transition-none",
                          isDesktopActive
                            ? "border-[var(--process-accent)] text-[var(--process-accent)]"
                            : "border-[var(--process-hairline)] text-[var(--process-text-secondary)] group-hover:text-[var(--process-text)]"
                        )}
                      >
                        <span dir="ltr">{step.step}</span>
                      </div>

                      {/* Step Content Block */}
                      <article
                        className={cn(
                          "w-full rounded-lg border bg-[var(--process-surface)] p-5 sm:p-6 flex flex-col justify-between gap-5 transition-colors duration-150 motion-reduce:transition-none lg:rounded-none lg:border-0 lg:border-b lg:border-[var(--process-hairline)] lg:bg-transparent lg:px-0 lg:pt-0.5 lg:pb-10 lg:group-last:border-b-0 lg:group-last:pb-0",
                          isMobileActive
                            ? "border-[var(--process-accent)]"
                            : "border-[var(--process-surface-border)]"
                        )}
                      >
                        <div className="space-y-3">
                          {/* Meta Row: Mobile Step Number + Bare Icon + Category Label */}
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <div className="inline-flex items-center gap-2">
                              <span
                                dir="ltr"
                                className="lg:hidden font-latin text-xs font-semibold tabular-nums text-[var(--process-accent)]"
                              >
                                {step.step}
                              </span>

                              {Icon && (
                                <Icon
                                  size={20}
                                  weight="duotone"
                                  className="shrink-0 text-[var(--process-accent)]"
                                  aria-hidden="true"
                                />
                              )}

                              {categoryLabel && (
                                <span className="text-xs font-medium text-[var(--process-text-secondary)]">
                                  {categoryLabel}
                                </span>
                              )}
                            </div>

                            <span
                              dir="ltr"
                              className="font-latin text-[11px] font-medium tabular-nums text-[var(--process-text-secondary)] lg:hidden"
                            >
                              {idx + 1} / {steps.length}
                            </span>
                          </div>

                          <h3 className="text-lg sm:text-xl lg:text-[1.35rem] font-semibold text-[var(--process-text)] leading-snug">
                            {renderBidiText(step.title)}
                          </h3>

                          <p className="text-sm sm:text-[15px] text-[var(--process-text-secondary)] leading-relaxed">
                            {renderBidiText(step.description)}
                          </p>
                        </div>

                        {/* Detail Box: Flat #111111 + 1px hairline border on desktop; hairline separated inside mobile card */}
                        {(details.length > 0 || step.deliverable || step.approvalPoint) && (
                          <div className="border-t border-[var(--process-hairline)] pt-4 lg:rounded-lg lg:border lg:border-[var(--process-surface-border)] lg:bg-[var(--process-surface)] lg:p-5 space-y-4">
                            {details.length > 0 && (
                              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                                {details.map((item) => (
                                  <div key={item.key} className="space-y-1">
                                    <dt className="text-xs font-semibold text-[var(--process-accent)]">
                                      {item.label}
                                    </dt>
                                    <dd className="text-xs sm:text-sm text-[var(--process-text-secondary)] leading-relaxed">
                                      {renderBidiText(item.value)}
                                    </dd>
                                  </div>
                                ))}
                              </dl>
                            )}

                            {(step.deliverable || step.approvalPoint) && (
                              <dl className="border-t border-[var(--process-hairline)] pt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                                {step.deliverable && (
                                  <div className="space-y-1">
                                    <dt className="text-xs font-semibold text-[var(--process-accent)]">
                                      {isAr ? "المخرج الفعلي" : "Deliverable"}
                                    </dt>
                                    <dd className="text-xs sm:text-sm font-semibold text-[var(--process-text)] leading-relaxed">
                                      {renderBidiText(step.deliverable)}
                                    </dd>
                                  </div>
                                )}

                                {step.approvalPoint && (
                                  <div className="space-y-1">
                                    <dt className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--process-accent)]">
                                      <CheckCircleIcon
                                        size={15}
                                        weight="duotone"
                                        className="text-[var(--process-accent)] shrink-0"
                                        aria-hidden="true"
                                      />
                                      <span>
                                        {isAr ? "نقطة الاعتماد" : "Approval Gate"}
                                      </span>
                                    </dt>
                                    <dd className="text-xs sm:text-sm text-[var(--process-text-secondary)] leading-relaxed">
                                      {renderBidiText(step.approvalPoint)}
                                    </dd>
                                  </div>
                                )}
                              </dl>
                            )}
                          </div>
                        )}
                      </article>
                    </li>
                  );
                })}
              </ol>

              {/* Mobile & Tablet Prev/Next Controls on start edge (opposite FloatingWhatsApp) */}
              {steps.length > 1 && (
                <div className="mt-5 flex items-center justify-start gap-2 lg:hidden">
                  <button
                    type="button"
                    onClick={() => selectMobileStep(mobileActive - 1)}
                    disabled={mobileActive <= 0}
                    aria-label={isAr ? "المرحلة السابقة" : "Previous stage"}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--process-hairline)] bg-[var(--process-surface)] text-[var(--process-text)] transition-colors duration-150 motion-reduce:transition-none hover:border-[var(--process-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--process-accent)] disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
                  >
                    <PrevIcon size={18} weight="bold" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => selectMobileStep(mobileActive + 1)}
                    disabled={mobileActive >= steps.length - 1}
                    aria-label={isAr ? "المرحلة التالية" : "Next stage"}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--process-hairline)] bg-[var(--process-surface)] text-[var(--process-text)] transition-colors duration-150 motion-reduce:transition-none hover:border-[var(--process-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--process-accent)] disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
                  >
                    <NextIcon size={18} weight="bold" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
