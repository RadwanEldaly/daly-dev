"use client";

import Image from "next/image";
import Link from "next/link";
import { Globe, ExternalLink, ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { FadeIn } from "@/components/ui/FadeIn";
import { RevealText } from "@/components/motion/RevealText";
import { FounderAvatar } from "@/components/ui/FounderAvatar";
import { cn } from "@/lib/utils";
import type { FounderLink, TeamMember } from "@/content/site";

function getLinkBranding(iconName: FounderLink["iconName"]) {
  switch (iconName) {
    case "portfolio":
      return {
        logoSrc: null as string | null,
        FallbackIcon: Globe,
        buttonClasses:
          "bg-[#2563EB] hover:bg-[#1D4ED8] text-white border-transparent",
      };
    case "shopify":
      return {
        logoSrc: "/logos/shopify.svg",
        FallbackIcon: ExternalLink,
        buttonClasses:
          "bg-[#F2FBF7] hover:bg-[#E3F6EE] text-[#004C3F] border-[#008060]/30",
      };
    case "linkedin":
      return {
        logoSrc: "/logos/linkedin.svg",
        FallbackIcon: ExternalLink,
        buttonClasses:
          "bg-[#EEF5FC] hover:bg-[#E0EEFA] text-[#0A66C2] border-[#0A66C2]/30",
      };
    case "github":
      return {
        logoSrc: "/logos/github.svg",
        FallbackIcon: ExternalLink,
        buttonClasses:
          "bg-[#24292F] hover:bg-[#1B1F23] text-white border-white/15",
      };
    default:
      return {
        logoSrc: null as string | null,
        FallbackIcon: ExternalLink,
        buttonClasses:
          "bg-surface-2 border-border text-secondary hover:text-main hover:border-border-strong",
      };
  }
}

export function AboutTeam() {
  const { content, locale } = useLanguage();
  const { founder, team } = content;
  const isAr = locale === "ar";
  const ArrowIcon = isAr ? ArrowUpLeft : ArrowUpRight;
  const aboutHref = isAr ? "/about" : "/en/about";

  // Filter to verified non-founder team members (founder already has dedicated card above)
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
        {/* Head */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <RevealText
              as="h2"
              text={isAr ? "عن الاستوديو وفريق العمل" : "About Daly Dev & Team"}
              className="text-[clamp(1.75rem,3.2vw,2.5rem)] font-bold text-main leading-tight mb-2"
            />
            <p className="text-base text-secondary">
              {founder.title}
            </p>
          </div>

          <Link href={aboutHref} className="btn-secondary shrink-0 hidden sm:inline-flex">
            <span>{founder.storyLink}</span>
            <ArrowIcon className="w-4 h-4 shrink-0" />
          </Link>
        </div>

        {/* Founder Card */}
        <FadeIn className="mb-8">
          <div className="card-classic p-6 sm:p-8 lg:p-10 bg-surface">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-8 lg:gap-10">
              <FounderAvatar
                imagePath={founder.imagePath}
                name={founder.name}
              />

              <div className="flex-1 space-y-4 text-center sm:text-start">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-main">
                    {founder.name}
                  </h3>
                  <p className="text-sm text-secondary font-medium mt-0.5">
                    {founder.role}
                  </p>
                </div>

                <p className="text-sm sm:text-base text-secondary leading-relaxed max-w-3xl">
                  {founder.bio}
                </p>

                <div className="pt-4 flex flex-wrap items-center justify-center sm:justify-start gap-2 sm:gap-3">
                  {founder.links.map((link) => {
                    const branding = getLinkBranding(link.iconName);
                    const FallbackIcon = branding.FallbackIcon;
                    return (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                          "inline-flex items-center gap-2 min-h-11 px-3.5 py-2 rounded-[var(--radius-button)] border text-xs sm:text-sm font-semibold transition-colors duration-150",
                          branding.buttonClasses
                        )}
                      >
                        {branding.logoSrc ? (
                          <Image
                            src={branding.logoSrc}
                            alt=""
                            width={15}
                            height={15}
                            loading="eager"
                            className="w-3.5 h-3.5 shrink-0 object-contain"
                          />
                        ) : (
                          <FallbackIcon className="w-3.5 h-3.5 shrink-0" />
                        )}
                        <span>{link.label}</span>
                      </a>
                    );
                  })}

                  <Link
                    href={aboutHref}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface border border-border text-xs font-medium text-secondary hover:text-main hover:border-border-strong transition-colors"
                  >
                    <span>{founder.storyLink}</span>
                    <ArrowIcon className="w-3.5 h-3.5 shrink-0" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Team Grid */}
        {activeMembers.length > 0 && (
          <div className="flex sm:grid gap-4 sm:gap-6 overflow-x-auto sm:overflow-visible snap-x snap-mandatory sm:snap-none pb-4 sm:pb-0 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {activeMembers.map((m, idx) => (
              <FadeIn key={m.number} delay={0.06 * idx} className="w-[82vw] sm:w-auto shrink-0 sm:shrink snap-center">
                <div className="card-classic p-5 bg-surface flex items-center gap-4 h-full">
                  <div className="relative w-16 h-16 rounded-xl overflow-hidden border border-border bg-surface-2 shrink-0">
                    {m.image ? (
                      <Image
                        src={m.image}
                        alt={m.name}
                        fill
                        sizes="64px"
                        className="object-cover object-top"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center font-bold text-main">
                        {m.initials}
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <h4 className="text-base font-bold text-main truncate font-latin">
                      {m.name}
                    </h4>
                    <p className="text-xs text-secondary truncate font-latin mt-0.5">
                      {m.role}
                    </p>
                    <p className="text-xs text-muted font-latin mt-2 truncate">
                      {m.specialties.slice(0, 3).join(" / ")}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
