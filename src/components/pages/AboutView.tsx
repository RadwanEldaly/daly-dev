"use client";

import Image from "next/image";
import { ExternalLink, Globe, Code2, MapPinned, BadgeCheck, UserRound } from "lucide-react";
import { FacebookIcon, InstagramIcon, GitHubIcon, LinkedInIcon, ShopifyIcon } from "@/components/ui/Icons";
import { useLanguage } from "@/context/LanguageContext";
import { FadeIn } from "@/components/ui/FadeIn";
import { TeamStack } from "@/components/sections/TeamStack";
import { FounderLink } from "@/content/site";

const PILLAR_VISUALS = [
  { Icon: Code2, labelAr: "هندسة نظيفة", labelEn: "CLEAN ENGINEERING", accent: "#AEB9C4", motif: "code" },
  { Icon: MapPinned, labelAr: "السوق المحلي أولاً", labelEn: "LOCAL-FIRST UX", accent: "#B6A184", motif: "market" },
  { Icon: BadgeCheck, labelAr: "وضوح والتزام", labelEn: "CLEAR DELIVERY", accent: "#A6ADB8", motif: "clarity" },
  { Icon: UserRound, labelAr: "تواصل مباشر", labelEn: "DIRECT ACCESS", accent: "#C1C5CA", motif: "direct" },
];

const SOCIAL_LINKS = [
  { label: "DALY DEV", platform: "facebook", href: "https://www.facebook.com/profile.php?id=61596824102082", Icon: FacebookIcon },
  { label: "Personal", platform: "facebook", href: "https://www.facebook.com/profile.php?id=100082247031181", Icon: FacebookIcon },
  { label: "Personal", platform: "instagram", href: "https://www.instagram.com/radwan.eldaly.1/", Icon: InstagramIcon },
  { label: "DALY DEV", platform: "instagram", href: "https://www.instagram.com/dalydevcompany1/", Icon: InstagramIcon },
];

function getLinkIcon(iconName: FounderLink["iconName"]) {
  switch (iconName) {
    case "portfolio": return Globe;
    case "shopify": return ShopifyIcon;
    case "linkedin": return LinkedInIcon;
    case "github": return GitHubIcon;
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

              <div className="mt-1 w-full max-w-[26rem]">
                <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                  {locale === "ar" ? "روابط وحسابات" : "Links & Social"}
                </p>
                <div className="grid grid-cols-4 justify-items-center gap-x-2 gap-y-4 sm:gap-x-4 sm:gap-y-5">
                  {founder.links.map((link) => {
                    const Icon = getLinkIcon(link.iconName);
                    return (
                      <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer"
                        aria-label={link.label}
                        className="founder-social-item group flex w-full min-w-0 flex-col items-center gap-2 rounded-xl py-1 text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main focus-visible:ring-offset-2">
                        <span className="founder-social-tile founder-social-tile__circle">
                          <span className="founder-social-tile__icon" aria-hidden="true">
                            <Icon className="h-[1.05rem] w-[1.05rem] transition-transform duration-300 group-hover:scale-110" />
                          </span>
                        </span>
                        <span className="founder-social-caption">{link.label}</span>
                      </a>
                    );
                  })}
                  {SOCIAL_LINKS.map(({ label, platform, href, Icon }) => (
                    <a key={href} href={href} target="_blank" rel="noopener noreferrer"
                      aria-label={label}
                      className="founder-social-item group flex w-full min-w-0 flex-col items-center gap-2 rounded-xl py-1 text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main focus-visible:ring-offset-2">
                      <span className={`founder-social-tile founder-social-tile--${platform} founder-social-tile__circle`}>
                        <span className="founder-social-tile__icon" aria-hidden="true">
                          <Icon className="h-[1.05rem] w-[1.05rem] transition-transform duration-300 group-hover:scale-110" />
                        </span>
                      </span>
                      <span className="founder-social-caption">{label}</span>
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
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
          {aboutPage.principles.map((principle, index) => {
            const visual = PILLAR_VISUALS[index % PILLAR_VISUALS.length];
            const Icon = visual.Icon;
            return (
              <article key={principle.number} className="about-pillar-card" style={{ "--pillar-accent": visual.accent } as React.CSSProperties}>
                <div className={`about-pillar-card__visual about-pillar-card__visual--${visual.motif}`} aria-hidden="true">
                  <span className="about-pillar-card__visual-grid" />
                  <span className="about-pillar-card__visual-orbit" />
                  <span className="about-pillar-card__icon"><Icon className="h-7 w-7" strokeWidth={1.55} /></span>
                  <span className="about-pillar-card__index">{principle.number}</span>
                  <span className="about-pillar-card__visual-label">DALY DEV / PRINCIPLE</span>
                </div>
                <div className="about-pillar-card__body">
                  <div className="about-pillar-card__eyebrow"><span className="about-pillar-card__dot" /><span>{locale === "ar" ? visual.labelAr : visual.labelEn}</span></div>
                  <h4 className="about-pillar-card__title">{principle.title}</h4>
                  <p className="about-pillar-card__description">{principle.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </FadeIn>

      <TeamStack />
    </div>
  );
}
