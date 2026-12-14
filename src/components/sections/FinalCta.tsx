"use client";

import Link from "next/link";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { formatDeliveryWindow, getPackageDeliveryBounds } from "@/content/pricing";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { AmbientGlow } from "@/components/ui/AmbientGlow";
import { FadeIn } from "@/components/ui/FadeIn";
import { RevealText } from "@/components/motion/RevealText";
import { SpeedAuditCta } from "@/components/ui/SpeedAuditCta";
import { useLanguage } from "@/context/LanguageContext";
import { landingCopy } from "@/content/landing";

export function FinalCta({ includeSpeedAudit = false }: { includeSpeedAudit?: boolean }) {
  const { content, locale } = useLanguage();
  const copy = landingCopy[locale].cta;
  const isAr = locale === "ar";
  const contactHref = isAr ? "/contact" : "/en/contact";
  const whatsAppUrl = buildWhatsAppUrl(content.finalCta.ctaMessage);
  const deliveryWindow = formatDeliveryWindow(locale, getPackageDeliveryBounds());

  const commitments = isAr
    ? [
        `تسليم خلال ${deliveryWindow}`,
        "الكود وملكية الموقع لك بالكامل",
      ]
    : [
        `Delivery in ${deliveryWindow}`,
        "Full code and domain ownership",
      ];

  return (
    <section className="section-dark relative overflow-hidden isolate [contain:layout_paint_style] section-pad text-main">
      <AmbientGlow />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-6">
            <RevealText
              as="h2"
              text={copy.headline}
              className="text-[clamp(2rem,4.5vw,3.5rem)] font-bold text-main leading-[1.15] mb-4"
            />
            <FadeIn delay={0.07}>
              <p className="text-base sm:text-lg text-secondary max-w-lg leading-relaxed">
                {isAr
                  ? "تواصل معنا مباشرة عبر واتساب لمناقشة فكرتك والبدء في تنفيذ مشروعك."
                  : "Chat directly with us on WhatsApp to discuss your project and get started."}
              </p>
            </FadeIn>
          </div>

          <div className="lg:col-span-6 space-y-8">
            <FadeIn delay={0.1}>
              <ul className="space-y-3.5">
                {commitments.map((label) => (
                  <li key={label} className="text-sm sm:text-base font-medium text-main">
                    {label}
                  </li>
                ))}
              </ul>
            </FadeIn>

            <FadeIn delay={0.14}>
              <div className="flex flex-col sm:flex-row items-center gap-3.5 w-full">
                <WhatsAppLink
                  href={whatsAppUrl}
                  source="final_cta"
                  className="btn-whatsapp !h-13 !px-6 !text-base w-full sm:w-auto"
                >
                  <WhatsAppIcon className="w-5 h-5 fill-current shrink-0 text-white" />
                  <span>{copy.button}</span>
                </WhatsAppLink>

                <Link
                  href={contactHref}
                  className="btn-secondary !h-13 !px-6 !text-base w-full sm:w-auto"
                >
                  <span>{copy.secondary}</span>
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>

        {includeSpeedAudit && (
          <FadeIn delay={0.18} className="w-full mt-12 sm:mt-14">
            <SpeedAuditCta />
          </FadeIn>
        )}
      </div>
    </section>
  );
}
