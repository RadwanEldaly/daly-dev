"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { FadeIn } from "@/components/ui/FadeIn";
import { CardReveal, EASE_OUT_EXPO } from "@/components/motion/Reveal";
import { ScrollImageReveal } from "@/components/motion/ScrollImageReveal";
import { cn } from "@/lib/utils";

interface ShowcaseTab {
  id: string;
  number: string;
  titleAr: string;
  titleEn: string;
  categoryAr: string;
  categoryEn: string;
  verifiedUrl?: string;
  image: string;
  link: string;
}

const SHOWCASE_TABS: ShowcaseTab[] = [
  {
    id: "dentista",
    number: "01",
    titleAr: "متجر Dentista",
    titleEn: "Dentista Store",
    categoryAr: "متجر مستلزمات طبية",
    categoryEn: "Dental Supplies Storefront",
    image: "/projects/dentista.webp",
    link: "/portfolio",
  },
  {
    id: "dashboard",
    number: "02",
    titleAr: "لوحة تحكم العمليات",
    titleEn: "Operations Dashboard",
    categoryAr: "نظام متابعة الطلبات والعمليات",
    categoryEn: "Service Dispatch & Operations System",
    image: "/projects/mg-dashboard.webp",
    link: "/systems",
  },
  {
    id: "ecommerce",
    number: "03",
    titleAr: "موقع MG Home",
    titleEn: "MG Home Website",
    categoryAr: "موقع خدمات وتهيئة محركات البحث",
    categoryEn: "Next.js Service Website",
    verifiedUrl: "https://www.mg-home.online",
    image: "/projects/mg-home.webp",
    link: "/portfolio",
  },
];

export function WorkShowcase() {
  const { locale } = useLanguage();
  const isAr = locale === "ar";
  const Arrow = isAr ? ArrowUpLeft : ArrowUpRight;

  const [activeTabId, setActiveTabId] = useState<string>("dentista");
  const currentTab = SHOWCASE_TABS.find((t) => t.id === activeTabId) || SHOWCASE_TABS[0];

  return (
    <section
      id="showcase"
      className="w-full section-pad bg-bg text-main transition-colors"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <FadeIn className="text-center max-w-[680px] mx-auto mb-10 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-main [text-wrap:balance]">
            {isAr ? "مشاريع حقيقية سريعة وفعّالة" : "Built for speed & conversion"}
          </h2>
        </FadeIn>

        {/* Minimalist Architectural Underline Tab Bar */}
        <FadeIn delay={0.06} className="mb-8">
          <div className="flex items-center justify-start sm:justify-center border-b border-border overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div className="flex items-center gap-6 sm:gap-10 px-2">
              {SHOWCASE_TABS.map((tab) => {
                const isActive = tab.id === activeTabId;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTabId(tab.id)}
                    className={cn(
                      "relative min-h-11 inline-flex items-center pb-2 text-sm font-medium transition-colors select-none cursor-pointer whitespace-nowrap shrink-0",
                      isActive
                        ? "text-main font-semibold"
                        : "text-muted hover:text-main"
                    )}
                  >
                    <span>{isAr ? tab.titleAr : tab.titleEn}</span>

                    {/* Razor-thin 1.5px sliding indicator */}
                    {isActive && (
                      <motion.div
                        layoutId="work-showcase-tab"
                        className="absolute bottom-0 inset-x-0 h-[1.5px] bg-text-main"
                        transition={{ type: "spring", stiffness: 450, damping: 35 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </FadeIn>

        {/* Slim Browser Frame */}
        <CardReveal delay={0.08} className="relative max-w-[1040px] mx-auto">
          <div className="w-full bg-[#09090B] p-1.5 sm:p-2 rounded-[16px] border border-white/15 text-white">
            {/* Bezel Top Bar */}
            <div className="h-9 px-3.5 bg-[#09090B] flex items-center justify-between text-xs border-b border-white/[0.06] mb-1.5">
              <span
                dir={currentTab.verifiedUrl ? "ltr" : isAr ? "rtl" : "ltr"}
                className="tabular-nums text-[12px] text-neutral-300 truncate"
              >
                {currentTab.verifiedUrl || (isAr ? currentTab.categoryAr : currentTab.categoryEn)}
              </span>

              <Link
                href={isAr ? currentTab.link : `/en${currentTab.link}`}
                className="text-xs text-neutral-300 hover:text-white transition-colors inline-flex items-center gap-1 min-h-11 px-1 shrink-0"
              >
                <span className="hidden sm:inline">{isAr ? "شاهد الأعمال" : "View Projects"}</span>
                <Arrow className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Viewport: GPU-Accelerated Framer Motion Crossfade + Scroll Reveal */}
            <ScrollImageReveal className="relative aspect-[16/10] sm:aspect-[16/9] w-full rounded-[12px] overflow-hidden bg-neutral-950">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTab.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                  className="relative w-full h-full"
                >
                  <Image
                    src={currentTab.image}
                    alt={isAr ? currentTab.titleAr : currentTab.titleEn}
                    fill
                    loading="lazy"
                    decoding="async"
                    sizes="(min-width: 1024px) 1040px, 100vw"
                    className="object-cover object-top"
                  />
                </motion.div>
              </AnimatePresence>
            </ScrollImageReveal>
          </div>
        </CardReveal>
      </div>
    </section>
  );
}
