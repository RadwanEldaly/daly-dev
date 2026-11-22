"use client";

import { Check, X, Clock } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { FadeIn } from "@/components/ui/FadeIn";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { SpeedAuditCta } from "@/components/ui/SpeedAuditCta";

interface ServiceRowItem {
  id: string;
  title: string;
  line: string;
  chips: string[];
  timeline: string;
}

export function ServicesView() {
  const { locale } = useLanguage();
  const isAr = locale === "ar";

  const services: ServiceRowItem[] = isAr
    ? [
        {
          id: "ecommerce",
          title: "متاجر إلكترونية",
          line: "سلة سريعة، دفع COD وInstaPay، ولوحة طلبات.",
          chips: ["Next.js", "COD", "InstaPay"],
          timeline: "5–7 أيام",
        },
        {
          id: "corporate",
          title: "مواقع شركات",
          line: "حضور رقمي موثوق، تهيئة SEO وسرعة فائقة.",
          chips: ["Next.js", "SEO", "React"],
          timeline: "5–8 أيام",
        },
        {
          id: "landing-pages",
          title: "صفحات هبوط",
          line: "تحويل أعلى لإعلاناتك مع ربط مباشر بواتساب.",
          chips: ["Next.js", "Pixel", "WhatsApp"],
          timeline: "3–4 أيام",
        },
        {
          id: "shopify",
          title: "تطوير Shopify",
          line: "تخصيص ثيمات Liquid وتطوير سلة منزلقة سريعة.",
          chips: ["Shopify", "Liquid", "Cart Drawer"],
          timeline: "3–5 أيام",
        },
      ]
    : [
        {
          id: "ecommerce",
          title: "Online Stores",
          line: "Fast cart, COD & InstaPay verification, order panel.",
          chips: ["Next.js", "COD", "InstaPay"],
          timeline: "5–7 days",
        },
        {
          id: "corporate",
          title: "Company Sites",
          line: "Trusted digital presence, Core SEO, and blazing speed.",
          chips: ["Next.js", "SEO", "React"],
          timeline: "5–8 days",
        },
        {
          id: "landing-pages",
          title: "Landing Pages",
          line: "High-converting ad pages with direct WhatsApp routing.",
          chips: ["Next.js", "Pixel", "WhatsApp"],
          timeline: "3–4 days",
        },
        {
          id: "shopify",
          title: "Shopify Dev",
          line: "Custom Liquid sections, slide-out drawer, fast UX.",
          chips: ["Shopify", "Liquid", "Cart Drawer"],
          timeline: "3–5 days",
        },
      ];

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
    <div className="section-y bg-bg text-main">
      <div className="container-x">
        {/* Services Rows List */}
        <div className="space-y-4 sm:space-y-5 mb-16 sm:mb-20">
          {services.map((item, idx) => {
            const whatsAppUrl = buildWhatsAppUrl(
              isAr
                ? `السلام عليكم، حابب أطلب خدمة ${item.title} مع Daly Dev.`
                : `Hello, I'd like to order ${item.title} with Daly Dev.`
            );

            return (
              <FadeIn key={item.id} delay={0.05 * idx}>
                <div className="rounded-2xl border border-subtle bg-surface p-5 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5 hover:border-border-strong transition-colors">
                  {/* Title & Line */}
                  <div className="space-y-1.5 min-w-0 md:max-w-md lg:max-w-lg">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#19E3C8]" />
                      <h2 className="text-xl sm:text-2xl font-bold text-main">
                        {item.title}
                      </h2>
                    </div>
                    <p className="text-sm sm:text-base text-secondary leading-relaxed">
                      {item.line}
                    </p>
                  </div>

                  {/* 3 Chips & Timeline */}
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="flex items-center gap-1.5">
                      {item.chips.map((chip) => (
                        <span
                          key={chip}
                          className="px-2.5 py-1 rounded-md bg-surface-2 border border-subtle text-xs font-mono font-medium text-secondary"
                        >
                          {chip}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-1.5 text-xs text-muted font-medium px-2 py-1 rounded bg-surface-2/60">
                      <Clock className="w-3.5 h-3.5 text-[#5B86FF]" />
                      <span>{item.timeline}</span>
                    </div>
                  </div>

                  {/* CTA Action */}
                  <div className="shrink-0 pt-2 md:pt-0">
                    <a
                      href={whatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary w-full md:w-auto"
                      data-magnetic
                    >
                      <WhatsAppIcon className="w-4 h-4 fill-current shrink-0" />
                      <span>{isAr ? "اطلب على واتساب" : "Order on WhatsApp"}</span>
                    </a>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>

        {/* 3-Row Architecture Comparison Matrix */}
        <FadeIn>
          <div className="section-head text-center max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border-strong bg-surface text-xs font-semibold text-main mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#19E3C8]" />
              <span>{isAr ? "الفارق الهندسي" : "Engineering Difference"}</span>
            </span>
            <h3 className="section-title text-[clamp(1.75rem,5vw,2.75rem)]">
              {isAr ? "ليه تختار Daly Dev؟" : "Why Daly Dev?"}
            </h3>
          </div>

          <div className="rounded-2xl border border-subtle bg-surface overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-start text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-subtle bg-surface-2">
                    <th className="py-4 px-4 sm:px-6 text-start font-semibold text-main">
                      {isAr ? "وجه المقارنة" : "Criteria"}
                    </th>
                    <th className="py-4 px-4 sm:px-6 text-start font-bold text-brand bg-brand-soft">
                      Daly Dev (Next.js)
                    </th>
                    <th className="py-4 px-4 sm:px-6 text-start font-semibold text-muted">
                      {isAr ? "الوكالات التقليدية" : "Traditional Agencies"}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-subtle">
                  {comparisonRows.map((row, idx) => (
                    <tr key={idx} className="hover:bg-surface-2/40 transition-colors">
                      <td className="py-4 px-4 sm:px-6 font-bold text-main">
                        {row.aspect}
                      </td>
                      <td className="py-4 px-4 sm:px-6 text-secondary bg-brand-soft/50">
                        <div className="flex items-center gap-2 font-medium">
                          <Check className="w-4 h-4 text-brand shrink-0" />
                          <span>{row.dalyDev}</span>
                        </div>
                      </td>
                      <td className="py-4 px-4 sm:px-6 text-muted">
                        <div className="flex items-center gap-2">
                          <X className="w-4 h-4 text-secondary/50 shrink-0" />
                          <span>{row.traditional}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </FadeIn>

        {/* Free Speed Audit Lead Magnet */}
        <FadeIn className="mt-14 sm:mt-20">
          <SpeedAuditCta />
        </FadeIn>
      </div>
    </div>
  );
}
