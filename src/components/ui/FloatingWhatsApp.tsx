"use client";

import { useEffect, useState } from "react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { useNav } from "@/components/layout/NavContext";
import { useLanguage } from "@/context/LanguageContext";
import { trackCustomEvent } from "@/components/analytics/Analytics";

export function FloatingWhatsApp() {
  const { isMobileMenuOpen } = useNav();
  const { content } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 350) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!visible || isMobileMenuOpen) return null;

  const whatsAppUrl = buildWhatsAppUrl(content.floatingWhatsApp.message);

  return (
    <aside
      aria-label={content.floatingWhatsApp.ariaLabel}
      style={{ bottom: "calc(1.25rem + env(safe-area-inset-bottom, 0px))" }}
      className="fixed end-4 sm:end-6 z-40 transition-all duration-300 animate-fade-up"
    >
      <a
        href={whatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={content.floatingWhatsApp.ariaLabel}
        title={content.floatingWhatsApp.buttonText}
        onClick={() => trackCustomEvent("Contact", { method: "whatsapp_floating" })}
        className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-whatsapp hover:bg-whatsapp-hover text-white shadow-[0_4px_16px_rgba(21,128,61,0.35)] hover:shadow-[0_6px_20px_rgba(21,128,61,0.5)] flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer group"
      >
        <WhatsAppIcon className="w-5 h-5 sm:w-6 sm:h-6 fill-current text-white shrink-0 transition-transform duration-200 group-hover:scale-110" />
      </a>
    </aside>
  );
}
