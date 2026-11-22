"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { ArrowUpLeft, ArrowUpRight, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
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

  const navLinks: NavItem[] = [
    { id: "services", href: `${base}/services`, hash: "#services", ar: "خدماتنا", en: "Services" },
    { id: "process", href: `${base}/#process`, hash: "#process", ar: "كيف نعمل", en: "Process" },
    { id: "portfolio", href: `${base}/portfolio`, hash: "#projects", ar: "أعمالنا", en: "Work" },
    { id: "pricing", href: `${base}/pricing`, hash: "#packages", ar: "الأسعار", en: "Pricing" },
    { id: "about", href: `${base}/about`, hash: "#about", ar: "عن الاستوديو", en: "About" },
  ];

  const [isScrolled, setIsScrolled] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);
  const [isTopMobileMenuOpen, setIsTopMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();

  // Scroll threshold monitoring (> 80px)
  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 80 && !isScrolled) {
      setIsScrolled(true);
      setIsTopMobileMenuOpen(false);
    } else if (latest <= 80 && isScrolled) {
      setIsScrolled(false);
      setIsHovered(false);
      setIsMobileDrawerOpen(false);
    }
  });

  // Track active page section on home
  useEffect(() => {
    if (!isHome) {
      setActiveSection("");
      return;
    }

    const sectionIds = ["services", "process", "projects", "packages", "about"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            if (id === "projects") setActiveSection("portfolio");
            else if (id === "packages") setActiveSection("pricing");
            else setActiveSection(id);
          }
        });
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome]);

  // Sync mobile drawer state to NavContext
  useEffect(() => {
    setIsMobileMenuOpen(isMobileDrawerOpen || isTopMobileMenuOpen);
  }, [isMobileDrawerOpen, isTopMobileMenuOpen, setIsMobileMenuOpen]);

  // Route changes close all drawers
  useEffect(() => {
    setIsMobileDrawerOpen(false);
    setIsTopMobileMenuOpen(false);
    setIsHovered(false);
  }, [pathname]);

  // Escape key handler
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMobileDrawerOpen(false);
        setIsTopMobileMenuOpen(false);
        setIsHovered(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Desktop Hover Handlers with 220ms grace delay
  const handleMouseEnter = useCallback(() => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
    setIsHovered(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    hoverTimeoutRef.current = setTimeout(() => {
      setIsHovered(false);
    }, 220);
  }, []);

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isHome) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    setIsMobileDrawerOpen(false);
    setIsTopMobileMenuOpen(false);
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, item: NavItem) => {
    setIsMobileDrawerOpen(false);
    setIsTopMobileMenuOpen(false);
    setIsHovered(false);

    if (isHome) {
      const target = document.querySelector(item.hash);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const isLinkActive = (item: NavItem) => {
    if (isHome) {
      return activeSection === item.id;
    }
    const cleanCurrent = pathname.replace(/\/$/, "");
    const cleanTarget = item.href.replace(/\/$/, "");
    return cleanCurrent === cleanTarget || cleanCurrent.startsWith(`${cleanTarget}/`);
  };

  const contactHref = isAr ? "/contact" : "/en/contact";

  const springConfig = {
    type: "spring",
    stiffness: 380,
    damping: 32,
    mass: 0.85,
  } as const;

  return (
    <>
      {/* =========================================================
          STATE 1: Top of Page Full-Width Header (scrollY <= 80)
         ========================================================= */}
      <motion.header
        initial={{ y: 0, opacity: 1 }}
        animate={{
          y: isScrolled ? -80 : 0,
          opacity: isScrolled ? 0 : 1,
        }}
        transition={springConfig}
        className={cn(
          "sticky top-0 z-40 w-full h-16 bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-black/[0.08] dark:border-white/[0.08] transition-colors",
          isScrolled && "pointer-events-none"
        )}
      >
        <nav
          aria-label={isAr ? "التنقل الرئيسي" : "Main Navigation"}
          className="max-w-[1200px] mx-auto px-4 sm:px-6 h-full flex items-center justify-between gap-4"
        >
          {/* Logo */}
          <Link
            href={isAr ? "/" : "/en"}
            onClick={handleLogoClick}
            className="flex items-center gap-2 shrink-0 focus-visible:ring-2 focus-visible:ring-text rounded-lg"
          >
            <BrandLogo size="nav" />
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            {navLinks.map((l) => {
              const active = isLinkActive(l);
              return (
                <Link
                  key={l.id}
                  href={isHome ? l.hash : l.href}
                  onClick={(e) => handleLinkClick(e, l)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-main",
                    active ? "text-main font-semibold" : "text-secondary"
                  )}
                >
                  {isAr ? l.ar : l.en}
                </Link>
              );
            })}
          </div>

          {/* End Side: Theme, Language, Primary CTA */}
          <div className="hidden md:flex items-center gap-3">
            <ThemeToggle className="w-9 h-9 rounded-xl border border-black/[0.08] dark:border-white/[0.08] text-secondary hover:text-main hover:bg-black/[0.04] dark:hover:bg-white/[0.06] transition-colors flex items-center justify-center" />
            <LanguageSwitcher className="h-9 px-3 text-xs rounded-xl border border-black/[0.08] dark:border-white/[0.08] text-secondary hover:text-main hover:bg-black/[0.04] dark:hover:bg-white/[0.06] transition-colors" />
            <Link
              href={contactHref}
              className="btn-primary !h-9 !px-4 !text-xs !rounded-xl"
            >
              <span>{isAr ? "ابدأ مشروعك" : "Start a project"}</span>
            </Link>
          </div>

          {/* Mobile hamburger (< md) */}
          <div className="flex md:hidden items-center gap-2">
            <ThemeToggle className="w-8 h-8 rounded-lg border border-black/[0.08] dark:border-white/[0.08] text-secondary hover:text-main flex items-center justify-center" />
            <LanguageSwitcher className="h-8 px-2 text-xs rounded-lg border border-black/[0.08] dark:border-white/[0.08] text-secondary hover:text-main" />
            <button
              type="button"
              onClick={() => setIsTopMobileMenuOpen((prev) => !prev)}
              aria-label={isAr ? "القائمة" : "Menu"}
              className="w-9 h-9 rounded-lg border border-black/[0.08] dark:border-white/[0.08] flex items-center justify-center text-main hover:bg-black/[0.04] dark:hover:bg-white/[0.06] transition-colors"
            >
              {isTopMobileMenuOpen ? (
                <X className="w-4 h-4" />
              ) : (
                <div className="flex flex-col gap-1 w-4">
                  <span className="w-full h-0.5 bg-main rounded-full" />
                  <span className="w-full h-0.5 bg-main rounded-full" />
                </div>
              )}
            </button>
          </div>
        </nav>

        {/* Top Mobile Dropdown Panel */}
        <AnimatePresence>
          {isTopMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.15 }}
              className="md:hidden absolute top-16 inset-x-0 bg-white dark:bg-black border-b border-black/[0.08] dark:border-white/[0.08] p-4 shadow-xl"
            >
              <div className="flex flex-col gap-1 pb-4 border-b border-black/[0.08] dark:border-white/[0.08]">
                {navLinks.map((l) => (
                  <Link
                    key={l.id}
                    href={isHome ? l.hash : l.href}
                    onClick={(e) => handleLinkClick(e, l)}
                    className="flex items-center h-10 px-3 rounded-lg text-sm font-medium text-secondary hover:text-main hover:bg-black/[0.04] dark:hover:bg-white/[0.06] transition-colors"
                  >
                    {isAr ? l.ar : l.en}
                  </Link>
                ))}
              </div>
              <div className="pt-3">
                <Link
                  href={contactHref}
                  onClick={() => setIsTopMobileMenuOpen(false)}
                  className="btn-primary w-full !h-10 !text-sm"
                >
                  <span>{isAr ? "ابدأ مشروعك" : "Start a project"}</span>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* =========================================================
          STATE 2 & 3: Morphing Obsidian Notch Navbar (scrollY > 80)
         ========================================================= */}
      <AnimatePresence>
        {isScrolled && (
          <div
            className="fixed top-3.5 inset-x-0 z-50 flex justify-center pointer-events-none px-3"
            dir={isAr ? "rtl" : "ltr"}
          >
            {/* Invisible Hit Area Wrapper for effortless hover */}
            <div
              className="pointer-events-auto p-2 -m-2"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <motion.div
                layout
                initial={{ y: -30, opacity: 0, scale: 0.95 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                exit={{ y: -30, opacity: 0, scale: 0.95 }}
                transition={springConfig}
                className={cn(
                  "relative flex items-center h-11 rounded-full",
                  "bg-neutral-950/95 dark:bg-neutral-900/90 text-white",
                  "border border-white/15 shadow-[0_8px_30px_rgba(0,0,0,0.22)] backdrop-blur-xl",
                  "transition-colors duration-200"
                )}
              >
                {/* Brand Monogram Icon (Always LTR) */}
                <Link
                  href={isAr ? "/" : "/en"}
                  onClick={handleLogoClick}
                  className="flex items-center gap-2 ps-3.5 pe-2.5 py-1 text-white hover:text-neutral-300 transition-colors shrink-0"
                  aria-label="Daly Dev Home"
                >
                  <span dir="ltr" className="font-bold font-latin text-sm tracking-tight text-white flex items-center gap-1.5">
                    <span>D</span>
                    <span className="hidden sm:inline font-medium text-xs text-white/70">Daly Dev</span>
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-white/70 animate-pulse ms-1" />
                </Link>

                <div className="h-3.5 w-px bg-white/20 shrink-0" />

                {/* Desktop Content (Visible when hovered on desktop) */}
                <div className="hidden md:flex items-center">
                  <AnimatePresence mode="wait">
                    {isHovered ? (
                      <motion.div
                        key="expanded-desktop"
                        initial={{ opacity: 0, width: 0 }}
                        animate={{ opacity: 1, width: "auto" }}
                        exit={{ opacity: 0, width: 0 }}
                        transition={springConfig}
                        className="flex items-center gap-1.5 px-3 overflow-hidden whitespace-nowrap"
                      >
                        {navLinks.map((l) => {
                          const active = isLinkActive(l);
                          return (
                            <Link
                              key={l.id}
                              href={isHome ? l.hash : l.href}
                              onClick={(e) => handleLinkClick(e, l)}
                              className={cn(
                                "px-2.5 py-1 rounded-full text-xs font-medium transition-colors",
                                active
                                  ? "text-white bg-white/15 font-semibold"
                                  : "text-white/70 hover:text-white hover:bg-white/10"
                              )}
                            >
                              {isAr ? l.ar : l.en}
                            </Link>
                          );
                        })}

                        <div className="h-3.5 w-px bg-white/20 mx-1 shrink-0" />

                        {/* Controls */}
                        <div className="flex items-center gap-1.5">
                          <ThemeToggle className="w-7 h-7 rounded-full text-white/80 hover:text-white hover:bg-white/15 flex items-center justify-center transition-colors" />
                          <LanguageSwitcher className="h-7 px-2 text-[11px] rounded-full text-white/80 hover:text-white hover:bg-white/15 border-0 transition-colors" />
                          <Link
                            href={contactHref}
                            className="h-7 px-3 rounded-full bg-white text-black font-semibold text-xs inline-flex items-center gap-1 hover:bg-neutral-200 transition-colors"
                          >
                            <span>{isAr ? "ابدأ" : "Start"}</span>
                            <Arrow className="w-3 h-3 shrink-0" />
                          </Link>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="collapsed-desktop"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-2 px-3 text-xs font-medium text-white/80 select-none cursor-pointer"
                      >
                        <span>{isAr ? "القائمة" : "Menu"}</span>
                        <div className="flex flex-col gap-0.5 w-3.5">
                          <span className="w-full h-[1.5px] bg-white/80 rounded-full" />
                          <span className="w-full h-[1.5px] bg-white/80 rounded-full" />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Mobile Trigger Button (< md) */}
                <button
                  type="button"
                  onClick={() => setIsMobileDrawerOpen((prev) => !prev)}
                  className="flex md:hidden items-center gap-2 px-3 py-1 text-xs font-medium text-white/90 select-none cursor-pointer"
                  aria-expanded={isMobileDrawerOpen}
                  aria-label={isAr ? "فتح القائمة" : "Open Menu"}
                >
                  <span>{isAr ? "القائمة" : "Menu"}</span>
                  <div className="flex flex-col gap-0.5 w-3.5">
                    <span className="w-full h-[1.5px] bg-white/90 rounded-full" />
                    <span className="w-full h-[1.5px] bg-white/90 rounded-full" />
                  </div>
                </button>
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* =========================================================
          Mobile Touch Drawer Card (Anchored from the Notch)
         ========================================================= */}
      <AnimatePresence>
        {isScrolled && isMobileDrawerOpen && (
          <>
            {/* Backdrop Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              onClick={() => setIsMobileDrawerOpen(false)}
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs md:hidden"
            />

            {/* Floating Drawer Card */}
            <motion.div
              ref={drawerRef}
              initial={{ y: -20, opacity: 0, scale: 0.96 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: -20, opacity: 0, scale: 0.96 }}
              transition={springConfig}
              className={cn(
                "fixed top-16 inset-x-3 z-50 md:hidden",
                "max-w-md mx-auto rounded-[24px] p-5",
                "bg-neutral-950/95 dark:bg-neutral-900/95 text-white",
                "border border-white/15 shadow-2xl backdrop-blur-2xl"
              )}
              dir={isAr ? "rtl" : "ltr"}
            >
              {/* Header inside drawer */}
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10 text-xs text-white/60">
                <span className="font-mono uppercase tracking-wider">
                  {isAr ? "التنقل السريع" : "Navigation"}
                </span>
                <button
                  type="button"
                  onClick={() => setIsMobileDrawerOpen(false)}
                  className="p-1 rounded-full text-white/70 hover:text-white hover:bg-white/10"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Stacked Links */}
              <div className="flex flex-col gap-1 mb-4">
                {navLinks.map((l) => {
                  const active = isLinkActive(l);
                  return (
                    <Link
                      key={l.id}
                      href={isHome ? l.hash : l.href}
                      onClick={(e) => handleLinkClick(e, l)}
                      className={cn(
                        "flex items-center justify-between h-11 px-3.5 rounded-xl text-sm font-medium transition-colors",
                        active
                          ? "bg-white/15 text-white font-semibold"
                          : "text-white/80 hover:bg-white/10 hover:text-white"
                      )}
                    >
                      <span>{isAr ? l.ar : l.en}</span>
                      <Arrow className="w-3.5 h-3.5 text-white/50" />
                    </Link>
                  );
                })}
              </div>

              {/* Theme & Language Controls */}
              <div className="flex items-center justify-between pt-3 pb-4 border-t border-white/10">
                <div className="flex items-center gap-2">
                  <ThemeToggle className="w-8 h-8 rounded-lg bg-white/10 text-white flex items-center justify-center hover:bg-white/20 transition-colors" />
                  <LanguageSwitcher className="h-8 px-2.5 text-xs rounded-lg bg-white/10 text-white border-0 hover:bg-white/20 transition-colors" />
                </div>
                <span className="font-mono text-[11px] text-white/50">Daly Dev v2.0</span>
              </div>

              {/* CTA Button */}
              <Link
                href={contactHref}
                onClick={() => setIsMobileDrawerOpen(false)}
                className="w-full h-11 rounded-xl bg-white text-black font-semibold text-sm flex items-center justify-center gap-2 hover:bg-neutral-200 transition-colors"
              >
                <span>{isAr ? "ابدأ مشروعك معنا" : "Start Your Project"}</span>
                <Arrow className="w-4 h-4 shrink-0" />
              </Link>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
