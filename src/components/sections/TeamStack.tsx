"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { landingCopy } from "@/content/landing";
import type { TeamMember } from "@/content/site";
import { FadeIn } from "@/components/ui/FadeIn";
import { cn } from "@/lib/utils";

export function TeamStack() {
  const { content, locale } = useLanguage();
  const isAr = locale === "ar";
  const copy = landingCopy[locale].team;

  // Filter to verified team members only
  const members = (content.team.members as TeamMember[]).filter(
    (m) =>
      !m.isPlaceholder &&
      m.image &&
      m.name &&
      !m.name.includes("شاغر") &&
      !m.name.includes("Open")
  );

  const [[page, direction], setPage] = useState<[number, number]>([0, 0]);

  // Modulo index for wrapping safely
  const activeIdx = Math.abs(page % (members.length || 1));
  const currentMember = members[activeIdx] || members[0];

  const paginate = useCallback(
    (newDirection: number) => {
      setPage(([prevPage]) => [prevPage + newDirection, newDirection]);
    },
    []
  );

  const selectMember = (targetIdx: number) => {
    if (targetIdx === activeIdx) return;
    const dir = targetIdx > activeIdx ? 1 : -1;
    setPage([targetIdx, dir]);
  };

  // Keyboard Navigation (ArrowLeft / ArrowRight)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        document.activeElement &&
        ["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)
      ) {
        return;
      }
      if (e.key === "ArrowLeft") {
        paginate(isAr ? 1 : -1);
      } else if (e.key === "ArrowRight") {
        paginate(isAr ? -1 : 1);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isAr, paginate]);

  // Touch Swipe Handling on Portrait Stage
  const touchStartX = useRef<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        // Swiped right: in LTR goes to prev, in RTL goes to next
        paginate(isAr ? 1 : -1);
      } else {
        // Swiped left: in LTR goes to next, in RTL goes to prev
        paginate(isAr ? -1 : 1);
      }
    }
    touchStartX.current = null;
  };

  if (!members || members.length === 0) return null;

  // RTL Direction-Aware Curtain Wipe
  const curtainInitial = {
    opacity: 0,
    scale: 1.08,
    clipPath:
      direction >= 0
        ? isAr
          ? "inset(0% 100% 0% 0%)"
          : "inset(0% 0% 0% 100%)"
        : isAr
          ? "inset(0% 0% 0% 100%)"
          : "inset(0% 100% 0% 0%)",
  };

  const PrevArrow = isAr ? ArrowRight : ArrowLeft;
  const NextArrow = isAr ? ArrowLeft : ArrowRight;

  return (
    <section id="team" className="w-full text-main transition-colors">
      {/* =========================================================
          1. HEADER RAIL (TOP OF SECTION)
         ========================================================= */}
        <FadeIn className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-8 sm:mb-10">
          <div>
            <div className="flex items-center gap-2 mb-2 font-mono text-xs text-neutral-400 dark:text-neutral-500 font-semibold tracking-wider uppercase">
              <span>{isAr ? "[ 01 · القيادة وفريق العمل // ]" : "[ 01 · THE TEAM // ]"}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-main">
              {copy.title || (isAr ? "فريق العمل" : "The team")}
            </h2>
          </div>

          {/* Member Counter & Previous / Next Square Buttons */}
          <div className="flex items-center gap-3.5 self-start sm:self-end">
            <span
              className="font-mono text-xs sm:text-sm font-semibold tracking-wider text-muted select-none"
              dir="ltr"
            >
              0{activeIdx + 1} / 0{members.length}
            </span>

            <div className="flex items-center gap-1.5" dir="ltr">
              <button
                type="button"
                onClick={() => paginate(-1)}
                aria-label={isAr ? "العضو السابق" : "Previous member"}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-md border border-black/15 dark:border-white/15 bg-white dark:bg-[#141414] text-main hover:bg-[#0A0A0A] hover:text-white dark:hover:bg-white dark:hover:text-black flex items-center justify-center transition-all duration-200 cursor-pointer shadow-xs"
              >
                <PrevArrow className="w-4 h-4 shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => paginate(1)}
                aria-label={isAr ? "العضو التالي" : "Next member"}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-md border border-black/15 dark:border-white/15 bg-white dark:bg-[#141414] text-main hover:bg-[#0A0A0A] hover:text-white dark:hover:bg-white dark:hover:text-black flex items-center justify-center transition-all duration-200 cursor-pointer shadow-xs"
              >
                <NextArrow className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </div>
        </FadeIn>

        {/* =========================================================
            2. MAIN 12-COLUMN SPLIT SPOTLIGHT STAGE
           ========================================================= */}
        <FadeIn delay={0.08}>
          <div className="border border-black/[0.08] dark:border-white/[0.1] bg-neutral-50/50 dark:bg-[#0A0A0A] rounded-[18px] overflow-hidden shadow-xs grid grid-cols-1 lg:grid-cols-12 transition-colors">
            {/* PORTRAIT COLUMN (5 cols on desktop) */}
            <div
              className="lg:col-span-5 relative border-b lg:border-b-0 lg:border-e border-black/[0.08] dark:border-white/[0.1] overflow-hidden group select-none min-h-[380px] sm:min-h-[460px] lg:min-h-[520px] bg-neutral-900"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={currentMember.number}
                  initial={curtainInitial}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    clipPath: "inset(0% 0% 0% 0%)",
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.97,
                  }}
                  transition={{
                    duration: 0.55,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="absolute inset-0 w-full h-full"
                >
                  <Image
                    src={currentMember.image || "/founder.webp"}
                    alt={currentMember.name}
                    fill
                    sizes="(min-width: 1024px) 500px, 100vw"
                    priority
                    className="object-cover object-top grayscale contrast-[1.15] brightness-[0.95] transition-all duration-500 group-hover:scale-[1.03] group-hover:grayscale-[35%]"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Bottom Scrim for Monospace Tag Legibility */}
              <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/85 via-black/40 to-transparent pointer-events-none z-10" />

              {/* Corner Tag: Role Badge (Top-Start) */}
              {currentMember.badge && (
                <div className="absolute top-4 start-4 sm:top-5 sm:start-5 z-20 font-mono text-[10px] text-white/90 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-sm border border-white/10 uppercase tracking-wider">
                  {currentMember.badge}
                </div>
              )}

              {/* Corner Tag: Location & ID (Bottom-Start) */}
              <div
                className="absolute bottom-4 start-4 sm:bottom-5 sm:start-5 z-20 font-mono text-[11px] text-white/95 bg-black/65 backdrop-blur-md px-2.5 py-1 rounded-sm border border-white/15"
                dir="ltr"
              >
                [ 0{currentMember.number} · CAIRO, EG ]
              </div>
            </div>

            {/* DOSSIER / DETAILS COLUMN (7 cols on desktop) */}
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between min-h-[460px] lg:min-h-[520px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentMember.number}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col justify-between h-full"
                >
                  {/* Top: Monospace Role + Display Name + Authentic Focus Description */}
                  <div>
                    <span
                      className="font-mono text-[11px] font-semibold tracking-wider text-muted uppercase block mb-2"
                      dir="ltr"
                    >
                      [ {currentMember.role} ]
                    </span>

                    <h3 className="text-3xl sm:text-4xl font-semibold tracking-tight text-main mb-3.5">
                      {currentMember.name}
                    </h3>

                    {currentMember.bio && (
                      <p className="text-sm sm:text-base text-secondary leading-relaxed max-w-[58ch]">
                        {currentMember.bio}
                      </p>
                    )}

                    {/* Middle: Structured Skill Chips/Tags (Monochrome 1px Monospace Pills) */}
                    <div className="mt-6 pt-6 border-t border-black/[0.06] dark:border-white/[0.08]">
                      <span className="font-mono text-[10px] sm:text-[11px] font-semibold text-muted uppercase tracking-wider block mb-3">
                        {isAr ? "المهارات والأنظمة //" : "SPECIALTIES & ARCHITECTURE //"}
                      </span>

                      <div className="flex flex-wrap gap-2">
                        {currentMember.specialties.map((skill) => (
                          <span
                            key={skill}
                            className="px-3 py-1.5 rounded-md border border-black/10 dark:border-white/10 bg-white/60 dark:bg-neutral-900/60 text-xs font-mono font-medium text-main hover:border-black/30 dark:hover:border-white/30 transition-colors select-none"
                            dir="ltr"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Bottom: Interactive Member Switcher Rail */}
                  <div className="pt-6 mt-8 border-t border-black/[0.08] dark:border-white/[0.1]">
                    <span className="font-mono text-[10px] sm:text-[11px] font-semibold text-muted uppercase tracking-wider block mb-3">
                      {isAr ? "أعضاء الفريق //" : "SELECT MEMBER //"}
                    </span>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {members.map((m, idx) => {
                        const isActive = idx === activeIdx;
                        return (
                          <button
                            key={m.number}
                            type="button"
                            onClick={() => selectMember(idx)}
                            className={cn(
                              "relative p-2.5 rounded-lg border text-start transition-all duration-200 flex items-center gap-3 cursor-pointer select-none",
                              isActive
                                ? "border-black/25 dark:border-white/30 bg-white dark:bg-[#141414] shadow-xs text-main"
                                : "border-black/[0.06] dark:border-white/[0.08] bg-transparent hover:bg-black/[0.02] dark:hover:bg-white/[0.04] text-secondary"
                            )}
                          >
                            {isActive && (
                              <motion.div
                                layoutId="team-switcher-bar"
                                className="absolute inset-0 rounded-lg ring-1 ring-inset ring-black/20 dark:ring-white/20 pointer-events-none"
                                transition={{ type: "spring", stiffness: 420, damping: 34 }}
                              />
                            )}

                            {/* Tiny Monochrome Thumbnail */}
                            <div className="relative w-9 h-9 rounded-md overflow-hidden bg-neutral-200 dark:bg-neutral-800 shrink-0 border border-black/10 dark:border-white/10">
                              <Image
                                src={m.image || "/founder.webp"}
                                alt={m.name}
                                fill
                                sizes="36px"
                                className="object-cover object-top grayscale contrast-125"
                              />
                            </div>

                            {/* Name & Role */}
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-1.5">
                                <span className="font-mono text-[10px] text-muted">0{idx + 1}</span>
                                <span className="text-xs sm:text-sm font-semibold truncate text-main">
                                  {m.name}
                                </span>
                              </div>
                              <p className="text-[11px] text-secondary truncate font-mono" dir="ltr">
                                {m.role}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </FadeIn>
    </section>
  );
}
