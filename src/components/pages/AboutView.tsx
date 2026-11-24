"use client";

import Image from "next/image";
import { Globe, ExternalLink } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { FadeIn } from "@/components/ui/FadeIn";
import { TeamStack } from "@/components/sections/TeamStack";
import { LinkedInIcon, GitHubIcon, ShopifyIcon } from "@/components/ui/Icons";
import { FounderLink } from "@/content/site";
import { cn } from "@/lib/utils";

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

export function AboutView() {
  const { content } = useLanguage();
  const { aboutPage, founder, brand } = content;

  return (
    <div className="py-6 bg-bg transition-colors">
      {/* Founder Story Hero Card */}
      <FadeIn className="mb-12 sm:mb-16">
        <div className="card-classic bg-surface p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Founder Image & Quick Bio */}
            <div className="lg:col-span-5 flex flex-col items-center text-center">
              <div className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-xl overflow-hidden border border-border mb-5 bg-surface-2 shadow-xs">
                <Image
                  src={founder.imagePath}
                  alt={founder.name}
                  fill
                  sizes="(max-width: 640px) 180px, 210px"
                  className="object-cover object-top"
                  priority
                />
              </div>

              <h2 className="text-xl sm:text-2xl font-bold text-main mb-1">
                {founder.name}
              </h2>
              <p className="text-xs sm:text-sm text-secondary font-medium mb-4">
                {founder.role}
              </p>

              {/* Direct Social & Professional Links with Authentic Platform Branding */}
              <div className="flex flex-wrap items-center justify-center gap-2">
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
                        "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-2 border text-xs font-medium transition-all duration-150",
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
              </div>

              {/* External Verified Proof Links */}
              <div className="flex flex-wrap items-center justify-center gap-2 pt-3">
                {brand.googleBusinessUrl && (
                  <a
                    href={brand.googleBusinessUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface border border-border text-xs font-medium text-secondary hover:text-[#4285F4] hover:border-[#4285F4]/40 hover:bg-[#4285F4]/5 transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-[#4285F4]" />
                    <span>Google Business</span>
                  </a>
                )}
                {brand.behanceUrl && (
                  <a
                    href={brand.behanceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface border border-border text-xs font-medium text-secondary hover:text-[#1769FF] hover:border-[#1769FF]/40 hover:bg-[#1769FF]/5 transition-colors"
                  >
                    <span className="font-bold font-latin text-[#1769FF]">Bē</span>
                    <span>Behance</span>
                  </a>
                )}
                {brand.upworkUrl && (
                  <a
                    href={brand.upworkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface border border-border text-xs font-medium text-secondary hover:text-[#14A800] hover:border-[#14A800]/40 hover:bg-[#14A800]/5 transition-colors"
                  >
                    <span className="font-bold font-latin text-[#14A800]">Up</span>
                    <span>Upwork</span>
                  </a>
                )}
              </div>
            </div>

            {/* Founder Long Narrative */}
            <div className="lg:col-span-7 space-y-4 text-start">
              <p className="text-xs font-medium text-secondary">
                {aboutPage.badge}
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold text-main leading-tight">
                {aboutPage.storyHeading}
              </h3>

              <div className="space-y-3.5 text-sm sm:text-base text-secondary leading-relaxed pt-2">
                {aboutPage.storyParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </FadeIn>

      {/* Principles / Values */}
      <FadeIn className="mb-12 sm:mb-16">
        <div className="max-w-2xl mb-8">
          <p className="text-xs font-medium text-secondary mb-2">
            {aboutPage.principlesBadge}
          </p>
          <h3 className="text-2xl sm:text-3xl font-bold text-main">
            {aboutPage.principlesTitle}
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {aboutPage.principles.map((principle) => (
            <div
              key={principle.number}
              className="card-classic bg-surface p-6 flex flex-col justify-between"
            >
              <div>
                <h4 className="text-lg font-bold text-main mb-2">
                  {principle.title}
                </h4>
                <p className="text-xs sm:text-sm text-secondary leading-relaxed">
                  {principle.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </FadeIn>

      {/* Team Grid */}
      <TeamStack />
    </div>
  );
}
