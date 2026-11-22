"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { useNav } from "./NavContext";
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
  const pathname = usePathname() || (isAr ? "/" : "/en");
  const isHome = pathname === "/" || pathname === "/en";
  const base = isAr ? "" : "/en";

  const navLinks: NavItem[] = [
    { id: "services", href: `${base}/services`, hash: "#services", ar: "خدماتنا", en: "Services" },
    { id: "portfolio", href: `${base}/portfolio`, hash: "#projects", ar: "أعمالنا", en: "Work" },
    { id: "pricing", href: `${base}/pricing`, hash: "#packages", ar: "الأسعار", en: "Pricing" },
    { id: "about", href: `${base}/about`, hash: "#about", ar: "عن الاستوديو", en: "About" },
  ];

  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Compact navbar when scrollY >= 80; smooth transition, never hides
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY >= 80);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // IntersectionObserver on on-page section IDs when on home page
  useEffect(() => {
    if (!isHome) {
      setActiveSection("");
      return;
    }

    const sectionIds = ["services", "projects", "packages", "about"];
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
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome]);

  // Close mobile dropdown on route change
  useEffect(() => {
    setOpen(false);
    setIsMobileMenuOpen(false);
  }, [pathname, setIsMobileMenuOpen]);

  // ESC key closes mobile dropdown
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, setIsMobileMenuOpen]);

  // Focus management when dropdown opens
  useEffect(() => {
    if (open && dropdownRef.current) {
      const firstFocusable = dropdownRef.current.querySelector<HTMLElement>(
        "a, button, input"
      );
      firstFocusable?.focus();
    }
  }, [open]);

  const handleToggleMenu = () => {
    const next = !open;
    setOpen(next);
    setIsMobileMenuOpen(next);
  };

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isHome) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, item: NavItem) => {
    setOpen(false);
    setIsMobileMenuOpen(false);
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

  return (
    <header className="fixed top-3 md:top-4 left-1/2 -translate-x-1/2 z-[100] w-[calc(100%-1.5rem)] sm:w-[calc(100%-2rem)] max-w-[800px] pointer-events-none">
      {/* Floating Pill Bar */}
      <nav
        aria-label={isAr ? "التنقل الرئيسي" : "Main Navigation"}
        className={cn(
          "pointer-events-auto relative mx-auto flex items-center justify-between rounded-full border border-subtle bg-surface/85 backdrop-blur-md shadow-md shadow-black/5 dark:shadow-black/25 transition-all duration-300 ease-out",
          scrolled ? "h-[46px] px-3 md:px-4" : "h-[52px] px-3.5 md:px-5"
        )}
      >
        {/* 1. Logo (D badge + Daly Dev wordmark) */}
        <Link
          href={isAr ? "/" : "/en"}
          onClick={handleLogoClick}
          className="flex items-center gap-2 font-latin font-bold text-sm sm:text-base tracking-tight shrink-0 text-main group"
        >
          <span className="grid place-items-center w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-br from-cobalt-light to-cobalt text-white text-xs sm:text-sm font-black transition-transform duration-200 group-hover:scale-105 shadow-xs">
            D
          </span>
          <span className="hidden sm:inline">Daly Dev</span>
        </Link>

        {/* 2. Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-1 lg:gap-1.5">
          {navLinks.map((l) => {
            const active = isLinkActive(l);
            return (
              <Link
                key={l.id}
                href={isHome ? l.hash : l.href}
                onClick={(e) => handleLinkClick(e, l)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative px-2.5 py-1 text-xs sm:text-sm font-semibold rounded-full transition-colors",
                  active
                    ? "text-brand bg-brand-soft"
                    : "text-secondary hover:text-main hover:bg-surface-2/60"
                )}
              >
                <span>{isAr ? l.ar : l.en}</span>
              </Link>
            );
          })}
        </div>

        {/* 3, 4, 5. Desktop Right: Theme Toggle + Language Switch + Primary CTA */}
        <div className="hidden md:flex items-center gap-2">
          <ThemeToggle className="rounded-full w-8 h-8 p-1.5 text-secondary hover:text-main" />
          <LanguageSwitcher className="rounded-full h-8 px-2.5 text-xs" />
          <Link
            href={contactHref}
            className="btn-primary !h-8 !px-3.5 !text-xs !rounded-full whitespace-nowrap"
          >
            <span>{isAr ? "ابدأ مشروعك" : "Start a project"}</span>
          </Link>
        </div>

        {/* Mobile Right (< 768px): Primary CTA + Menu Button */}
        <div className="flex md:hidden items-center gap-2 pointer-events-auto">
          <Link
            href={contactHref}
            className="btn-primary !h-8 !px-3 !text-xs !rounded-full whitespace-nowrap"
          >
            <span>{isAr ? "ابدأ مشروعك" : "Start a project"}</span>
          </Link>

          <button
            type="button"
            onClick={handleToggleMenu}
            aria-expanded={open}
            aria-controls="mobile-dropdown-panel"
            aria-label={isAr ? (open ? "إغلاق القائمة" : "فتح القائمة") : (open ? "Close menu" : "Open menu")}
            className="grid place-items-center w-8 h-8 rounded-full bg-surface-2 text-main border border-subtle transition-colors"
          >
            {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Panel directly under the floating pill */}
      {open && (
        <div
          id="mobile-dropdown-panel"
          ref={dropdownRef}
          role="dialog"
          aria-modal="true"
          aria-label={isAr ? "قائمة التنقل" : "Navigation Menu"}
          className="md:hidden pointer-events-auto mt-2 w-full rounded-2xl border border-subtle bg-surface/95 backdrop-blur-xl p-4 shadow-xl animate-in fade-in slide-in-from-top-2 duration-200"
        >
          {/* Links list */}
          <div className="flex flex-col gap-1.5 pb-3 border-b border-subtle">
            {navLinks.map((l) => {
              const active = isLinkActive(l);
              return (
                <Link
                  key={l.id}
                  href={isHome ? l.hash : l.href}
                  onClick={(e) => handleLinkClick(e, l)}
                  className={cn(
                    "flex items-center justify-between h-10 px-3 rounded-xl text-sm font-semibold transition-colors",
                    active
                      ? "text-brand bg-brand-soft"
                      : "text-main hover:bg-surface-2"
                  )}
                >
                  <span>{isAr ? l.ar : l.en}</span>
                  {active && <span className="w-2 h-2 rounded-full bg-accent" />}
                </Link>
              );
            })}
          </div>

          {/* Controls: Theme & Language */}
          <div className="flex items-center justify-between pt-3 px-1">
            <span className="text-xs text-secondary font-medium">
              {isAr ? "المظهر واللغة:" : "Theme & Language:"}
            </span>
            <div className="flex items-center gap-2">
              <LanguageSwitcher className="rounded-full h-8 px-2.5 text-xs" />
              <ThemeToggle className="rounded-full w-8 h-8 p-1.5" />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
