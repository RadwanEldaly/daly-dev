"use client";

import { useState } from "react";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { FadeIn } from "@/components/ui/FadeIn";
import { HorizontalCollection } from "@/components/ui/HorizontalCollection";
import { ScrollImageReveal } from "@/components/motion/ScrollImageReveal";
import { Button } from "@/components/ui/Button";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { CaseStudyItem } from "@/content/site";
import { cn } from "@/lib/utils";

export function PortfolioView() {
  const { content, locale } = useLanguage();
  const { portfolioPage } = content;
  const isAr = locale === "ar";
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filterTabs = [
    { id: "all", label: portfolioPage.filterAll },
    { id: "ecommerce", label: portfolioPage.filterEcommerce },
    { id: "shopify", label: portfolioPage.filterShopify },
    { id: "apps", label: portfolioPage.filterApps },
  ];

  const filteredItems = portfolioPage.items.filter((item) => {
    if (activeCategory === "all") return true;
    return item.category === activeCategory;
  });

  return (
    <div className="py-6 bg-bg transition-colors">
      {/* Category Filter Tabs (Horizontal scrollable strip on mobile, wrapped on sm+) */}
      <FadeIn className="mb-10 sm:mb-14">
        <div className="flex sm:flex-wrap items-center justify-start gap-2 -mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto sm:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {filterTabs.map((tab) => {
            const isSelected = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveCategory(tab.id)}
                className={cn(
                  "min-h-11 px-4 py-2.5 rounded-[var(--radius-button)] text-sm font-semibold transition-all select-none cursor-pointer whitespace-nowrap shrink-0",
                  isSelected
                    ? "bg-neutral-950 text-white font-bold"
                    : "bg-surface border border-border text-secondary hover:text-main hover:border-border-strong"
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </FadeIn>

      {/* Case Studies: Horizontal snap strip on mobile < 768px; Vertical showcase stack >= 768px */}
      <HorizontalCollection
        key={activeCategory}
        label={portfolioPage.title}
        breakpoint="md"
        desktopLayout="stack"
        itemWidth="wide"
        className="md:space-y-12 lg:space-y-16"
      >
        {filteredItems.map((project: CaseStudyItem, index: number) => {
          const problemText = project.caseStudy?.problem || project.challenge;
          const solutionText = project.caseStudy?.solution || project.solution;

          return (
            <div key={project.slug} className="card-classic bg-surface overflow-hidden group">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                  {/* Visual Media Column (Browser Viewport) */}
                  <div className="lg:col-span-7 bg-surface-2 p-4 sm:p-6 lg:p-8 flex flex-col justify-center border-b lg:border-b-0 lg:border-e border-border">
                    {/* Browser Chrome Header */}
                    <div className="flex items-center justify-between pb-3 mb-3 border-b border-border text-xs">
                      <span
                        className="truncate max-w-[260px] sm:max-w-[340px] text-xs text-secondary tabular-nums"
                        dir={project.url ? "ltr" : isAr ? "rtl" : "ltr"}
                      >
                        {project.url || project.clientType}
                      </span>

                      <span className="text-xs text-muted">{project.category}</span>
                    </div>

                    {/* Viewport Screenshot */}
                    <ScrollImageReveal className="relative aspect-[16/10] w-full rounded-lg overflow-hidden bg-surface border border-border">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 700px"
                        className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.01]"
                        priority={index < 2}
                      />
                    </ScrollImageReveal>
                  </div>

                  {/* Content Column */}
                  <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
                    <div className="space-y-4">
                      {/* Eyebrow */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm font-medium text-secondary">
                          {project.clientType}
                        </span>

                        {project.url && (
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs text-brand hover:underline font-semibold"
                          >
                            <span>{portfolioPage.visitLiveLabel}</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>

                      {/* Title & Description */}
                      <div>
                        <h2 className="text-xl sm:text-2xl font-bold text-main font-latin mb-2">
                          {project.title}
                        </h2>
                        <p className="text-sm text-secondary leading-relaxed">
                          {project.description}
                        </p>
                      </div>

                      {/* Problem & Solution */}
                      {(problemText || solutionText) && (
                        <div className="space-y-3 pt-2">
                          {problemText && (
                            <div className="p-3.5 rounded-lg bg-surface-2 border border-border text-sm">
                              <span className="font-bold text-main block mb-1">
                                {isAr ? "التحدي:" : "Challenge:"}
                              </span>
                              <p className="text-secondary leading-relaxed">
                                {problemText}
                              </p>
                            </div>
                          )}

                          {solutionText && (
                            <div className="p-3.5 rounded-lg bg-surface-2 border border-border text-sm">
                              <span className="font-bold text-main block mb-1">
                                {isAr ? "الحل الهندسي:" : "Engineering Solution:"}
                              </span>
                              <p className="text-secondary leading-relaxed">
                                {solutionText}
                              </p>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Tech Stack */}
                      <p className="text-xs text-muted font-latin pt-2">
                        {project.tags.join(" / ")}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
          );
        })}
      </HorizontalCollection>

      {/* Single contextual WhatsApp CTA for Portfolio section */}
      <div className="mt-12 flex justify-center">
        <Button
          variant="whatsapp"
          size="md"
          href={buildWhatsAppUrl(
            isAr
              ? "السلام عليكم، تصفحت معرض أعمال Daly Dev وأود مناقشة مشروع مشابه لنشاطي."
              : "Hello, I viewed the Daly Dev portfolio and would like to discuss a similar project."
          )}
          whatsAppSource="portfolio_card"
        >
          {isAr ? "ناقش مشروعاً مشابهاً لنشاطك" : "Discuss a Similar Project"}
        </Button>
      </div>
    </div>
  );
}
