"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useLanguage } from "@/context/LanguageContext";
import { ArrowButton } from "@/components/ui/ArrowButton";
import { MacFolderCard } from "@/components/ui/MacFolderCard";
import { ProjectModal } from "@/components/ui/ProjectModal";
import { PORTFOLIO_PROJECTS, type PortfolioProject } from "@/data/projects";
import { cn } from "@/lib/utils";

interface ScatterPreset {
  rotate: number;
  x: number;
  y: number;
}

const DESKTOP_SCATTER: ScatterPreset[] = [
  { rotate: -5.5, x: -14, y: 18 },
  { rotate: 4, x: -5, y: -10 },
  { rotate: -3.5, x: 5, y: 14 },
  { rotate: 5.5, x: 14, y: -8 },
];

const MOBILE_SCATTER: ScatterPreset[] = [
  { rotate: -2, x: 0, y: 8 },
  { rotate: 1.8, x: 0, y: 4 },
  { rotate: -1.5, x: 0, y: 8 },
  { rotate: 2, x: 0, y: 4 },
];

function FolderGridSlot({
  project,
  index,
  locale,
  isMobile,
  reducedMotion,
  onSelect,
}: {
  project: PortfolioProject;
  index: number;
  locale: "ar" | "en";
  isMobile: boolean;
  reducedMotion: boolean;
  onSelect: (project: PortfolioProject) => void;
}) {
  const preset = isMobile
    ? MOBILE_SCATTER[index % MOBILE_SCATTER.length]
    : DESKTOP_SCATTER[index % DESKTOP_SCATTER.length];

  return (
    <motion.div
      initial={reducedMotion ? false : {
        rotate: preset.rotate,
        x: preset.x,
        y: preset.y,
        scale: isMobile ? 0.97 : 0.94,
      }}
      whileInView={reducedMotion ? undefined : { rotate: 0, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <MacFolderCard project={project} locale={locale} onSelect={onSelect} />
    </motion.div>
  );
}

export function OurWorksSection() {
  const { locale } = useLanguage();
  const isAr = locale === "ar";
  const prefersReduced = Boolean(useReducedMotion());
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener?.("change", sync);
    return () => mq.removeEventListener?.("change", sync);
  }, []);

  const portfolioHref = isAr ? "/portfolio" : "/en/portfolio";

  return (
    <section
      id="projects"
      className="section-pad our-works-surface transition-colors overflow-x-clip"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-12 lg:mb-14">
          <div className="max-w-2xl text-start">
            <span
              dir="ltr"
              className="inline-block font-mono text-[11px] font-semibold tracking-[0.16em] uppercase text-[#5B9EB8] mb-2.5"
            >
              SELECTED PROJECTS / 2026
            </span>
            <h2
              className={cn(
                "text-[clamp(1.75rem,3.2vw,2.75rem)] font-bold text-main mb-2.5",
                isAr ? "leading-[1.25] tracking-normal" : "leading-tight tracking-tight"
              )}
            >
              {isAr ? "أعمالنا" : "Our Works"}
            </h2>
            <p
              className={cn(
                "text-sm sm:text-base text-secondary",
                isAr ? "leading-[1.7] tracking-normal" : "leading-relaxed"
              )}
            >
              {isAr
                ? "مش مجرد مواقع إلكترونية، دي حلول رقمية صممناها ونفذناها لتساعد أعمال عملائنا على النمو."
                : "More than websites—engineered digital solutions designed and built to help our clients' businesses grow."}
            </p>
          </div>

          <ArrowButton
            variant="secondary"
            size="sm"
            href={portfolioHref}
            className="shrink-0 self-start sm:self-end"
          >
            {isAr ? "كل الأعمال" : "All Projects"}
          </ArrowButton>
        </div>

        {/* 4 Mac Folders Grid: 2x2 on Mobile & Tablet (<1024px), 4 columns on Desktop (>=1024px) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-7 lg:gap-7 items-start">
          {PORTFOLIO_PROJECTS.map((project, index) => (
            <FolderGridSlot
              key={project.id}
              project={project}
              index={index}
              locale={locale}
              isMobile={isMobile}
              reducedMotion={prefersReduced}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {/* Case-Study Detail Modal */}
      <ProjectModal
        project={selectedProject}
        locale={locale}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
