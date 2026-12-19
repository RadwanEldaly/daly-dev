"use client";

import Image from "next/image";
import { ExternalLink, Camera, Globe, Code2, BriefcaseBusiness } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { FadeIn } from "@/components/ui/FadeIn";
import { TeamStack } from "@/components/sections/TeamStack";
import { FounderLink } from "@/content/site";

const SOCIAL_LINKS = [
  { label: "Facebook DALY DEV", identity: "DALY DEV", platform: "facebook", href: "https://www.facebook.com/profile.php?id=61596824102082", mark: "f" },
  { label: "Facebook Personal", identity: "Personal", platform: "facebook", href: "https://www.facebook.com/profile.php?id=100082247031181", mark: "f" },
  { label: "Instagram Personal", identity: "Personal", platform: "instagram", href: "https://www.instagram.com/radwan.eldaly.1/", Icon: Camera },
  { label: "Instagram DALY DEV", identity: "DALY DEV", platform: "instagram", href: "https://www.instagram.com/dalydevcompany1/", Icon: Camera },
];

function getLinkIcon(iconName: FounderLink["iconName"]) {
  switch (iconName) {
    case "portfolio": return Globe;
    case "shopify": return ExternalLink;
    case "linkedin": return BriefcaseBusiness;
    case "github": return Code2;
    default: return ExternalLink;
  }
}

export function AboutView() {
  const { content, locale } = useLanguage();
  const { aboutPage, founder, brand } = content;

  return (
    <div className="py-6 bg-bg transition-colors">
      <FadeIn className="mb-12 sm:mb-16">
        <div className="card-classic bg-surface p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5 flex flex-col items-center text-center">
              <div className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-xl overflow-hidden border border-border mb-5 bg-surface-2">
                <Image src={founder.imagePath} alt={founder.name} fill sizes="(max-width: 640px) 180px, 210px" className="object-cover object-top" priority />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-main mb-1">{founder.name}</h2>
              <p className="text-sm text-secondary font-medium mb-5">{founder.role}</p>

              <div className="w-full max-w-xl">
                <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                  {locale === "ar" ? "روابط العمل" : "Professional links"}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2">
                  {founder.links.map((link) => {
                    const Icon = getLinkIcon(link.iconName);
                    return (
                      <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer"
                        className="founder-link-pill group inline-flex min-h-10 items-center gap-2 rounded-full border border-border-strong bg-surface px-4 py-2 text-xs font-semibold text-main transition-all duration-200 hover:border-main hover:bg-main hover:text-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main focus-visible:ring-offset-2">
                        <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{link.label}</span>
                        <ExternalLink className="h-3 w-3 shrink-0 opacity-45 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                      </a>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 w-full max-w-xl">
                <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                  {locale === "ar" ? "تواصل وحسابات التواصل" : "Social & personal"}
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {SOCIAL_LINKS.map(({ label, identity, platform, href, Icon, mark }) => (
                    <a key={href} href={href} target="_blank" rel="noopener noreferrer"
                      aria-label={label}
                      className={`founder-social-tile founder-social-tile--${platform} group flex min-h-[7.25rem] flex-col items-center justify-center gap-2 px-2 py-3 text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main focus-visible:ring-offset-2`}>
                      <span className="founder-social-tile__icon" aria-hidden="true">
                        {Icon ? <Icon className="h-6 w-6 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3" strokeWidth={1.9} /> : <span className="font-latin text-2xl font-bold leading-none transition-transform duration-300 group-hover:scale-110">{mark}</span>}
                      </span>
                      <span className="founder-social-tile__identity">{identity}</span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
                {brand.googleBusinessUrl && (
                  <a href={brand.googleBusinessUrl} target="_blank" rel="noopener noreferrer" className="founder-link-pill inline-flex min-h-9 items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium text-secondary transition-colors hover:border-main hover:bg-main hover:text-bg">
                    <ExternalLink className="h-3.5 w-3.5" /><span>Google Business</span>
                  </a>
                )}
                {brand.behanceUrl && (
                  <a href={brand.behanceUrl} target="_blank" rel="noopener noreferrer" className="founder-link-pill inline-flex min-h-9 items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium text-secondary transition-colors hover:border-main hover:bg-main hover:text-bg">
                    <span className="font-bold font-latin">Bē</span><span>Behance</span>
                  </a>
                )}
                {brand.upworkUrl && (
                  <a href={brand.upworkUrl} target="_blank" rel="noopener noreferrer" className="founder-link-pill inline-flex min-h-9 items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium text-secondary transition-colors hover:border-main hover:bg-main hover:text-bg">
                    <span className="font-bold font-latin">Up</span><span>Upwork</span>
                  </a>
                )}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4 text-start">
              <h3 className="text-2xl sm:text-3xl font-bold text-main leading-tight">{aboutPage.storyHeading}</h3>
              <div className="space-y-3.5 text-sm sm:text-base text-secondary leading-relaxed pt-2">
                {aboutPage.storyParagraphs.map((paragraph, idx) => <p key={idx}>{paragraph}</p>)}
              </div>
            </div>
          </div>
        </div>
      </FadeIn>

      <FadeIn className="mb-12 sm:mb-16">
        <div className="max-w-2xl mb-8">
          <h3 className="text-2xl sm:text-3xl font-bold text-main">{aboutPage.principlesTitle}</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {aboutPage.principles.map((principle) => (
            <div key={principle.number} className="card-classic bg-surface p-6 flex flex-col justify-between">
              <div>
                <h4 className="text-lg font-bold text-main mb-2">{principle.title}</h4>
                <p className="text-sm text-secondary leading-relaxed">{principle.description}</p>
              </div>
            </div>
          ))}
        </div>
      </FadeIn>

      <TeamStack />
    </div>
  );
}
