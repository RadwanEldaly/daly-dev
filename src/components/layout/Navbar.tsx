"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpLeft, ArrowUpRight, Menu, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { useNav } from "./NavContext";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { cn } from "@/lib/utils";

interface NavItem {
  id: string;
  href: string;
  hash: string;
  ar: string;
  en: string;
}

export function Navbar() {
  const { locale } = useLanguage();
  const { setIsMobileMenuOpen } = useNav();
  const isAr = locale === "ar";
  const Arrow = isAr ? ArrowUpLeft : ArrowUpRight;
  const pathname = usePathname() || (isAr ? "/" : "/en");
  const isHome = pathname === "/" || pathname === "/en";
  const base = isAr ? "" : "/en";
  const contactHref = isAr ? "/contact" : "/en/contact";

  const navLinks: NavItem[] = [
    { id: "services", href: `${base}/services`, hash: "#services", ar: "خدماتنا", en: "Services" },
    { id: "process", href: `${base}/#process`, hash: "#process", ar: "كيف نعمل", en: "Process" },
    { id: "portfolio", href: `${base}/portfolio`, hash: "#projects", ar: "أعمالنا", en: "Work" },
    { id: "about", href: `${base}/about`, hash: "#about", ar: "من نحن", en: "About" },
  ];

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const showGlass = isScrolled || !isHome;

  useEffect(() => {
    const updateScroll = () => setIsScrolled(window.scrollY > 80);
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    setIsMobileMenuOpen(isMobileMenuOpen);
    return () => setIsMobileMenuOpen(false);
  }, [isMobileMenuOpen, setIsMobileMenuOpen]);

  useEffect(() => {
    if (!isHome) {
      setActiveSection("");
      return;
    }

    const ids = ["services", "process", "projects", "about"];
    const elements = ids.map((id) => document.getElementById(id)).filter((item): item is HTMLElement => Boolean(item));
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          setActiveSection(entry.target.id === "projects" ? "portfolio" : entry.target.id);
        });
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 }
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMobileMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isMobileMenuOpen]);

  const handleLinkClick = (item: NavItem) => {
    setIsMobileMenuOpen(false);
    if (item.id === "process" && isHome) {
      document.querySelector("#process")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const isLinkActive = (item: NavItem) => {
    if (item.id === "process") return isHome && activeSection === "process";
    if (item.id === "portfolio") return pathname.startsWith(item.href) || activeSection === "portfolio";
    return pathname.replace(/\/$/, "") === item.href.replace(/\/$/, "") || activeSection === item.id;
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 text-white transition-all duration-300",
        showGlass
          ? "border-b border-white/[0.08] bg-[#090D10]/75 shadow-[0_8px_30px_rgba(0,0,0,0.12)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <nav
        aria-label={isAr ? "التنقل الرئيسي" : "Main navigation"}
        dir={isAr ? "rtl" : "ltr"}
        className="relative mx-auto flex h-[76px] w-full max-w-[1280px] items-center justify-between gap-4 px-5 sm:px-8"
      >
        <Link href={isAr ? "/" : "/en"} aria-label="Daly Dev Home" className="shrink-0">
          <BrandLogo size="nav" />
        </Link>

        <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-7 md:flex lg:gap-9">
          {navLinks.map((item) => {
            const active = isLinkActive(item);
            return (
              <Link
                key={item.id}
                href={item.id === "process" && isHome ? item.hash : item.href}
                onClick={() => handleLinkClick(item)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "whitespace-nowrap text-[13px] font-medium transition-colors hover:text-white",
                  active ? "text-white" : "text-white/60"
                )}
              >
                {isAr ? item.ar : item.en}
              </Link>
            );
          })}
        </div>

        <div className="hidden shrink-0 items-center gap-3 md:flex">
          <LanguageSwitcher className="!min-h-9 !min-w-10 !rounded-full !border-white/15 !bg-white/[0.04] !px-3 !py-1 !text-xs !text-white/75 hover:!bg-white/10 hover:!text-white" />
          <Link
            href={contactHref}
            className="inline-flex h-10 items-center gap-2 rounded-full bg-[#F5F7F8] px-5 text-xs font-semibold text-[#090D10] transition-colors hover:bg-white"
          >
            <span>{isAr ? "ابدأ مشروعك" : "Start a project"}</span>
            <Arrow className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <LanguageSwitcher className="!min-h-10 !min-w-10 !rounded-full !border-white/15 !bg-white/[0.04] !px-3 !py-1 !text-xs !text-white" />
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            aria-label={isMobileMenuOpen ? (isAr ? "إغلاق القائمة" : "Close menu") : (isAr ? "فتح القائمة" : "Open menu")}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:bg-white/10"
          >
            {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.button
              type="button"
              aria-label={isAr ? "إغلاق القائمة" : "Close menu"}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 z-[-1] bg-black/55 md:hidden"
            />
            <motion.div
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label={isAr ? "قائمة التنقل" : "Navigation menu"}
              dir={isAr ? "rtl" : "ltr"}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-x-3 top-[calc(100%+8px)] z-50 rounded-2xl border border-white/10 bg-[#10171C] p-3 shadow-2xl md:hidden"
            >
              <div className="flex flex-col gap-1">
                {navLinks.map((item) => (
                  <Link
                    key={item.id}
                    href={item.id === "process" && isHome ? item.hash : item.href}
                    onClick={() => handleLinkClick(item)}
                    className={cn(
                      "flex min-h-12 items-center justify-between rounded-xl px-4 text-sm transition-colors",
                      isLinkActive(item) ? "bg-white/10 text-white" : "text-white/70 hover:bg-white/[0.06] hover:text-white"
                    )}
                  >
                    <span>{isAr ? item.ar : item.en}</span>
                    <Arrow className="h-4 w-4 opacity-50" />
                  </Link>
                ))}
              </div>
              <Link
                href={contactHref}
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-3 flex h-12 items-center justify-center gap-2 rounded-full bg-white text-sm font-semibold text-[#090D10]"
              >
                <span>{isAr ? "ابدأ مشروعك" : "Start a project"}</span>
                <Arrow className="h-4 w-4" />
              </Link>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
