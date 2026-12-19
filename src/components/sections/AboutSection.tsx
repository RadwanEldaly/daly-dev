"use client";

import Image from "next/image";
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
      className="section-light flex min-h-svh items-center px-5 py-24 sm:px-8 sm:py-28 lg:px-10"
      aria-labelledby="home-about-title"
    >
      <div className="mx-auto w-full max-w-[1560px]">
        <div className="flex items-center justify-between gap-4 border-b border-border pb-4 text-xs font-medium tracking-[0.06em] text-muted">
          <span>{copy.eyebrow}</span>
          <span dir="ltr">02 / 03</span>
        </div>

        <div className="mt-8 grid gap-8 md:mt-10 md:grid-cols-[0.88fr_1.12fr] md:items-center md:gap-12 lg:gap-20" dir="ltr">
          <figure className="relative min-h-[22rem] overflow-hidden bg-surface-2 md:h-[min(68svh,680px)]">
            <Image
              src="/brand/hero-showcase.jpg"
              alt={isArabic ? "حاسوب وهاتف يعرضان لوحة تحكم لمتجر إلكتروني" : "Laptop and phone displaying an online store dashboard"}
              fill
              sizes="(min-width: 768px) 44vw, 100vw"
              className="object-cover object-center"
            />
            <figcaption className="home-about-image-caption absolute inset-x-0 bottom-0 px-5 pb-5 pt-16 text-[11px] font-semibold tracking-[0.12em]">
              DALY DEV / STUDIO NOTES
            </figcaption>
          </figure>

          <div className="flex flex-col justify-center py-2" dir={isArabic ? "rtl" : "ltr"}>
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-editorial-accent">
              {isArabic ? "نهج واضح" : "A clear approach"}
            </span>
            <h2 id="home-about-title" className="mt-5 max-w-[780px] text-[clamp(2.5rem,5.4vw,5.2rem)] font-medium leading-[1.16] tracking-[-0.035em] text-main">
              {isArabic ? (
                <>
                  <span className="block">تطوير واضح.</span>
                  <span className="block">حضور أقوى.</span>
                </>
              ) : (
                <>
                  <span className="block">Clear development.</span>
                  <span className="block">A stronger presence.</span>
                </>
              )}
            </h2>
            <p className="mt-6 max-w-[760px] text-[clamp(1.05rem,1.65vw,1.5rem)] leading-[1.8] text-secondary">
              {copy.statement}
            </p>

            <div className="mt-8 grid w-full grid-cols-3 border-y border-black/15">
              {copy.capabilities.map((capability, index) => (
                <div key={capability} className="flex min-h-20 flex-col justify-center gap-2 border-border px-3 py-4 first:ps-0 [&+div]:border-s sm:px-4">
                  <span className="text-xs text-muted" dir="ltr">0{index + 1}</span>
                  <span className="text-[13px] font-medium leading-5 text-main sm:text-sm">{capability}</span>
                </div>
              ))}
            </div>

            <Link href={isArabic ? "/about" : "/en/about"} className="mt-7 inline-flex min-h-11 items-center gap-3 self-start text-sm font-semibold text-main">
              <span className="border-b border-black/30 pb-1">{copy.linkText}</span>
              <ArrowCircle direction={isArabic ? "rtl" : "ltr"} variant="outlined" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
