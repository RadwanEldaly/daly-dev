"use client";

import Link from "next/link";
import { ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { landingCopy } from "@/content/landing";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { RevealText } from "@/components/motion/RevealText";
import { ServiceRows } from "@/components/sections/ServiceRows";

export function Services({ surface = "dark" }: { surface?: "light" | "dark" }) {
  const { content, locale } = useLanguage();
  const copy = landingCopy[locale].services;
  const isAr = locale === "ar";
  const Arrow = isAr ? ArrowUpLeft : ArrowUpRight;
  const servicesHref = isAr ? "/services" : "/en/services";
  const servicesWhatsAppUrl = buildWhatsAppUrl(
    isAr
      ? "السلام عليكم، أود الاستفسار عن خدمات Daly Dev لمشروعي."
      : "Hello, I'd like to inquire about Daly Dev services for my project."
  );

  return (
    <section id="services" className="section-pad bg-bg text-main transition-colors">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 lg:mb-14">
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

        <ServiceRows items={content.servicesPage.catalog} isAr={isAr} surface={surface} />

        {/* Single WhatsApp CTA for the whole Services section */}
        <div className="mt-8 sm:mt-10 flex justify-start">
          <WhatsAppLink href={servicesWhatsAppUrl} source="services" className="btn-whatsapp">
            <WhatsAppIcon className="w-4 h-4 fill-current shrink-0 text-white" />
            <span>{isAr ? "تواصل لتحديد الخدمة المناسبة" : "Discuss Your Service Needs"}</span>
          </WhatsAppLink>
        </div>
      </div>
    </section>
  );
}
