"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { RevealText } from "@/components/motion/RevealText";
import { ScrollImageReveal } from "@/components/motion/ScrollImageReveal";
import { useLanguage } from "@/context/LanguageContext";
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
  const Arrow = isAr ? ArrowUpLeft : ArrowUpRight;
  const portfolioHref = isAr ? "/portfolio" : "/en/portfolio";

  const rawItems = Object.keys(META)
    .map((slug) => content.projects.items.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const items = featuredOnly ? rawItems.slice(0, 3) : rawItems;

  return (
    <section
      id="projects"
      aria-label={featuredOnly ? (isAr ? "أعمال مختارة" : "Selected work") : undefined}
      className={featuredOnly ? "homepage-work section-dark flex min-h-svh flex-col justify-center py-12 transition-colors sm:py-16 lg:py-20" : "section-pad bg-bg transition-colors"}
    >
      <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div data-home-reveal={featuredOnly ? "" : undefined} className={featuredOnly ? "mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between" : "mb-14 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between lg:mb-16"}>
          <div>
            {featuredOnly ? (
              <h2 className="mb-2 text-[clamp(1.75rem,3vw,2.75rem)] font-semibold leading-tight text-main">
                {copy.title}
              </h2>
            ) : (
              <RevealText
                as="h2"
                text={copy.title}
                className="mb-2 text-[clamp(1.75rem,3vw,2.75rem)] font-semibold leading-tight text-main"
              />
            )}
            <p className="text-base text-secondary">
              {isAr
                ? "نماذج حقيقية من مواقع ومتاجر إلكترونية قمنا بتصميمها وبرمجتها لعملائنا."
                : "Production websites and e-commerce stores engineered for our clients."}
            </p>
          </div>

          <Link href={portfolioHref} className="btn-secondary shrink-0 hidden sm:inline-flex">
            <span>{copy.more}</span>
            <Arrow className="w-4 h-4 shrink-0" />
          </Link>
        </div>

        {/* Pure CSS Sticky Stacked Cards */}
        <div
          data-project-grid={featuredOnly ? "" : undefined}
          role={featuredOnly ? "region" : undefined}
          aria-label={featuredOnly ? (isAr ? "تصفح الأعمال المختارة" : "Browse selected work") : undefined}
          tabIndex={featuredOnly ? 0 : undefined}
          onKeyDown={featuredOnly ? (event) => {
            if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
            event.preventDefault();
            const direction = isAr ? (event.key === "ArrowLeft" ? -1 : 1) : (event.key === "ArrowRight" ? 1 : -1);
            event.currentTarget.scrollBy({ left: direction * 360, behavior: "smooth" });
          } : undefined}
          className={featuredOnly ? "grid gap-5 md:grid-cols-3" : "relative mb-12 space-y-8"}
        >
          {items.map((p, idx) => {
            const m = META[p.slug] || {
              domain: `${p.slug}.online`,
              categoryAr: "متجر إلكتروني",
              categoryEn: "Online Store",
            };

            return (
              <div
                key={p.slug}
                data-home-reveal={featuredOnly ? "" : undefined}
                style={{ "--stack-idx": idx } as React.CSSProperties}
                className={featuredOnly ? "flex h-full flex-col overflow-hidden border border-border bg-surface" : "stack-card card-classic flex flex-col justify-between rounded-[16px] bg-surface p-5 sm:p-8"}
              >
                <div className={featuredOnly ? "overflow-hidden bg-surface-2" : "mb-6 overflow-hidden rounded-[12px] border border-border bg-surface-2"}>
                  <div className="flex h-8 items-center justify-between border-b border-border bg-surface-2 px-3 text-xs">
                    <span className="tabular-nums text-[11px] text-muted truncate" dir="ltr">
                      https://{m.domain}
                    </span>
                  </div>

                  <ScrollImageReveal className="relative aspect-[16/9] w-full bg-surface overflow-hidden">
                    <Image
                      src={p.image || `/projects/${p.slug}.webp`}
                      alt={p.title}
                      fill
                      loading={featuredOnly && idx === 0 ? "eager" : "lazy"}
                      sizes="(min-width: 1024px) 1100px, 100vw"
                      className="object-cover object-top"
                    />
                  </ScrollImageReveal>
                </div>

                {/* Footer Meta: Name, Category, Domain, Arrow link */}
                <div className={featuredOnly ? "flex flex-col justify-between gap-3 px-4 pb-4 pt-3 sm:px-5" : "flex flex-col justify-between gap-3 pt-2 sm:flex-row sm:items-center"}>
                  <div>
                    <h3 className="font-latin text-lg font-semibold text-main sm:text-xl">
                      {p.title}
                    </h3>
                    <p className="text-sm text-muted font-medium mt-1 flex items-center gap-3">
                      <span>{isAr ? m.categoryAr : m.categoryEn}</span>
                      <span className="tabular-nums" dir="ltr">{m.domain}</span>
                    </p>
                  </div>

                  <a
                    href={`https://${m.domain}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-main hover:text-secondary transition-colors self-start sm:self-auto group"
                  >
                    <span>{isAr ? "زيارة الموقع الحي" : "View Live Project"}</span>
                    <Arrow className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* View All Projects Button after stack */}
        <div className="text-center pt-4">
          <Link href={portfolioHref} className="btn-secondary w-full sm:w-auto">
            <span>{copy.more}</span>
            <Arrow className="w-4 h-4 shrink-0" />
          </Link>
        </div>
      </div>
    </section>
  );
}
