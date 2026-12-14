"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { FadeIn } from "@/components/ui/FadeIn";
import { PillarsBento } from "@/components/sections/PillarsBento";
import { TeamStack } from "@/components/sections/TeamStack";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/Icons";
import { FounderLink } from "@/content/site";
import { cn } from "@/lib/utils";

export function AboutView() {
  const { content, locale } = useLanguage();
  const { aboutPage, founder } = content;
  const isAr = locale === "ar";
  const DirectionArrow = isAr ? ArrowLeft : ArrowRight;
  const ExternalArrow = isAr ? ArrowUpLeft : ArrowUpRight;

  const visibleLinks = founder.links.filter((link) => Boolean(link.href?.trim()));
  const findLink = (iconName: FounderLink["iconName"]) =>
    visibleLinks.find((l) => l.iconName === iconName);

  const portfolioLink = findLink("portfolio");
  const shopifyLink = findLink("shopify");
  const socialLinks = visibleLinks.filter(
    (l) => l.iconName === "linkedin" || l.iconName === "github"
  );

  return (
    <div className="bg-bg transition-colors space-y-16 lg:space-y-24">
      {/* 1) Founder Card */}
      <FadeIn>
        <section id="founder" className="scroll-mt-24">
          <div className="card-classic bg-surface rounded-[var(--radius-card)] p-6 lg:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Start Column: Profile (5/12) */}
              <div className="lg:col-span-5 flex flex-col items-start text-start">
                <div className="relative w-full max-w-[260px] aspect-[4/5] rounded-[var(--radius-card)] overflow-hidden border border-border bg-surface-2 mb-6">
                  <Image
                    src={founder.imagePath}
                    alt={founder.name}
                    fill
                    sizes="(max-width: 1024px) 260px, 260px"
                    className="object-cover object-top"
                    priority
                  />
                </div>

                <h2 className="text-xl sm:text-2xl font-bold text-main mb-1">
                  {founder.name}
                </h2>
                <p className="text-sm text-secondary font-medium mb-6">
                  {founder.role}
                </p>

                {/* Single Wrapping Action Row (12px gap, clear hierarchy, no brand-colored pills) */}
                <div className="flex flex-wrap items-center gap-3">
                  {portfolioLink && (
                    <a
                      href={portfolioLink.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group h-11 px-4 rounded-full bg-[#090D10] text-white border border-[#090D10] text-[13px] font-semibold whitespace-nowrap inline-flex items-center gap-2 transition-all duration-300 ease-out hover:bg-black/85 motion-safe:active:scale-95 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B9EB8]"
                    >
                      <span>{portfolioLink.label}</span>
                      <DirectionArrow
                        className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 ease-out motion-safe:group-hover:-translate-x-1 motion-safe:rtl:group-hover:translate-x-1 motion-reduce:transition-none"
                        aria-hidden="true"
                      />
                    </a>
                  )}

                  {shopifyLink && (
                    <a
                      href={shopifyLink.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-11 px-4 rounded-full bg-transparent text-main border border-border-strong text-[13px] font-semibold whitespace-nowrap inline-flex items-center gap-2 transition-all duration-300 ease-out hover:bg-[#090D10] hover:text-white hover:border-[#090D10] motion-safe:active:scale-95 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B9EB8]"
                    >
                      <span>{shopifyLink.label}</span>
                      <ExternalArrow className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  )}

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
                        title={link.label}
                        className="h-11 w-11 shrink-0 rounded-full border border-border-strong bg-transparent text-main inline-flex items-center justify-center transition-all duration-300 ease-out hover:bg-[#090D10] hover:text-white hover:border-[#090D10] motion-safe:active:scale-95 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B9EB8]"
                      >
                        <SocialIcon className="h-4 w-4 shrink-0" />
                      </a>
                    );
                  })}
                </div>
              </div>

              {/* End Column: Story Narrative (7/12, top aligned with portrait) */}
              <div className="lg:col-span-7 flex flex-col items-start text-start">
                <h3 className="text-2xl sm:text-3xl font-bold text-main leading-tight mb-6">
                  {aboutPage.storyHeading}
                </h3>

                <div className="space-y-4 sm:space-y-6 max-w-[65ch]">
                  {aboutPage.storyParagraphs.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className={cn(
                        idx === 0
                          ? "text-lg sm:text-[20px] leading-[1.5] font-medium text-main"
                          : "text-base sm:text-[17px] leading-[1.7] text-secondary"
                      )}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </FadeIn>

      {/* 2) 4 Pillars Bento Grid */}
      <PillarsBento
        heading={aboutPage.principlesTitle}
        principles={aboutPage.principles}
        pillarsUi={aboutPage.pillarsUi}
      />

      {/* 3) Team Grid */}
      <TeamStack />
    </div>
  );
}
