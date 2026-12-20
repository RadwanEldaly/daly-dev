"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { RevealText } from "@/components/motion/RevealText";
import { ScrollImageReveal } from "@/components/motion/ScrollImageReveal";
import { useLanguage } from "@/context/LanguageContext";
import { landingCopy } from "@/content/landing";
import { cn } from "@/lib/utils";
import { ArrowCircle } from "@/components/ui/ArrowCircle";

const META: Record<string, { domain: string; categoryAr: string; categoryEn: string }> = {
  dentista: { domain: "dentista-clinic.store", categoryAr: "متجر طبي", categoryEn: "Medical Store" },
  "mg-home": { domain: "mg-home.online", categoryAr: "موقع خدمي", categoryEn: "Service Website" },
  "disney-kidz": { domain: "disneykidz.online", categoryAr: "متجر Shopify", categoryEn: "Shopify Store" },
  aqua: { domain: "aqua-filters.store", categoryAr: "متجر إلكتروني", categoryEn: "E-Commerce Store" },
  "lamaat-jeddah": { domain: "lamaat-jeddah.com", categoryAr: "موقع شركة", categoryEn: "Corporate Site" },
  "future-steel": { domain: "futuresteel-sa.com", categoryAr: "موقع صناعي", categoryEn: "Industrial Platform" },
};

function getProjectMeta(slug: string) {
  return META[slug] || {
    domain: `${slug}.online`,
    categoryAr: "مشروع ويب",
    categoryEn: "Web Project",
  };
}

