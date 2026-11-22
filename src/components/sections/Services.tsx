"use client";

import Link from "next/link";
import { ShoppingBag, Building2, Layout, Store, ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { landingCopy } from "@/content/landing";
import { FadeIn } from "@/components/ui/FadeIn";
import { RevealText } from "@/components/motion/RevealText";

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  ecommerce: ShoppingBag,
  corporate: Building2,
  "landing-pages": Layout,
  shopify: Store,
};

export function Services() {
  const { locale } = useLanguage();
  const copy = landingCopy[locale].services;
  const isAr = locale === "ar";
  const Arrow = isAr ? ArrowUpLeft : ArrowUpRight;
  const servicesHref = isAr ? "/services" : "/en/services";

  return (
    <section id="services" className="py-20 lg:py-28 bg-bg transition-colors">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Section Header: small muted eyebrow, H2, one-line intro (NO boxes around text) */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12 lg:mb-16">
          <div>
            <p className="text-xs text-muted font-medium uppercase tracking-wider mb-2">
              {isAr ? "خدمات الاستوديو" : "Core Capabilities"}
            </p>
            <RevealText
              as="h2"
              text={copy.title}
              className="text-[clamp(1.75rem,3vw,2.75rem)] font-semibold text-main leading-tight mb-2"
            />
            <p className="text-base text-secondary">
              {isAr
                ? "حلول برمجية متطورة مصممة لمساعدة الشركات على النمو وزيادة المبيعات."
                : "Tailored engineering solutions designed to scale businesses and boost conversion."}
            </p>
          </div>

          <Link href={servicesHref} className="btn-secondary shrink-0 hidden sm:inline-flex">
            <span>{copy.more}</span>
            <Arrow className="w-4 h-4 shrink-0" />
          </Link>
        </div>

        {/* Desktop 2x2 Grid / Mobile Horizontal Snap Row */}
        <div className="flex md:grid md:grid-cols-2 gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory -mx-4 px-4 sm:mx-0 sm:px-0 pb-4 md:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {copy.items.map((s, i) => {
            const Icon = ICONS[s.id] || Layout;
            return (
              <FadeIn
                key={s.id}
                delay={0.06 * i}
                className="w-[82vw] sm:w-[70vw] md:w-auto shrink-0 snap-center"
              >
                <div className="card-classic p-6 sm:p-8 flex flex-col justify-between h-full rounded-[24px]">
                  <div>
                    <div className="w-11 h-11 rounded-xl bg-surface-2 flex items-center justify-center text-main mb-6">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-semibold text-main mb-2">
                      {s.title}
                    </h3>
                    <p className="text-sm text-secondary leading-relaxed mb-6 line-clamp-2">
                      {s.line}
                    </p>
                  </div>

                  <Link
                    href={servicesHref}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-main hover:text-secondary transition-colors group self-start"
                  >
                    <span>{isAr ? "تفاصيل الخدمة" : "Learn more"}</span>
                    <Arrow className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                  </Link>
                </div>
              </FadeIn>
            );
          })}
        </div>

        {/* Mobile View All Link */}
        <div className="mt-8 text-center sm:hidden">
          <Link href={servicesHref} className="btn-secondary w-full">
            <span>{copy.more}</span>
            <Arrow className="w-4 h-4 shrink-0" />
          </Link>
        </div>
      </div>
    </section>
  );
}
