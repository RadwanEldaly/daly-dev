"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { RevealText } from "@/components/motion/RevealText";
import { useLanguage } from "@/context/LanguageContext";
import { landingCopy } from "@/content/landing";

const META: Record<string, { domain: string; categoryAr: string; categoryEn: string }> = {
  dentista: { domain: "dentista-clinic.store", categoryAr: "متجر طبي", categoryEn: "Medical Store" },
  "mg-home": { domain: "mg-home.online", categoryAr: "متجر أثاث", categoryEn: "Furniture Store" },
  "disney-kidz": { domain: "disneykidz.online", categoryAr: "متجر ألعاب", categoryEn: "Kids Store" },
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
    <section id="projects" className="py-20 lg:py-28 bg-bg transition-colors">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Head */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-14 lg:mb-16">
          <div>
            <p className="text-xs text-muted font-medium uppercase tracking-wider mb-2">
              {isAr ? "معرض الأعمال" : "Featured Work"}
            </p>
            <RevealText
              as="h2"
              text={copy.title}
              className="text-[clamp(1.75rem,3vw,2.75rem)] font-semibold text-main leading-tight mb-2"
            />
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
        <div className="relative space-y-8 mb-12">
          {items.map((p, idx) => {
            const m = META[p.slug] || {
              domain: `${p.slug}.online`,
              categoryAr: "متجر إلكتروني",
              categoryEn: "Online Store",
            };

            return (
              <div
                key={p.slug}
                style={{ "--stack-idx": idx } as React.CSSProperties}
                className="stack-card card-classic p-5 sm:p-8 bg-surface rounded-[24px] shadow-sm flex flex-col justify-between"
              >
                {/* Large Browser Window Frame */}
                <div className="rounded-[16px] border border-border bg-surface-2 overflow-hidden mb-6">
                  <div className="h-9 px-4 bg-surface-2 border-b border-border flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="w-2 h-2 rounded-full bg-border-strong" />
                      <span className="w-2 h-2 rounded-full bg-border-strong" />
                      <span className="w-2 h-2 rounded-full bg-border-strong" />
                    </div>
                    <span className="font-mono text-[11px] text-muted truncate" dir="ltr">
                      https://{m.domain}
                    </span>
                    <span className="w-2 h-2" />
                  </div>

                  <div className="relative aspect-[16/9] w-full bg-surface">
                    <Image
                      src={p.image || `/projects/${p.slug}.webp`}
                      alt={p.title}
                      fill
                      sizes="(min-width: 1024px) 1100px, 100vw"
                      className="object-cover object-top"
                    />
                  </div>
                </div>

                {/* Footer Meta: Name, Category · Domain, Arrow link (NO boxes!) */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                  <div>
                    <h3 className="font-semibold text-lg sm:text-2xl text-main font-latin">
                      {p.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted font-medium mt-1">
                      <span>{isAr ? m.categoryAr : m.categoryEn}</span>
                      <span className="mx-2">·</span>
                      <span className="font-mono" dir="ltr">{m.domain}</span>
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
