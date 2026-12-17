"use client";

import { useEffect, type CSSProperties, type ReactNode } from "react";
import { ensureGsap } from "@/lib/gsap";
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

/** One shared, native-scroll stack for every homepage section except the footer. */
export function StackingSections({ sections, stackOffset = 0 }: StackingSectionsProps) {
  useEffect(() => {
    const deck = document.querySelector<HTMLElement>("[data-stacked-deck]");
    if (!deck) return;

    const panels = Array.from(deck.querySelectorAll<HTMLElement>("[data-stacked-panel]"));
    if (panels.length < 2) return;

    const measurePanels = () => {
      panels.forEach((panel) => {
        const surface = panel.querySelector<HTMLElement>("[data-stacked-surface]");
        if (!surface) return;
        panel.toggleAttribute("data-stack-tall", surface.getBoundingClientRect().height > window.innerHeight + 16);
      });
    };
    measurePanels();

    const { gsap, ScrollTrigger } = ensureGsap();
    const mobile = window.matchMedia("(max-width: 767px)").matches;
    const scale = mobile ? 0.985 : 0.96;
    const dim = mobile ? 0.88 : 0.72;
    const ctx = gsap.context(() => {
      panels.slice(1).forEach((panel, index) => {
        const previousPanel = panels[index];
        const covered = previousPanel.querySelector<HTMLElement>("[data-stacked-surface]");
        if (!covered || previousPanel.hasAttribute("data-stack-tall")) return;
        gsap.to(covered, {
          scale,
          opacity: dim,
          transformOrigin: "50% 0%",
          ease: "none",
          scrollTrigger: {
            trigger: panel,
            start: "top bottom",
            end: "top top",
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
      });
    }, deck);

    const resizeObserver = new ResizeObserver(() => {
      measurePanels();
      ScrollTrigger.refresh();
    });
    panels.forEach((panel) => resizeObserver.observe(panel));
    window.addEventListener("resize", measurePanels, { passive: true });

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", measurePanels);
      ctx.revert();
    };
  }, []);

  if (sections.length === 0) return null;

  const deckStyle = { "--stack-offset": `${stackOffset}px` } as CSSProperties;

  return (
    <div data-stacked-deck className={styles.deck} style={deckStyle}>
      {sections.map((section, index) => (
        <div
          key={section.id}
          data-stacked-panel
          data-panel-id={section.id}
          className={styles.panel}
          style={{ zIndex: index + 1 } as CSSProperties}
        >
          <div data-stacked-surface className={`${styles.surface} ${section.className}`}>
            {section.content}
          </div>
        </div>
      ))}
    </div>
  );
}
