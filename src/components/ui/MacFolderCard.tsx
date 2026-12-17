"use client";

import { useId } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import type { PortfolioProject } from "@/data/projects";
import { cn } from "@/lib/utils";

interface MacFolderCardProps {
  project: PortfolioProject;
  locale: "ar" | "en";
  onSelect: (project: PortfolioProject) => void;
}

export function MacFolderCard({ project, locale, onSelect }: MacFolderCardProps) {
  const prefersReduced = useReducedMotion();
  const gradId = useId();
  const isAr = locale === "ar";
  const titleText = project.title[locale];

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(project)}
      whileTap={prefersReduced ? undefined : { scale: 0.96 }}
      transition={{ duration: 0.15 }}
      aria-label={
        isAr
          ? `فتح تفاصيل مشروع ${titleText} (${project.folderLabel})`
          : `Open ${titleText} (${project.folderLabel}) case study`
      }
      className="group relative w-full text-start cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5B9EB8] rounded-[18px]"
    >
      {/* Physical Folder Stage */}
      <div
        className="folder-stage relative w-full aspect-[280/226] [perspective:1000px]"
      >
        {/* Ground Contact Shadow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[7%] -bottom-1.5 h-3.5 rounded-full opacity-80 transition-all duration-300 ease-out motion-safe:[@media(hover:hover)]:group-hover:scale-x-95 motion-safe:[@media(hover:hover)]:group-hover:opacity-65"
          style={{
            boxShadow: "var(--folder-shadow-contact)",
            background: "rgba(0,0,0,0.28)",
          }}
        />

        {/* Layer 1: Custom SVG Bezier Anodized Aluminum Back Plate */}
        <svg
          viewBox="0 0 280 226"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full z-0 overflow-visible"
        >
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--folder-back-from)" />
              <stop offset="52%" stopColor="var(--folder-back-mid)" />
              <stop offset="100%" stopColor="var(--folder-back-to)" />
            </linearGradient>
          </defs>
          <path
            d="M18 0 H92 C100 0 106 4 111 10 L118 19 C121 23 126 25 132 25 H262 C272 25 280 33 280 43 V208 C280 218 272 226 262 226 H18 C8 226 0 218 0 208 V18 C0 8 8 0 18 0 Z"
            fill={`url(#${gradId})`}
            stroke="var(--folder-back-stroke)"
            strokeWidth="1.25"
          />
          {/* Subtle upper tab metallic rim */}
          <path
            d="M18 1.25 H92 C99.5 1.25 105 5 110 10.8 L117 19.5 C120.5 23.8 125.8 26.2 132 26.2 H262"
            fill="none"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="1"
          />
        </svg>

        {/* Layer 2: Two Real Project Preview Inserts Tucked Behind Front Glass Flap */}
        {/* At rest: top sits ~7px above the glass flap top edge (17% flap top vs 13.8% inserts top) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[9%] top-[13.8%] bottom-[12%] z-10"
        >
          {/* Left Preview Card */}
          <div
            className={cn(
              "absolute inset-x-0 top-0 bottom-2 w-[82%] mx-auto -translate-x-[7%] rotate-[-4.5deg] rounded-[10px] overflow-hidden border border-white/25 bg-[#0F171E] shadow-[0_6px_16px_rgba(0,0,0,0.34)] transition-transform duration-300 ease-out",
              "motion-safe:[@media(hover:hover)]:group-hover:-translate-y-6 motion-safe:[@media(hover:hover)]:group-hover:rotate-[-7deg] motion-safe:[@media(hover:hover)]:group-hover:-translate-x-[10%]"
            )}
          >
            <Image
              src={project.previewImages[1]}
              alt=""
              fill
              sizes="(max-width: 768px) 130px, 210px"
              className="object-cover object-top"
            />
          </div>

          {/* Right Preview Card */}
          <div
            className={cn(
              "absolute inset-x-0 top-0 bottom-1 w-[84%] mx-auto translate-x-[7%] rotate-[3.5deg] rounded-[10px] overflow-hidden border border-white/30 bg-[#141D24] shadow-[0_8px_20px_rgba(0,0,0,0.4)] transition-transform duration-300 ease-out",
              "motion-safe:[@media(hover:hover)]:group-hover:-translate-y-8 motion-safe:[@media(hover:hover)]:group-hover:rotate-[6deg] motion-safe:[@media(hover:hover)]:group-hover:translate-x-[10%]"
            )}
          >
            <Image
              src={project.previewImages[0]}
              alt=""
              fill
              sizes="(max-width: 768px) 140px, 220px"
              className="object-cover object-top"
            />
          </div>
        </div>

        {/* Layer 3: Front Translucent Frosted Glass Flap (tilts rotateX(-16deg) from bottom center on desktop hover) */}
        <div
          className={cn(
            "absolute inset-x-0 top-[17.5%] bottom-0 z-20 rounded-[14px] sm:rounded-[18px] overflow-hidden",
            "folder-flap-glass origin-bottom transition-transform duration-300 ease-out",
            "motion-safe:[@media(hover:hover)]:group-hover:[transform:rotateX(-16deg)]",
            "flex flex-col items-center justify-center px-3 py-3 text-center"
          )}
          style={{
            background: "var(--folder-flap-bg)",
            border: "1px solid var(--folder-flap-border)",
            boxShadow:
              "var(--folder-shadow-ambient), inset 0 1px 0 0 var(--folder-flap-specular), inset 0 -10px 18px rgba(0,0,0,0.12)",
          }}
        >
          {/* Top Pocket Specular Highlight & Crease */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-3 top-0 h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, var(--folder-flap-specular) 50%, transparent 100%)",
            }}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 top-[5px] h-px bg-black/15"
          />

          {/* Subtle Vertical Frosted Glass Sheen */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 start-0 w-1/2 opacity-20"
            style={{
              background:
                "linear-gradient(115deg, rgba(255,255,255,0.28) 0%, transparent 65%)",
            }}
          />

          {/* Centered English Technical Label + Understated Project Count Indicator */}
          <div className="relative z-10 flex flex-col items-center gap-1" dir="ltr">
            <span
              className="font-latin text-[11px] sm:text-[13px] lg:text-sm font-semibold tracking-[0.14em] uppercase"
              style={{ color: "var(--folder-flap-text)" }}
            >
              {project.folderLabel}
            </span>
            <span
              className="font-mono text-[10px] sm:text-[11px] font-medium tracking-[0.08em]"
              style={{ color: "var(--folder-flap-muted)" }}
            >
              {project.projectCountLabel} PROJECT
            </span>
          </div>

          {/* Subtle Bottom Corner Accent Line */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2.5 inset-x-10 h-[2px] rounded-full opacity-55 transition-opacity duration-300 group-hover:opacity-95"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, #5B9EB8 50%, transparent 100%)",
            }}
          />
        </div>
      </div>

      {/* Subtle Caption Under Folder (ensures immediate clarity on touch & desktop) */}
      <div className="mt-3 px-1 flex items-center justify-between gap-2">
        <span className="text-xs sm:text-sm font-semibold text-main truncate">
          {titleText}
        </span>
        <span
          dir="ltr"
          className="hidden sm:inline text-[11px] font-mono text-muted shrink-0"
        >
          {project.category}
        </span>
      </div>
    </motion.button>
  );
}
