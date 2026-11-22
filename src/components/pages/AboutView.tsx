"use client";

import Image from "next/image";
import { Globe, ShoppingBag, ExternalLink } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { FadeIn } from "@/components/ui/FadeIn";
import { TeamStack } from "@/components/sections/TeamStack";
import { LinkedInIcon, GitHubIcon } from "@/components/ui/Icons";
import { FounderLink } from "@/content/site";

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

              {/* Direct Social & Professional Links */}
              <div className="flex flex-wrap items-center justify-center gap-2">
                {founder.links.map((link) => {
                  const Icon = getLinkIcon(link.iconName);
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-2 border border-border text-xs font-medium text-secondary hover:text-main hover:border-border-strong transition-colors"
                    >
                      <Icon className="w-3.5 h-3.5 text-brand" />
                      <span>{link.label}</span>
                    </a>
                  );
                })}
              </div>

              {/* External Verified Proof Links */}
              <div className="flex flex-wrap items-center justify-center gap-2 pt-3">
                {brand.linkedinUrl && (
                  <a
                    href={brand.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface border border-border text-xs font-semibold text-brand hover:bg-brand-soft transition-colors"
                  >
                    <LinkedInIcon className="w-3.5 h-3.5" />
                    <span>LinkedIn</span>
                  </a>
                )}
                {brand.googleBusinessUrl && (
                  <a
                    href={brand.googleBusinessUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface border border-border text-xs font-medium text-secondary hover:text-brand transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Google Business</span>
                  </a>
                )}
                {brand.behanceUrl && (
                  <a
                    href={brand.behanceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface border border-border text-xs font-medium text-secondary hover:text-brand transition-colors"
                  >
                    <span className="font-bold font-latin">Bē</span>
                    <span>Behance</span>
                  </a>
                )}
                {brand.upworkUrl && (
                  <a
                    href={brand.upworkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface border border-border text-xs font-medium text-secondary hover:text-brand transition-colors"
                  >
                    <span className="font-bold font-latin">Up</span>
                    <span>Upwork</span>
                  </a>
                )}
              </div>
            </div>

            {/* Founder Long Narrative */}
            <div className="lg:col-span-7 space-y-4 text-start">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-soft text-brand text-xs font-semibold">
                <span>{aboutPage.badge}</span>
              </span>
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
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-soft text-brand text-xs font-semibold mb-2">
            <span>{aboutPage.principlesBadge}</span>
          </span>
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
                <span className="font-mono text-xs font-bold text-brand block mb-2">
                  {principle.number}
                </span>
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
