"use client";

import Link from "next/link";
import { ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { landingCopy } from "@/content/landing";
import { RevealText } from "@/components/motion/RevealText";
import { ServiceRows } from "@/components/sections/ServiceRows";

export function Services() {
  const { content, locale } = useLanguage();
  const copy = landingCopy[locale].services;
  const isAr = locale === "ar";
  const Arrow = isAr ? ArrowUpLeft : ArrowUpRight;
  const servicesHref = isAr ? "/services" : "/en/services";

  return (
    <section id="services" className="py-20 lg:py-28 bg-bg text-main transition-colors">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Runbook-style Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 lg:mb-16">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-muted mb-3">
              {isAr ? "01 — اختار خدمتك" : "01 — Pick a service"}
            </p>
            <RevealText
              as="h2"
              text={copy.title}
              className="text-[clamp(2rem,4.5vw,3.5rem)] font-bold text-main leading-[1.1] tracking-tight"
            />
          </div>

          <Link href={servicesHref} className="btn-secondary shrink-0 self-start sm:self-auto">
            <span>{copy.more}</span>
            <Arrow className="w-4 h-4 shrink-0" />
          </Link>
        </div>

        {/* 6 Expandable Hairline Service Rows */}
        <ServiceRows items={content.servicesPage.catalog} isAr={isAr} source="services" />
      </div>
    </section>
  );
}
