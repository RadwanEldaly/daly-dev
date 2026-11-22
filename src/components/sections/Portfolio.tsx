"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { RevealText } from "@/components/motion/RevealText";
import { useLanguage } from "@/context/LanguageContext";
import { landingCopy } from "@/content/landing";

const meta: Record<string, { domain: string; categoryAr: string; categoryEn: string }> = {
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

  const rawItems = Object.keys(meta)
    .map((slug) => content.projects.items.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const items = featuredOnly ? rawItems.slice(0, 3) : rawItems;

  return (
    <section id="projects" className="section-y bg-bg text-main overflow-hidden border-b border-subtle">
      <div className="container-x">
        <div className="section-head flex items-end justify-between gap-4">
          <div>
            <RevealText
              text={copy.title}
              className="section-title text-[clamp(2rem,6vw,3.5rem)] font-extrabold leading-[1.2]"
            />
          </div>

          <Link
            href={isAr ? "/portfolio" : "/en/portfolio"}
            className="btn-secondary shrink-0 hidden sm:inline-flex"
            data-magnetic
          >
            <span>{copy.more}</span>
            <Arrow className="w-4 h-4 shrink-0" />
          </Link>
        </div>

        {/* Mobile: swipeable snap row. Desktop: 3-column grid. */}
        <div className="-mx-4 px-4 sm:mx-0 sm:px-0 flex sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-6 overflow-x-auto sm:overflow-visible snap-x snap-mandatory pb-4 sm:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {items.map((p, i) => {
            const m = meta[p.slug] || {
              domain: `${p.slug}.online`,
              categoryAr: "متجر إلكتروني",
              categoryEn: "Online Store",
            };

            return (
              <FadeIn
                key={p.slug}
                delay={0.07 * i}
                className="snap-center shrink-0 w-[85%] sm:w-auto"
              >
                <a
                  href={`https://${m.domain}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block rounded-2xl border border-subtle bg-surface p-3 transition-all duration-300 hover:border-border-strong card-glass"
                  data-hover
                >
                  {/* Media Frame Device Container */}
                  <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-surface-2 border border-subtle">
                    <Image
                      src={p.image || `/projects/${p.slug}.webp`}
                      alt={p.title}
                      fill
                      sizes="(max-width: 640px) 85vw, (max-width: 1024px) 50vw, 380px"
                      className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                    />

                    {/* Floating Action Arrow */}
                    <span
                      aria-hidden="true"
                      className="absolute top-3 end-3 grid place-items-center w-9 h-9 rounded-full bg-gradient-to-br from-cobalt-light to-cobalt text-white shadow-md shadow-cobalt/30 transition-transform duration-200 group-hover:scale-110"
                    >
                      <Arrow className="w-4 h-4" />
                    </span>
                  </div>

                  {/* Caption & Metadata */}
                  <div className="pt-3 px-1 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="font-bold text-main text-sm truncate font-latin">{p.title}</h3>
                      <p className="text-xs text-muted font-mono truncate">{m.domain}</p>
                    </div>
                    <span className="shrink-0 text-[11px] font-medium px-2 py-0.5 rounded-md bg-surface-2 border border-subtle text-secondary">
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
          <Link
            href={isAr ? "/portfolio" : "/en/portfolio"}
            className="btn-secondary w-full"
            data-magnetic
          >
            <span>{copy.more}</span>
            <Arrow className="w-4 h-4 shrink-0" />
          </Link>
        </div>
      </div>
    </section>
  );
}
