"use client";

import { Check, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { FadeIn } from "@/components/ui/FadeIn";
import { SpeedAuditCta } from "@/components/ui/SpeedAuditCta";
import { ServiceRows } from "@/components/sections/ServiceRows";

export function ServicesView() {
  const { content, locale } = useLanguage();
  const isAr = locale === "ar";
  const { servicesPage } = content;

  const comparisonRows = isAr
    ? [
        {
          aspect: "السرعة والأداء",
          dalyDev: "أقل من 0.8 ثانية (Score 99+)",
          traditional: "3–6 ثوانٍ مع ثقل القوالب",
        },
        {
          aspect: "تجربة الشراء والدفع",
          dalyDev: "سلة سريعة، InstaPay وCOD بنقرة واحدة",
          traditional: "خطوات شراء متعددة ومملة",
        },
        {
          aspect: "مدة التسليم والتشغيل",
          dalyDev: "3 إلى 7 أيام عمل فقط",
          traditional: "3 إلى 6 أسابيع",
        },
      ]
    : [
        {
          aspect: "Speed & Performance",
          dalyDev: "Sub-second (<0.8s, 99+ score)",
          traditional: "3–6s with slow plugin bloat",
        },
        {
          aspect: "Checkout & Payments",
          dalyDev: "One-click cart, COD & InstaPay",
          traditional: "Clunky multi-page checkout",
        },
        {
          aspect: "Delivery Timeline",
          dalyDev: "3 to 7 business days",
          traditional: "3 to 6 weeks",
        },
      ];

  return (
    <div>
      {/* Light Band: 6 Expandable Runbook Service Rows */}
      <section className="section-light py-12 sm:py-16 border-b border-border">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <p className="font-mono text-xs uppercase tracking-widest text-muted mb-6">
            {isAr ? "01 — اختار خدمتك" : "01 — Pick a service"}
          </p>
          <ServiceRows items={servicesPage.catalog} isAr={isAr} source="services" />
        </div>
      </section>

      {/* Dark Band: Custom Code vs Templates Comparison */}
      <section className="section-dark py-16 sm:py-24 border-b border-border">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <FadeIn>
            <div className="max-w-2xl mb-10">
              <p className="font-mono text-xs uppercase tracking-widest text-muted mb-2">
                {isAr ? "02 — الفارق الهندسي" : "02 — ENGINEERING DIFFERENCE"}
              </p>
              <h2 className="text-2xl sm:text-4xl font-bold text-main tracking-tight">
                {isAr
                  ? "لماذا البرمجة بالكود وليست القوالب الجاهزة؟"
                  : "Why Custom Code Beats Generic Templates"}
              </h2>
            </div>

            <div className="border-y border-border overflow-x-auto">
              <table className="w-full text-start text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-border bg-surface-2">
                    <th className="py-4 px-4 sm:px-6 font-mono text-xs uppercase tracking-wider text-muted text-start w-1/3">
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
                <tbody className="divide-y divide-border">
                  {comparisonRows.map((row, idx) => (
                    <tr key={idx} className="hover:bg-surface-2/60 transition-colors">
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
