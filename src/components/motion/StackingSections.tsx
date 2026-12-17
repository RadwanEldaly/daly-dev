"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { ensureGsap } from "@/lib/gsap";
import styles from "./StackingSections.module.css";

interface StackingSectionItem {
  id: string;
  className: string;
  content: ReactNode;
}

interface StackingSectionsProps {
  sections: readonly [StackingSectionItem, StackingSectionItem, StackingSectionItem];
}

export function StackingSections({ sections }: StackingSectionsProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const { gsap, ScrollTrigger } = ensureGsap();
    gsap.registerPlugin(ScrollTrigger);

    const panels = gsap.utils.toArray<HTMLElement>("[data-stacking-panel]", wrapper);
    const context = gsap.context(() => {
      const media = gsap.matchMedia();

      media.add(
        {
          desktop: "(min-width: 768px)",
          mobile: "(max-width: 767px)",
          motion: "(prefers-reduced-motion: no-preference)",
        },
        (matchContext) => {
          const conditions = matchContext.conditions as {
            desktop: boolean;
            mobile: boolean;
            motion: boolean;
          };

          if (!conditions.motion) return;

          panels.slice(0, -1).forEach((panel, index) => {
            const nextPanel = panels[index + 1];
            if (!nextPanel) return;

            gsap.to(panel, {
              scale: conditions.mobile ? 0.96 : 0.92,
              "--stack-dim": conditions.mobile ? 0.2 : 0.3,
              ease: "none",
              scrollTrigger: {
                trigger: nextPanel,
                start: "top bottom",
                end: "top top",
                scrub: true,
                invalidateOnRefresh: true,
              },
            });
          });
        }
      );

      return () => media.revert();
    }, wrapper);

    return () => context.revert();
  }, []);

  return (
    <div ref={wrapperRef} className={styles.wrapper}>
      {sections.map((section, index) => (
        <section
          key={section.id}
          data-stacking-panel
          className={`${styles.panel} ${section.className}`}
          style={{ zIndex: index + 1 }}
        >
          {section.content}
        </section>
      ))}
    </div>
  );
}
