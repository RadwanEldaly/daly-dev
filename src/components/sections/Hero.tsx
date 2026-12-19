"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { landingCopy } from "@/content/landing";
import { ArrowCircle } from "@/components/ui/ArrowCircle";

export function Hero() {
  const { locale } = useLanguage();
  const copy = landingCopy[locale].hero;
  const isArabic = locale === "ar";

  return (
    <section
      id="hero"
      className="home-hero relative isolate flex min-h-[100svh] w-full flex-col overflow-hidden px-5 pb-7 pt-28 text-center sm:px-8 sm:pb-9 sm:pt-32"
      aria-labelledby="home-hero-title"
    >
      <div className="home-hero__grid pointer-events-none absolute inset-0" aria-hidden="true" />

      <svg
        className="home-hero__geometry pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="home-geometry-line" x1="180" y1="120" x2="1270" y2="790" gradientUnits="userSpaceOnUse">
            <stop stopColor="#7EBAD1" stopOpacity="0.02" />
            <stop offset="0.48" stopColor="#7EBAD1" stopOpacity="0.72" />
            <stop offset="1" stopColor="#C4D5DF" stopOpacity="0.08" />
          </linearGradient>
          <radialGradient id="home-geometry-node">
            <stop stopColor="#C4D5DF" stopOpacity="0.72" />
            <stop offset="1" stopColor="#7EBAD1" stopOpacity="0" />
          </radialGradient>
        </defs>

        <g className="home-geometry-organic" stroke="url(#home-geometry-line)" strokeWidth="1.15">
          <path className="home-geometry-trace home-geometry-trace--one" pathLength="1000" d="M-150 680C60 570 90 300 300 265C474 235 498 525 680 515C864 505 894 160 1090 174C1252 186 1292 430 1580 270" />
          <path className="home-geometry-trace home-geometry-trace--two" pathLength="1000" d="M-170 765C85 700 188 475 340 438C520 394 580 678 760 670C958 662 1010 345 1164 352C1322 358 1385 552 1580 470" />
          <path className="home-geometry-trace home-geometry-trace--three" pathLength="1000" d="M-90 230C105 330 184 118 365 130C550 142 556 350 730 362C905 374 1025 90 1195 116C1348 140 1400 265 1540 225" />
        </g>

        <g className="home-geometry-parametric" stroke="#7EBAD1" strokeOpacity="0.26" strokeWidth="1">
          <path d="M720 90V810" />
          <path d="M110 450H1330" />
          <path d="M350 170L1090 730" strokeOpacity="0.13" />
          <path d="M1090 170L350 730" strokeOpacity="0.13" />
          <path d="M510 450C510 334 604 240 720 240C836 240 930 334 930 450C930 566 836 660 720 660C604 660 510 566 510 450Z" strokeOpacity="0.24" />
          <path d="M430 450C430 290 560 160 720 160C880 160 1010 290 1010 450C1010 610 880 740 720 740C560 740 430 610 430 450Z" strokeOpacity="0.14" />
          <path d="M610 450C610 389 659 340 720 340C781 340 830 389 830 450C830 511 781 560 720 560C659 560 610 511 610 450Z" strokeOpacity="0.2" />
        </g>

        <g className="home-geometry-nodes">
          <circle cx="300" cy="265" r="18" fill="url(#home-geometry-node)" />
          <circle cx="300" cy="265" r="3" fill="#C4D5DF" fillOpacity="0.8" />
          <circle cx="1090" cy="174" r="16" fill="url(#home-geometry-node)" />
          <circle cx="1090" cy="174" r="2.8" fill="#7EBAD1" />
          <circle cx="760" cy="670" r="15" fill="url(#home-geometry-node)" />
          <circle cx="760" cy="670" r="2.6" fill="#C4D5DF" />
          <circle cx="365" cy="130" r="12" fill="url(#home-geometry-node)" />
          <circle cx="365" cy="130" r="2.2" fill="#7EBAD1" />
          <circle cx="1164" cy="352" r="12" fill="url(#home-geometry-node)" />
          <circle cx="1164" cy="352" r="2.2" fill="#C4D5DF" />
        </g>
      </svg>

      <div className="home-hero__content relative z-10 mx-auto flex w-full max-w-[1120px] flex-1 flex-col items-center justify-center">
        <p className="home-hero__eyebrow mb-7 inline-flex items-center gap-3 text-[10px] font-semibold uppercase sm:mb-9 sm:text-xs">
          <span className="home-hero__eyebrow-line" aria-hidden="true" />
          <span>{copy.badge}</span>
          <span className="home-hero__eyebrow-line" aria-hidden="true" />
        </p>

        <h1
          id="home-hero-title"
          className="home-hero__title max-w-[1080px] text-[clamp(2.35rem,7.2vw,6.25rem)] font-medium"
        >
          <span className="home-hero__title-line block">{copy.headingLead}</span>
          <span className="home-hero__title-line block">
            <span className="home-hero__title-accent">{copy.headingAccent}</span>
            {" "}
            {copy.headingTail}
          </span>
        </h1>

        <p className="home-hero__description mt-7 max-w-[650px] text-sm leading-8 sm:mt-9 sm:text-base sm:leading-9">
          {copy.sub}
        </p>

        <div className="mt-9 flex w-full flex-col items-center justify-center gap-3 sm:mt-11 sm:w-auto sm:flex-row sm:gap-4">
          <Link
            href={isArabic ? "/contact" : "/en/contact"}
            className="home-hero__button home-hero__button--primary w-full sm:w-auto"
          >
            <span>{copy.cta}</span>
            <ArrowCircle direction={isArabic ? "rtl" : "ltr"} />
          </Link>
          <Link
            href={isArabic ? "/portfolio" : "/en/portfolio"}
            className="home-hero__button home-hero__button--secondary w-full sm:w-auto"
          >
            <span>{copy.secondary}</span>
            <ArrowCircle direction={isArabic ? "rtl" : "ltr"} variant="outlined" />
          </Link>
        </div>
      </div>

      <div className="home-hero__footer relative z-10 mx-auto flex w-full max-w-[1240px] items-center justify-between gap-4">
        <span className="home-hero__footer-label">
          {isArabic ? "تصميم وتطوير تجارب رقمية" : "Digital design & development"}
        </span>
        <Link href="#about" className="home-hero__scroll-link">
          <span>{copy.scrollLabel}</span>
          <span className="home-hero__scroll-mark" aria-hidden="true">↓</span>
        </Link>
        <span className="home-hero__footer-index" dir="ltr">01 — 03</span>
      </div>
    </section>
  );
}
