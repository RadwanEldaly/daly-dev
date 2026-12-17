"use client";

import { useRef } from "react";
import Image from "next/image";
import type { PortfolioProject } from "@/data/projects";
import styles from "./MacFolderCard.module.css";

interface MacFolderCardProps {
  project: PortfolioProject;
  locale: "ar" | "en";
  onSelect: (project: PortfolioProject) => void;
}

const CATEGORY_AR: Record<string, string> = {
  Shopify: "متاجر Shopify",
  "E-commerce": "متاجر إلكترونية",
  Website: "مواقع إلكترونية",
  "Landing Page": "صفحات هبوط",
};

export function MacFolderCard({ project, locale, onSelect }: MacFolderCardProps) {
  const isAr = locale === "ar";
  const title = project.title[locale];
  const subtitle = project.subtitle[locale];
  const category = isAr ? CATEGORY_AR[project.category] ?? project.category : project.category;

  return (
    <button
      type="button"
      onClick={() => onSelect(project)}
      aria-label={isAr ? `فتح مشروع ${title}` : `Open project ${title}`}
      className={styles.card}
    >
      <span className={styles.folderStage} aria-hidden="true">
        <span className={styles.folderShadow} />
        <svg className={styles.folderBack} viewBox="0 0 320 250" preserveAspectRatio="none">
          <defs>
            <linearGradient id={`folder-back-${project.id}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#5CA9F4" />
              <stop offset="48%" stopColor="#2677CF" />
              <stop offset="100%" stopColor="#1455A5" />
            </linearGradient>
          </defs>
          <path
            d="M14 20 Q14 8 28 8 H104 Q116 8 124 20 L137 36 Q143 43 154 43 H292 Q308 43 308 59 V226 Q308 242 292 242 H28 Q12 242 12 226 V34 Q12 20 14 20Z"
            fill={`url(#folder-back-${project.id})`}
          />
          <path d="M19 20 Q19 13 29 13 H103 Q113 13 120 23 L133 38" fill="none" stroke="rgba(255,255,255,.3)" strokeWidth="2" />
        </svg>

        <span className={styles.previewSheet}>
          <Image
            src={project.previewImages[0]}
            alt=""
            fill
            sizes="(max-width: 767px) 42vw, (max-width: 1100px) 34vw, 260px"
            className={styles.previewImage}
          />
        </span>

        <span className={styles.folderFront}>
          <span className={styles.frontHighlight} />
          <span className={styles.folderCategory} dir={isAr ? "rtl" : "ltr"}>{category}</span>
        </span>
      </span>

      <span className={styles.projectMeta} dir={isAr ? "rtl" : "ltr"}>
        <span className={styles.projectTitle}>{title}</span>
        <span className={styles.projectType}>{subtitle}</span>
      </span>
    </button>
  );
}
