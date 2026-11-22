"use client";

import { Check, HelpCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { FadeIn } from "@/components/ui/FadeIn";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { PackageTier, PricingAddon } from "@/content/site";
import { Faq } from "@/components/sections/Faq";
import { cn } from "@/lib/utils";

export function PricingView() {
  const { content, locale } = useLanguage();
  const { pricingPage, packages } = content;
  const isAr = locale === "ar";

  return (
    <div className="py-12 sm:py-16 md:py-20 bg-bg text-main">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Guarantee Strip */}
        {pricingPage.guarantees && (
          <FadeIn className="mb-10 sm:mb-14">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 p-4 sm:p-5 rounded-2xl bg-surface border border-brand-border shadow-xs">
              {pricingPage.guarantees.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-center sm:justify-start gap-2.5 text-xs sm:text-sm font-bold text-main"
                >
                  <span className="w-2 h-2 rounded-full bg-[#19E3C8] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </FadeIn>
        )}

        {/* Packages 3-Tier Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch mb-14 sm:mb-20">
          {pricingPage.tiers.map((tier: PackageTier, index: number) => {
            const isHighlighted = tier.isPopular;
            const cardWhatsAppUrl = buildWhatsAppUrl(tier.whatsappMessage);
            const badgeLabel = tier.popularBadge || pricingPage.popularBadge;

            return (
              <FadeIn key={tier.id} delay={0.06 * (index + 1)}>
                <div
                  className={cn(
                    "relative rounded-2xl p-6 sm:p-8 flex flex-col justify-between h-full card-glass",
                    isHighlighted
                      ? "border-2 border-[#5B86FF] shadow-lg shadow-[#2F5BFF]/20 md:col-span-2 lg:col-span-1"
                      : "border border-subtle"
                  )}
                >
                  {/* Highlighted Badge */}
                  {isHighlighted && (
                    <div className="absolute -top-3.5 start-6 inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-[#5B86FF] to-[#2F5BFF] text-white shadow-md shadow-[#2F5BFF]/30">
                      <span>{badgeLabel}</span>
                    </div>
                  )}

                  <div>
                    {/* Header */}
                    <div className="pb-5 mb-5 border-b border-subtle">
                      <span className="text-xs text-brand font-mono font-bold block mb-1">
                        0{index + 1}
                      </span>
                      <h2 className="text-xl sm:text-2xl font-bold text-main mb-2">
                        {tier.name}
                      </h2>
                      <p className="text-xs sm:text-sm text-secondary leading-relaxed min-h-[40px]">
                        {tier.tagline}
                      </p>
                    </div>

                    {/* Features List */}
                    <div className="space-y-3 mb-8">
                      <span className="text-xs font-semibold uppercase tracking-wider text-muted block">
                        {packages.packageIncludesLabel}
                      </span>
                      <ul className="space-y-3">
                        {tier.features.map((feature, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-secondary"
                          >
                            <span className="w-4 h-4 rounded-full bg-brand-soft text-brand flex items-center justify-center shrink-0 mt-0.5">
                              <Check className="w-2.5 h-2.5" />
                            </span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* WhatsApp CTA Action */}
                  <div className="pt-5 border-t border-subtle">
                    <a
                      href={cardWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full btn-whatsapp"
                    >
                      <WhatsAppIcon className="w-4 h-4 fill-current shrink-0 text-white" />
                      <span>{tier.ctaText}</span>
                    </a>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>

        {/* Maintenance Plans */}
        {pricingPage.maintenancePlans && (
          <FadeIn className="mb-14 sm:mb-20">
            <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-brand-soft text-brand text-xs font-semibold mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#19E3C8]" />
                <span>{isAr ? "استمرارية ونمو" : "Continuity & Care"}</span>
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-main mb-2">
                {isAr ? "خطط الصيانة والاستضافة" : "Maintenance & Hosting Plans"}
              </h2>
              <p className="text-xs sm:text-sm text-secondary">
                {isAr
                  ? "نضمن بقاء موقعك سريعاً، آمناً، ومُحدّثاً بدون انقطاع أو أعطال فنية."
                  : "Keep your website secure, blazing fast, and reliably running 24/7."}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {pricingPage.maintenancePlans.map((plan) => {
                const planWhatsAppUrl = buildWhatsAppUrl(
                  isAr
                    ? `السلام عليكم، حابب أستفسر عن ${plan.name} لموقعي.`
                    : `Hello, I would like to inquire about the ${plan.name} for my website.`
                );

                return (
                  <div
                    key={plan.id}
                    className="rounded-2xl border border-subtle bg-surface p-6 sm:p-8 card-glass flex flex-col justify-between"
                  >
                    <div>
                      <h3 className="text-xl font-bold text-main mb-1.5">{plan.name}</h3>
                      <p className="text-xs sm:text-sm text-secondary leading-relaxed mb-6">
                        {plan.tagline}
                      </p>

                      {/* Price is TODO(radwan) - hidden until real number is filled */}
                      {plan.price ? (
                        <div className="text-2xl font-black text-brand font-mono mb-4">
                          {plan.price}
                        </div>
                      ) : null}

                      <ul className="space-y-3 mb-8">
                        {plan.features.map((feat, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-secondary"
                          >
                            <span className="w-4 h-4 rounded-full bg-brand-soft text-brand flex items-center justify-center shrink-0 mt-0.5">
                              <Check className="w-2.5 h-2.5" />
                            </span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <a
                      href={planWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full btn-whatsapp justify-center"
                    >
                      <WhatsAppIcon className="w-4 h-4 fill-current shrink-0 text-white" />
                      <span>{isAr ? "استفسر عن الخطة" : "Inquire via WhatsApp"}</span>
                    </a>
                  </div>
                );
              })}
            </div>
          </FadeIn>
        )}

        {/* Modular Add-ons Section */}
        <FadeIn className="mb-14 sm:mb-20">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-brand-soft text-brand text-xs font-semibold mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#19E3C8]" />
              <span>{pricingPage.addonsBadge}</span>
            </span>
            <h2 className="text-[1.875rem] sm:text-3xl lg:text-[2.625rem] font-bold text-main mb-3 leading-[1.3]">
              {pricingPage.addonsTitle}
            </h2>
            <p className="text-sm sm:text-base text-secondary">
              {pricingPage.addonsSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {pricingPage.addons.map((addon: PricingAddon, idx: number) => (
              <div
                key={idx}
                className="p-5 sm:p-6 rounded-xl bg-surface border border-subtle card-glass flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h3 className="text-base sm:text-lg font-bold text-main">
                      {addon.name}
                    </h3>
                    <span className="px-2.5 py-1 rounded bg-brand-soft text-brand text-xs font-medium shrink-0">
                      {addon.priceNote}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-secondary leading-relaxed">
                    {addon.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>

      {/* FAQs Mounted at the Bottom of Pricing */}
      <div className="border-t border-subtle">
        <Faq />
      </div>
    </div>
  );
}
