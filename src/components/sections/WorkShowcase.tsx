"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { FadeIn } from "@/components/ui/FadeIn";
import { cn } from "@/lib/utils";

interface ShowcaseTab {
  id: string;
  number: string;
  titleAr: string;
  titleEn: string;
  categoryAr: string;
  categoryEn: string;
  domain: string;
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
    domain: "dentista-clinic.store",
    image: "/projects/dentista.webp",
    link: "/portfolio",
  },
  {
    id: "dashboard",
    number: "02",
    titleAr: "لوحة تحكم إدارية",
    titleEn: "Admin Dashboard",
    categoryAr: "منظومة مبيعات ومخزون مخصصة",
    categoryEn: "Sales & Inventory CMS",
    domain: "app.dalydev.internal",
    image: "/projects/mg-dashboard.webp",
    link: "/systems",
  },
  {
    id: "ecommerce",
    number: "03",
    titleAr: "متجر إلكتروني متكامل",
    titleEn: "E-Commerce Store",
    categoryAr: "متجر كود مخصص مع InstaPay و COD",
    categoryEn: "Hand-Coded Next.js Storefront",
    domain: "mg-home.online",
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
      className="w-full py-16 sm:py-24 bg-white dark:bg-black border-b border-black/[0.08] dark:border-white/[0.08] transition-colors"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Understated Section Header */}
        <FadeIn className="text-center max-w-[680px] mx-auto mb-10 sm:mb-12">
          <span className="font-mono text-xs font-semibold text-neutral-400 dark:text-neutral-500 uppercase tracking-wider block mb-2">
            {isAr ? "01 / مشاريع مختارة //" : "01 / SELECTED WORK //"}
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-main [text-wrap:balance]">
            {isAr ? "مشاريع حقيقية سريعة وفعّالة" : "Built for speed & conversion"}
          </h2>
        </FadeIn>

        {/* Minimalist Architectural Underline Tab Bar */}
        <FadeIn delay={0.06} className="mb-8">
          <div className="flex items-center justify-start sm:justify-center border-b border-black/[0.08] dark:border-white/[0.08] overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div className="flex items-center gap-6 sm:gap-10 px-2">
              {SHOWCASE_TABS.map((tab, idx) => {
                const isActive = tab.id === activeTabId;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTabId(tab.id)}
                    className={cn(
                      "relative pb-3.5 text-xs sm:text-sm font-mono transition-colors select-none cursor-pointer whitespace-nowrap shrink-0",
                      isActive
                        ? "text-black dark:text-white font-semibold"
                        : "text-neutral-500 hover:text-black dark:hover:text-white"
                    )}
                  >
                    <span className="flex items-center gap-2">
                      <span className="text-[11px] opacity-60">0{idx + 1} //</span>
                      <span>{isAr ? tab.titleAr : tab.titleEn}</span>
                    </span>

                    {/* Razor-thin 1.5px sliding indicator */}
                    {isActive && (
                      <motion.div
                        layoutId="work-showcase-tab"
                        className="absolute bottom-0 inset-x-0 h-[1.5px] bg-black dark:bg-white"
                        transition={{ type: "spring", stiffness: 450, damping: 35 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </FadeIn>

        {/* Sleek Slim Obsidian Black Studio Bezel */}
        <FadeIn delay={0.12} className="relative max-w-[1040px] mx-auto">
          <div className="w-full bg-[#09090B] p-1.5 sm:p-2 rounded-[16px] border border-black/15 dark:border-white/15 shadow-md ring-1 ring-inset ring-white/10 text-white">
            {/* Ultra-Thin Bezel Top Bar (h-9) */}
            <div className="h-9 px-3.5 bg-[#09090B] flex items-center justify-between text-xs border-b border-white/[0.06] mb-1.5">
              {/* Minimalist Indicators */}
              <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                <span className="w-2 h-2 rounded-full bg-neutral-700" />
                <span className="w-2 h-2 rounded-full bg-neutral-700" />
                <span className="w-2 h-2 rounded-full bg-neutral-700" />
                <span className="ms-2 font-mono text-[10px] text-neutral-500 uppercase tracking-widest hidden sm:inline">
                  [ LIVE ]
                </span>
              </div>

              {/* Domain Pill */}
              <div className="flex items-center gap-1.5 px-3 py-0.5 rounded-md bg-neutral-900 border border-white/10">
                <span className="w-1.5 h-1.5 rounded-full bg-white/70 animate-pulse" />
                <span dir="ltr" className="font-mono text-[11px] text-neutral-400">
                  {currentTab.domain}
                </span>
              </div>

              {/* Right Action Link */}
              <Link
                href={isAr ? currentTab.link : `/en${currentTab.link}`}
                className="font-mono text-[11px] text-neutral-400 hover:text-white transition-colors flex items-center gap-1 shrink-0"
              >
                <span className="hidden sm:inline">{isAr ? "تفاصيل المشروع" : "View Case Study"}</span>
                <Arrow className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Viewport: GPU-Accelerated Framer Motion Crossfade */}
            <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full rounded-[12px] overflow-hidden bg-neutral-950">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTab.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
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
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
