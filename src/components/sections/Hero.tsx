"use client";

import Image from "next/image";
import Link from "next/link";
import { Check, ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { landingCopy } from "@/content/landing";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { FadeIn } from "@/components/ui/FadeIn";
import { RevealText } from "@/components/motion/RevealText";

export function Hero() {
  const { locale, content } = useLanguage();
  const copy = landingCopy[locale].hero;
  const isAr = locale === "ar";
  const Arrow = isAr ? ArrowUpLeft : ArrowUpRight;
  const whatsAppUrl = buildWhatsAppUrl(content.hero.primaryCtaMessage);

  return (
    <section
      id="hero"
      className="relative w-full bg-bg py-16 sm:py-20 lg:py-28 border-b border-border transition-colors overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Start column: Copy & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-start">
            {/* Small eyebrow badge */}
            <FadeIn delay={0} immediate>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-surface-2 text-main border border-border mb-6">
                <span className="w-2 h-2 rounded-full bg-whatsapp animate-pulse" />
                <span>{copy.badge}</span>
              </div>
            </FadeIn>

            {/* H1 Heading with highlight word in solid brand blue */}
            <RevealText
              as="h1"
              immediate
              text={copy.heading}
              highlight={copy.highlight}
              className="text-[clamp(2rem,4.2vw,3.25rem)] font-bold text-main leading-[1.2] lg:leading-[1.25] tracking-normal mb-5 [text-wrap:balance]"
            />

            {/* Sub line */}
            <FadeIn delay={0.08} immediate>
              <p className="text-base sm:text-lg text-secondary leading-relaxed max-w-xl mb-8">
                {copy.sub}
              </p>
            </FadeIn>

            {/* Two CTAs */}
            <FadeIn delay={0.14} immediate>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto mb-10">
                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp"
                >
                  <WhatsAppIcon className="w-4 h-4 fill-current shrink-0 text-white" />
                  <span>{copy.cta}</span>
                </a>

                <Link
                  href={isAr ? "#projects" : "/en#projects"}
                  className="btn-secondary"
                >
                  <span>{copy.secondary}</span>
                  <Arrow className="w-4 h-4 shrink-0" />
                </Link>
              </div>
            </FadeIn>

            {/* Compact Proof Row (3 facts with green check icons) */}
            <FadeIn delay={0.2} immediate>
              <div className="pt-6 border-t border-border flex flex-wrap items-center gap-y-3 gap-x-6 w-full">
                {copy.proof.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-secondary font-medium">
                    <span className="w-4 h-4 rounded-full bg-whatsapp/10 text-whatsapp flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>

          {/* End column: Static Product Visual (Browser window + real project screenshot + terminal) */}
          <div className="lg:col-span-5 relative mt-4 lg:mt-0">
            <FadeIn delay={0.12} immediate className="relative">
              {/* Secondary project screenshot slightly offset behind */}
              <div
                aria-hidden="true"
                className="absolute -top-4 -end-4 sm:-top-6 sm:-end-6 w-[85%] aspect-[16/10] rounded-xl border border-border bg-surface-2 opacity-50 overflow-hidden shadow-sm hidden sm:block pointer-events-none"
              >
                <Image
                  src="/projects/mg-home.webp"
                  alt=""
                  fill
                  sizes="(max-width: 1024px) 300px, 400px"
                  className="object-cover object-top"
                />
              </div>

              {/* Main Browser Window Frame */}
              <div className="relative rounded-xl border border-border bg-surface shadow-md overflow-hidden">
                {/* Window Chrome Header (3 dots + real URL bar) */}
                <div className="h-10 px-4 bg-surface-2 border-b border-border flex items-center gap-3">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                  </div>
                  <div className="flex-1 max-w-[240px] mx-auto h-6 px-3 rounded-md bg-surface border border-border text-[11px] font-mono text-muted flex items-center justify-center truncate">
                    dentista-clinic.store
                  </div>
                </div>

                {/* Primary Real Project Screenshot */}
                <div className="relative aspect-[16/10] w-full bg-surface-2">
                  <Image
                    src="/projects/dentista.webp"
                    alt="Dentista Clinic E-Commerce Website"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 520px"
                    className="object-cover object-top"
                  />
                </div>
              </div>

              {/* Small static terminal card overlapping the bottom corner */}
              <div
                className="absolute -bottom-6 -start-4 sm:-start-6 z-10 p-3 sm:p-3.5 rounded-lg border border-border bg-dark-band text-dark-band-text shadow-lg max-w-[260px] sm:max-w-[280px]"
                dir="ltr"
              >
                <div className="flex items-center gap-1.5 pb-2 mb-2 border-b border-white/10 text-[10px] font-mono text-dark-band-muted">
                  <span className="w-2 h-2 rounded-full bg-whatsapp" />
                  <span>terminal</span>
                </div>
                <div className="space-y-1 font-mono text-[11px] leading-tight">
                  <p className="text-dark-band-muted">&gt; next build</p>
                  <p className="text-whatsapp">✓ Compiled successfully</p>
                  <p className="text-dark-band-text">▲ Deployed to edge</p>
                  <p className="text-whatsapp font-bold">● Live in 0.8s</p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
