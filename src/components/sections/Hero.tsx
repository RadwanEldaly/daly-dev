"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { useLanguage } from "@/context/LanguageContext";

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
      className="relative isolate flex min-h-[100svh] w-full flex-col overflow-hidden bg-[#000000] text-white"
    >
      {/* Photoreal product scene — same asset as the approved sandbox design */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <Image
          src="/brand/hero-showcase.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-90"
        />
        {/* Readability scrims */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/40" />
      </div>

      {/* Soft grid overlay */}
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

      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-center px-5 pb-8 pt-28 sm:px-8 sm:pt-32 lg:px-10">
        <div className="max-w-[640px]">
          <p
            data-home-hero-enter
            className="mb-4 text-[11px] font-semibold tracking-[0.14em] text-white/55 sm:text-xs"
          >
            {isAr ? "دالي ديف — تصميم وتطوير ويب" : "DALY DEV — WEB DESIGN & DEVELOPMENT"}
          </p>

          <h1
            id="home-hero-title"
            data-home-hero-enter
            className="text-start text-[clamp(2.35rem,5.4vw,4.75rem)] font-bold leading-[1.12] tracking-[-0.03em]"
          >
            {isAr ? (
              <>
                <span className="block">مواقع ومتاجر</span>
                <span className="block">تُبنى ببساطة واحتراف.</span>
              </>
            ) : (
              <>
                <span className="block">Websites and stores</span>
                <span className="block">built with clarity and craft.</span>
              </>
            )}
          </h1>

          <p
            data-home-hero-enter
            className="mt-5 max-w-[34rem] text-start text-[14px] leading-7 text-white/65 sm:text-[15px] sm:leading-8"
          >
            {isAr
              ? "نطوّر تجارب رقمية واضحة وسريعة، من مواقع الشركات إلى متاجر Shopify والأنظمة المخصصة."
              : "We build clear, fast digital experiences — from company websites to Shopify stores and custom business systems."}
          </p>

          <div data-home-hero-enter className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href={isAr ? "/contact" : "/en/contact"}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-bold text-black transition-transform duration-200 hover:-translate-y-0.5"
            >
              <span>{isAr ? "ابدأ مشروعك" : "Start a project"}</span>
              <span aria-hidden="true">{isAr ? "←" : "↗"}</span>
            </Link>
            <Link
              href={isAr ? "/portfolio" : "/en/portfolio"}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/30 px-5 text-sm font-semibold text-white transition-colors hover:border-white/60 hover:bg-white/[0.05]"
            >
              <span>{isAr ? "شوف أعمالنا" : "See our work"}</span>
              <span aria-hidden="true">{isAr ? "←" : "→"}</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] items-center justify-between border-t border-white/10 px-5 py-3 text-[10px] font-medium tracking-[0.08em] text-white/40 sm:px-8 sm:text-[11px] lg:px-10">
        <span>
          {isAr
            ? "من الفكرة إلى تجربة رقمية متكاملة"
            : "From idea to a complete digital experience"}
        </span>
        <span dir="ltr">01 / 03</span>
      </div>
    </section>
  );
}
