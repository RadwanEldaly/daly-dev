"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpLeft, ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RevealText } from "@/components/motion/RevealText";
import { useLanguage } from "@/context/LanguageContext";
import { landingCopy } from "@/content/landing";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const META: Record<
  string,
  { domain: string; categoryAr: string; categoryEn: string; typeAr: string; typeEn: string }
> = {
  dentista: {
    domain: "dentista-clinic.store",
    categoryAr: "متجر طبي",
    categoryEn: "Medical",
    typeAr: "متجر إلكتروني",
    typeEn: "E-Commerce",
  },
  "mg-home": {
    domain: "mg-home.online",
    categoryAr: "متجر أثاث",
    categoryEn: "Furniture",
    typeAr: "متجر إلكتروني",
    typeEn: "E-Commerce",
  },
  "disney-kidz": {
    domain: "disneykidz.online",
    categoryAr: "ملابس أطفال",
    categoryEn: "Kids Wear",
    typeAr: "متجر Shopify",
    typeEn: "Shopify",
  },
  aqua: {
    domain: "aqua-filters.store",
    categoryAr: "فلاتر مياه",
    categoryEn: "Water Filters",
    typeAr: "متجر إلكتروني",
    typeEn: "E-Commerce",
  },
  "lamaat-jeddah": {
    domain: "lamaat-jeddah.com",
    categoryAr: "موقع شركة",
    categoryEn: "Corporate",
    typeAr: "موقع ويب",
    typeEn: "Web App",
  },
  "future-steel": {
    domain: "futuresteel-sa.com",
    categoryAr: "موقع صناعي",
    categoryEn: "Industrial",
    typeAr: "منصة ويب",
    typeEn: "Platform",
  },
};

const FEATURED_SLUGS = ["dentista", "mg-home", "disney-kidz", "aqua"] as const;

function MacFolder({
  category,
  imageSrc,
  title,
  typeLabel,
  href,
  isAr,
}: {
  category: string;
  imageSrc: string;
  title: string;
  typeLabel: string;
  href: string;
  isAr: boolean;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="folder-item group relative flex w-full max-w-[200px] flex-col items-center outline-none sm:max-w-[220px] md:max-w-[240px]"
      style={{ willChange: "transform" }}
    >
      {/* Folder shell */}
      <div className="folder-shell relative w-full aspect-[5/4] select-none">
        {/* Back body */}
        <div
          className="absolute inset-0 rounded-[14px] shadow-[0_10px_28px_rgba(15,40,90,0.28)]"
          style={{
            background:
              "linear-gradient(165deg, #5BA3F5 0%, #3B82F6 42%, #2563EB 78%, #1D4ED8 100%)",
          }}
        />

        {/* Tab */}
        <div
          className="absolute top-0 z-[1] h-[18%] w-[42%] rounded-t-[10px]"
          style={{
            insetInlineStart: "10%",
            background:
              "linear-gradient(180deg, #7BB8F8 0%, #4B93F0 55%, #3B82F6 100%)",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.45)",
          }}
        />

        {/* Soft top highlight on body */}
        <div
          className="pointer-events-none absolute inset-x-0 top-[14%] z-[1] h-[22%] rounded-t-[12px]"
          style={{
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.06) 55%, transparent 100%)",
          }}
        />

        {/* Preview paper (image) — peeks above front flap */}
        <div
          className="folder-paper absolute z-[2] overflow-hidden rounded-[8px] bg-white shadow-[0_2px_10px_rgba(0,0,0,0.18)] transition-transform duration-300 ease-out group-hover:-translate-y-1 group-hover:rotate-[-1deg]"
          style={{
            top: "12%",
            insetInline: "9%",
            height: "62%",
          }}
        >
          <Image
            src={imageSrc}
            alt={title}
            fill
            sizes="(max-width: 430px) 42vw, (max-width: 768px) 40vw, 240px"
            className="object-cover object-top"
            loading="lazy"
          />
        </div>

        {/* Front flap */}
        <div
          className="folder-flap absolute bottom-0 z-[3] h-[46%] w-full origin-bottom rounded-b-[14px] rounded-t-[6px] transition-transform duration-300 ease-out group-hover:[transform:perspective(600px)_rotateX(18deg)_translateY(-2px)]"
          style={{
            background:
              "linear-gradient(180deg, #6AAEF7 0%, #4B93F0 35%, #3B82F6 70%, #2563EB 100%)",
            boxShadow:
              "inset 0 1px 0 rgba(255,255,255,0.35), 0 -1px 0 rgba(15,40,90,0.12)",
          }}
        >
          <span
            className={cn(
              "absolute inset-x-2 top-1/2 -translate-y-1/2 text-center text-[12px] font-bold leading-tight text-white drop-shadow-sm sm:text-[13px]",
              isAr ? "font-arabic" : "font-latin"
            )}
            style={{ fontFamily: isAr ? "var(--font-ibm-plex-arabic), var(--font-readex), system-ui, sans-serif" : undefined }}
          >
            {category}
          </span>
        </div>
      </div>

      {/* Labels under folder */}
      <div className="mt-3 w-full px-1 text-center">
        <h3
          className={cn(
            "text-[13px] font-semibold leading-snug text-main line-clamp-2 sm:text-sm",
            isAr ? "font-arabic" : "font-latin"
          )}
          style={{ fontFamily: isAr ? "var(--font-ibm-plex-arabic), var(--font-readex), system-ui, sans-serif" : undefined }}
        >
          {title}
        </h3>
        <p className="mt-0.5 text-[11px] font-medium text-muted sm:text-xs">{typeLabel}</p>
      </div>
    </a>
  );
}

