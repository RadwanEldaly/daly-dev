"use client";

import { useState } from "react";
import Image from "next/image";
import { ExternalLink, Lock } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { FadeIn } from "@/components/ui/FadeIn";
import { WhatsAppIcon } from "@/components/ui/Icons";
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
      {/* Category Filter Tabs */}
      <FadeIn className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-10 sm:mb-14">
        {filterTabs.map((tab) => {
          const isSelected = activeCategory === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveCategory(tab.id)}
              className={cn(
                "px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all select-none cursor-pointer",
                isSelected
                  ? "bg-brand text-white shadow-xs"
                  : "bg-surface border border-border text-secondary hover:text-main hover:border-border-strong"
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </FadeIn>

      {/* Case Studies Gallery Grid */}
      <div className="space-y-12 sm:space-y-16">
        {filteredItems.map((project: CaseStudyItem, index: number) => {
          const projectWhatsAppUrl = buildWhatsAppUrl(
            isAr
              ? `السلام عليكم، شفت مشروع ${project.title} في معرض أعمال Daly Dev وحابب أنفذ مشروع مشابه.`
              : `Hello, I saw the ${project.title} project in your portfolio and would like to build something similar.`
          );

          const problemText = project.caseStudy?.problem || project.challenge;
          const solutionText = project.caseStudy?.solution || project.solution;

          return (
            <FadeIn key={project.slug} delay={0.05 * (index + 1)}>
              <div className="card-classic bg-surface overflow-hidden group">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                  {/* Visual Media Column (Browser Viewport) */}
                  <div className="lg:col-span-7 bg-surface-2 p-4 sm:p-6 lg:p-8 flex flex-col justify-center border-b lg:border-b-0 lg:border-e border-border">
                    {/* Browser Chrome Header */}
                    <div className="flex items-center justify-between pb-3 mb-3 border-b border-border text-xs">
                      {/* Traffic light dots */}
                      <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                        <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                      </div>

                      {/* SSL URL Bar */}
                      <div className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-surface border border-border text-[11px] sm:text-xs text-secondary font-mono">
                        <Lock className="w-3 h-3 text-whatsapp shrink-0" />
                        <span className="truncate max-w-[200px] sm:max-w-[260px]">
                          https://{project.domain}
                        </span>
                      </div>

                      {/* Live Category Indicator */}
                      <span className="w-2 h-2 rounded-full shrink-0 bg-whatsapp" />
                    </div>

                    {/* Viewport Screenshot */}
                    <div className="relative aspect-[16/10] w-full rounded-lg overflow-hidden bg-surface border border-border shadow-xs">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 700px"
                        className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.01]"
                        priority={index < 2}
                      />
                    </div>
                  </div>

                  {/* Content Column */}
                  <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
                    <div className="space-y-4">
                      {/* Eyebrow & Badges */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-semibold bg-brand-soft text-brand border border-brand/20">
                          <span className="w-1.5 h-1.5 rounded-full bg-brand" />
                          <span>{project.clientType}</span>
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
                            <div className="p-3 rounded-lg bg-surface-2 border border-border text-xs sm:text-sm">
                              <span className="font-bold text-main block mb-1">
                                {isAr ? "التحدي:" : "Challenge:"}
                              </span>
                              <p className="text-secondary leading-relaxed">
                                {problemText}
                              </p>
                            </div>
                          )}

                          {solutionText && (
                            <div className="p-3 rounded-lg bg-surface-2 border border-border text-xs sm:text-sm">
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

                      {/* Tech Chips */}
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 rounded-md bg-surface-2 border border-border text-xs font-medium text-secondary font-latin"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* WhatsApp CTA Action */}
                    <div className="pt-6 mt-6 border-t border-border">
                      <a
                        href={projectWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-whatsapp w-full !h-10 !text-xs"
                      >
                        <WhatsAppIcon className="w-4 h-4 fill-current shrink-0 text-white" />
                        <span>{isAr ? "طلب مشروع مماثل" : "Request a Similar Project"}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          );
        })}
      </div>
    </div>
  );
}