export function Portfolio({ featuredOnly = false }: { featuredOnly?: boolean }) {
  const { content, locale } = useLanguage();
  const copy = landingCopy[locale].projects;
  const isAr = locale === "ar";
  const Arrow = isAr ? ArrowUpLeft : ArrowUpRight;
  const portfolioHref = isAr ? "/portfolio" : "/en/portfolio";

  const rawItems = Object.keys(META)
    .map((slug) => content.projects.items.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const items = featuredOnly ? rawItems.slice(0, 4) : rawItems;
  const leadProject = items[0];
  const supportingProjects = items.slice(1, 4);

  const getProjectLink = (domain: string) => `https://${domain}`;
  const liveLabel = isAr ? "زيارة الموقع" : "Visit live site";

  return (
    <section
      id="projects"
      data-home-snap={featuredOnly ? "" : undefined}
      aria-label={featuredOnly ? (isAr ? "أعمال مختارة" : "Selected work") : undefined}
      className={featuredOnly
        ? "homepage-work section-dark flex min-h-svh flex-col justify-center py-12 transition-colors sm:py-16 lg:py-20"
        : "section-pad bg-bg transition-colors"}
    >
      <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div
          data-home-reveal={featuredOnly ? "" : undefined}
          className={featuredOnly
            ? "homepage-work__heading mb-7 flex flex-col gap-4 sm:mb-9 sm:flex-row sm:items-end sm:justify-between"
            : "mb-14 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between lg:mb-16"}
        >
          <div>
            <span className="homepage-work__eyebrow">
              {isAr ? "مختارات من أعمالنا" : "SELECTED PROJECTS"}
            </span>
            {featuredOnly ? (
              <h2 className="mt-2 mb-2 text-[clamp(1.75rem,3vw,2.75rem)] font-semibold leading-tight text-main">
                {copy.title}
              </h2>
            ) : (
              <RevealText
                as="h2"
                text={copy.title}
                className="mt-2 mb-2 text-[clamp(1.75rem,3vw,2.75rem)] font-semibold leading-tight text-main"
              />
            )}
            <p className="max-w-2xl text-sm leading-relaxed text-secondary sm:text-base">
              {isAr
                ? "نماذج حقيقية من مواقع ومتاجر وأنظمة صممناها لتخدم أهداف كل مشروع."
                : "Real websites, stores and systems designed around each project's goals."}
            </p>
          </div>

          <Link href={portfolioHref} className="arrow-pill arrow-pill-secondary hero-cta shrink-0 self-start sm:self-auto">
            <span className="hero-cta__label">
              <span className="hero-cta__label-default">{copy.more}</span>
              <span className="hero-cta__label-hover" aria-hidden="true">{isAr ? "شوف كل الأعمال" : "Explore all work"}</span>
            </span>
            <ArrowCircle direction={isAr ? "rtl" : "ltr"} />
          </Link>
        </div>

        {leadProject && (() => {
          const meta = getProjectMeta(leadProject.slug);
          return (
            <article
              data-home-reveal={featuredOnly ? "" : undefined}
              className="homepage-work__feature"
              dir="ltr"
            >
              <div className="homepage-work__feature-screen">
                <div className="homepage-work__browser-bar">
                  <span className="homepage-work__browser-dots" aria-hidden="true">
                    <i /><i /><i />
                  </span>
                  <span className="homepage-work__browser-url" dir="ltr">{meta.domain}</span>
                  <span className="homepage-work__browser-status">
                    {isAr ? "مشروع مميز" : "FEATURED"}
                  </span>
                </div>
                <ScrollImageReveal className="homepage-work__feature-media">
                  <Image
                    src={leadProject.image || `/projects/${leadProject.slug}.webp`}
                    alt={leadProject.title}
                    fill
                    priority={featuredOnly}
                    sizes="(min-width: 1024px) 62vw, 100vw"
                    className="homepage-work__image"
                  />
                </ScrollImageReveal>
              </div>

              <div className="homepage-work__feature-content" dir={isAr ? "rtl" : "ltr"}>
                <div className="homepage-work__project-kicker">
                  <span>01</span>
                  <span>{isAr ? meta.categoryAr : meta.categoryEn}</span>
                </div>
                <h3 className="homepage-work__feature-title">{leadProject.title}</h3>
                <p className="homepage-work__feature-description">{leadProject.description}</p>

                <div className="homepage-work__tags">
                  {leadProject.tags.slice(0, 3).map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <div className="homepage-work__feature-footer">
                  <span className="homepage-work__domain" dir="ltr">{meta.domain}</span>
                  <a
                    href={getProjectLink(meta.domain)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="homepage-work__visit"
                  >
                    <span>{liveLabel}</span>
                    <Arrow className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </article>
          );
        })()}

        {supportingProjects.length > 0 && (
          <div className="homepage-work__supporting-grid" data-project-grid>
            {supportingProjects.map((project, index) => {
              const meta = getProjectMeta(project.slug);
              const number = String(index + 2).padStart(2, "0");
              return (
                <article
                  key={project.slug}
                  data-home-reveal={featuredOnly ? "" : undefined}
                  className="homepage-work__project-card"
                >
                  <div className="homepage-work__project-screen">
                    <div className="homepage-work__browser-bar">
                      <span className="homepage-work__browser-dots" aria-hidden="true">
                        <i /><i /><i />
                      </span>
                      <span className="homepage-work__browser-url" dir="ltr">{meta.domain}</span>
                      <span className="homepage-work__project-number">{number}</span>
                    </div>
                    <ScrollImageReveal className="homepage-work__project-media">
                      <Image
                        src={project.image || `/projects/${project.slug}.webp`}
                        alt={project.title}
                        fill
                        loading="lazy"
                        sizes="(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 86vw"
                        className="homepage-work__image"
                      />
                    </ScrollImageReveal>
                  </div>

                  <div className="homepage-work__project-content">
                    <div className="homepage-work__project-kicker">
                      <span>{number}</span>
                      <span>{isAr ? meta.categoryAr : meta.categoryEn}</span>
                    </div>
                    <h3 className="homepage-work__project-title">{project.title}</h3>
                    <p className="homepage-work__project-description">{project.description}</p>
                    <div className="homepage-work__project-footer">
                      <div className="homepage-work__tags">
                        {project.tags.slice(0, 2).map((tag) => <span key={tag}>{tag}</span>)}
                      </div>
                      <a
                        href={getProjectLink(meta.domain)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${liveLabel}: ${project.title}`}
                        className="homepage-work__visit-icon"
                      >
                        <Arrow className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
