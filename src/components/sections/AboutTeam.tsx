"use client";

import { useId } from "react";
import Image from "next/image";
import { ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { FadeIn } from "@/components/ui/FadeIn";
import { RevealText } from "@/components/motion/RevealText";
import { ArrowButton } from "@/components/ui/ArrowButton";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";
import type { FounderLink, SiteContentData, TeamMember } from "@/content/site";

function FounderCard({
  founder,
  aboutHref,
  isAr,
}: {
  founder: SiteContentData["founder"];
  aboutHref: string;
  isAr: boolean;
}) {
  const grainId = useId();
  const ExternalArrow = isAr ? ArrowUpLeft : ArrowUpRight;

  const visibleLinks = founder.links.filter((link) => Boolean(link.href?.trim()));
  const findLink = (name: FounderLink["iconName"]) =>
    visibleLinks.find((link) => link.iconName === name);

  const portfolioLink = findLink("portfolio");
  const shopifyLink = findLink("shopify");
  const socialLinks = visibleLinks.filter(
    (link) => link.iconName === "linkedin" || link.iconName === "github"
  );

  return (
    <article className="founder-card relative rounded-[var(--radius-card)] border border-white/12 lg:min-h-[420px] overflow-hidden">
      {/* Subtle 5% inline grain overlay */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.05] z-20"
      >
        <filter id={grainId}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="2"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter={`url(#${grainId})`} />
      </svg>

      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* 5/12 Photo Column: Edge-attached, fades seamlessly into card surface; capped <= native 600px */}
        <div className="lg:col-span-5 relative founder-photo-backdrop flex items-end justify-center overflow-hidden rounded-t-[var(--radius-card)] lg:rounded-t-none lg:rounded-s-[var(--radius-card)]">
          <div className="founder-photo-media founder-photo-mask relative w-full max-w-[440px] lg:max-w-[540px] aspect-[4/5] lg:aspect-auto lg:h-full lg:min-h-[420px]">
            <Image
              src={founder.imagePath}
              alt={`${founder.name} — ${founder.role}`}
              width={600}
              height={600}
              sizes="(max-width: 1024px) 440px, 480px"
              className="h-full w-full object-cover object-[50%_20%]"
            />
          </div>
        </div>

        {/* 7/12 Content Column on Single Glass Panel */}
        <div className="lg:col-span-7 relative z-10 px-4 pb-4 sm:px-6 sm:pb-6 lg:p-8 flex items-center">
          <div className="founder-glass-panel -mt-6 lg:mt-0 w-full rounded-[var(--radius-card)] p-6 sm:p-8 space-y-6 text-start">
            {/* Accent 2px bar + Role + Very Large Gradient Name */}
            <div>
              <span
                aria-hidden="true"
                className="block h-[2px] w-8 rounded-full bg-[var(--brand-from,#FF5A1F)] mb-2"
              />
              <p
                className={cn(
                  "text-xs font-medium text-white/75 mb-2",
                  isAr
                    ? "tracking-normal leading-[1.7]"
                    : "uppercase tracking-[0.14em]"
                )}
              >
                {founder.role}
              </p>
              <h3
                className={cn(
                  "text-[clamp(40px,5vw,64px)] font-bold bg-gradient-to-b from-white to-white/70 bg-clip-text text-transparent",
                  isAr ? "leading-[1.2] tracking-normal" : "leading-[1.04] tracking-tight"
                )}
              >
                {founder.name}
              </h3>
            </div>

            {/* Lead + Optional Second Muted Line */}
            <div>
              <p
                className={cn(
                  "text-sm sm:text-base text-white/85 max-w-[52ch]",
                  isAr ? "leading-[1.7] tracking-normal" : "leading-relaxed"
                )}
              >
                {founder.lead}
              </p>
              <p
                className={cn(
                  "text-xs sm:text-sm text-white/60 mt-1.5 max-w-[48ch]",
                  isAr ? "leading-[1.7] tracking-normal" : "leading-relaxed"
                )}
              >
                {founder.leadMuted}
              </p>
            </div>

            {/* 3-Cell Real-Fact Stat Strip */}
            <dl className="grid grid-cols-3 divide-x rtl:divide-x-reverse divide-white/12 border-y border-white/10 py-3.5">
              {founder.facts.map((fact, idx) => (
                <div
                  key={fact.label}
                  className={cn(
                    "min-w-0",
                    idx === 0 && "pe-3",
                    idx === 1 && "px-3",
                    idx === 2 && "ps-3"
                  )}
                >
                  <dt
                    className={cn(
                      "text-[11px] text-white/55 truncate",
                      isAr && "leading-[1.7] tracking-normal"
                    )}
                  >
                    {fact.label}
                  </dt>
                  <dd
                    className={cn(
                      "text-[11.5px] sm:text-sm font-semibold text-white leading-snug mt-0.5 break-words",
                      isAr && "leading-[1.6] tracking-normal"
                    )}
                  >
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Single Action Row on Desktop; Clean Wrap on Mobile */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap xl:flex-nowrap items-stretch sm:items-center gap-3">
              {portfolioLink && (
                <ArrowButton
                  variant="primary"
                  size="md"
                  href={portfolioLink.href}
                  external
                  fullWidth
                  className="sm:w-auto shrink-0"
                >
                  {portfolioLink.label}
                </ArrowButton>
              )}

              {shopifyLink && (
                <a
                  href={shopifyLink.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-12 px-5 rounded-full border border-white/18 bg-white/[0.06] text-white text-sm font-semibold whitespace-nowrap inline-flex items-center justify-center gap-2 shrink-0 w-full sm:w-auto transition-all duration-200 ease-out hover:bg-white/[0.14] hover:border-white/30 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A1F]"
                >
                  <span>{shopifyLink.label}</span>
                  <ExternalArrow className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              )}

              {socialLinks.length > 0 && (
                <div className="flex items-center gap-3 shrink-0">
                  {socialLinks.map((link) => {
                    const SocialIcon =
                      link.iconName === "linkedin" ? LinkedInIcon : GitHubIcon;
                    return (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={link.label}
                        className="group/icon relative h-11 w-11 shrink-0 rounded-full bg-white/10 border border-white/15 text-white inline-flex items-center justify-center transition-colors duration-200 ease-out hover:bg-white/20 hover:border-white/30 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A1F]"
                      >
                        <SocialIcon className="h-4 w-4 shrink-0" />
                        <span
                          role="tooltip"
                          className="pointer-events-none absolute -top-9 start-1/2 -translate-x-1/2 rtl:translate-x-1/2 rounded-md bg-[#090D10] border border-white/15 px-2 py-1 text-[11px] font-medium text-white whitespace-nowrap opacity-0 translate-y-1 transition-all duration-150 [@media(hover:hover)]:group-hover/icon:opacity-100 [@media(hover:hover)]:group-hover/icon:translate-y-0 group-focus-visible/icon:opacity-100 group-focus-visible/icon:translate-y-0 motion-reduce:transition-none"
                        >
                          {link.label}
                        </span>
                      </a>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Quiet Text Link (Single instance — header duplicate removed) */}
            <div>
              <ArrowButton
                variant="secondary"
                size="sm"
                href={aboutHref}
                className="px-0 min-h-9 h-auto text-white/80 hover:text-white"
              >
                {founder.storyLink}
              </ArrowButton>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

function TeamMemberCard({
  member,
  horizontal,
  isAr,
}: {
  member: TeamMember;
  horizontal: boolean;
  isAr: boolean;
}) {
  return (
    <article
      className={cn(
        "team-member-card rounded-[var(--radius-card)] bg-[#0B0E14] border border-white/12 p-6",
        horizontal
          ? "flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-6"
          : "flex flex-col gap-4"
      )}
    >
      <div className="flex items-center gap-4 min-w-0">
        {/* 72px Round Avatar: cropped tightly on face to remove Google Ads wall logos */}
        <div className="relative w-[72px] h-[72px] rounded-full overflow-hidden border border-white/15 bg-[#151923] shrink-0">
          {member.image ? (
            <Image
              src={member.image}
              alt={`${member.name} — ${member.role}`}
              width={72}
              height={72}
              sizes="72px"
              className="h-full w-full object-cover object-[50%_22%] origin-[50%_22%] scale-[2.35]"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center font-bold text-white">
              {member.initials}
            </div>
          )}
        </div>

        <div className="min-w-0 text-start">
          <h4
            className={cn(
              "text-base sm:text-lg font-semibold text-white truncate font-latin",
              isAr && "tracking-normal"
            )}
          >
            {member.name}
          </h4>
          <p
            className={cn(
              "text-sm text-white/65 truncate font-latin mt-0.5",
              isAr && "leading-[1.7] tracking-normal"
            )}
          >
            {member.role}
          </p>
        </div>
      </div>

      {/* Skill Chips (max 3, 8px gap) + Optional LinkedIn Circle */}
      <div className="flex flex-wrap items-center gap-2 shrink-0">
        {member.specialties.slice(0, 3).map((skill) => (
          <span
            key={skill}
            className="inline-flex items-center rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-xs font-medium text-white/80 font-latin"
          >
            {skill}
          </span>
        ))}

        {member.linkedin && (
          <a
            href={member.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${member.name} LinkedIn`}
            className="h-11 w-11 shrink-0 rounded-full bg-white/10 border border-white/15 text-white inline-flex items-center justify-center transition-colors duration-200 hover:bg-white/20 hover:border-white/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A1F]"
          >
            <LinkedInIcon className="h-4 w-4 shrink-0" />
          </a>
        )}
      </div>
    </article>
  );
}

export function AboutTeam() {
  const { content, locale } = useLanguage();
  const { founder, team } = content;
  const isAr = locale === "ar";
  const aboutHref = isAr ? "/about" : "/en/about";

  const activeMembers = (team.members as TeamMember[]).filter(
    (m) =>
      !m.isPlaceholder &&
      m.image &&
      m.name &&
      !m.name.includes("شاغر") &&
      !m.name.includes("Open") &&
      m.number !== "01" &&
      !/founder/i.test(m.role)
  );

  return (
    <section id="about" className="section-pad bg-bg transition-colors">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Header Row (duplicate story link removed; stays only inside FounderCard) */}
        <div className="mb-10 text-start">
          <RevealText
            as="h2"
            text={isAr ? "عن Daly Dev وفريق العمل" : "About Daly Dev & Team"}
            className={cn(
              "text-[clamp(1.75rem,3.2vw,2.5rem)] font-bold text-main mb-2",
              isAr ? "leading-[1.3] tracking-normal" : "leading-tight tracking-tight"
            )}
          />
          <p
            className={cn(
              "text-base text-secondary",
              isAr && "leading-[1.7] tracking-normal"
            )}
          >
            {founder.title}
          </p>
        </div>

        {/* Full-Width Founder Showcase Card */}
        <FadeIn>
          <FounderCard founder={founder} aboutHref={aboutHref} isAr={isAr} />
        </FadeIn>

        {/* Secondary Team Row (32px gap above; full-width horizontal if 1 member) */}
        {activeMembers.length > 0 && (
          <div
            className={cn(
              "mt-8",
              activeMembers.length > 1
                ? "grid grid-cols-1 md:grid-cols-[repeat(auto-fit,minmax(320px,1fr))] gap-6"
                : "w-full"
            )}
          >
            {activeMembers.map((member) => (
              <TeamMemberCard
                key={member.number}
                member={member}
                horizontal={activeMembers.length === 1}
                isAr={isAr}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
