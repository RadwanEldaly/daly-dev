"use client";

import { Check, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { formatDeliveryWindow, getPackageDeliveryBounds } from "@/content/pricing";
import { FadeIn } from "@/components/ui/FadeIn";
import { SpeedAuditCta } from "@/components/ui/SpeedAuditCta";
import { ServiceRows } from "@/components/sections/ServiceRows";

export function ServicesView() {
  const { content, locale } = useLanguage();
  const isAr = locale === "ar";
  const { servicesPage } = content;

  const deliveryText = formatDeliveryWindow(locale, getPackageDeliveryBounds());

  const comparisonRows = isAr
    ? [
        {
          aspect: "السرعة والأداء",
          dalyDev: "سريع جداً على الموبايل",
          traditional: "أبطأ بسبب كثرة الإضافات",
        },
        {
          aspect: "تجربة الشراء والدفع",
          dalyDev: "سلة سريعة، InstaPay وCOD بنقرة واحدة",
          traditional: "خطوات شراء متعددة ومملة",
        },
        {
          aspect: "مدة التسليم والتشغيل",
          dalyDev: deliveryText,
          traditional: "مدة تنفيذ أطول",
        },
      ]
    : [
        {
          aspect: "Speed & Performance",
          dalyDev: "Fast mobile loading",
          traditional: "Slower due to heavy plugins",
        },
        {
          aspect: "Checkout & Payments",
          dalyDev: "One-click cart, COD & InstaPay",
          traditional: "Clunky multi-page checkout",
        },
        {
          aspect: "Delivery Timeline",
          dalyDev: deliveryText,
          traditional: "Longer delivery timeline",
        },
      ];

  return (
    <div>
      {/* Light Band: 6 Expandable Runbook Service Rows */}
      <section className="section-light py-12 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <ServiceRows items={servicesPage.catalog} isAr={isAr} surface="light" />
        </div>
      </section>

      {/* Dark Band: Custom Code vs Templates Comparison */}
      <section className="section-dark py-16 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <FadeIn>
            <div className="max-w-2xl mb-10">
              <h2 className="text-2xl sm:text-4xl font-bold text-main tracking-tight">
                {isAr
                  ? "لماذا البرمجة بالكود وليست القوالب الجاهزة؟"
                  : "Why Custom Code Beats Generic Templates"}
              </h2>
            </div>

            <div className="border-y border-border overflow-x-auto">
              <table className="w-full min-w-[540px] text-start text-sm">
                <thead>
                  <tr className="border-b border-border bg-surface-2">
                    <th className="py-4 px-4 sm:px-6 text-sm font-medium text-muted text-start w-1/3">
                      {isAr ? "معيار المقارنة" : "Comparison Aspect"}
                    </th>
                    <th className="py-4 px-4 sm:px-6 font-bold text-main text-start w-1/3">
                      Daly Dev
                    </th>
                    <th className="py-4 px-4 sm:px-6 font-medium text-muted text-start w-1/3">
                      {isAr ? "القوالب والشركات التقليدية" : "Traditional Agencies"}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row, idx) => (
                    <tr key={idx} className="border-t border-border hover:bg-surface-2/60 transition-colors">
                      <td className="py-4 px-4 sm:px-6 font-semibold text-main">
                        {row.aspect}
                      </td>
                      <td className="py-4 px-4 sm:px-6 text-main font-medium">
                        <div className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-whatsapp shrink-0" />
                          <span>{row.dalyDev}</span>
                        </div>
                      </td>
                      <td className="py-4 px-4 sm:px-6 text-secondary">
                        <div className="flex items-center gap-2">
                          <X className="w-4 h-4 text-muted shrink-0" />
                          <span>{row.traditional}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Light Band: Speed Audit CTA */}
      <section className="section-light py-12 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <FadeIn>
            <SpeedAuditCta />
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
