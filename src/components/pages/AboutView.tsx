"use client";

import Image from "next/image";
import { Globe, ShoppingBag, ExternalLink } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { FadeIn } from "@/components/ui/FadeIn";
import { TeamStack } from "@/components/sections/TeamStack";
import { LinkedInIcon, GitHubIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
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
  const { content, locale } = useLanguage();
  const { aboutPage, founder, brand } = content;
  const isAr = locale === "ar";
  const whatsAppUrl = buildWhatsAppUrl(founder.name);

  return (
    <div className="py-12 sm:py-16 md:py-20 bg-bg transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Founder Story Hero Card (Black / Blue / Glass Treatment) */}
        <FadeIn className="mb-12 sm:mb-16">
          <div className="rounded-2xl border border-subtle bg-surface/80 backdrop-blur-xl p-6 sm:p-10 lg:p-12 card-glass shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Founder Image & Quick Bio */}
              <div className="lg:col-span-5 flex flex-col items-center text-center">
                <div className="relative w-44 h-44 sm:w-56 sm:h-56 rounded-2xl overflow-hidden border border-subtle shadow-2xl mb-5 bg-surface-2">
                  <Image
                    src={founder.imagePath}
                    alt={founder.name}
                    fill
                    sizes="(max-width: 640px) 180px, 230px"
                    className="object-cover object-top"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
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
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-2 border border-subtle text-xs font-medium text-secondary hover:text-main hover:border-brand-border transition-colors"
                      >
                        <Icon className="w-3.5 h-3.5 text-brand" />
                        <span>{link.label}</span>
                      </a>
                    );
                  })}
                </div>

                {/* External Verified Proof Links */}
                <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                  {brand.linkedinUrl && (
                    <a
                      href={brand.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface border border-brand-border text-xs font-semibold text-brand hover:bg-brand-soft transition-colors"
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
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface border border-subtle text-xs font-medium text-secondary hover:text-brand transition-colors"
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
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface border border-subtle text-xs font-medium text-secondary hover:text-brand transition-colors"
                    >
                      <span className="font-bold">Bē</span>
                      <span>Behance</span>
                    </a>
                  )}
                  {brand.upworkUrl && (
                    <a
                      href={brand.upworkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface border border-subtle text-xs font-medium text-secondary hover:text-brand transition-colors"
                    >
                      <span className="font-bold">Up</span>
                      <span>Upwork</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Founder Narrative & Vision */}
              <div className="lg:col-span-7 space-y-5 text-start">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-brand-soft text-brand text-xs font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-signal" />
                  <span>{isAr ? "القصة والرؤية" : "Our Story & Purpose"}</span>
                </span>

                <h3 className="text-2xl sm:text-3xl font-bold text-main leading-[1.3]">
                  {aboutPage.storyHeading}
                </h3>

                <div className="space-y-4 text-sm sm:text-base text-secondary leading-relaxed">
                  {aboutPage.storyParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                <div className="pt-3">
                  <a
                    href={whatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp"
                  >
                    <WhatsAppIcon className="w-4 h-4 fill-current shrink-0 text-ink" />
                    <span>{isAr ? "تواصل مباشرة مع رضوان" : "Chat Directly with Radwan"}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Stats Strip (Black / Blue / Glass Cards) */}
        <FadeIn className="mb-12 sm:mb-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {aboutPage.stats.map((stat, idx) => (
              <div
                key={idx}
                className="p-5 sm:p-6 rounded-xl border border-subtle bg-surface/80 backdrop-blur-xl text-center card-glass"
              >
                <div className="text-2xl sm:text-4xl font-extrabold text-brand font-latin mb-1">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-secondary font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>

      {/* Full Studio Team Section with GSAP Pinned Stacked Cards */}
      <div className="mb-12 sm:mb-16">
        <TeamStack />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 4 Core Principles (Black / Blue / Glass Cards) */}
        <FadeIn className="mb-12 sm:mb-16">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
            <span className="eyebrow-label text-brand">
              {aboutPage.principlesBadge}
            </span>
            <h2 className="text-[1.875rem] sm:text-3xl lg:text-[2.625rem] font-bold text-main mb-3 leading-[1.3]">
              {aboutPage.principlesTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {aboutPage.principles.map((principle) => (
              <div
                key={principle.number}
                className="rounded-2xl border border-subtle bg-surface/80 p-6 sm:p-7 flex flex-col justify-between card-glass"
              >
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded bg-brand-soft text-brand font-mono font-bold text-xs mb-3 border border-brand-border">
                    {principle.number}
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-main mb-2">
                    {principle.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-secondary leading-relaxed">
                    {principle.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Tech Stack Bento Grid */}
        <FadeIn className="mb-12">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
            <span className="eyebrow-label text-brand">
              {aboutPage.stackBadge}
            </span>
            <h2 className="text-[1.875rem] sm:text-3xl lg:text-[2.625rem] font-bold text-main mb-3 leading-[1.3]">
              {aboutPage.stackTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {aboutPage.stackItems.map((tech) => (
              <div
                key={tech.name}
                className="p-5 sm:p-6 rounded-xl bg-surface/80 border border-subtle card-glass flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-base sm:text-lg font-bold text-main font-latin">
                      {tech.name}
                    </h3>
                    <span className="px-2 py-0.5 rounded bg-surface-2 border border-subtle text-[11px] font-mono text-brand">
                      {tech.category}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-secondary leading-relaxed">
                    {tech.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
