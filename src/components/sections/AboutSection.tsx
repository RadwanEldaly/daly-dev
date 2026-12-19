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
      data-home-snap
      className="section-light flex min-h-svh items-center px-5 py-8 sm:px-8 sm:py-28 lg:px-10"
      aria-labelledby="home-about-title"
    >
      <div className="mx-auto w-full max-w-[1560px]">
        <div className="flex items-center justify-between gap-4 border-b border-border pb-4 text-xs font-medium tracking-[0.06em] text-muted">
          <span>{copy.eyebrow}</span>
          <span dir="ltr">02 / 03</span>
        </div>

        <div className="mt-4 grid gap-4 md:mt-10 md:grid-cols-[0.88fr_1.12fr] md:items-center md:gap-12 lg:gap-20" dir="ltr">
          <figure data-home-reveal className="relative h-[240px] overflow-hidden bg-surface-2 sm:h-[260px] md:h-[min(68svh,680px)] md:min-h-[22rem]">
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

          <div data-home-reveal className="flex flex-col justify-center py-2" dir={isArabic ? "rtl" : "ltr"}>
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-editorial-accent">
              {isArabic ? "نهج واضح" : "A clear approach"}
            </span>
            <h2 id="home-about-title" className="mt-4 max-w-[780px] text-[clamp(1.8rem,6.2vw,3rem)] font-medium leading-[1.16] tracking-[-0.035em] text-main md:mt-5 md:text-[clamp(2.5rem,5.4vw,5.2rem)]">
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
            <p className="mt-4 max-w-[760px] text-sm leading-6 text-secondary md:mt-6 md:text-[clamp(1.05rem,1.65vw,1.5rem)] md:leading-[1.8]">
              {copy.statement}
            </p>

            <div className="mt-5 grid w-full grid-cols-3 border-y border-black/15 md:mt-8">
              {copy.capabilities.map((capability, index) => (
                <div key={capability} className="flex min-h-16 flex-col justify-center gap-1.5 border-border px-2 py-3 first:ps-0 [&+div]:border-s sm:min-h-20 sm:gap-2 sm:px-4 sm:py-4">
                  <span className="text-xs text-muted" dir="ltr">0{index + 1}</span>
                  <span className="text-[11px] font-medium leading-4 text-main sm:text-sm sm:leading-5">{capability}</span>
                </div>
              ))}
            </div>

            <Link href={isArabic ? "/about" : "/en/about"} className="mt-5 inline-flex min-h-10 items-center gap-3 self-start text-sm font-semibold text-main md:mt-7 md:min-h-11">
              <span className="border-b border-black/30 pb-1">{copy.linkText}</span>
              <ArrowCircle direction={isArabic ? "rtl" : "ltr"} variant="outlined" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
