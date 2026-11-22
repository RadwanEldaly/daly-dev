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
    <div className="py-6 bg-bg text-main">
      {/* Services Rows List */}
      <div className="space-y-5 mb-16 sm:mb-20">
        {services.map((item, idx) => {
          const whatsAppUrl = buildWhatsAppUrl(
            isAr
              ? `السلام عليكم، حابب أطلب خدمة ${item.title} مع Daly Dev.`
              : `Hello, I'd like to order ${item.title} with Daly Dev.`
          );

          return (
            <FadeIn key={item.id} delay={0.05 * idx}>
              <div className="card-classic p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5 bg-surface">
                {/* Title & Line */}
                <div className="space-y-1.5 min-w-0 md:max-w-md lg:max-w-lg">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-brand" />
                    <h2 className="text-xl sm:text-2xl font-bold text-main">
                      {item.title}
                    </h2>
                  </div>
                  <p className="text-sm sm:text-base text-secondary leading-relaxed">
                    {item.line}
                  </p>
                </div>

                {/* Chips & Timeline */}
                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex items-center gap-1.5">
                    {item.chips.map((chip) => (
                      <span
                        key={chip}
                        className="px-2.5 py-1 rounded-md bg-surface-2 border border-border text-xs font-medium font-latin text-secondary"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-1 text-xs text-muted font-medium px-2.5 py-1 rounded-md bg-surface-2 border border-border">
                    <Clock className="w-3.5 h-3.5 text-brand" />
                    <span>{item.timeline}</span>
                  </div>

                  <a
                    href={whatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp !h-9 !px-4 !text-xs !rounded-lg"
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5 fill-current shrink-0 text-white" />
                    <span>{isAr ? "طلب الخدمة" : "Order Service"}</span>
                  </a>
                </div>
              </div>
            </FadeIn>
          );
        })}
      </div>

      {/* Comparison Table: Daly Dev vs Traditional */}
      <FadeIn className="mb-16 sm:mb-20">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-soft text-brand text-xs font-semibold mb-2">
            <span>{isAr ? "الفارق الهندسي" : "Engineering Difference"}</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-main">
            {isAr ? "لماذا البرمجة بالكود وليست القوالب الجاهزة؟" : "Why Custom Code Beats Generic Templates"}
          </h2>
        </div>

        <div className="card-classic overflow-hidden bg-surface">
          <div className="overflow-x-auto">
            <table className="w-full text-start text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-border bg-surface-2">
                  <th className="py-4 px-4 sm:px-6 font-bold text-main text-start w-1/3">
                    {isAr ? "معيار المقارنة" : "Comparison Aspect"}
                  </th>
                  <th className="py-4 px-4 sm:px-6 font-bold text-brand text-start w-1/3 bg-brand-soft/40">
                    Daly Dev
                  </th>
                  <th className="py-4 px-4 sm:px-6 font-bold text-muted text-start w-1/3">
                    {isAr ? "القوالب والشركات التقليدية" : "Traditional Agencies"}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {comparisonRows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-surface-2/40 transition-colors">
                    <td className="py-4 px-4 sm:px-6 font-semibold text-main">
                      {row.aspect}
                    </td>
                    <td className="py-4 px-4 sm:px-6 text-main font-medium bg-brand-soft/10">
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
        </div>
      </FadeIn>

      {/* Speed Audit Card */}
      <FadeIn>
        <SpeedAuditCta />
      </FadeIn>
    </div>
  );
}
