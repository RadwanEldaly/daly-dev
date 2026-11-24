"use client";

import { useState } from "react";
import { Gauge, ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackCustomEvent } from "@/components/analytics/Analytics";
import { WhatsAppIcon } from "@/components/ui/Icons";

export function SpeedAuditCta() {
  const { locale } = useLanguage();
  const isAr = locale === "ar";
  const [url, setUrl] = useState("");
  const Arrow = isAr ? ArrowUpLeft : ArrowUpRight;

  const handleAudit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanUrl = url.trim() || "mywebsite.com";
    trackCustomEvent("speed_audit_request", { url: cleanUrl });
    trackCustomEvent("whatsapp_click", {
      whatsapp_source: "speed_audit",
      url: cleanUrl,
    });
    const msg = isAr
      ? `السلام عليكم يا بشمهندس رضوان، حابب أعمل فحص سرعة وأداء مجاني لموقعي: ${cleanUrl}`
      : `Hello Radwan, I would like to request a free speed & performance audit for my website: ${cleanUrl}`;
    window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="card-classic bg-surface p-6 sm:p-8 text-start">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <div className="flex items-center gap-1.5 text-xs font-medium text-secondary">
            <Gauge className="w-3.5 h-3.5 text-muted" />
            <span>{isAr ? "فحص سرعة مجاني" : "Free Speed Audit"}</span>
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-main">
            {isAr ? "شاكك إن موقعك بطيء وبيضيّع منك عملاء؟" : "Wondering if your slow site is losing you sales?"}
          </h3>
          <p className="text-xs sm:text-sm text-secondary leading-relaxed">
            {isAr
              ? "اكتب رابط موقعك وهنبعتلك تقرير سرعة تفصيلي مع أهم المشاكل والحلول على واتساب مجاناً."
              : "Enter your domain and we'll send a full Lighthouse & CWV diagnostic report to your WhatsApp."}
          </p>
        </div>

        <form onSubmit={handleAudit} className="flex flex-col sm:flex-row gap-2.5 w-full md:w-auto shrink-0">
          <input
            type="text"
            required
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            aria-label={isAr ? "رابط موقعك لفحص السرعة" : "Your website domain for speed audit"}
            placeholder={isAr ? "رابط موقعك (domain.com)" : "yourdomain.com"}
            className="h-11 px-3.5 rounded-lg bg-surface-2 border border-border text-xs sm:text-sm text-main placeholder:text-muted focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand w-full sm:w-64 font-mono"
            dir="ltr"
          />
          <button type="submit" className="btn-whatsapp h-11 text-xs sm:text-sm whitespace-nowrap">
            <WhatsAppIcon className="w-4 h-4 fill-current shrink-0 text-white" />
            <span>{isAr ? "افحص موقعك مجاناً" : "Audit My Site"}</span>
            <Arrow className="w-3.5 h-3.5 shrink-0" />
          </button>
        </form>
      </div>
    </div>
  );
}
