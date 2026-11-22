"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpLeft, ArrowUpRight, ArrowLeft, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { landingCopy } from "@/content/landing";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { FadeIn } from "@/components/ui/FadeIn";
import { RevealText } from "@/components/motion/RevealText";
import { renderBidiText } from "@/lib/format-bidi";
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

export function Hero() {
  const { locale, content } = useLanguage();
  const copy = landingCopy[locale].hero;
  const isAr = locale === "ar";
  const Arrow = isAr ? ArrowUpLeft : ArrowUpRight;
  const DirectionArrow = isAr ? ArrowLeft : ArrowRight;
  const whatsAppUrl = buildWhatsAppUrl(content.hero.primaryCtaMessage);
  const contactHref = isAr ? "/contact" : "/en/contact";

  const [activeTabId, setActiveTabId] = useState<string>("dentista");
  const currentTab = SHOWCASE_TABS.find((t) => t.id === activeTabId) || SHOWCASE_TABS[0];

  return (
    <section
      id="hero"
      className="relative w-full pt-24 sm:pt-28 pb-12 sm:pb-16 overflow-hidden bg-white dark:bg-black transition-colors"
    >
      {/* Background Video: Light Mode multiply/invert trick & Dark Mode screen blend (zero muddy gray) */}
      <div className="pointer-events-none absolute inset-0 w-full h-full overflow-hidden -z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="w-full h-full object-cover object-center invert contrast-125 brightness-105 opacity-[0.22] mix-blend-multiply dark:invert-0 dark:contrast-100 dark:brightness-100 dark:opacity-75 dark:mix-blend-screen pointer-events-none"
          style={{ transform: "translateZ(0)", willChange: "transform" }}
        >
          <source src="/hero/beam.mp4" type="video/mp4" />
        </video>

        {/* Seamless Edge Fade Masks */}
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white via-white/50 to-transparent dark:from-black dark:via-black/50 dark:to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-white via-white/50 to-transparent dark:from-black dark:via-black/50 dark:to-transparent" />
      </div>

      {/* Architectural Hairline Rails with Corner Crosshairs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 inset-x-4 sm:inset-x-8 max-w-[1200px] mx-auto border-x border-black/[0.06] dark:border-white/[0.07] z-10"
      >
        <span className="absolute -top-1.5 -start-1 font-mono text-[10px] text-black/30 dark:text-white/30 select-none">+</span>
        <span className="absolute -top-1.5 -end-1 font-mono text-[10px] text-black/30 dark:text-white/30 select-none">+</span>
        <span className="absolute -bottom-1.5 -start-1 font-mono text-[10px] text-black/30 dark:text-white/30 select-none">+</span>
        <span className="absolute -bottom-1.5 -end-1 font-mono text-[10px] text-black/30 dark:text-white/30 select-none">+</span>
      </div>

      <div className="max-w-[1200px] w-full mx-auto px-4 sm:px-6 relative z-20 flex flex-col items-center text-center">
        {/* =========================================================
            1. HEADLINE & INTRO
           ========================================================= */}
        <div className="max-w-[820px] mx-auto flex flex-col items-center">
          <RevealText
            as="h1"
            immediate
            text={copy.heading}
            highlight={copy.highlight}
            className="text-[clamp(2.25rem,4.8vw,4rem)] font-semibold leading-[1.1] sm:leading-[1.15] mb-4 [text-wrap:balance]"
          />

          <FadeIn delay={0.06} immediate>
            <p className="text-base sm:text-lg text-secondary leading-relaxed max-w-[56ch] mx-auto mb-7">
              {renderBidiText(copy.sub)}
            </p>
          </FadeIn>

          {/* =========================================================
              2. REWORKED HERO CTA HIERARCHY (Agency Authority + Local Conversion)
             ========================================================= */}
          <FadeIn delay={0.12} immediate>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto mb-8">
              {/* Primary CTA: Solid razor-sharp monochrome dominant button */}
              <Link
                href={contactHref}
                className="h-11 sm:h-12 px-6 rounded-md bg-[#0A0A0A] text-white dark:bg-white dark:text-black font-semibold text-sm inline-flex items-center justify-center gap-2 transition-all duration-200 hover:bg-neutral-800 dark:hover:bg-neutral-200 w-full sm:w-auto group cursor-pointer"
              >
                <span>{isAr ? "ابدأ مشروعك" : "Start a project"}</span>
                <DirectionArrow className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
              </Link>

              {/* Secondary CTA: Crisp 1px bordered button with monochrome WhatsApp icon (Zero green) */}
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-11 sm:h-12 px-6 rounded-md border border-black/20 dark:border-white/20 text-main bg-white/40 dark:bg-black/40 backdrop-blur-xs font-semibold text-sm inline-flex items-center justify-center gap-2.5 transition-all duration-200 hover:bg-black/[0.04] dark:hover:bg-white/[0.08] hover:border-black/30 dark:hover:border-white/30 w-full sm:w-auto cursor-pointer"
              >
                <WhatsAppIcon className="w-4 h-4 text-current shrink-0" />
                <span>{isAr ? "تواصل عبر واتساب" : "Chat on WhatsApp"}</span>
              </a>
            </div>
          </FadeIn>

          {/* Strict Monochrome Trust Strip */}
          <FadeIn delay={0.16} immediate>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-xs sm:text-sm text-secondary font-medium mb-10 sm:mb-12">
              {copy.proof.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2.5">
                  <span className="font-mono text-[11px] text-neutral-400 dark:text-neutral-500 font-semibold" dir="ltr">
                    0{idx + 1}
                  </span>
                  <span>{renderBidiText(item)}</span>
                  {idx < copy.proof.length - 1 && (
                    <span className="hidden sm:inline-block h-3.5 w-px bg-black/10 dark:bg-white/10 ms-2.5" />
                  )}
                </div>
              ))}
            </div>
          </FadeIn>
        </div>

        {/* =========================================================
            3. UPGRADE WORK SHOWCASE: SLIM BLACK BEZEL + 3 TABS (ABOVE THE FOLD)
           ========================================================= */}
        <div className="w-full max-w-[1040px] mx-auto">
          {/* 3 Interactive Project Tabs Directly Above Bezel */}
          <FadeIn delay={0.2} immediate className="mb-4">
            <div className="inline-flex items-center justify-center gap-1 sm:gap-2 p-1 rounded-xl bg-neutral-100 dark:bg-neutral-900 border border-black/[0.06] dark:border-white/[0.08] max-w-full overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {SHOWCASE_TABS.map((tab, idx) => {
                const isActive = tab.id === activeTabId;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTabId(tab.id)}
                    className={cn(
                      "relative px-3 sm:px-4 py-1.5 rounded-lg text-xs font-mono font-medium transition-colors select-none cursor-pointer whitespace-nowrap shrink-0",
                      isActive
                        ? "text-black dark:text-white font-semibold"
                        : "text-muted hover:text-main"
                    )}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="hero-showcase-tab"
                        className="absolute inset-0 bg-white dark:bg-neutral-800 rounded-lg shadow-xs"
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1.5">
                      <span className="text-[10px] opacity-60 font-mono">0{idx + 1} //</span>
                      <span>{isAr ? tab.titleAr : tab.titleEn}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </FadeIn>

          {/* Sleek Slim Obsidian Black Studio Bezel */}
          <FadeIn delay={0.24} immediate className="relative">
            <div className="w-full bg-[#09090B] p-1.5 sm:p-2 rounded-[16px] border border-black/15 dark:border-white/15 shadow-[0_24px_80px_-16px_rgba(0,0,0,0.35)] ring-1 ring-inset ring-white/10 text-white">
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
                      priority
                      sizes="(min-width: 1024px) 1040px, 100vw"
                      className="object-cover object-top"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
