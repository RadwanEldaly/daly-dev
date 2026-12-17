"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { ArrowButton } from "@/components/ui/ArrowButton";
import { MacFolderCard } from "@/components/ui/MacFolderCard";
import { ProjectModal } from "@/components/ui/ProjectModal";
import { PORTFOLIO_PROJECTS, type PortfolioProject } from "@/data/projects";
import { cn } from "@/lib/utils";

export function OurWorksSection() {
  const { locale } = useLanguage();
  const isAr = locale === "ar";
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const portfolioHref = isAr ? "/portfolio" : "/en/portfolio";

  return (
    <section
      id="projects"
      className="section-pad our-works-surface overflow-x-clip"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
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

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-7 lg:gap-7 items-start">
          {PORTFOLIO_PROJECTS.map((project) => (
            <MacFolderCard
              key={project.id}
              project={project}
              locale={locale}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        locale={locale}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
