"use client";

import Link from "next/link";
import { ArrowUpLeft, ArrowUpRight, Check } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { FadeIn } from "@/components/ui/FadeIn";
import { RevealText } from "@/components/motion/RevealText";
import { SpeedAuditCta } from "@/components/ui/SpeedAuditCta";
import { useLanguage } from "@/context/LanguageContext";
import { landingCopy } from "@/content/landing";

export function FinalCta({ includeSpeedAudit = false }: { includeSpeedAudit?: boolean }) {
  const { content, locale } = useLanguage();
  const copy = landingCopy[locale].cta;
  const isAr = locale === "ar";
  const Arrow = isAr ? ArrowUpLeft : ArrowUpRight;
  const contactHref = isAr ? "/contact" : "/en/contact";
  const whatsAppUrl = buildWhatsAppUrl(content.finalCta.ctaMessage);

  const commitments = isAr
    ? [
        { num: "01", label: "تسليم خلال 3–7 أيام" },
        { num: "02", label: "30 يوم تعديلات مجانية" },
        { num: "03", label: "الكود ملكك بالكامل" },
      ]
    : [
        { num: "01", label: "Delivery in 3–7 days" },
        { num: "02", label: "30 days free revisions" },
        { num: "03", label: "100% code ownership" },
      ];

  return (
    <section className="py-14 lg:py-20 bg-bg text-main transition-colors">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Start Column: Eyebrow + Heading + One-line Sub */}
          <div className="lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-widest text-muted mb-3">
              {isAr ? "04 — ابدأ الآن" : "04 — START NOW"}
            </p>
            <RevealText
              as="h2"
              text={copy.headline}
              className="text-[clamp(2rem,4.5vw,3.5rem)] font-bold text-main leading-[1.15] mb-4"
            />
            <FadeIn delay={0.07}>
              <p className="text-base sm:text-lg text-secondary max-w-lg leading-relaxed">
                {isAr
                  ? "تواصل معنا مباشرة عبر واتساب لمناقشة فكرتك والبدء في تنفيذ مشروعك خلال أيام."
                  : "Chat directly with us on WhatsApp to discuss your project and get started in days."}
              </p>
            </FadeIn>
          </div>

          {/* End Column: 3 Hairline Commitments + 56px CTAs */}
          <div className="lg:col-span-6 space-y-8">
            <FadeIn delay={0.1}>
              <div className="border-b border-border">
                {commitments.map((item) => (
                  <div
                    key={item.num}
                    className="border-t border-border py-4 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-xs text-muted tabular-nums" dir="ltr">
                        {item.num}
                      </span>
                      <span className="text-sm sm:text-base font-medium text-main">
                        {item.label}
                      </span>
                    </div>
                    <Check className="w-4 h-4 text-[#15803D] shrink-0" />
                  </div>
                ))}
              </div>
            </FadeIn>

            <FadeIn delay={0.14}>
              <div className="flex flex-col sm:flex-row items-center gap-3.5 w-full">
                <WhatsAppLink
                  href={whatsAppUrl}
                  source="final_cta"
                  className="btn-whatsapp !h-14 !px-6 !text-base w-full sm:w-auto"
                >
                  <WhatsAppIcon className="w-5 h-5 fill-current shrink-0 text-white" />
                  <span>{copy.button}</span>
                </WhatsAppLink>

                <Link
                  href={contactHref}
                  className="btn-secondary !h-14 !px-6 !text-base w-full sm:w-auto group"
                >
                  <span>{copy.secondary}</span>
                  <Arrow className="w-4 h-4 shrink-0" />
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>

        {/* SpeedAuditCard merged inside FinalCta (no own background band) */}
        {includeSpeedAudit && (
          <FadeIn delay={0.18} className="w-full mt-14 sm:mt-16">
            <SpeedAuditCta />
          </FadeIn>
        )}
      </div>
    </section>
  );
}
