"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { useLanguage } from "@/context/LanguageContext";
import { HeroProductScene } from "@/components/ui/HeroProductScene";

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
        { autoAlpha: 0, y: 18 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.8,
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
      className="relative isolate flex min-h-[100svh] w-full flex-col overflow-hidden bg-[#000000] px-4 pb-4 pt-[88px] text-white sm:px-6 sm:pb-5 sm:pt-28 lg:px-10"
    >
      {/* Grid + soft top light — matches original dark product-shot hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.1) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.1) 1px,transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "linear-gradient(to bottom,black,transparent 90%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[50%] bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,255,255,0.07),transparent_60%)]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1480px] flex-1 items-center gap-2 lg:grid-cols-12 lg:gap-4">
        {/* Copy — right side in Arabic screenshot */}
        <div className="order-1 flex flex-col items-start text-start lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:py-6">
          <p
            data-home-hero-enter
            className="mb-3 inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.08em] text-white/55 sm:mb-4 sm:text-xs"
          >
            <span className="h-px w-6 bg-white/45" aria-hidden="true" />
            {isAr ? "دالي ديف — تصميم وتطوير ويب" : "DALY DEV — WEB DESIGN & DEVELOPMENT"}
          </p>

          <h1
            id="home-hero-title"
            data-home-hero-enter
            className="max-w-[11ch] text-start text-[clamp(2.4rem,5.2vw,5.1rem)] font-bold leading-[1.15] tracking-[-0.03em] sm:leading-[1.12]"
          >
            {isAr ? (
              <>
                <span className="block">مواقع ومتاجر</span>
                <span className="block">تُبنى ببساطة واحتراف.</span>
              </>
            ) : (
              <>
                <span className="block">Websites & stores</span>
                <span className="block">built with clarity.</span>
              </>
            )}
          </h1>

          <p
            data-home-hero-enter
            className="mt-4 max-w-[36rem] text-start text-[13px] leading-7 text-white/60 sm:mt-5 sm:text-[15px] sm:leading-8"
          >
            {isAr
              ? "نطوّر تجارب رقمية واضحة وسريعة، من مواقع الشركات إلى متاجر Shopify والأنظمة المخصصة."
              : "We build clear, fast digital experiences — from company websites to Shopify stores and custom business systems."}
          </p>

          <div data-home-hero-enter className="mt-6 flex w-full flex-wrap items-center gap-3 sm:mt-7">
            <Link
              href={isAr ? "/contact" : "/en/contact"}
              className="inline-flex min-h-11 items-center gap-2.5 rounded-full bg-white px-5 text-sm font-bold text-black transition-transform duration-200 hover:-translate-y-0.5"
            >
              <span>{isAr ? "ابدأ مشروعك" : "Start a project"}</span>
              <span aria-hidden="true">{isAr ? "←" : "↗"}</span>
            </Link>
            <Link
              href={isAr ? "/portfolio" : "/en/portfolio"}
              className="inline-flex min-h-11 items-center gap-2.5 rounded-full border border-white/25 px-5 text-sm font-semibold text-white transition-colors hover:border-white/55 hover:bg-white/[0.04]"
            >
              <span>{isAr ? "شوف أعمالنا" : "Explore our work"}</span>
              <span aria-hidden="true">{isAr ? "←" : "↗"}</span>
            </Link>
          </div>
        </div>

        {/* Product scene — laptop + phone + floating cards */}
        <div
          data-home-hero-enter
          className="order-2 -mx-2 min-w-0 lg:col-span-8 lg:col-start-1 lg:row-start-1 lg:mx-0 lg:mt-8"
        >
          <HeroProductScene isAr={isAr} />
        </div>
      </div>

      <div className="relative z-10 mx-auto mt-2 flex w-full max-w-[1480px] items-center justify-between border-t border-white/10 pt-3 text-[10px] font-medium tracking-[0.08em] text-white/40 sm:mt-3 sm:pt-3.5 sm:text-[11px]">
        <span dir="ltr">01 / 03</span>
        <span>
          {isAr
            ? "من الفكرة إلى تجربة رقمية متكاملة"
            : "From an idea to a complete digital experience"}
        </span>
      </div>
    </section>
  );
}
