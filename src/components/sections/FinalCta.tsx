"use client";

import Link from "next/link";
import { ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { FadeIn } from "@/components/ui/FadeIn";
import { RevealText } from "@/components/motion/RevealText";
import { useLanguage } from "@/context/LanguageContext";
import { landingCopy } from "@/content/landing";

export function FinalCta() {
  const { content, locale } = useLanguage();
  const copy = landingCopy[locale].cta;
  const isAr = locale === "ar";
  const Arrow = isAr ? ArrowUpLeft : ArrowUpRight;

  return (
    <section className="section-y cta-digital-panel text-on-dark overflow-hidden relative">
      {/* Soft Cyan Glow in Center */}
      <div
        className="cta-glow absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[480px] rounded-full pointer-events-none opacity-50 blur-3xl -z-0"
      />

      {/* Subtle Noise Grain */}
      <div className="bg-grain" />

      <div className="container-x text-center flex flex-col items-center relative z-10">
        <RevealText
          as="h2"
          text={copy.headline}
          className="text-[clamp(2.5rem,8vw,5rem)] font-extrabold text-on-dark leading-[1.12] mb-8 [text-wrap:balance]"
        />

        <FadeIn delay={0.15} className="w-full sm:w-auto">
          <div className="flex flex-col sm:flex-row gap-3.5 w-full sm:w-auto justify-center">
            <a
              href={buildWhatsAppUrl(content.finalCta.ctaMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full sm:w-auto shadow-xl"
              data-magnetic
            >
              <WhatsAppIcon className="w-4 h-4 fill-current shrink-0 text-white" />
              <span>{copy.button}</span>
            </a>

            <Link
              href={isAr ? "/contact" : "/en/contact"}
              className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl font-bold text-[15px] border border-cta-border text-on-dark hover:bg-cta-hover transition-colors"
              data-magnetic
            >
              <span>{copy.secondary}</span>
              <Arrow className="w-4 h-4 shrink-0" />
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
