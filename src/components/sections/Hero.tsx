"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowDownLeft, ArrowDownRight, ArrowLeft, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { landingCopy } from "@/content/landing";

export function Hero() {
  const { locale } = useLanguage();
  const copy = landingCopy[locale].hero;
  const isAr = locale === "ar";
  const reducedMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const [activeWord, setActiveWord] = useState(0);
  const [introReady, setIntroReady] = useState(false);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.82, 1], [1, 1, 0.12]);
  const heroY = useTransform(scrollYProgress, [0, 1], [0, -36]);

  useEffect(() => {
    try {
      const key = "daly-dev-hero-intro-seen";
      if (window.sessionStorage.getItem(key)) return;
      setIntroReady(true);
      window.sessionStorage.setItem(key, "1");
    } catch {
      setIntroReady(true);
    }
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveWord((current) => (current + 1) % copy.rotatingWords.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [copy.rotatingWords.length, reducedMotion]);

  const longestWord = copy.rotatingWords.reduce(
    (longest, word) => (word.length > longest.length ? word : longest),
    ""
  );
  const ContactArrow = isAr ? ArrowLeft : ArrowRight;
  const WorkArrow = isAr ? ArrowDownLeft : ArrowDownRight;
  const contactHref = isAr ? "/contact" : "/en/contact";
  const workHref = isAr ? "/portfolio" : "/en/portfolio";

  return (
    <section
      id="hero"
      ref={heroRef}
      className="section-dark relative isolate flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-[#090D10] px-5 pb-16 pt-28 text-center sm:px-8 sm:pt-32"
    >
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div
          className="absolute inset-0 opacity-[0.22]"
          style={{
            backgroundImage: "radial-gradient(rgba(196,213,223,0.34) 0.7px, transparent 0.7px)",
            backgroundSize: "24px 24px",
            maskImage: "radial-gradient(ellipse at center, black 12%, transparent 78%)",
            WebkitMaskImage: "radial-gradient(ellipse at center, black 12%, transparent 78%)",
          }}
        />
        <div className="absolute left-1/2 top-[36%] h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#5B9EB8]/[0.055] blur-3xl" />
        <div className="absolute bottom-[16%] left-[14%] h-2 w-2 rounded-full bg-[#7EBAD1]/35 blur-[1px]" />
      </div>

      <motion.div
        style={reducedMotion ? undefined : { opacity: heroOpacity, y: heroY }}
        className={`mx-auto flex w-full max-w-[1120px] flex-col items-center ${introReady && !reducedMotion ? "daly-hero-intro" : ""}`}
      >
        <p className="mb-8 inline-flex items-center gap-2 text-xs font-medium tracking-[0.01em] text-[#C4D5DF]/75 sm:text-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-[#7EBAD1]" aria-hidden="true" />
          {copy.badge}
        </p>

        <h1
          dir={isAr ? "rtl" : "ltr"}
          className="mb-7 max-w-[1000px] text-[clamp(2.6rem,7vw,6rem)] font-medium leading-[1.22] text-white [text-wrap:balance] sm:leading-[1.14]"
        >
          <span>{isAr ? "نبني لك" : "We build you a"}</span>{" "}
          <span className="inline-grid align-baseline text-[#7EBAD1]">
            <span className="invisible col-start-1 row-start-1 whitespace-nowrap" aria-hidden="true">
              {longestWord}
            </span>
            <span className="col-start-1 row-start-1 overflow-hidden">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={copy.rotatingWords[activeWord]}
                  initial={reducedMotion ? false : { y: "110%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  exit={reducedMotion ? undefined : { y: "-110%", opacity: 0 }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block whitespace-nowrap"
                >
                  {copy.rotatingWords[activeWord]}
                </motion.span>
              </AnimatePresence>
            </span>
          </span>
          <span className="mt-1 block">{isAr ? "يشتغل لصالحك." : "that works for you."}</span>
        </h1>

        <p className="mb-10 max-w-[620px] text-[15px] font-normal leading-[1.9] text-[#C4D5DF]/70 sm:text-lg">
          {copy.sub}
        </p>

        <div className="mb-16 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4">
          <Link
            href={contactHref}
            className="group inline-flex h-12 w-full items-center justify-center gap-3 rounded-full bg-[#F5F7F8] px-6 text-sm font-semibold text-[#090D10] transition-colors hover:bg-white sm:w-auto"
          >
            <span>{copy.cta}</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#090D10] text-white transition-transform group-hover:translate-x-0.5">
              <ContactArrow className="h-3.5 w-3.5" />
            </span>
          </Link>
          <Link
            href={workHref}
            className="group inline-flex h-12 w-full items-center justify-center gap-3 rounded-full border border-white/20 px-6 text-sm font-medium text-white/85 transition-colors hover:border-white/45 hover:text-white sm:w-auto"
          >
            <span>{isAr ? "شوف أعمالنا" : "See our work"}</span>
            <WorkArrow className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
          </Link>
        </div>

        <ul className="grid w-full max-w-[850px] grid-cols-1 divide-y divide-white/10 border-t border-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:divide-white/10">
          {copy.stats.map((stat) => (
            <li key={stat.label} className="flex flex-col items-center gap-1 px-4 py-5 sm:py-2">
              <span className="text-base font-medium tracking-tight text-white sm:text-lg" dir="auto">
                {stat.value}
              </span>
              <span className="text-xs text-[#C4D5DF]/55 sm:text-[13px]">{stat.label}</span>
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}
