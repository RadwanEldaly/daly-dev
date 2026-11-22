"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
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

  const whatsAppUrl = buildWhatsAppUrl(content.floatingWhatsApp.message);

  return (
    <AnimatePresence>
      {visible && !isMobileMenuOpen && (
        <motion.aside
          aria-label={content.floatingWhatsApp.ariaLabel}
          initial={{ opacity: 0, scale: 0.85, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 16 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] end-4 sm:bottom-6 sm:end-6 z-40"
        >
          <a
            href={whatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={content.floatingWhatsApp.ariaLabel}
            className="w-[52px] h-[52px] sm:w-auto sm:h-11 sm:px-4 rounded-full sm:rounded-xl bg-gradient-to-br from-[#5B86FF] to-[#2F5BFF] text-white hover:brightness-110 shadow-xl shadow-[#2F5BFF]/30 flex items-center justify-center gap-2 font-bold text-xs transition-transform duration-200 hover:scale-105 active:scale-95"
          >
            <WhatsAppIcon className="w-5 h-5 fill-current shrink-0 text-white" />
            <span className="hidden sm:inline-block font-semibold">
              {content.floatingWhatsApp.buttonText}
            </span>
          </a>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
