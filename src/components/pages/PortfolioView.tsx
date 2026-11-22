"use client";

import { useState } from "react";
import Image from "next/image";
import { ExternalLink, Lock, CheckCircle2 } from "lucide-react";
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
    <div className="py-12 sm:py-16 md:py-20 bg-bg transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
                  "px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all select-none",
                  isSelected
                    ? "bg-gradient-to-r from-[#5B86FF] to-[#2F5BFF] text-white font-bold shadow-md shadow-[#2F5BFF]/25 border border-[#5B86FF]"
                    : "bg-surface border border-subtle text-secondary hover:text-main hover:border-brand-border"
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
            const results = project.caseStudy?.results;

            return (
              <FadeIn key={project.slug} delay={0.05 * (index + 1)}>
                <div
                  className="rounded-2xl border border-subtle bg-surface/80 overflow-hidden card-glass group transition-all duration-300 shadow-xl"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                    {/* Visual Media Column (Studio Browser Viewport) */}
                    <div className="lg:col-span-7 bg-surface-2 text-main p-4 sm:p-6 lg:p-8 flex flex-col justify-center border-b lg:border-b-0 lg:border-e border-subtle">
                      {/* Browser Chrome Header */}
                      <div className="flex items-center justify-between pb-3 mb-3 border-b border-subtle text-xs">
                        {/* Traffic light dots */}
                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                          <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                          <span className="w-2.5 h-2.5 rounded-full bg-[#19E3C8]" />
                        </div>

                        {/* SSL URL Bar */}
                        <div className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-surface border border-subtle text-[11px] sm:text-xs text-secondary font-latin">
                          <Lock className="w-3 h-3 text-[#19E3C8] shrink-0" />
                          <span className="truncate max-w-[200px] sm:max-w-[260px]">
                            https://{project.domain}
                          </span>
                        </div>

                        {/* Live Category Indicator */}
                        <span
                          className="w-2 h-2 rounded-full shrink-0 bg-[#19E3C8] animate-pulse"
                        />
                      </div>

                      {/* Viewport Screenshot Screen */}
                      <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-surface border border-subtle shadow-lg">
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 700px"
                          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                          priority={index < 2}
                        />

                        {/* Ambient Project Hue Overlay on Bottom */}
                        <div
                          className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/80 to-transparent pointer-events-none"
                        />
                      </div>
                    </div>

                    {/* Content & Case Study Details Column */}
                    <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
                      <div className="space-y-4">
                        {/* Eyebrow & Badges */}
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-semibold bg-brand-soft text-brand border border-brand-border">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#19E3C8]" />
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

                        {/* Case Study: Problem & Solution */}
                        <div className="space-y-3 pt-2 text-xs sm:text-sm">
                          {problemText && (
                            <div className="p-3.5 rounded-xl bg-surface-2 border border-subtle">
                              <span className="font-semibold text-main block mb-1">
                                {isAr ? "المشكلة / التحدي:" : "Problem / Challenge:"}
                              </span>
                              <span className="text-secondary leading-relaxed">
                                {problemText}
                              </span>
                            </div>
                          )}

                          {solutionText && (
                            <div className="p-3.5 rounded-xl bg-surface-2 border border-subtle">
                              <span className="font-semibold text-main block mb-1">
                                {isAr ? "ما تم بناؤه / الحل الهندسي:" : "What We Built / Solution:"}
                              </span>
                              <span className="text-secondary leading-relaxed">
                                {solutionText}
                              </span>
                            </div>
                          )}
                        </div>

                        {/* Case Study: Results (Render only if real results exist; no faked metrics) */}
                        {results && results.length > 0 && (
                          <div className="pt-2">
                            <span className="text-[11px] font-semibold uppercase tracking-wider text-muted font-mono block mb-2">
                              {isAr ? "النتائج المحققة:" : "Verified Results:"}
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                              {results.map((r: { label: string; value: string }, idx: number) => (
                                <span
                                  key={idx}
                                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-surface-2 border border-subtle text-xs text-main font-medium"
                                >
                                  <CheckCircle2 className="w-3.5 h-3.5 text-brand shrink-0" />
                                  <span className="font-bold text-brand">{r.value}</span>
                                  <span>{r.label}</span>
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Tech Stack Chips */}
                        <div className="pt-1">
                          <div className="flex flex-wrap gap-1.5">
                            {project.tags.map((tag) => (
                              <span
                                key={tag}
                                className="px-2 py-0.5 rounded-md bg-surface-2 border border-subtle text-[11px] font-mono text-secondary"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Bottom Action: Inquire Similar Project */}
                      <div className="pt-6 mt-6 border-t border-subtle">
                        <a
                          href={projectWhatsAppUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full btn-whatsapp justify-center"
                        >
                          <WhatsAppIcon className="w-4 h-4 fill-current shrink-0 text-white" />
                          <span>
                            {isAr
                              ? `اطلب مشروعاً مثل ${project.title}`
                              : `Build a project like ${project.title}`}
                          </span>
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
    </div>
  );
}
