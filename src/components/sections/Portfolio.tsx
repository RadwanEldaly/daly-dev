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
    <section id="projects" className="py-16 md:py-24 bg-bg border-b border-border transition-colors">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Head */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <RevealText
              as="h2"
              text={copy.title}
              className="text-[clamp(1.75rem,3.2vw,2.5rem)] font-bold text-main leading-tight mb-2"
            />
            <p className="text-base text-secondary">
              {isAr
                ? "نماذج حقيقية من مواقع ومتاجر إلكترونية قمنا بتصميمها وبرمجتها لعملائنا."
                : "Real production websites and e-commerce stores engineered for our clients."}
            </p>
          </div>

          <Link href={portfolioHref} className="btn-secondary shrink-0 hidden sm:inline-flex">
            <span>{copy.more}</span>
            <Arrow className="w-4 h-4 shrink-0" />
          </Link>
        </div>

        {/* 3 Case-Study Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((p, i) => {
            const m = META[p.slug] || {
              domain: `${p.slug}.online`,
              categoryAr: "متجر إلكتروني",
              categoryEn: "Online Store",
            };

            return (
              <FadeIn key={p.slug} delay={0.07 * i}>
                <a
                  href={`https://${m.domain}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-classic p-3.5 flex flex-col group block h-full"
                >
                  {/* Media Frame 16:10 */}
                  <div className="relative aspect-[16/10] w-full rounded-lg overflow-hidden bg-surface-2 border border-border mb-3.5">
                    <Image
                      src={p.image || `/projects/${p.slug}.webp`}
                      alt={p.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                      className="object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                    />
                  </div>

                  {/* Info: Name, domain, category, arrow */}
                  <div className="flex items-center justify-between gap-3 px-1 mt-auto">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <h3 className="font-bold text-main text-sm sm:text-base truncate font-latin">
                          {p.title}
                        </h3>
                        <Arrow className="w-3.5 h-3.5 text-muted group-hover:text-brand transition-transform duration-200 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 shrink-0" />
                      </div>
                      <p className="text-xs text-muted font-mono truncate mt-0.5" dir="ltr">
                        {m.domain}
                      </p>
                    </div>

                    <span className="shrink-0 text-xs font-medium px-2.5 py-1 rounded-md bg-surface-2 border border-border text-secondary">
                      {isAr ? m.categoryAr : m.categoryEn}
                    </span>
                  </div>
                </a>
              </FadeIn>
            );
          })}
        </div>

        {/* Mobile View All Link */}
        <div className="mt-8 text-center sm:hidden">
          <Link href={portfolioHref} className="btn-secondary w-full">
            <span>{copy.more}</span>
            <Arrow className="w-4 h-4 shrink-0" />
          </Link>
        </div>
      </div>
    </section>
  );
}
