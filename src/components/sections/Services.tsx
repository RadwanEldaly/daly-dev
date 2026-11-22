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
    <section id="services" className="py-16 md:py-24 bg-bg border-b border-border transition-colors">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Section Head: H2 + 1-line intro */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <RevealText
              as="h2"
              text={copy.title}
              className="text-[clamp(1.75rem,3.2vw,2.5rem)] font-bold text-main leading-tight mb-2"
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

        {/* 2x2 Grid of the 4 Real Services */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {copy.items.map((s, i) => {
            const Icon = ICONS[s.id] || Layout;
            return (
              <FadeIn key={s.id} delay={0.06 * i}>
                <div className="card-classic p-6 sm:p-8 flex flex-col justify-between h-full">
                  <div>
                    <div className="w-10 h-10 rounded-lg bg-brand-soft text-brand flex items-center justify-center shrink-0 mb-5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-main mb-2">
                      {s.title}
                    </h3>
                    <p className="text-sm text-secondary leading-relaxed mb-6">
                      {s.line}
                    </p>
                  </div>

                  <Link
                    href={servicesHref}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-brand hover:text-brand-hover transition-colors group self-start"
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
