"use client";

import Link from "next/link";
import { ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { FadeIn } from "@/components/ui/FadeIn";
import { RevealText } from "@/components/motion/RevealText";
import { useLanguage } from "@/context/LanguageContext";
import { landingCopy } from "@/content/landing";

export function FinalCta() {
  const { content, locale } = useLanguage();
  const copy = landingCopy[locale].cta;
  const isAr = locale === "ar";
  const Arrow = isAr ? ArrowUpLeft : ArrowUpRight;
  const contactHref = isAr ? "/contact" : "/en/contact";
  const whatsAppUrl = buildWhatsAppUrl(content.finalCta.ctaMessage);

  return (
    <section className="py-20 sm:py-28 bg-neutral-100 dark:bg-[#0A0A0A] text-neutral-900 dark:text-white border-t border-b border-black/[0.08] dark:border-white/[0.08] transition-colors">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 text-center flex flex-col items-center">
        <RevealText
          as="h2"
          text={copy.headline}
          className="text-[clamp(2rem,5vw,3.75rem)] font-bold text-neutral-950 dark:text-white leading-[1.2] mb-6 [text-wrap:balance]"
        />

        <FadeIn delay={0.1} className="w-full sm:w-auto">
          <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400 max-w-xl mx-auto mb-10 leading-relaxed">
            {isAr
              ? "تواصل معنا مباشرة عبر واتساب لمناقشة فكرتك والبدء في تنفيذ مشروعك خلال أيام."
              : "Chat directly with us on WhatsApp to discuss your project and get started in days."}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full sm:w-auto">
            <WhatsAppLink
              href={whatsAppUrl}
              source="final_cta"
              className="btn-whatsapp w-full sm:w-auto"
            >
              <WhatsAppIcon className="w-4 h-4 fill-current shrink-0 text-white" />
              <span>{copy.button}</span>
            </WhatsAppLink>

            <Link
              href={contactHref}
              className="btn-secondary w-full sm:w-auto"
            >
              <span>{copy.secondary}</span>
              <Arrow className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
