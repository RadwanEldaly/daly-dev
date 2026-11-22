"use client";

import Link from "next/link";
import { Globe, ShoppingBag, ExternalLink, ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { FounderLink } from "@/content/site";
import { FounderAvatar } from "@/components/ui/FounderAvatar";
import { FadeIn } from "@/components/ui/FadeIn";
import { LinkedInIcon, GitHubIcon } from "@/components/ui/Icons";
import { useLanguage } from "@/context/LanguageContext";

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

export function Founder() {
  const { content, locale } = useLanguage();
  const { founder } = content;
  const isAr = locale === "ar";
  const aboutHref = isAr ? "/about" : "/en/about";
  const ArrowIcon = isAr ? ArrowUpLeft : ArrowUpRight;

  return (
    <section id="about" className="py-16 md:py-24 bg-bg transition-colors overflow-hidden border-b border-border">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <FadeIn>
          <div className="card-classic bg-surface p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-8 lg:gap-10">
              <FounderAvatar
                imagePath={founder.imagePath}
                name={founder.name}
              />

              <div className="flex-1 space-y-4 text-center sm:text-start">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-soft text-brand text-xs font-semibold mb-2">
                    {founder.badge}
                  </span>
                  <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-main leading-tight">
                    {founder.title}
                  </h2>
                  <div className="text-xs sm:text-sm text-secondary mt-1">
                    {founder.name} — {founder.role}
                  </div>
                </div>

                <p className="text-sm sm:text-base text-secondary leading-relaxed">
                  {founder.bio}
                </p>

                <div className="pt-4 border-t border-border flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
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
      </div>
    </section>
  );
}
