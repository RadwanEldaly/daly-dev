"use client";

import { useId } from "react";
import Image from "next/image";
import type { PortfolioProject } from "@/data/projects";
import { cn } from "@/lib/utils";

interface MacFolderCardProps {
  project: PortfolioProject;
  locale: "ar" | "en";
  onSelect: (project: PortfolioProject) => void;
}

export function MacFolderCard({ project, locale, onSelect }: MacFolderCardProps) {
  const gradId = useId();
  const isAr = locale === "ar";
  const titleText = project.title[locale];

  return (
    <button
      type="button"
      onClick={() => onSelect(project)}
      aria-label={
        isAr
          ? `فتح تفاصيل مشروع ${titleText} (${project.folderLabel})`
          : `Open ${titleText} (${project.folderLabel}) case study`
      }
      className="group relative w-full text-start cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5B9EB8] rounded-[18px]"
    >
      <div className="folder-stage relative w-full aspect-[280/226] [perspective:1000px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[7%] -bottom-1.5 h-3.5 rounded-full opacity-60"
          style={{
            boxShadow: "var(--folder-shadow-contact)",
            background: "rgba(0,0,0,0.2)",
          }}
        />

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
          <path
            d="M18 1.25 H92 C99.5 1.25 105 5 110 10.8 L117 19.5 C120.5 23.8 125.8 26.2 132 26.2 H262"
            fill="none"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="1"
          />
        </svg>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[9%] top-[13.8%] bottom-[12%] z-10"
        >
          <div className="absolute inset-x-0 top-0 bottom-2 w-[82%] mx-auto -translate-x-[7%] rotate-[-4.5deg] rounded-[10px] overflow-hidden border border-white/25 bg-[#0F171E] shadow-sm transition-transform duration-300 ease-out motion-safe:[@media(hover:hover)]:group-hover:-translate-y-3 motion-safe:[@media(hover:hover)]:group-hover:rotate-[-6deg]">
            <Image
              src={project.previewImages[1]}
              alt=""
              fill
              sizes="(max-width: 768px) 130px, 210px"
              className="object-cover object-top"
            />
          </div>

          <div className="absolute inset-x-0 top-0 bottom-1 w-[84%] mx-auto translate-x-[7%] rotate-[3.5deg] rounded-[10px] overflow-hidden border border-white/30 bg-[#141D24] shadow-sm transition-transform duration-300 ease-out motion-safe:[@media(hover:hover)]:group-hover:-translate-y-4 motion-safe:[@media(hover:hover)]:group-hover:rotate-[5deg]">
            <Image
              src={project.previewImages[0]}
              alt=""
              fill
              sizes="(max-width: 768px) 140px, 220px"
              className="object-cover object-top"
            />
          </div>
        </div>

        <div
          className={cn(
            "absolute inset-x-0 top-[17.5%] bottom-0 z-20 rounded-[14px] sm:rounded-[18px] overflow-hidden",
            "folder-flap-glass origin-bottom transition-transform duration-300 ease-out",
            "motion-safe:[@media(hover:hover)]:group-hover:[transform:rotateX(-10deg)]",
            "flex flex-col items-center justify-center px-3 py-3 text-center"
          )}
          style={{
            background: "var(--folder-flap-bg)",
            border: "1px solid var(--folder-flap-border)",
            boxShadow: "0 8px 18px -8px rgba(9,13,16,0.2), inset 0 1px 0 0 var(--folder-flap-specular)",
          }}
        >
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
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 start-0 w-1/2 opacity-20"
            style={{
              background: "linear-gradient(115deg, rgba(255,255,255,0.28) 0%, transparent 65%)",
            }}
          />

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

          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2.5 inset-x-10 h-[2px] rounded-full opacity-55"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, #5B9EB8 50%, transparent 100%)",
            }}
          />
        </div>
      </div>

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
    </button>
  );
}
