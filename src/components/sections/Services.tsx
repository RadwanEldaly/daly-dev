"use client";

import { useEffect, useRef } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { landingCopy } from "@/content/landing";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { ensureGsap } from "@/lib/gsap";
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

  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const { gsap } = ensureGsap();
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-services-scrub]",
          { opacity: 0.15, y: 24, scale: 0.985 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            stagger: 0.1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 90%",
              end: "top 58%",
              scrub: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="services" className="section-pad bg-bg text-main transition-colors">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div
          data-services-scrub
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 lg:mb-14 will-change-[transform,opacity]"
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
        <div data-services-scrub className="mt-8 sm:mt-10 flex justify-start will-change-[transform,opacity]">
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