export function Portfolio({ featuredOnly = false }: { featuredOnly?: boolean }) {
  const { content, locale } = useLanguage();
  const copy = landingCopy[locale].projects;
  const isAr = locale === "ar";
  const Arrow = isAr ? ArrowUpLeft : ArrowUpRight;
  const portfolioHref = isAr ? "/portfolio" : "/en/portfolio";

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const slugOrder = featuredOnly ? [...FEATURED_SLUGS] : Object.keys(META);

  const items = slugOrder
    .map((slug) => content.projects.items.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .slice(0, featuredOnly ? 4 : undefined);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const grid = gridRef.current;
    if (!section || !stage || !grid) return;

    const folders = gsap.utils.toArray<HTMLElement>(grid.querySelectorAll(".folder-item"));
    if (folders.length === 0) return;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Always end in clean grid positions via CSS grid — we animate from pile.
    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set(folders, { clearProps: "all", x: 0, y: 0, rotation: 0, scale: 1 });
        return;
      }

      // Measure final grid positions
      const finals = folders.map((el) => {
        const r = el.getBoundingClientRect();
        return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width, h: r.height };
      });

      const stageRect = stage.getBoundingClientRect();
      const cx = stageRect.left + stageRect.width / 2;
      const cy = stageRect.top + stageRect.height / 2;

      const pileRotations = [-14, 8, -6, 12];
      const pileOffsets = [
        { x: -10, y: 6 },
        { x: 12, y: -4 },
        { x: -6, y: 10 },
        { x: 8, y: -8 },
      ];

      folders.forEach((el, i) => {
        const f = finals[i];
        const dx = cx - f.x + (pileOffsets[i]?.x ?? 0);
        const dy = cy - f.y + (pileOffsets[i]?.y ?? 0);
        gsap.set(el, {
          x: dx,
          y: dy,
          rotation: pileRotations[i] ?? 0,
          scale: 0.92,
          zIndex: folders.length - i,
          transformOrigin: "50% 60%",
        });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 72%",
          end: "top 28%",
          scrub: 0.65,
          invalidateOnRefresh: true,
        },
      });

      folders.forEach((el, i) => {
        tl.to(
          el,
          {
            x: 0,
            y: 0,
            rotation: 0,
            scale: 1,
            zIndex: 1,
            duration: 1,
            ease: "power3.out",
          },
          i * 0.08
        );
      });
    }, section);

    return () => {
      ctx.revert();
    };
  }, [items.length, locale]);

  // Refresh ScrollTrigger after fonts/images settle
  useEffect(() => {
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => window.clearTimeout(id);
  }, [items.length, locale]);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="section-pad bg-bg transition-colors overflow-x-clip"
    >
      <div className="max-w-[1200px] mx-auto px-3 xs:px-4 sm:px-6">
        {/* Head — keep title, description, كل الأعمال */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10 sm:mb-14 lg:mb-16">
          <div className="min-w-0">
            <RevealText
              as="h2"
              text={copy.title}
              className="text-[clamp(1.5rem,3vw,2.75rem)] font-semibold text-main leading-tight mb-2"
            />
            <p
              className="text-sm sm:text-base text-secondary max-w-[36rem]"
              style={{
                fontFamily: isAr
                  ? "var(--font-ibm-plex-arabic), var(--font-readex), system-ui, sans-serif"
                  : undefined,
              }}
            >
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

        {/* Stage: pile → 2×2 grid */}
        <div
          ref={stageRef}
          className="relative mx-auto w-full max-w-[560px] min-h-[340px] sm:min-h-[400px] md:min-h-[440px]"
        >
          <div
            ref={gridRef}
            className="grid grid-cols-2 gap-x-3 gap-y-6 place-items-center sm:gap-x-8 sm:gap-y-10"
          >
            {items.map((p) => {
              const m = META[p.slug] || {
                domain: `${p.slug}.online`,
                categoryAr: "مشروع",
                categoryEn: "Project",
                typeAr: "ويب",
                typeEn: "Web",
              };
              const imageSrc =
                p.image ||
                `/projects/cards/${p.slug}.webp` ||
                `/projects/${p.slug}.webp`;

              return (
                <MacFolder
                  key={p.slug}
                  category={isAr ? m.categoryAr : m.categoryEn}
                  imageSrc={imageSrc}
                  title={p.title}
                  typeLabel={isAr ? m.typeAr : m.typeEn}
                  href={`https://${m.domain}`}
                  isAr={isAr}
                />
              );
            })}
          </div>
        </div>

        <div className="text-center pt-8 sm:pt-10">
          <Link href={portfolioHref} className="btn-secondary w-full sm:w-auto">
            <span>{copy.more}</span>
            <Arrow className="w-4 h-4 shrink-0" />
          </Link>
        </div>
      </div>
    </section>
  );
}
