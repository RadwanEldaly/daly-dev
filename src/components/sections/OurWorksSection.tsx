"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "@/context/LanguageContext";
import { ArrowButton } from "@/components/ui/ArrowButton";
import { MacFolderCard } from "@/components/ui/MacFolderCard";
import { ProjectModal } from "@/components/ui/ProjectModal";
import { PORTFOLIO_PROJECTS, type PortfolioProject } from "@/data/projects";
import styles from "./OurWorksSection.module.css";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export function OurWorksSection() {
  const { locale } = useLanguage();
  const isAr = locale === "ar";
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const portfolioHref = isAr ? "/portfolio" : "/en/portfolio";

  useEffect(() => {
    const section = sectionRef.current;
    const cards = cardsRef.current.filter((card): card is HTMLDivElement => Boolean(card));
    if (!section || !cards.length) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const compactViewport = window.matchMedia("(max-width: 767px)");
    if (reducedMotion.matches || compactViewport.matches) {
      gsap.set(cards, { clearProps: "all" });
      return;
    }

    const ctx = gsap.context(() => {
      const sectionRect = section.getBoundingClientRect();
      const centerX = sectionRect.left + sectionRect.width / 2;
      const centerY = sectionRect.top + Math.min(sectionRect.height, window.innerHeight) * 0.42;

      cards.forEach((card, index) => {
        const rect = card.getBoundingClientRect();
        gsap.set(card, {
          x: centerX - (rect.left + rect.width / 2),
          y: centerY - (rect.top + rect.height / 2),
          rotation: [-9, 6, -5, 8][index % 4],
          scale: 0.9,
          opacity: 0.35,
          transformOrigin: "50% 50%",
        });
      });

      gsap.to(cards, {
        x: 0,
        y: 0,
        rotation: 0,
        scale: 1,
        opacity: 1,
        duration: 1.05,
        ease: "power3.out",
        stagger: 0.12,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: section,
          start: "top 78%",
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, [locale]);

  return (
    <section
      id="projects"
      ref={sectionRef}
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

        <div className={styles.grid}>
          {PORTFOLIO_PROJECTS.map((project, index) => (
            <div
              key={project.id}
              ref={(node) => { cardsRef.current[index] = node; }}
              className={styles.gridItem}
            >
              <MacFolderCard
                project={project}
                locale={locale}
                onSelect={setSelectedProject}
              />
            </div>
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
