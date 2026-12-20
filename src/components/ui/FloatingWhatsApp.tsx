"use client";

import { useEffect, useState } from "react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { useNav } from "@/components/layout/NavContext";
import { useLanguage } from "@/context/LanguageContext";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";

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
    <WhatsAppLink
      href={whatsAppUrl}
      source="floating"
      aria-label={content.floatingWhatsApp.ariaLabel}
      title={content.floatingWhatsApp.buttonText}
      style={{ bottom: "calc(1.25rem + env(safe-area-inset-bottom, 0px))" }}
      className="floating-whatsapp fixed end-4 sm:end-6 z-40 w-12 h-12 rounded-full bg-whatsapp hover:bg-whatsapp-hover text-white flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer group"
    >
      <WhatsAppIcon className="w-6 h-6 fill-current text-white shrink-0 transition-transform duration-200 group-hover:scale-110" />
    </WhatsAppLink>
  );
}
