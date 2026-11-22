"use client";

import Link from "next/link";
import { Check, ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { FadeIn } from "@/components/ui/FadeIn";
import { RevealText } from "@/components/motion/RevealText";
import { useLanguage } from "@/context/LanguageContext";
import { landingCopy } from "@/content/landing";
import { cn } from "@/lib/utils";

export function Packages() {
  const { content, locale } = useLanguage();
  const copy = landingCopy[locale].packages;
  const isAr = locale === "ar";
  const Arrow = isAr ? ArrowUpLeft : ArrowUpRight;
  const pricingHref = isAr ? "/pricing" : "/en/pricing";

  return (
    <section id="packages" className="py-16 md:py-24 bg-surface-2 border-b border-border transition-colors">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Head */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <RevealText
              as="h2"
              text={copy.title}
              className="text-[clamp(1.75rem,3.2vw,2.5rem)] font-bold text-main leading-tight mb-2"
            />
            <p className="text-base text-secondary">
              {isAr
                ? "باقات واضحة ومحددة تناسب مختلف أحجام الأنشطة التجارية والمشروعات."
                : "Transparent, scoped packages designed for growing businesses and startups."}
            </p>
          </div>

          <Link href={pricingHref} className="btn-secondary shrink-0 hidden sm:inline-flex">
            <span>{copy.more}</span>
            <Arrow className="w-4 h-4 shrink-0" />
          </Link>
        </div>

        {/* 3 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {copy.items.map((tier, i) => {
            const source = content.packages.items.find((t) => t.id === tier.id);
            const popular = Boolean(source?.isPopular);

            return (
              <FadeIn key={tier.id} delay={0.06 * i} className="h-full">
                <div
                  className={cn(
                    "card-classic p-6 sm:p-8 flex flex-col justify-between h-full bg-surface",
                    popular && "border-2 border-brand relative shadow-md"
                  )}
                >
                  {popular && (
                    <span className="absolute -top-3 start-6 px-3 py-0.5 rounded-full text-xs font-semibold bg-brand text-white shadow-xs">
                      {copy.popular}
                    </span>
                  )}

                  <div>
                    <h3 className="text-xl font-bold text-main mb-1">{tier.name}</h3>
                    <p className="text-xs sm:text-sm text-secondary mb-6">{tier.line}</p>

                    <div className="pt-4 border-t border-border mb-6">
                      <ul className="space-y-3">
                        {tier.features.map((f) => (
                          <li key={f} className="flex items-center gap-2.5 text-xs sm:text-sm text-secondary">
                            <span className="w-4 h-4 rounded-full bg-whatsapp/10 text-whatsapp flex items-center justify-center shrink-0">
                              <Check className="w-2.5 h-2.5 stroke-[3]" />
                            </span>
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-6">
                    <a
                      href={buildWhatsAppUrl(source?.whatsappMessage ?? "")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-whatsapp w-full"
                    >
                      <WhatsAppIcon className="w-4 h-4 fill-current shrink-0 text-white" />
                      <span>{copy.cta}</span>
                    </a>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>

        {/* Note and Link to pricing */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-border">
          <p className="text-xs sm:text-sm text-muted">{copy.note}</p>
          <Link href={pricingHref} className="btn-secondary w-full sm:w-auto">
            <span>{copy.more}</span>
            <Arrow className="w-4 h-4 shrink-0" />
          </Link>
        </div>
      </div>
    </section>
  );
}
