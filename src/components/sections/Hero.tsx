"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, TrendingUp } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { landingCopy } from "@/content/landing";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { FadeIn } from "@/components/ui/FadeIn";
import { RevealText } from "@/components/motion/RevealText";
import { renderBidiText } from "@/lib/format-bidi";
import { cn } from "@/lib/utils";

function HeroVisualStack({ isAr }: { isAr: boolean }) {
  const [wonStep, setWonStep] = useState(0);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const id = window.setInterval(() => {
      setWonStep((s) => (s + 1) % 3);
    }, 3000);
    return () => window.clearInterval(id);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (typeof window === "undefined") return;
    if (window.innerWidth < 1024) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 16;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 16;
    setParallax({
      x: Math.max(-8, Math.min(8, nx)),
      y: Math.max(-8, Math.min(8, ny)),
    });
  };

  const handleMouseLeave = () => setParallax({ x: 0, y: 0 });

  const pipelineRows = [
    { label: isAr ? "عميل جديد" : "Lead", active: wonStep === 0 },
    { label: isAr ? "تفاوض" : "Deal", active: wonStep === 1 },
    { label: isAr ? "صفقة مكتملة" : "Won", active: wonStep === 2 },
  ];

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-hidden="true"
      className="relative w-full max-w-[460px] mx-auto lg:ms-auto select-none"
      style={{
        transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)`,
        transition: "transform 250ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
    >
      {/* Top Sample Data Counter Chip (Desktop) */}
      <div className="hidden lg:flex items-center justify-between mb-3 px-1">
        <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-500" dir="ltr">
          SAMPLE DATA
        </span>
        <span className="font-mono text-[10px] text-neutral-400 flex items-center gap-1.5" dir="ltr">
          <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-pulse" />
          LIVE PIPELINE
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3.5">
        {/* Card 1: Google Ads Mini Chart (visible on desktop & mobile) */}
        <div className="hero-float-1 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-md p-4 sm:p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-white/80" />
              <span className="text-xs font-semibold text-white">
                {isAr ? "حملات إعلانات جوجل" : "Google Ads"}
              </span>
            </div>
            <span className="font-mono text-[10px] text-neutral-400" dir="ltr">
              Search · PMax
            </span>
          </div>
          <svg viewBox="0 0 220 44" className="w-full h-11 overflow-visible">
            <path
              d="M 4,38 Q 42,32 76,28 T 142,16 T 216,4"
              fill="none"
              stroke="rgba(255,255,255,0.9)"
              strokeWidth="2"
              strokeLinecap="round"
              className="hero-chart-line"
            />
            <circle cx="216" cy="4" r="3" fill="#22C55E" />
          </svg>
        </div>

        {/* Card 2: Lead -> Deal -> Won Pipeline (Desktop) */}
        <div className="hidden lg:block hero-float-2 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-md p-4 sm:p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-white">
              {isAr ? "نظام المبيعات (CRM)" : "Sales Pipeline"}
            </span>
            <span className="font-mono text-[10px] text-neutral-400" dir="ltr">
              Lead → Deal → Won
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 font-mono text-[11px]">
            {pipelineRows.map((stage, i) => (
              <div
                key={i}
                className={cn(
                  "px-2.5 py-2 rounded-xl border text-center transition-all duration-300",
                  stage.active && i === 2
                    ? "bg-[#15803D] border-[#22C55E]/40 text-white font-semibold"
                    : stage.active
                      ? "bg-white/15 border-white/30 text-white font-semibold"
                      : "bg-white/[0.02] border-white/10 text-neutral-400"
                )}
              >
                {stage.label}
              </div>
            ))}
          </div>
        </div>

        {/* Card 3: InstaPay + COD Checkout Card (visible on desktop & mobile) */}
        <div className="hero-float-3 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-md p-4 sm:p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400 block" dir="ltr">
                InstaPay · COD
              </span>
              <span className="text-xs font-semibold text-white">
                {isAr ? "تأكيد الدفع والطلبات" : "Instant Checkout"}
              </span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white text-black text-[11px] font-mono font-semibold" dir="ltr">
              <Check className="w-3 h-3 stroke-[3] text-[#15803D]" />
              <span>@dalydev.ipn</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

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

  useEffect(() => {
    if (typeof window === "undefined") return;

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
    if (videoEl) {
      videoEl.defaultMuted = true;
      videoEl.muted = true;
      videoEl.play().catch(() => {});
    }

    const heroEl = heroRef.current;
    if (!heroEl || !videoEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            videoEl.play().catch(() => {});
          } else {
            videoEl.pause();
          }
        });
      },
      { threshold: 0.05 }
    );

    observer.observe(heroEl);
    return () => observer.disconnect();
  }, [canPlayVideo]);

  const stats = isAr
    ? [
        { val: "3–7 أيام", label: "التسليم" },
        { val: "99+", label: "أداء Lighthouse" },
        { val: "100%", label: "كود مخصص" },
      ]
    : [
        { val: "3–7 Days", label: "Delivery" },
        { val: "99+", label: "Performance score" },
        { val: "100%", label: "Hand-coded" },
      ];

  return (
    <section
      id="hero"
      ref={heroRef}
      className="section-dark relative w-full min-h-[calc(100svh-64px)] flex flex-col justify-center py-10 sm:py-16 lg:py-20 overflow-hidden border-b border-border"
    >
      {/* Background Video / Poster */}
      <div
        className="pointer-events-none absolute inset-0 w-full h-full overflow-hidden [contain:strict] -z-0"
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_-10%,rgba(255,255,255,0.10),transparent_70%)]" />

        {canPlayVideo ? (
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            poster="/hero/beam-poster.webp"
            className="w-full h-full object-cover object-center pointer-events-none opacity-65"
            style={{
              contain: "strict",
              transform: "translate3d(0, 0, 0)",
              backfaceVisibility: "hidden",
            }}
          >
            <source src="/hero/beam.mp4" type="video/mp4" />
          </video>
        ) : (
          <div
            className="w-full h-full bg-cover bg-center opacity-50"
            style={{ backgroundImage: "url('/hero/beam-poster.webp')" }}
          />
        )}

        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black via-black/50 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black via-black/50 to-transparent" />
      </div>

      {/* Architectural Hairline Rails with Corner Crosshairs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 inset-x-4 sm:inset-x-8 max-w-[1200px] mx-auto border-x border-white/[0.07] z-10"
      >
        <span className="absolute -top-1.5 -start-1 font-mono text-[10px] text-white/30 select-none">+</span>
        <span className="absolute -top-1.5 -end-1 font-mono text-[10px] text-white/30 select-none">+</span>
        <span className="absolute -bottom-1.5 -start-1 font-mono text-[10px] text-white/30 select-none">+</span>
        <span className="absolute -bottom-1.5 -end-1 font-mono text-[10px] text-white/30 select-none">+</span>
      </div>

      {/* 2-Column Hero Grid (>=1024px) */}
      <div className="max-w-[1200px] w-full mx-auto px-4 sm:px-6 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Start Column: Copy & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-start">
            {/* Active Accepting Projects Badge */}
            <FadeIn delay={0} immediate>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-white/15 bg-white/[0.04] text-xs font-medium text-neutral-200 mb-5">
                <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" />
                <span>{copy.badge}</span>
              </div>
            </FadeIn>

            {/* H1 (LCP) */}
            <RevealText
              as="h1"
              immediate
              text={copy.heading}
              highlight={copy.highlight}
              className="text-[clamp(34px,5vw,64px)] font-semibold leading-[1.12] max-w-[18ch] mb-4 [text-wrap:balance]"
            />

            {/* Balanced Subtitle */}
            <FadeIn delay={0.05} immediate>
              <p className="text-[15px] sm:text-[17px] text-secondary max-w-[52ch] leading-relaxed font-normal mb-7 [text-wrap:pretty]">
                {renderBidiText(copy.sub)}
              </p>
            </FadeIn>

            {/* Primary & Secondary CTAs (48px mobile full-width) */}
            <FadeIn delay={0.1} immediate className="w-full sm:w-auto">
              <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 w-full sm:w-auto mb-7">
                <Link
                  href={contactHref}
                  className="btn-primary !h-12 !px-6 w-full sm:w-auto text-sm font-semibold group"
                >
                  <span>{copy.cta}</span>
                  <DirectionArrow className="w-4 h-4 shrink-0" />
                </Link>

                <WhatsAppLink
                  href={whatsAppUrl}
                  source="hero"
                  className="btn-secondary !h-12 !px-5 w-full sm:w-auto text-sm font-semibold"
                >
                  <WhatsAppIcon className="w-4 h-4 text-current shrink-0" />
                  <span>{copy.secondary}</span>
                </WhatsAppLink>
              </div>
            </FadeIn>

            {/* Mono Stats separated by hairlines */}
            <FadeIn delay={0.14} immediate className="w-full max-w-md mb-4">
              <div className="grid grid-cols-3 divide-x rtl:divide-x-reverse divide-white/10 border-y border-white/10 py-3 font-mono">
                {stats.map((st, idx) => (
                  <div key={idx} className="px-2 sm:px-3 text-center lg:text-start">
                    <span className="block text-sm sm:text-base font-bold text-white tabular-nums" dir="ltr">
                      {st.val}
                    </span>
                    <span className="block text-[11px] text-neutral-400 mt-0.5">
                      {st.label}
                    </span>
                  </div>
                ))}
              </div>
            </FadeIn>

            {/* Quiet Proof Chips */}
            <FadeIn delay={0.18} immediate>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 px-4 sm:px-0 text-xs text-neutral-300 font-medium">
                {copy.proof.map((item, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-full border border-white/10 bg-white/[0.03]"
                  >
                    {renderBidiText(item)}
                  </span>
                ))}
              </div>
            </FadeIn>
          </div>

          {/* End Column: Live Glassmorphic Visual Stack */}
          <div className="lg:col-span-5 w-full">
            <HeroVisualStack isAr={isAr} />
          </div>
        </div>
      </div>
    </section>
  );
}
