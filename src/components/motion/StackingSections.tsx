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

/**
 * Shared homepage stacking: each panel rises and covers the previous one.
 * Tall panels stay in document flow until their content is fully scrolled,
 * then the following panel can cover them.
 */
export function StackingSections({ sections, stackOffset = 0 }: StackingSectionsProps) {
  useEffect(() => {
    const deck = document.querySelector<HTMLElement>("[data-stacked-deck]");
    if (!deck) return;

    const panels = Array.from(deck.querySelectorAll<HTMLElement>("[data-stacked-panel]"));
    if (panels.length < 2) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      panels.forEach((panel) => {
        panel.removeAttribute("data-stack-tall");
        const covered = panel.querySelector<HTMLElement>("[data-stacked-surface]");
        if (covered) {
          covered.style.transform = "";
          covered.style.opacity = "";
        }
      });
      return;
    }

    const { gsap, ScrollTrigger } = ensureGsap();
    let ctx: ReturnType<typeof gsap.context> | null = null;
    let lastSignature = "";

    const measureSignature = () => {
      return panels
        .map((panel) => {
          const surface = panel.querySelector<HTMLElement>("[data-stacked-surface]");
          if (!surface) return "0";
          const tall = surface.scrollHeight > window.innerHeight * 1.08;
          panel.toggleAttribute("data-stack-tall", tall);
          return `${Math.round(surface.scrollHeight)}:${tall ? 1 : 0}`;
        })
        .join("|");
    };

    const buildTriggers = () => {
      ctx?.revert();
      const mobile = window.matchMedia("(max-width: 767px)").matches;
      const scale = mobile ? 0.985 : 0.96;
      const dim = mobile ? 0.88 : 0.72;

      ctx = gsap.context(() => {
        panels.slice(1).forEach((panel, index) => {
          const previousPanel = panels[index];
          const covered = previousPanel.querySelector<HTMLElement>("[data-stacked-surface]");
          if (!covered) return;

          const previousIsTall = previousPanel.hasAttribute("data-stack-tall");
          gsap.set(covered, { clearProps: "transform,opacity" });

          gsap.fromTo(
            covered,
            { scale: 1, opacity: 1 },
            {
              scale,
              opacity: dim,
              transformOrigin: "50% 0%",
              ease: "none",
              scrollTrigger: previousIsTall
                ? {
                    trigger: previousPanel,
                    start: "bottom bottom",
                    endTrigger: panel,
                    end: "top top",
                    scrub: true,
                    invalidateOnRefresh: true,
                  }
                : {
                    trigger: panel,
                    start: "top bottom",
                    end: "top top",
                    scrub: true,
                    invalidateOnRefresh: true,
                  },
            }
          );
        });
      }, deck);
    };

    const refresh = () => {
      const signature = measureSignature();
      if (signature !== lastSignature) {
        lastSignature = signature;
        buildTriggers();
      } else {
        ScrollTrigger.refresh();
      }
    };

    refresh();

    const resizeObserver = new ResizeObserver(() => {
      refresh();
    });
    panels.forEach((panel) => resizeObserver.observe(panel));

    const onResize = () => refresh();
    window.addEventListener("resize", onResize, { passive: true });

    const fontsReady = document.fonts?.ready?.then(() => {
      refresh();
    });

    const onLoad = (event: Event) => {
      if (event.target instanceof HTMLImageElement) refresh();
    };
    deck.addEventListener("load", onLoad, true);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", onResize);
      deck.removeEventListener("load", onLoad, true);
      ctx?.revert();
      void fontsReady;
    };
  }, [sections.length]);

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
