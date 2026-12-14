"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { useLanguage } from "@/context/LanguageContext";
import { landingCopy } from "@/content/landing";
import { formatDeliveryWindow, getPackageDeliveryBounds } from "@/content/pricing";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { FadeIn } from "@/components/ui/FadeIn";
import { RevealText } from "@/components/motion/RevealText";
import { TechStrip } from "@/components/sections/TechStrip";
import { renderBidiText } from "@/lib/format-bidi";

export function Hero() {
  const { locale, content } = useLanguage();
  const copy = landingCopy[locale].hero;
  const isAr = locale === "ar";
  const DirectionArrow = isAr ? ArrowLeft : ArrowRight;
  const whatsAppUrl = buildWhatsAppUrl(content.hero.primaryCtaMessage);
  const contactHref = isAr ? "/contact" : "/en/contact";

  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [canPlayVideo, setCanPlayVideo] = useState(false);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.82, 1], [1, 1, 0.18]);
  const heroY = useTransform(scrollYProgress, [0, 1], [0, -42]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.975]);

  useEffect(() => {
    const checkVideoSuitability = () => {
      const isDesktop = window.matchMedia("(min-width: 768px)").matches;
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const isSaveData = Boolean(
        "connection" in navigator &&
          (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
      );
      return isDesktop && !prefersReducedMotion && !isSaveData;
    };

    setCanPlayVideo(checkVideoSuitability());
    const mqWidth = window.matchMedia("(min-width: 768px)");
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = () => setCanPlayVideo(checkVideoSuitability());
    mqWidth.addEventListener?.("change", handleChange);
    mqMotion.addEventListener?.("change", handleChange);
    return () => {
      mqWidth.removeEventListener?.("change", handleChange);
      mqMotion.removeEventListener?.("change", handleChange);
    };
  }, []);

  useEffect(() => {
    if (!canPlayVideo) return;
    const videoEl = videoRef.current;
    const heroEl = heroRef.current;
    if (!videoEl || !heroEl) return;

    videoEl.defaultMuted = true;
    videoEl.muted = true;
    videoEl.play().catch(() => {});
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) videoEl.play().catch(() => {});
        else videoEl.pause();
      }),
      { threshold: 0.05 }
    );
    observer.observe(heroEl);
    return () => observer.disconnect();
  }, [canPlayVideo]);

  const deliveryText = formatDeliveryWindow(locale, getPackageDeliveryBounds());
  const proofItems = isAr
    ? ["تسليم حسب نطاق المشروع (" + deliveryText + ")", "دومين .online مجاني للسنة الأولى", "COD و InstaPay"]
    : ["Delivery by project scope (" + deliveryText + ")", "Free .online domain for year one", "COD & InstaPay"];

  return (
    <section id="hero" ref={heroRef} className="section-dark relative isolate flex min-h-[calc(100svh-64px)] w-full flex-col justify-between overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        {canPlayVideo ? (
          <video ref={videoRef} autoPlay loop muted playsInline preload="metadata" poster="/hero/beam-poster.webp" className="h-full w-full object-cover object-center opacity-35">
            <source src="/hero/beam.mp4" type="video/mp4" />
          </video>
        ) : (
          <div className="h-full w-full bg-cover bg-center opacity-30" style={{ backgroundImage: "url('/hero/beam-poster.webp')" }} />
        )}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(91,158,184,0.16),transparent_58%),linear-gradient(180deg,rgba(5,10,14,0.30),#090D10_94%)]" />
        <div className="absolute inset-y-0 left-0 w-px bg-white/[0.08]" />
        <div className="absolute inset-y-0 right-0 w-px bg-white/[0.08]" />
      </div>

      <motion.div style={{ opacity: heroOpacity, y: heroY, scale: heroScale }} className="relative z-10 flex flex-1 items-center">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center px-5 pb-14 pt-20 text-center sm:px-8 sm:pb-20 sm:pt-24 lg:pb-24 lg:pt-28">
          <FadeIn immediate className="mb-7">
            <span className="inline-flex min-h-8 items-center gap-2 rounded-full border border-[#7EBAD1]/25 bg-[#18232B]/65 px-4 py-1.5 text-xs font-medium text-[#C4D5DF] backdrop-blur-sm sm:text-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#7EBAD1] shadow-[0_0_12px_rgba(126,186,209,0.8)]" />
              {copy.badge}
            </span>
          </FadeIn>

          <RevealText as="h1" immediate text={copy.heading} highlight={copy.highlight} className="mx-auto mb-6 max-w-[18ch] text-[clamp(2.35rem,6.3vw,5.25rem)] font-semibold leading-[1.2] tracking-[-0.035em] [text-wrap:balance] sm:leading-[1.16] [&_span]:text-white" />

          <FadeIn delay={0.06} immediate>
            <p className="mx-auto mb-9 max-w-[650px] text-[15px] font-normal leading-[1.9] text-[#C4D5DF]/80 sm:text-lg sm:leading-[1.85]">
              {renderBidiText(copy.sub)}
            </p>
          </FadeIn>

          <FadeIn delay={0.1} immediate className="w-full sm:w-auto">
            <div className="mb-9 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row sm:gap-4">
              <Link href={contactHref} className="btn-primary !h-12 !w-full !px-6 text-sm font-semibold group sm:!w-auto">
                <span>{copy.cta}</span><DirectionArrow className="h-4 w-4 shrink-0" />
              </Link>
              <WhatsAppLink href={whatsAppUrl} source="hero" className="btn-secondary !h-12 !w-full !px-5 text-sm font-semibold sm:!w-auto">
                <WhatsAppIcon className="h-4 w-4 shrink-0 text-current" /><span>{copy.secondary}</span>
              </WhatsAppLink>
            </div>
          </FadeIn>

          <FadeIn delay={0.14} immediate>
            <ul className="flex max-w-[850px] flex-wrap items-center justify-center gap-x-5 gap-y-3 text-xs leading-relaxed text-[#C4D5DF]/75 sm:gap-x-8 sm:text-sm">
              {proofItems.map((item) => <li key={item} className="inline-flex items-center gap-2"><span className="h-1 w-1 rounded-full bg-[#7EBAD1]" aria-hidden="true" />{renderBidiText(item)}</li>)}
            </ul>
          </FadeIn>

          <FadeIn delay={0.2} immediate>
            <div className="mt-14 hidden items-center gap-3 text-[10px] uppercase tracking-[0.24em] text-white/35 sm:flex">
              <span className="h-px w-8 bg-[#5B9EB8]/60" />
              <span>{isAr ? "حلول رقمية مصممة للنمو" : "Digital experiences built to grow"}</span>
              <span className="h-px w-8 bg-[#5B9EB8]/60" />
            </div>
          </FadeIn>
        </div>
      </motion.div>

      <div className="relative z-10 border-t border-white/[0.08]"><TechStrip variant="hero" /></div>
    </section>
  );
}
