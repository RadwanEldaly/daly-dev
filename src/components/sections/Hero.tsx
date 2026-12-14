"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const words = { ar: ["موقعًا", "متجرًا", "نظامًا", "تطبيقًا"], en: ["website", "store", "system", "app"] };

export function Hero() {
  const { locale } = useLanguage();
  const isAr = locale === "ar";
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const list = words[isAr ? "ar" : "en"];
  useEffect(() => {
    if (reduceMotion) return;
    const id = window.setInterval(() => setIndex((v) => (v + 1) % list.length), 3000);
    return () => window.clearInterval(id);
  }, [list.length, reduceMotion]);
  const Arrow = isAr ? ArrowLeft : ArrowRight;

  const rotatingWord = (
    <span className="daly-hero-word-slot" aria-live="polite">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={list[index]}
          initial={reduceMotion ? false : { y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={reduceMotion ? { opacity: 0 } : { y: "-100%", opacity: 0 }}
          transition={{ duration: 0.42, ease: [0.76, 0, 0.24, 1] }}
          className="absolute inset-0 text-[var(--accent)]"
        >{list[index]}</motion.span>
      </AnimatePresence>
    </span>
  );

  return (
    <section id="hero" dir={isAr ? "rtl" : "ltr"} className="daly-hero relative isolate flex min-h-[100svh] flex-col justify-between overflow-hidden">
      <div className="daly-hero-grid pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
      <div className="daly-hero-orb pointer-events-none absolute -z-10" aria-hidden="true" />
      <div className="relative z-10 mx-auto flex w-full max-w-[1100px] flex-1 flex-col items-center justify-center px-5 pb-24 pt-28 text-center sm:px-8">
        <motion.p initial={reduceMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65 }} className="mb-6 inline-flex items-center gap-3 text-xs font-medium tracking-[.12em] text-white/65 sm:text-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] shadow-[0_0_12px_var(--accent)]" />
          {isAr ? "ويب، متاجر وأنظمة في فريق واحد" : "Web, stores and systems — one team"}
        </motion.p>
        <h1 className="mx-auto mb-6 max-w-[950px] text-[clamp(2.6rem,7vw,6rem)] font-medium leading-[1.18] tracking-normal text-[var(--hero-text)] [text-wrap:balance]">
          {isAr ? <><span className="block">نبني لك</span><span className="block">{rotatingWord} يشتغل لصالحك.</span></> : <><span>We build you a</span><span className="block">{rotatingWord} that works for you.</span></>}
        </h1>
        <motion.p initial={reduceMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65, delay: .12 }} className="mb-9 max-w-[520px] text-[15px] leading-[1.9] text-[var(--hero-muted)] sm:text-base">
          {isAr ? "مواقع ومتاجر مبنية بالكود، وإعلانات، ولوحة تحكم. كل ده في مكان واحد." : "Custom-coded websites and stores, advertising, and a control panel — all in one place."}
        </motion.p>
        <motion.div initial={reduceMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65, delay: .2 }} className="flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row">
          <Link href={isAr ? "/contact" : "/en/contact"} className="daly-hero-primary group">
            <span>{isAr ? "ابدأ مشروعك" : "Start a project"}</span><span className="daly-hero-arrow"><Arrow className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" /></span>
          </Link>
          <Link href={isAr ? "/portfolio" : "/en/portfolio"} className="daly-hero-secondary group">
            <span>{isAr ? "شوف أعمالنا" : "See our work"}</span><span className="daly-hero-secondary-arrow"><Arrow className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" /></span>
          </Link>
        </motion.div>
      </div>
      <div className="relative z-10 mx-auto grid w-full max-w-[1000px] grid-cols-1 gap-5 border-t border-white/[.09] px-6 py-6 text-center sm:grid-cols-3 sm:gap-8 sm:px-10 sm:py-7">
        <div className="daly-hero-stat"><span className="daly-hero-stat-value">3–7<span /></span><span className="daly-hero-stat-label">{isAr ? "أيام تسليم حسب نطاق المشروع" : "Days, based on project scope"}</span></div>
        <div className="daly-hero-stat"><span className="daly-hero-stat-value">1<span /></span><span className="daly-hero-stat-label">{isAr ? "سنة دومين مجاني" : "Year of free domain"}</span></div>
        <div className="daly-hero-stat"><span className="daly-hero-stat-value text-[clamp(1.4rem,3vw,2rem)]">COD + InstaPay<span /></span><span className="daly-hero-stat-label">{isAr ? "طرق دفع متاحة" : "Available payment methods"}</span></div>
      </div>
    </section>
  );
}
