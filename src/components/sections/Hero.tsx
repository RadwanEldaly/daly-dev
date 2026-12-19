"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { useLanguage } from "@/context/LanguageContext";
import { TechStrip } from "@/components/sections/TechStrip";
import { ArrowCircle } from "@/components/ui/ArrowCircle";

export function Hero() {
  const { locale } = useLanguage();
  const isAr = locale === "ar";
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-home-hero-enter]",
        { autoAlpha: 0, y: 16 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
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

      <div className="relative z-10 mx-auto flex w-full max-w-[1550px] flex-1 flex-col justify-center px-5 pb-8 pt-28 sm:px-8 sm:pt-32 lg:px-10">
        <div className="w-full">
          <p
            data-home-hero-enter
            className="mb-5 text-[11px] font-semibold tracking-[0.14em] text-white/65 sm:text-xs"
          >
            {isAr ? "دالي ديف — تصميم وتطوير ويب" : "DALY DEV — WEB DESIGN & DEVELOPMENT"}
          </p>

          <h1
            id="home-hero-title"
            data-home-hero-enter
            className="max-w-[1400px] text-start text-[clamp(2.4rem,6.2vw,5.5rem)] font-semibold leading-[1.22] tracking-[-0.035em]"
          >
            {isAr ? (
              <>
                <span className="block">مواقع ومتاجر</span>
                <span className="block">تُبنى ببساطة واحتراف.</span>
              </>
            ) : (
              <>
                <span className="block">
                  Websites and <span className="text-hero-highlight">Shopify</span> stores
                </span>
                <span className="block">built with clarity and craft.</span>
              </>
            )}
          </h1>

          <p
            data-home-hero-enter
            className="mt-5 max-w-[42rem] text-start text-[14px] leading-7 text-white/75 sm:text-[16px] sm:leading-8"
          >
            {isAr
              ? "نطوّر تجارب رقمية واضحة وسريعة، من مواقع الشركات إلى متاجر Shopify والأنظمة المخصصة."
              : "We build clear, fast digital experiences — from company websites to Shopify stores and custom business systems."}
          </p>

          <div data-home-hero-enter className="mt-7 flex flex-wrap items-center gap-6">
            <Link
              href={isAr ? "/contact" : "/en/contact"}
              className="arrow-pill arrow-pill-secondary arrow-pill-large hero-cta rounded-full px-3 text-sm font-semibold text-white"
            >
              <span>{isAr ? "ابدأ مشروعك" : "Start a project"}</span>
              <ArrowCircle direction={isAr ? "rtl" : "ltr"} />
            </Link>
            <Link
              href={isAr ? "/portfolio" : "/en/portfolio"}
              className="hero-secondary inline-flex min-h-11 items-center gap-3 text-sm font-semibold text-white/85"
            >
              <span className="hero-secondary-label">{isAr ? "شوف أعمالنا" : "See our work"}</span>
              <span aria-hidden="true">{isAr ? "←" : "→"}</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1550px] items-center justify-between border-t border-white/20 px-5 py-3 text-[10px] font-medium tracking-[0.04em] text-white/60 sm:px-8 sm:text-[11px] lg:px-10">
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
