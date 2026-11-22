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
        className="h-10 px-3.5 sm:px-4 rounded-full border border-black/20 dark:border-white/20 bg-[#0A0A0A] text-white dark:bg-white dark:text-black shadow-[0_12px_32px_-8px_rgba(0,0,0,0.35)] dark:shadow-[0_12px_32px_-8px_rgba(255,255,255,0.2)] flex items-center justify-center gap-2 font-medium text-xs sm:text-sm transition-all duration-200 hover:bg-neutral-800 dark:hover:bg-neutral-200 hover:scale-[1.02] cursor-pointer"
      >
        <WhatsAppIcon className="w-4 h-4 fill-current shrink-0 text-current" />
        <span className="hidden sm:inline-block">
          {content.floatingWhatsApp.buttonText}
        </span>
      </a>
    </aside>
  );
}
