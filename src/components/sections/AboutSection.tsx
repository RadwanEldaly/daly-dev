"use client";

import Link from "next/link";
import { ArrowCircle } from "@/components/ui/ArrowCircle";
import { useLanguage } from "@/context/LanguageContext";
import { landingCopy } from "@/content/landing";

export function AboutSection() {
  const { locale } = useLanguage();
  const copy = landingCopy[locale].about;
  const isArabic = locale === "ar";

  return (
    <section
      id="about"
      className="home-about relative overflow-hidden px-5 py-20 sm:px-8 sm:py-28 lg:py-36"
      aria-labelledby="home-about-title"
    >
      <div className="home-about__inner mx-auto max-w-[1240px]">
        <div className="home-about__topline flex items-center justify-between gap-4">
          <span>{copy.eyebrow}</span>
          <span className="home-about__index" dir="ltr">02 / 03</span>
        </div>

        <div className="home-about__layout mt-12 grid gap-10 lg:mt-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="home-about__intro">
            <span className="home-about__kicker">{isArabic ? "فكرتنا بسيطة" : "A clear approach"}</span>
            <h2 id="home-about-title" className="home-about__heading mt-5 text-[clamp(2rem,4.5vw,4rem)] font-medium leading-[1.25]">
              {copy.heading}
            </h2>
          </div>

          <div className="home-about__story flex flex-col items-start">
            <p className="home-about__statement text-[clamp(1.35rem,2.4vw,2rem)] leading-[1.8]">
              {copy.statement}
            </p>

            <div className="home-about__capabilities mt-9 grid w-full gap-0 sm:grid-cols-3">
              {copy.capabilities.map((capability, index) => (
                <div className="home-about__capability" key={capability}>
                  <span className="home-about__capability-number" dir="ltr">0{index + 1}</span>
                  <span>{capability}</span>
                </div>
              ))}
            </div>

            <Link href={isArabic ? "/about" : "/en/about"} className="home-about__link mt-9">
              <span>{copy.linkText}</span>
              <ArrowCircle direction={isArabic ? "rtl" : "ltr"} variant="outlined" />
            </Link>
          </div>
        </div>
      </div>
      <div className="home-about__ambient pointer-events-none absolute -bottom-40 -end-28 h-[28rem] w-[28rem] rounded-full" aria-hidden="true" />
    </section>
  );
}
