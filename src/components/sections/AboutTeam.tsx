"use client";

import Image from "next/image";
import Link from "next/link";
import { Globe, ExternalLink, ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { FadeIn } from "@/components/ui/FadeIn";
import { RevealText } from "@/components/motion/RevealText";
import { FounderAvatar } from "@/components/ui/FounderAvatar";
import { LinkedInIcon, GitHubIcon, ShopifyIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";
import type { FounderLink, TeamMember } from "@/content/site";

function getLinkBranding(iconName: FounderLink["iconName"]) {
  switch (iconName) {
    case "portfolio":
      return {
        Icon: Globe,
        iconColor: "text-blue-500",
        borderClass: "border-blue-500/25 dark:border-blue-400/25",
        textClass: "text-blue-600 dark:text-blue-400",
        hoverClasses: "hover:bg-blue-500/10 hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400",
      };
    case "shopify":
      return {
        Icon: ShopifyIcon,
        iconColor: "text-[#008060] dark:text-[#95BF47]",
        borderClass: "border-[#008060]/25 dark:border-[#95BF47]/30",
        textClass: "text-[#008060] dark:text-[#95BF47]",
        hoverClasses: "hover:bg-[#008060]/10 dark:hover:bg-[#95BF47]/10 hover:border-[#008060] dark:hover:border-[#95BF47]",
      };
    case "linkedin":
      return {
        Icon: LinkedInIcon,
        iconColor: "text-[#0A66C2] dark:text-[#388CE6]",
        borderClass: "border-[#0A66C2]/30",
        textClass: "text-[#0A66C2] dark:text-[#388CE6]",
        hoverClasses: "hover:bg-[#0A66C2]/10 hover:border-[#0A66C2]",
      };
    case "github":
      return {
        Icon: GitHubIcon,
        iconColor: "text-neutral-900 dark:text-neutral-100",
        borderClass: "border-neutral-300 dark:border-neutral-700",
        textClass: "text-neutral-800 dark:text-neutral-200",
        hoverClasses: "hover:bg-neutral-500/10 hover:border-neutral-400 dark:hover:border-neutral-500",
      };
    default:
      return {
        Icon: ExternalLink,
        iconColor: "text-secondary",
        borderClass: "border-border",
        textClass: "text-secondary",
        hoverClasses: "hover:text-main hover:border-border-strong",
      };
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
            <p className="text-xs font-medium text-secondary mb-2">
              {founder.badge}
            </p>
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
                    const branding = getLinkBranding(link.iconName);
                    const Icon = branding.Icon;
                    return (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                          "inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface-2 border text-xs font-medium transition-all duration-150",
                          branding.borderClass,
                          branding.textClass,
                          branding.hoverClasses
                        )}
                      >
                        <Icon className={cn("w-3.5 h-3.5 shrink-0 transition-colors", branding.iconColor)} />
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
                      {m.specialties.slice(0, 3).join(" · ")}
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
