"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RevealText } from "@/components/motion/RevealText";
import { useLanguage } from "@/context/LanguageContext";
import { landingCopy } from "@/content/landing";
import type { TeamMember } from "@/content/site";

gsap.registerPlugin(ScrollTrigger);

/**
 * Pinned section: team cards are stacked on top of each other and,
 * as the visitor scrolls, each card slides up over the previous one
 * until the last member — then the page continues normally.
 * With reduced motion the cards simply flow as a normal list.
 */
export function TeamStack() {
  const { content, locale } = useLanguage();
  const copy = landingCopy[locale].team;
  // Show only members with a real name and photo in production (hidePlaceholders)
  const members = (content.team.members as TeamMember[]).filter(
    (m) => !m.isPlaceholder && m.image && m.name && !m.name.includes("شاغر") && !m.name.includes("Open")
  );
  const isAr = locale === "ar";

  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = section.current;
    const st = stage.current;
    if (!el || !st) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const cards = gsap.utils.toArray<HTMLElement>(".ts-card", st);
      const n = cards.length;
      if (n < 2) return;

      gsap.set(cards.slice(1), { yPercent: 115 });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: el,
          start: "top 64px", // sits right under the sticky navbar
          end: () => `+=${(n - 1) * Math.max(window.innerHeight * 0.75, 420)}`,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (counter.current) {
              const i = Math.min(n, Math.floor(self.progress * (n - 1) + 0.5) + 1);
              counter.current.textContent = `${String(i).padStart(2, "0")} / ${String(n).padStart(2, "0")}`;
            }
          },
        },
      });

      cards.forEach((card, i) => {
        if (i === 0) return;
        tl.to(card, { yPercent: 0, duration: 1 }, i - 1);
        // push the cards underneath back a little to build depth
        cards.slice(0, i).forEach((prev, j) => {
          const depth = i - j;
          tl.to(
            prev,
            { scale: 1 - depth * 0.05, y: -depth * 14, opacity: Math.max(0.35, 1 - depth * 0.28), duration: 1 },
            i - 1
          );
        });
      });
    });

    return () => mm.revert();
  }, [members.length]);

  return (
    <section
      id="team"
      ref={section}
      className="relative bg-bg text-main border-b border-subtle workshop-grid-dark flex flex-col h-[calc(100svh-4rem)] min-h-[520px] motion-reduce:h-auto py-6 sm:py-8 motion-reduce:py-12 overflow-hidden"
    >
      <div className="max-w-4xl mx-auto w-full px-4 sm:px-6 flex flex-col flex-1 min-h-0 justify-center">
        <div className="flex items-end justify-between gap-4 mb-4 sm:mb-6">
          <RevealText text={copy.title} className="text-[clamp(1.75rem,6vw,2.75rem)] font-bold leading-[1.3]" />
          <span ref={counter} className="font-mono text-xs text-brand mb-2 motion-reduce:hidden" dir="ltr">
            {`01 / ${String(members.length).padStart(2, "0")}`}
          </span>
        </div>

        <div
          ref={stage}
          className="relative flex-1 min-h-0 max-h-[34rem] motion-reduce:max-h-none motion-reduce:flex-none motion-reduce:space-y-4"
        >
          {members.map((m) => (
            <article
              key={m.number}
              className="ts-card absolute inset-0 motion-reduce:static rounded-3xl border border-subtle bg-surface p-5 sm:p-8 shadow-2xl flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-8 will-change-transform"
            >
              {/* Photo / monogram */}
              <div className="relative shrink-0 w-24 h-24 sm:w-44 sm:h-44 rounded-2xl overflow-hidden border border-subtle bg-surface-2 flex items-center justify-center self-center sm:self-auto">
                {m.image ? (
                  <Image src={m.image} alt={m.name} fill sizes="176px" className="object-cover object-top" />
                ) : (
                  <span className="font-mono text-3xl sm:text-5xl font-extrabold text-main/80">{m.initials || m.number}</span>
                )}
              </div>

              <div className="flex-1 min-w-0 text-center sm:text-start">
                <div className="flex items-center justify-center sm:justify-start gap-3 mb-2">
                  <span className="font-mono text-xs font-semibold text-brand">{m.number}</span>
                  {m.badge && (
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold border bg-brand-soft text-brand border-brand-border">
                      {m.isPlaceholder ? m.placeholderText || (isAr ? "قريباً" : "Soon") : m.badge}
                    </span>
                  )}
                </div>
                <h3 className="text-xl sm:text-3xl font-bold leading-snug">{m.name}</h3>
                <p className="text-sm sm:text-base text-secondary mt-1 font-latin">{m.role}</p>

                <div className="flex flex-wrap justify-center sm:justify-start gap-1.5 mt-4">
                  {m.specialties.slice(0, 3).map((s) => (
                    <span key={s} className="px-2.5 py-1 rounded-md bg-surface-2 border border-subtle text-[11px] sm:text-xs text-secondary font-latin">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
