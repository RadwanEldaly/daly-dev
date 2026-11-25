"use client";

import Link from "next/link";
import { ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { landingCopy } from "@/content/landing";
import { RevealText } from "@/components/motion/RevealText";
import { ServiceRows } from "@/components/sections/ServiceRows";

export function Services({ surface = "dark" }: { surface?: "light" | "dark" }) {
  const { content, locale } = useLanguage();
  const copy = landingCopy[locale].services;
  const isAr = locale === "ar";
  const Arrow = isAr ? ArrowUpLeft : ArrowUpRight;
  const servicesHref = isAr ? "/services" : "/en/services";

  return (
    <section id="services" className="py-16 sm:py-24 lg:py-32 bg-bg text-main transition-colors">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 lg:mb-16">
          <RevealText
            as="h2"
            text={copy.title}
            className="text-[clamp(2rem,4.5vw,3.5rem)] font-bold text-main leading-[1.2]"
          />

          <Link href={servicesHref} className="btn-secondary shrink-0 self-start sm:self-auto">
            <span>{copy.more}</span>
            <Arrow className="w-4 h-4 shrink-0" />
          </Link>
        </div>

        <ServiceRows items={content.servicesPage.catalog} isAr={isAr} source="services" surface={surface} />
      </div>
    </section>
  );
}
