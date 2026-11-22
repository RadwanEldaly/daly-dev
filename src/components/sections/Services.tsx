"use client";

import Link from "next/link";
import { ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";
import { RevealText } from "@/components/motion/RevealText";
import { useLanguage } from "@/context/LanguageContext";
import { landingCopy } from "@/content/landing";

export function Services() {
  const { locale } = useLanguage();
  const copy = landingCopy[locale].services;
  const isAr = locale === "ar";
  const Arrow = isAr ? ArrowUpLeft : ArrowUpRight;

  return (
    <section id="services" className="py-14 sm:py-20 bg-surface overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealText text={copy.title} className="text-[clamp(1.75rem,6vw,2.75rem)] font-bold leading-[1.3] mb-6 sm:mb-10" />

        <ul className="border-t border-subtle">
          {copy.items.map((s, i) => (
            <li key={s.id}>
              <FadeIn delay={0.05 * i}>
                <div
                  className="group flex items-center gap-4 sm:gap-8 py-5 sm:py-7 border-b border-subtle transition-all duration-300 hover:translate-x-2 rtl:hover:-translate-x-2 hover:bg-bg/60"
                  data-hover
                >
                  <span className="font-mono text-xs text-brand w-6 shrink-0">0{i + 1}</span>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg sm:text-2xl font-bold leading-snug">{s.title}</h3>
                    <p className="sm:hidden text-sm text-secondary mt-1">{s.line}</p>
                  </div>
                  <p className="hidden sm:block flex-1 text-secondary">{s.line}</p>
                  <Arrow className="w-4 h-4 text-muted group-hover:text-brand shrink-0" />
                </div>
              </FadeIn>
            </li>
          ))}
        </ul>

        <Link href={isAr ? "/services" : "/en/services"} className="btn-secondary w-full sm:w-auto mt-6 sm:mt-8">
          <span>{copy.more}</span>
          <Arrow className="w-3.5 h-3.5 shrink-0" />
        </Link>
      </div>
    </section>
  );
}
