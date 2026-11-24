"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { landingCopy } from "@/content/landing";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { FadeIn } from "@/components/ui/FadeIn";
import { RevealText } from "@/components/motion/RevealText";
import { renderBidiText } from "@/lib/format-bidi";

export function Hero() {
  const { locale, content } = useLanguage();
  const { resolvedTheme } = useTheme();
  const copy = landingCopy[locale].hero;
  const isAr = locale === "ar";
  const DirectionArrow = isAr ? ArrowLeft : ArrowRight;
  const whatsAppUrl = buildWhatsAppUrl(content.hero.primaryCtaMessage);
  const contactHref = isAr ? "/contact" : "/en/contact";

  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [canPlayVideo, setCanPlayVideo] = useState(false);

  // DALY-013: Video mounted ONLY when dark mode, desktop (>=768px), not reduced motion, and not data saver
  useEffect(() => {
    if (typeof window === "undefined") return;

    const checkVideoSuitability = () => {
      const isDark = resolvedTheme === "dark";
      const isDesktop = window.matchMedia("(min-width: 768px)").matches;
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const isSaveData = Boolean(
        "connection" in navigator &&
        (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
      );

      return isDark && isDesktop && !prefersReducedMotion && !isSaveData;
    };

    setCanPlayVideo(checkVideoSuitability());

    const mqWidth = window.matchMedia("(min-width: 768px)");
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const handleChange = () => {
      setCanPlayVideo(checkVideoSuitability());
    };

    mqWidth.addEventListener?.("change", handleChange);
    mqMotion.addEventListener?.("change", handleChange);

    return () => {
      mqWidth.removeEventListener?.("change", handleChange);
      mqMotion.removeEventListener?.("change", handleChange);
    };
  }, [resolvedTheme]);

  // Performance: Autoplay and pause video when scrolled out of viewport
  useEffect(() => {
    if (!canPlayVideo) return;
    const videoEl = videoRef.current;
    if (videoEl) {
      videoEl.defaultMuted = true;
      videoEl.muted = true;
      videoEl.play().catch(() => {});
    }

    const heroEl = heroRef.current;
    if (!heroEl || !videoEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          videoEl.play().catch(() => {});
        } else {
          videoEl.pause();
        }
      },
      { threshold: 0.02 }
    );

    observer.observe(heroEl);
    return () => observer.disconnect();
  }, [canPlayVideo]);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative w-full min-h-[68svh] sm:min-h-[80svh] flex flex-col justify-center py-16 sm:py-24 overflow-hidden bg-white dark:bg-black transition-colors"
    >
      {/* 
        Hero Background Layers:
        1. Light Mode: Pure CSS architectural radial sheen, zero video decoding overhead.
        2. Mobile Dark Mode (<768px): Lightweight CSS ambient glow, zero video decoding.
        3. Desktop Dark Mode (>=768px): Clean beam.mp4 with opacity-70 against pitch black, 0 filter/mix-blend overhead.
      */}
      <div
        className="pointer-events-none absolute inset-0 w-full h-full overflow-hidden [contain:strict] -z-0"
        aria-hidden="true"
      >
        {/* Light Mode: Zero-cost pure CSS gradient */}
        <div className="absolute inset-0 dark:hidden bg-[radial-gradient(ellipse_80%_60%_at_50%_-15%,rgba(0,0,0,0.05),transparent_70%)]" />

        {/* Ambient Dark Mode Glow Backdrop */}
        <div className="absolute inset-0 hidden dark:block bg-[radial-gradient(ellipse_75%_55%_at_50%_-10%,rgba(255,255,255,0.10),transparent_70%)]" />

        {/* Video: Conditional desktop dark mode only */}
        {canPlayVideo ? (
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            poster="/hero/beam-poster.webp"
            className="w-full h-full object-cover object-center pointer-events-none opacity-70"
            style={{
              contain: "strict",
              transform: "translate3d(0, 0, 0)",
              backfaceVisibility: "hidden",
              willChange: "transform",
            }}
          >
            <source src="/hero/beam.mp4" type="video/mp4" />
          </video>
        ) : (
          <div
            className="w-full h-full bg-cover bg-center opacity-40 dark:opacity-60 hidden dark:block"
            style={{ backgroundImage: "url('/hero/beam-poster.webp')" }}
          />
        )}

        {/* Seamless Edge Fade Masks */}
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white via-white/50 to-transparent dark:from-black dark:via-black/50 dark:to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-white via-white/50 to-transparent dark:from-black dark:via-black/50 dark:to-transparent" />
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

      {/* Hero Content Stage */}
      <div className="max-w-[1200px] w-full mx-auto px-4 sm:px-6 relative z-20 flex flex-col items-center text-center">
        <div className="max-w-[780px] mx-auto flex flex-col items-center">
          {/* Refined Headline Scale (Balanced, Architectural, Not Bloated) */}
          <RevealText
            as="h1"
            immediate
            text={copy.heading}
            highlight={copy.highlight}
            className="text-[36px] sm:text-[48px] lg:text-[56px] font-semibold leading-[1.08] tracking-[-0.03em] max-w-[20ch] mb-4 [text-wrap:balance]"
          />

          {/* Calm, Crisp Subtitle */}
          <FadeIn delay={0.06} immediate>
            <p className="text-[15px] sm:text-[17px] text-neutral-600 dark:text-neutral-400 max-w-[52ch] leading-relaxed font-normal mx-auto mb-8">
              {renderBidiText(copy.sub)}
            </p>
          </FadeIn>

          {/* Elevated, De-Cluttered CTA Actions */}
          <FadeIn delay={0.12} immediate>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto mb-8 sm:mb-12">
              {/* Primary CTA: Standard 12px radius, md/lg scale */}
              <Link
                href={contactHref}
                className="h-11 sm:h-12 px-6 rounded-xl bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 hover:bg-neutral-800 dark:hover:bg-neutral-200 text-sm font-semibold inline-flex items-center justify-center gap-2 transition-all duration-200 group cursor-pointer shadow-xs w-full sm:w-auto active:translate-y-[1px]"
              >
                <span>{isAr ? "ابدأ مشروعك" : "Start a project"}</span>
                <DirectionArrow className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
              </Link>

              {/* Secondary Action: Standard 12px radius */}
              <WhatsAppLink
                href={whatsAppUrl}
                source="hero"
                className="h-11 sm:h-12 px-5 rounded-xl text-sm font-semibold text-neutral-700 dark:text-neutral-300 hover:text-black dark:hover:text-white hover:bg-black/[0.04] dark:hover:bg-white/[0.06] border border-border transition-colors inline-flex items-center justify-center gap-2 cursor-pointer w-full sm:w-auto active:translate-y-[1px]"
              >
                <WhatsAppIcon className="w-4 h-4 text-current shrink-0" />
                <span>{isAr ? "تواصل عبر واتساب" : "Chat on WhatsApp"}</span>
              </WhatsAppLink>
            </div>
          </FadeIn>

          {/* Minimalist Quiet Proof Line */}
          <FadeIn delay={0.16} immediate>
            <div className="flex flex-wrap items-center justify-center gap-x-4 sm:gap-x-5 gap-y-2 text-xs sm:text-[13px] text-neutral-600 dark:text-neutral-400 font-medium">
              {copy.proof.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <span>{renderBidiText(item)}</span>
                  {idx < copy.proof.length - 1 && (
                    <span className="text-neutral-300 dark:text-neutral-600 select-none">·</span>
                  )}
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
