"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CheckCircle2, ExternalLink, Lock, X } from "lucide-react";
import type { PortfolioProject } from "@/data/projects";
import { cn } from "@/lib/utils";
import { startSiteScroll, stopSiteScroll } from "@/components/motion/SmoothScroll";

interface ProjectModalProps {
  project: PortfolioProject | null;
  locale: "ar" | "en";
  onClose: () => void;
}

export function ProjectModal({ project, locale, onClose }: ProjectModalProps) {
  const prefersReduced = useReducedMotion();
  const titleId = useId();
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const [imgState, setImgState] = useState<{ id?: string; idx: number }>({
    id: project?.id,
    idx: 0,
  });
  const activeImageIdx = imgState.id === project?.id ? imgState.idx : 0;
  const isAr = locale === "ar";

  useEffect(() => {
    if (!project) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;

    const body = document.body;
    const html = document.documentElement;
    const prev = {
      bodyOverflow: body.style.overflow,
      bodyPosition: body.style.position,
      bodyTop: body.style.top,
      bodyWidth: body.style.width,
      htmlOverflow: html.style.overflow,
      scrollY: window.scrollY,
    };

    body.style.overflow = "hidden";
    body.style.position = "fixed";
    body.style.top = `-${prev.scrollY}px`;
    body.style.width = "100%";
    html.style.overflow = "hidden";
    stopSiteScroll();

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 20);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);

      body.style.overflow = prev.bodyOverflow;
      body.style.position = prev.bodyPosition;
      body.style.top = prev.bodyTop;
      body.style.width = prev.bodyWidth;
      html.style.overflow = prev.htmlOverflow;
      startSiteScroll();
      window.scrollTo(0, prev.scrollY);

      previousFocusRef.current?.focus?.();
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: prefersReduced ? 0.01 : 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-sm"
        >
          <motion.div
            key={project.id}
            role="dialog"
            data-lenis-prevent
            aria-modal="true"
            aria-labelledby={titleId}
            initial={
              prefersReduced
                ? { opacity: 1, scale: 1 }
                : { opacity: 0, scale: 0.96, y: 12 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              prefersReduced
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.97, y: 8, transition: { duration: 0.16 } }
            }
            transition={
              prefersReduced
                ? { duration: 0.01 }
                : { type: "spring", stiffness: 320, damping: 28 }
            }
            onClick={(e) => e.stopPropagation()}
            className={cn(
              "relative w-full max-w-[780px] max-h-[90svh] overflow-y-auto overscroll-contain touch-pan-y [overscroll-behavior:contain] rounded-[20px] border border-border-strong bg-surface text-main shadow-[0_32px_72px_rgba(0,0,0,0.55)]",
              isAr ? "text-right" : "text-left"
            )}
          >
            <div className="sticky top-0 z-20 flex items-start justify-between gap-4 px-5 py-4 sm:px-7 sm:py-5 border-b border-border bg-surface/95 backdrop-blur-md">
              <div className="min-w-0">
                <span
                  dir="ltr"
                  className="inline-flex items-center rounded-full border border-[#5B9EB8]/35 bg-[#5B9EB8]/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold tracking-[0.1em] text-[#5B9EB8]"
                >
                  {project.folderLabel}
                </span>
                <h3
                  id={titleId}
                  className="mt-1.5 text-xl sm:text-2xl font-bold text-main leading-tight"
                >
                  {project.title[locale]}
                </h3>
                <p
                  className={cn(
                    "text-xs sm:text-sm text-secondary mt-0.5",
                    isAr && "leading-[1.7] tracking-normal"
                  )}
                >
                  {project.subtitle[locale]}
                </p>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label={isAr ? "إغلاق نافذة المشروع" : "Close project modal"}
                className="h-10 w-10 shrink-0 rounded-full border border-border-strong bg-surface-2 text-main inline-flex items-center justify-center transition-colors hover:bg-[#5B9EB8]/15 hover:border-[#5B9EB8]/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B9EB8] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-5 sm:p-7 space-y-6">
              <div className="space-y-2.5">
                <div className="relative w-full aspect-[16/10] rounded-[14px] overflow-hidden border border-border bg-surface-2">
                  <Image
                    src={project.previewImages[activeImageIdx] ?? project.previewImages[0]}
                    alt={`${project.title[locale]} preview`}
                    fill
                    sizes="(max-width: 768px) 92vw, 720px"
                    className="object-cover object-top"
                  />
                </div>

                {project.previewImages[0] !== project.previewImages[1] && (
                  <div className="flex items-center gap-2">
                    {project.previewImages.map((src, idx) => (
                      <button
                        key={src}
                        type="button"
                        onClick={() => setImgState({ id: project.id, idx })}
                        aria-label={
                          isAr ? `معاينة ${idx + 1}` : `Preview ${idx + 1}`
                        }
                        className={cn(
                          "relative w-20 h-12 rounded-lg overflow-hidden border transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B9EB8]",
                          activeImageIdx === idx
                            ? "border-[#5B9EB8] ring-1 ring-[#5B9EB8]"
                            : "border-border opacity-65 hover:opacity-100"
                        )}
                      >
                        <Image
                          src={src}
                          alt=""
                          fill
                          sizes="80px"
                          className="object-cover object-top"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <p
                className={cn(
                  "text-sm sm:text-base text-secondary",
                  isAr ? "leading-[1.8] tracking-normal" : "leading-relaxed"
                )}
              >
                {project.description[locale]}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-[12px] border border-border bg-surface-2 p-4">
                  <h4
                    className={cn(
                      "text-xs font-semibold text-[#5B9EB8] mb-1.5",
                      isAr ? "tracking-normal" : "uppercase tracking-[0.08em]"
                    )}
                  >
                    {isAr ? "التحدي" : "Challenge"}
                  </h4>
                  <p
                    className={cn(
                      "text-xs sm:text-sm text-secondary",
                      isAr ? "leading-[1.7] tracking-normal" : "leading-relaxed"
                    )}
                  >
                    {project.challenge[locale]}
                  </p>
                </div>

                <div className="rounded-[12px] border border-border bg-surface-2 p-4">
                  <h4
                    className={cn(
                      "text-xs font-semibold text-[#5B9EB8] mb-1.5",
                      isAr ? "tracking-normal" : "uppercase tracking-[0.08em]"
                    )}
                  >
                    {isAr ? "الحل الهندسي" : "Our Solution"}
                  </h4>
                  <p
                    className={cn(
                      "text-xs sm:text-sm text-secondary",
                      isAr ? "leading-[1.7] tracking-normal" : "leading-relaxed"
                    )}
                  >
                    {project.solution[locale]}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <h4
                    className={cn(
                      "text-xs font-semibold text-muted mb-2.5",
                      isAr ? "tracking-normal" : "uppercase tracking-[0.08em]"
                    )}
                  >
                    {isAr ? "أهم المميزات" : "Key Features"}
                  </h4>
                  <ul className="space-y-2">
                    {project.features.map((feat) => (
                      <li
                        key={feat.en}
                        className={cn(
                          "flex items-start gap-2 text-xs sm:text-sm text-main",
                          isAr && "leading-[1.7] tracking-normal"
                        )}
                      >
                        <CheckCircle2
                          className="h-4 w-4 text-[#5B9EB8] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{feat[locale]}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {project.metrics && project.metrics.length > 0 && (
                  <div>
                    <h4
                      className={cn(
                        "text-xs font-semibold text-muted mb-2.5",
                        isAr ? "tracking-normal" : "uppercase tracking-[0.08em]"
                      )}
                    >
                      {isAr ? "نقاط التحقق" : "Verified Highlights"}
                    </h4>
                    <ul className="space-y-2">
                      {project.metrics.map((metric) => (
                        <li
                          key={metric.en}
                          className={cn(
                            "rounded-lg border border-border bg-surface-2 px-3 py-2 text-xs sm:text-sm font-medium text-main",
                            isAr && "leading-[1.6] tracking-normal"
                          )}
                        >
                          {metric[locale]}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div>
                <h4
                  className={cn(
                    "text-xs font-semibold text-muted mb-2.5",
                    isAr ? "tracking-normal" : "uppercase tracking-[0.08em]"
                  )}
                >
                  {isAr ? "التقنيات المستخدمة" : "Technologies"}
                </h4>
                <div dir="ltr" className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center rounded-full border border-border-strong bg-surface-2 px-3 py-1 font-latin text-xs font-medium text-main"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-border flex flex-wrap items-center justify-between gap-3">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#5B9EB8] hover:bg-[#7EBAD1] text-[#090D10] px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B9EB8]"
                  >
                    <span>{isAr ? "زيارة المشروع" : "Visit Project"}</span>
                    <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-2 px-4 py-2 text-xs sm:text-sm text-muted">
                    <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>
                      {isAr
                        ? "رابط المعاينة المباشرة غير متاح حالياً"
                        : "Live preview link unavailable"}
                    </span>
                  </span>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  className="text-xs sm:text-sm font-medium text-secondary hover:text-main transition-colors cursor-pointer px-2 py-1.5"
                >
                  {isAr ? "إغلاق" : "Close"}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
