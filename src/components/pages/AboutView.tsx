"use client";

import Image from "next/image";
import { Globe, ExternalLink } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { FadeIn } from "@/components/ui/FadeIn";
import { TeamStack } from "@/components/sections/TeamStack";
import { FounderLink } from "@/content/site";
import { cn } from "@/lib/utils";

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
              <div className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-xl overflow-hidden border border-border mb-5 bg-surface-2">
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
