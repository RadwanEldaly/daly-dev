"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ensureGsap } from "@/lib/gsap";
import { useLanguage } from "@/context/LanguageContext";
import { HorizontalCollection } from "@/components/ui/HorizontalCollection";
import { Button } from "@/components/ui/Button";
import { landingCopy } from "@/content/landing";

const META: Record<string, { domain: string; categoryAr: string; categoryEn: string }> = {
  dentista: { domain: "dentista-clinic.store", categoryAr: "متجر طبي", categoryEn: "Medical Store" },
  "mg-home": { domain: "mg-home.online", categoryAr: "متجر أثاث", categoryEn: "Furniture Store" },
  "disney-kidz": { domain: "disneykidz.online", categoryAr: "متجر ملابس أطفال", categoryEn: "Kids' clothing store" },
  aqua: { domain: "aqua-filters.store", categoryAr: "متجر فلاتر", categoryEn: "Water Filters" },
  "lamaat-jeddah": { domain: "lamaat-jeddah.com", categoryAr: "موقع شركة", categoryEn: "Corporate Site" },
  "future-steel": { domain: "futuresteel-sa.com", categoryAr: "موقع صناعي", categoryEn: "Industrial Platform" },
};

export function Portfolio({ featuredOnly = false }: { featuredOnly?: boolean }) {
  const { content, locale } = useLanguage();
  const copy = landingCopy[locale].projects;
  const isAr = locale === "ar";
  const portfolioHref = isAr ? "/portfolio" : "/en/portfolio";

  const rawItems = Object.keys(META)
    .map((slug) => content.projects.items.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const items = featuredOnly ? rawItems.slice(0, 3) : rawItems;
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const { gsap } = ensureGsap();
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Section header scrubbed reveal
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-portfolio-head]",
          { opacity: 0.15, y: 24, scale: 0.985 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 90%",
              end: "top 58%",
              scrub: true,
            },
          }
        );
      });

      // Desktop sticky stacking + inner media parallax (>= 768px only; mobile uses horizontal snap strip)
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(".stack-card");
        cards.forEach((card, idx) => {
          const media = card.querySelector<HTMLElement>("[data-portfolio-media]");
          if (media) {
            gsap.fromTo(
              media,
              { scale: 1.07, y: 14 },
              {
                scale: 1,
                y: -10,
                ease: "none",
                scrollTrigger: {
                  trigger: card,
                  start: "top 95%",
                  end: "bottom 20%",
                  scrub: true,
                },
              }
            );
          }

          gsap.fromTo(
            card,
            { opacity: 0.25, y: 40, scale: 0.96 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top 94%",
                end: "top 64%",
                scrub: true,
              },
            }
          );

          const nextCard = cards[idx + 1];
          if (nextCard) {
            const targetScale = Math.max(0.9, 0.95 - (cards.length - 1 - idx) * 0.01);
            gsap.fromTo(
              card,
              { scale: 1, y: 0, opacity: 1 },
              {
                scale: targetScale,
                y: -14,
                opacity: 0.68,
                ease: "none",
                immediateRender: false,
                scrollTrigger: {
                  trigger: nextCard,
                  start: "top 86%",
                  end: "top 24%",
                  scrub: true,
                },
              }
            );
          }
        });
      });

      // Mobile non-sticky vertical card scrub
      mm.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(".stack-card");
        cards.forEach((card) => {
          gsap.fromTo(
            card,
            { opacity: 0.16, y: 28, scale: 0.97 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top 94%",
                end: "top 66%",
                scrub: true,
              },
            }
          );
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [items.length]);

  return (
    <section ref={sectionRef} id="projects" className="section-pad bg-bg transition-colors">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Head */}
        <div
          data-portfolio-head
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-14 lg:mb-16 will-change-[transform,opacity]"
        >
          <div>
            <h2 className="text-[clamp(1.75rem,3vw,2.75rem)] font-semibold text-main leading-tight mb-2">
              {copy.title}
            </h2>
            <p className="text-base text-secondary">
              {isAr
                ? "نماذج حقيقية من مواقع ومتاجر إلكترونية قمنا بتصميمها وبرمجتها لعملائنا."
                : "Production websites and e-commerce stores engineered for our clients."}
            </p>
          </div>

          <Button
            variant="secondary"
            size="md"
            href={portfolioHref}
            className="shrink-0 hidden sm:inline-flex"
          >
            {copy.more}
          </Button>
        </div>

        {/* Mobile < 768px: Horizontal snap case-study strip; Desktop >= 768px: Sticky Stacked Parallax */}
        <div className="mb-12">
          <HorizontalCollection
            label={copy.title}
            breakpoint="md"
            desktopLayout="stack"
            itemWidth="wide"
          >
            {items.map((p, idx) => {
            const m = META[p.slug] || {
              domain: "",
              categoryAr: "متجر إلكتروني",
              categoryEn: "Online Store",
            };
            const caseItem = content.portfolioPage.items.find((c) => c.slug === p.slug);
            const verifiedUrl = caseItem?.url || p.url;
            const categoryLabel = caseItem?.clientType || (isAr ? m.categoryAr : m.categoryEn);

            return (
              <div
                key={p.slug}
                style={{ "--stack-idx": idx } as React.CSSProperties}
                className="stack-card card-classic p-5 sm:p-7 bg-surface rounded-[16px] will-change-[transform,opacity]"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-7 items-center">
                  {/* Browser Window Frame */}
                  <div className="md:col-span-7 rounded-[12px] border border-border bg-surface-2 overflow-hidden">
                    <div className="h-8 px-3.5 bg-surface-2 border-b border-border flex items-center justify-between text-xs">
                      <span
                        className="tabular-nums text-[12px] text-secondary truncate"
                        dir={verifiedUrl ? "ltr" : isAr ? "rtl" : "ltr"}
                      >
                        {verifiedUrl || `${p.title} — ${categoryLabel}`}
                      </span>
                    </div>

                    <div className="relative aspect-[16/9] w-full bg-surface overflow-hidden">
                      <div
                        data-portfolio-media
                        className="relative w-full h-full will-change-transform"
                      >
                        <Image
                          src={p.image || `/projects/${p.slug}.webp`}
                          alt={p.title}
                          fill
                          sizes="(min-width: 1024px) 640px, 100vw"
                          className="object-cover object-top"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Case Study Narrative & Meta */}
                  <div className="md:col-span-5 flex flex-col justify-between gap-4">
                    <div>
                      <p className="text-sm text-muted font-medium flex flex-wrap items-center gap-x-3 gap-y-1 mb-1.5">
                        <span>{categoryLabel}</span>
                      </p>
                      <h3 className="font-semibold text-xl sm:text-2xl text-main font-latin">
                        {p.title}
                      </h3>
                    </div>

                    {caseItem && (
                      <div className="space-y-2.5 text-sm">
                        <div className="p-3 rounded-lg bg-surface-2/80 border border-border">
                          <span className="font-semibold text-main block mb-0.5">
                            {isAr ? "التحدي:" : "Challenge:"}
                          </span>
                          <p className="text-secondary leading-relaxed line-clamp-3">
                            {caseItem.challenge}
                          </p>
                        </div>
                        <div className="p-3 rounded-lg bg-surface-2/80 border border-border">
                          <span className="font-semibold text-main block mb-0.5">
                            {isAr ? "الحل الهندسي:" : "Engineering Solution:"}
                          </span>
                          <p className="text-secondary leading-relaxed line-clamp-3">
                            {caseItem.solution}
                          </p>
                        </div>
                      </div>
                    )}

                    {verifiedUrl ? (
                      <Button
                        variant="secondary"
                        size="sm"
                        href={verifiedUrl}
                        external
                        arrowDirection="diagonal"
                        className="self-start -ms-3.5"
                      >
                        {isAr ? "زيارة الموقع الحي" : "View Live Project"}
                      </Button>
                    ) : (
                      <Button
                        variant="secondary"
                        size="sm"
                        href={portfolioHref}
                        className="self-start -ms-3.5"
                      >
                        {isAr ? "استعرض تفاصيل المشروع" : "Explore Case Study"}
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
          </HorizontalCollection>
        </div>

        {/* View All Projects Button after stack */}
        <div className="text-center pt-4">
          <Button
            variant="secondary"
            size="md"
            href={portfolioHref}
            className="w-full sm:w-auto"
          >
            {copy.more}
          </Button>
        </div>
      </div>
    </section>
  );
}
