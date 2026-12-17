"use client";

import type { CSSProperties, ReactNode } from "react";
import styles from "./StackingSections.module.css";

interface StackingSectionItem {
  id: string;
  className: string;
  content: ReactNode;
}

interface StackingSectionsProps {
  sections: readonly StackingSectionItem[];
  stackOffset?: number;
}

/**
 * A small native-scroll deck. Panels share one flex-column scroll range;
 * each new pane rises from below and leaves a narrow strip of the previous pane.
 * No scroll hijacking, GSAP ticker, JS inertia, or scroll-event loop.
 */
export function StackingSections({
  sections,
  stackOffset = 16,
}: StackingSectionsProps) {
  if (sections.length === 0) return null;

  const deckStyle = {
    "--stack-offset": `${stackOffset}px`,
    "--stack-count": sections.length,
  } as CSSProperties;

  return (
    <div
      data-stacked-deck
      className={styles.deck}
      style={deckStyle}
    >
      {sections.map((section, index) => (
        <div
          key={section.id}
          data-stacked-panel
          data-panel-id={section.id}
          className={styles.panel}
          style={{
            "--stack-index": index,
            zIndex: index + 1,
          } as CSSProperties}
        >
          <div
            data-stacked-surface
            className={`${styles.surface} ${section.className}`}
          >
            {section.content}
          </div>
        </div>
      ))}
    </div>
  );
}
