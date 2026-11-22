"use client";

import { useEffect, useState } from "react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { useNav } from "@/components/layout/NavContext";
import { useLanguage } from "@/context/LanguageContext";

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
      className="fixed bottom-5 end-4 sm:bottom-6 sm:end-6 z-40 transition-all duration-300 animate-fade-up"
    >
      <a
        href={whatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={content.floatingWhatsApp.ariaLabel}
        className="h-10 px-3 sm:px-4 rounded-lg bg-whatsapp text-white hover:bg-whatsapp-hover shadow-md flex items-center justify-center gap-2 font-medium text-xs sm:text-sm transition-colors cursor-pointer"
      >
        <WhatsAppIcon className="w-4 h-4 fill-current shrink-0 text-white" />
        <span className="hidden sm:inline-block">
          {content.floatingWhatsApp.buttonText}
        </span>
      </a>
    </aside>
  );
}
