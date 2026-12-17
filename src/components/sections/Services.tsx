"use client";

import { useLanguage } from "@/context/LanguageContext";
import { landingCopy } from "@/content/landing";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { ServiceRows } from "@/components/sections/ServiceRows";

export function Services({ surface = "dark" }: { surface?: "light" | "dark" }) {
  const { content, locale } = useLanguage();
  const copy = landingCopy[locale].services;
  const isAr = locale === "ar";
  const servicesHref = isAr ? "/services" : "/en/services";
  const servicesWhatsAppUrl = buildWhatsAppUrl(
    isAr
      ? "السلام عليكم، أود الاستفسار عن خدمات Daly Dev لمشروعي."
      : "Hello, I'd like to inquire about Daly Dev services for my project."
  );



  return (
    <section id="services" className="section-pad bg-bg text-main transition-colors">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 lg:mb-14"
        >
          <h2 className="text-[clamp(2rem,4.5vw,3.5rem)] font-bold text-main leading-[1.2]">
            {copy.title}
          </h2>

          <Button
            variant="secondary"
            size="md"
            href={servicesHref}
            className="shrink-0 self-start sm:self-auto"
          >
            {copy.more}
          </Button>
        </div>

        <ServiceRows items={content.servicesPage.catalog} isAr={isAr} surface={surface} />

        {/* Single WhatsApp CTA for the whole Services section */}
        <div className="mt-8 sm:mt-10 flex justify-start">
          <Button
            variant="whatsapp"
            size="md"
            href={servicesWhatsAppUrl}
            whatsAppSource="services"
          >
            {isAr ? "تواصل عبر واتساب لتحديد الخدمة" : "Chat on WhatsApp About Your Project"}
          </Button>
        </div>
      </div>
    </section>
  );
}
