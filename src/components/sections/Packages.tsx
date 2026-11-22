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

  return (
    <section id="packages" className="py-14 sm:py-20 bg-bg overflow-hidden border-b border-subtle">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealText text={copy.title} className="text-[clamp(1.75rem,6vw,2.75rem)] font-bold leading-[1.3] mb-6 sm:mb-10" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {copy.items.map((tier, i) => {
            const source = content.packages.items.find((t) => t.id === tier.id);
            const popular = Boolean(source?.isPopular);
            return (
              <FadeIn key={tier.id} delay={0.06 * i}>
                <div
                  className={cn(
                    "relative h-full rounded-2xl bg-surface border p-5 sm:p-6 flex flex-col",
                    popular ? "border-signal shadow-lg shadow-signal/15" : "border-subtle"
                  )}
                >
                  {popular && (
                    <span className="absolute -top-3 start-5 px-2.5 py-0.5 rounded text-[11px] font-bold bg-signal text-ink shadow-sm">
                      {copy.popular}
                    </span>
                  )}
                  <h3 className="text-xl font-bold">{tier.name}</h3>
                  <p className="text-sm text-secondary mt-1 mb-4">{tier.line}</p>

                  <ul className="space-y-2.5 mb-6 flex-1">
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-center gap-2.5 text-sm text-secondary">
                        <span className="w-4 h-4 rounded-full bg-brand-soft text-brand flex items-center justify-center shrink-0">
                          <Check className="w-2.5 h-2.5" />
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>

                  <a
                    href={buildWhatsAppUrl(source?.whatsappMessage ?? "")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp w-full"
                    data-magnetic
                  >
                    <WhatsAppIcon className="w-4 h-4 fill-current shrink-0" />
                    <span>{copy.cta}</span>
                  </a>
                </div>
              </FadeIn>
            );
          })}
        </div>

        <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-xs text-muted">{copy.note}</p>
          <Link href={isAr ? "/pricing" : "/en/pricing"} className="btn-secondary w-full sm:w-auto">
            <span>{copy.more}</span>
            <Arrow className="w-3.5 h-3.5 shrink-0" />
          </Link>
        </div>
      </div>
    </section>
  );
}
