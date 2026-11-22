"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { landingCopy } from "@/content/landing";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { FadeIn } from "@/components/ui/FadeIn";
import { RevealText } from "@/components/motion/RevealText";
import { renderBidiText } from "@/lib/format-bidi";

export function Hero() {
  const { locale, content } = useLanguage();
  const copy = landingCopy[locale].hero;
  const isAr = locale === "ar";
  const Arrow = isAr ? ArrowUpLeft : ArrowUpRight;
  const whatsAppUrl = buildWhatsAppUrl(content.hero.primaryCtaMessage);

  return (
    <>
      {/* 1. Hero Full-Bleed Video Stage — Razor Sharp B&W Contrast */}
      <section
        id="hero"
        className="relative w-full min-h-[100svh] flex flex-col justify-between pt-24 sm:pt-28 lg:pt-32 pb-14 overflow-hidden bg-white dark:bg-black transition-colors"
      >
        {/* Background Video: Light Mode multiply/invert trick & Dark Mode screen blend (zero muddy gray) */}
        <div className="pointer-events-none absolute inset-0 w-full h-full overflow-hidden -z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="w-full h-full object-cover object-center invert contrast-125 brightness-105 opacity-[0.22] mix-blend-multiply dark:invert-0 dark:contrast-100 dark:brightness-100 dark:opacity-75 dark:mix-blend-screen pointer-events-none"
            style={{ transform: "translateZ(0)", willChange: "transform" }}
          >
            <source src="/hero/beam.mp4" type="video/mp4" />
          </video>

          {/* Seamless Edge Fade Masks */}
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white via-white/50 to-transparent dark:from-black dark:via-black/50 dark:to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-white via-white/50 to-transparent dark:from-black dark:via-black/50 dark:to-transparent" />
        </div>

        {/* Architectural Hairline Rails with Corner Crosshairs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 inset-x-4 sm:inset-x-8 max-w-[1200px] mx-auto border-x border-black/[0.06] dark:border-white/[0.07] z-10"
        >
          <span className="absolute -top-1.5 -start-1 font-mono text-[10px] text-black/30 dark:text-white/30 select-none">+</span>
          <span className="absolute -top-1.5 -end-1 font-mono text-[10px] text-black/30 dark:text-white/30 select-none">+</span>
          <span className="absolute -bottom-1.5 -start-1 font-mono text-[10px] text-black/30 dark:text-white/30 select-none">+</span>
          <span className="absolute -bottom-1.5 -end-1 font-mono text-[10px] text-black/30 dark:text-white/30 select-none">+</span>
        </div>

        {/* Centered Text Block: max ~820px, H1 is the very first element */}
        <div className="max-w-[1200px] w-full mx-auto px-4 sm:px-6 relative z-20 flex flex-col items-center text-center my-auto">
          <div className="max-w-[820px] mx-auto flex flex-col items-center">
            <RevealText
              as="h1"
              immediate
              text={copy.heading}
              highlight={copy.highlight}
              className="text-[clamp(2.25rem,5.2vw,4.25rem)] font-semibold leading-[1.1] sm:leading-[1.15] mb-5 [text-wrap:balance]"
            />

            <FadeIn delay={0.08} immediate>
              <p className="text-base sm:text-lg text-secondary leading-relaxed max-w-[56ch] mx-auto mb-8">
                {renderBidiText(copy.sub)}
              </p>
            </FadeIn>

            {/* Two Buttons: Primary white/black button + Secondary hairline button */}
            <FadeIn delay={0.14} immediate>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto mb-10">
                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full sm:w-auto"
                >
                  <WhatsAppIcon className="w-4 h-4 fill-current shrink-0" />
                  <span>{copy.cta}</span>
                </a>

                <Link
                  href={isAr ? "#projects" : "/en#projects"}
                  className="btn-secondary w-full sm:w-auto"
                >
                  <span>{copy.secondary}</span>
                  <Arrow className="w-4 h-4 shrink-0" />
                </Link>
              </div>
            </FadeIn>

            {/* Strict Monochrome Trust Strip (Zero green, crisp index numerals & hairlines) */}
            <FadeIn delay={0.2} immediate>
              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs sm:text-sm text-secondary font-medium">
                {copy.proof.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <span className="font-mono text-[11px] text-neutral-400 dark:text-neutral-500 font-semibold" dir="ltr">
                      0{idx + 1}
                    </span>
                    <span>{renderBidiText(item)}</span>
                    {idx < copy.proof.length - 1 && (
                      <span className="hidden sm:inline-block h-3.5 w-px bg-black/10 dark:bg-white/10 ms-3" />
                    )}
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 2. Product Showcase: Situated cleanly UNDER the video, fully framed and never awkwardly cut */}
      <section className="relative w-full bg-white dark:bg-black pt-10 pb-16 sm:pb-24 border-b border-black/[0.08] dark:border-white/[0.08] transition-colors">
        <div className="max-w-[1040px] mx-auto px-4 sm:px-6 relative">
          <FadeIn delay={0.1} className="relative">
            {/* Desktop Corner 1: Smaller Project Screenshot (mg-home.webp) */}
            <div
              aria-hidden="true"
              className="absolute -bottom-8 -start-10 w-[300px] aspect-[16/10] rounded-[16px] border border-black/[0.08] dark:border-white/[0.1] bg-surface shadow-xl overflow-hidden hidden xl:block z-10"
            >
              <div className="h-7 px-3 bg-surface-2 border-b border-border flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-border" />
                <span className="w-2 h-2 rounded-full bg-border" />
                <span className="w-2 h-2 rounded-full bg-border" />
                <span className="ms-2 font-mono text-[10px] text-muted truncate">mg-home.online</span>
              </div>
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/projects/mg-home.webp"
                  alt=""
                  fill
                  sizes="300px"
                  className="object-cover object-top"
                />
              </div>
            </div>

            {/* Desktop Corner 2: Smaller Project Screenshot (aqua.webp) */}
            <div
              aria-hidden="true"
              className="absolute -bottom-8 -end-10 w-[300px] aspect-[16/10] rounded-[16px] border border-black/[0.08] dark:border-white/[0.1] bg-surface shadow-xl overflow-hidden hidden xl:block z-10"
            >
              <div className="h-7 px-3 bg-surface-2 border-b border-border flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-border" />
                <span className="w-2 h-2 rounded-full bg-border" />
                <span className="w-2 h-2 rounded-full bg-border" />
                <span className="ms-2 font-mono text-[10px] text-muted truncate">aqua-filters.store</span>
              </div>
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/projects/aqua.webp"
                  alt=""
                  fill
                  sizes="300px"
                  className="object-cover object-top"
                />
              </div>
            </div>

            {/* Main Stage Browser Frame */}
            <div className="rounded-[20px] border border-black/[0.08] dark:border-white/[0.1] bg-surface overflow-hidden shadow-2xl relative z-0">
              {/* Browser Header Bar */}
              <div className="h-10 px-4 bg-surface-2 border-b border-border flex items-center gap-3">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-full bg-border-strong" />
                  <span className="w-2.5 h-2.5 rounded-full bg-border-strong" />
                  <span className="w-2.5 h-2.5 rounded-full bg-border-strong" />
                </div>
                <div className="flex-1 max-w-[280px] mx-auto h-6 px-3 rounded-md bg-surface border border-border text-[11px] font-mono text-muted flex items-center justify-center truncate" dir="ltr">
                  dentista-clinic.store
                </div>
              </div>

              {/* Real Project Screenshot */}
              <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full bg-surface">
                <Image
                  src="/projects/dentista.webp"
                  alt="Daly Dev E-Commerce Platform"
                  fill
                  priority
                  sizes="(min-width: 1024px) 1040px, 100vw"
                  className="object-cover object-top"
                />
              </div>
            </div>

            {/* Terminal Card Overlapping Bottom Corner */}
            <div
              className="absolute -bottom-6 start-4 sm:-bottom-8 sm:start-8 z-20 p-4 rounded-xl border border-black/[0.08] dark:border-white/[0.1] bg-surface text-main shadow-2xl max-w-[260px] sm:max-w-[280px]"
              dir="ltr"
            >
              <div className="space-y-1 font-mono text-[13px] leading-relaxed text-secondary">
                <p className="text-muted">&gt; next build</p>
                <p className="text-main">✓ Compiled successfully</p>
                <p className="text-secondary">▲ Deployed to edge</p>
                <p className="flex items-center gap-2 text-main font-medium">
                  <span className="w-2 h-2 rounded-full bg-neutral-400 dark:bg-white animate-pulse" />
                  <span>live</span>
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
