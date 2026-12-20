"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { useLanguage } from "@/context/LanguageContext";
import { TechStrip } from "@/components/sections/TechStrip";
import { ArrowCircle } from "@/components/ui/ArrowCircle";

export function Hero() {
  const { locale } = useLanguage();
  const isAr = locale === "ar";
  const pathname = usePathname();
  const rootRef = useRef<HTMLElement>(null);
  const shopifyWordRef = useRef<HTMLSpanElement>(null);
  const shopifyLogoRef = useRef<HTMLSpanElement>(null);
  const [isNavigating, setIsNavigating] = useState(false);

  useEffect(() => {
    setIsNavigating(false);
  }, [pathname]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const context = gsap.context(() => {
      gsap.fromTo(
        "[data-home-hero-enter]",
        { autoAlpha: 0, y: 12 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.72,
          stagger: 0.07,
          ease: "power3.out",
          clearProps: "transform",
        }
      );

      const word = shopifyWordRef.current;
      const logo = shopifyLogoRef.current;
      if (!word || !logo) return;

      gsap.set(word, { autoAlpha: 1, scale: 1 });
      gsap.set(logo, { autoAlpha: 0, scale: 0.72 });

      gsap
        .timeline({ repeat: -1, repeatDelay: 1.1 })
        .to(word, { autoAlpha: 0, scale: 0.78, duration: 0.42, ease: "power2.inOut" }, 1.8)
        .to(logo, { autoAlpha: 1, scale: 1, duration: 0.42, ease: "power2.inOut" }, "<")
        .to({}, { duration: 1.1 })
        .to(logo, { autoAlpha: 0, scale: 0.78, duration: 0.42, ease: "power2.inOut" })
        .to(word, { autoAlpha: 1, scale: 1, duration: 0.42, ease: "power2.inOut" }, "<");
    }, root);

    return () => context.revert();
  }, []);

  return (
    <section
      id="hero"
      data-home-snap
      ref={rootRef}
      dir={isAr ? "rtl" : "ltr"}
      aria-labelledby="home-hero-title"
      className="homepage-hero section-dark relative isolate flex min-h-svh w-full flex-col overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <Image
          src="/brand/hero-showcase.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/40" />
      </div>

      <svg aria-hidden="true" className="pointer-events-none absolute h-0 w-0 overflow-hidden">
        <filter id="hero-curtain-wave" x="-8%" y="-8%" width="116%" height="116%">
          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.035" numOctaves="2" seed="7">
            <animate attributeName="baseFrequency" values="0.012 0.035;0.016 0.028;0.012 0.035" dur="16s" repeatCount="indefinite" />
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" scale="10" />
        </filter>
      </svg>
      <div aria-hidden="true" className="hero-curtain-layer pointer-events-none absolute inset-0 z-[1]" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.12) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.12) 1px,transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "linear-gradient(to bottom,black,transparent 85%)",
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1550px] flex-1 flex-col justify-center px-5 pb-7 pt-24 sm:px-8 sm:pt-28 lg:px-10 lg:pt-32">
        <div className="w-full">
          <p
            data-home-hero-enter
            className="mb-4 text-[10px] font-semibold tracking-[0.13em] text-white/65 sm:mb-5 sm:text-xs"
          >
            {isAr ? "دالي ديف — تصميم وتطوير ويب" : "DALY DEV — WEB DESIGN & DEVELOPMENT"}
          </p>

          <h1
            id="home-hero-title"
            data-home-hero-enter
            className="max-w-[1180px] text-start text-[clamp(2rem,4.8vw,4.25rem)] font-medium leading-[1.18] tracking-[-0.03em]"
          >
            {isAr ? (
              <>
                <span className="block">
                  مواقع ومتاجر <ShopifySwap wordRef={shopifyWordRef} logoRef={shopifyLogoRef} />
                </span>
                <span className="block">تُبنى ببساطة واحتراف.</span>
              </>
            ) : (
              <>
                <span className="block">
                  Websites and <ShopifySwap wordRef={shopifyWordRef} logoRef={shopifyLogoRef} /> stores
                </span>
                <span className="block">built with clarity and craft.</span>
              </>
            )}
          </h1>

          <p
            data-home-hero-enter
            className="mt-4 max-w-[42rem] text-start text-sm leading-6 text-white/75 sm:mt-5 sm:text-base sm:leading-8"
          >
            {isAr
              ? "نطوّر تجارب رقمية واضحة وسريعة، من مواقع الشركات إلى متاجر Shopify والأنظمة المخصصة."
              : "We build clear, fast digital experiences — from company websites to Shopify stores and custom business systems."}
          </p>

          <div data-home-hero-enter className="mt-6 flex flex-wrap items-center gap-4 sm:mt-7 sm:gap-6">
            <Link
              href={isAr ? "/contact" : "/en/contact"}
              aria-label={isAr ? "ابدأ مشروعك" : "Start a project"}
              onClick={() => setIsNavigating(true)}
              className={`arrow-pill arrow-pill-secondary hero-cta${isNavigating ? " is-navigating" : ""}`}
            >
              <span className="hero-cta__label">
                <span className="hero-cta__label-default">
                  {isNavigating ? (isAr ? "لنبدأ" : "Go") : isAr ? "ابدأ مشروعك" : "Start a project"}
                </span>
                <span className="hero-cta__label-hover" aria-hidden="true">
                  {isAr ? "يلا نبدأ" : "Go a Project"}
                </span>
              </span>
              <ArrowCircle direction={isAr ? "rtl" : "ltr"} />
            </Link>
            <Link
              href="#projects"
              className="hero-secondary inline-flex min-h-10 items-center gap-3 text-[13px] font-semibold text-white/85 sm:min-h-11 sm:text-sm"
            >
              <span className="hero-secondary-label">{isAr ? "شوف أعمالنا" : "See our work"}</span>
              <span aria-hidden="true">{isAr ? "←" : "→"}</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1550px] items-center justify-between border-t border-white/20 px-5 py-2.5 text-[9px] font-medium tracking-[0.02em] text-white/60 sm:px-8 sm:py-3 sm:text-[11px] lg:px-10">
        <span>
          {isAr
            ? "من الفكرة إلى تجربة رقمية متكاملة"
            : "From idea to a complete digital experience"}
        </span>
        <span dir="ltr">01 / 03</span>
      </div>

      <div className="relative z-10 border-t border-white/10 bg-black/70">
        <TechStrip variant="hero" />
      </div>
    </section>
  );
}

function ShopifySwap({
  wordRef,
  logoRef,
}: {
  wordRef: React.RefObject<HTMLSpanElement | null>;
  logoRef: React.RefObject<HTMLSpanElement | null>;
}) {
  return (
    <span className="hero-shopify-swap text-hero-highlight" aria-label="Shopify">
      <span className="hero-shopify-reserve" aria-hidden="true">Shopify</span>
      <span ref={wordRef} className="hero-shopify-word" aria-hidden="true">Shopify</span>
      <span ref={logoRef} className="hero-shopify-logo" aria-hidden="true">
        <Image src="/logos/shopify.svg" alt="" width={48} height={48} />
      </span>
      <span className="sr-only">Shopify</span>
    </span>
  );
}
