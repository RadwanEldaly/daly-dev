"use client";

import Image from "next/image";
import Link from "next/link";
import { Globe, ShoppingBag, ExternalLink, ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { FadeIn } from "@/components/ui/FadeIn";
import { RevealText } from "@/components/motion/RevealText";
import { FounderAvatar } from "@/components/ui/FounderAvatar";
import { LinkedInIcon, GitHubIcon } from "@/components/ui/Icons";
import type { FounderLink, TeamMember } from "@/content/site";

function getLinkIcon(iconName: FounderLink["iconName"]) {
  switch (iconName) {
    case "portfolio":
      return Globe;
    case "shopify":
      return ShoppingBag;
    case "linkedin":
      return LinkedInIcon;
    case "github":
      return GitHubIcon;
    default:
      return ExternalLink;
  }
}

export function AboutTeam() {
  const { content, locale } = useLanguage();
  const { founder, team } = content;
  const isAr = locale === "ar";
  const ArrowIcon = isAr ? ArrowUpLeft : ArrowUpRight;
  const aboutHref = isAr ? "/about" : "/en/about";

  // Filter to verified team members only
  const activeMembers = (team.members as TeamMember[]).filter(
    (m) => !m.isPlaceholder && m.image && m.name && !m.name.includes("شاغر") && !m.name.includes("Open")
  );

  return (
    <section id="about" className="py-16 md:py-24 bg-bg border-b border-border transition-colors">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Head */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-surface-2 text-brand border border-border mb-3">
              <span>{founder.badge}</span>
            </div>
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

                <div className="pt-4 border-t border-border flex flex-wrap items-center justify-center sm:justify-start gap-2 sm:gap-3">
                  {founder.links.map((link) => {
                    const Icon = getLinkIcon(link.iconName);
                    return (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface-2 border border-border text-xs font-medium text-secondary hover:text-brand hover:border-brand transition-colors"
                      >
                        <Icon className="w-3.5 h-3.5 text-muted transition-colors" />
                        <span>{link.label}</span>
                      </a>
                    );
                  })}

                  <Link
                    href={aboutHref}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-soft border border-brand/20 text-xs font-semibold text-brand hover:bg-brand hover:text-white transition-colors"
                  >
                    <span>{founder.storyLink}</span>
                    <ArrowIcon className="w-3.5 h-3.5 shrink-0" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Team Grid (Plain responsive grid, NO pinning) */}
        {activeMembers.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeMembers.map((m, idx) => (
              <FadeIn key={m.number} delay={0.06 * idx}>
                <div className="card-classic p-5 bg-surface flex items-center gap-4">
                  <div className="relative w-16 h-16 rounded-lg overflow-hidden border border-border bg-surface-2 shrink-0">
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
                    <div className="flex flex-wrap gap-1 mt-2">
                      {m.specialties.slice(0, 3).map((s) => (
                        <span
                          key={s}
                          className="px-2 py-0.5 rounded text-[11px] bg-surface-2 border border-border text-muted font-latin"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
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
