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

  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // In-page active section observer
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
      { rootMargin: "-20% 0px -60% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome]);

  // Close mobile dropdown on route change
  useEffect(() => {
    setOpen(false);
    setIsMobileMenuOpen(false);
  }, [pathname, setIsMobileMenuOpen]);

  // ESC key closes mobile dropdown and returns focus
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        setIsMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, setIsMobileMenuOpen]);

  // Focus trap / initial focus on open
  useEffect(() => {
    if (open && dropdownRef.current) {
      const firstFocusable = dropdownRef.current.querySelector<HTMLElement>("a, button");
      firstFocusable?.focus();
    }
  }, [open]);

  const handleToggleMenu = () => {
    const next = !open;
    setOpen(next);
    setIsMobileMenuOpen(next);
    if (!next) {
      menuButtonRef.current?.focus();
    }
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
    <header className="sticky top-0 z-50 w-full h-16 bg-surface border-b border-border transition-colors">
      <nav
        aria-label={isAr ? "التنقل الرئيسي" : "Main Navigation"}
        className="max-w-[1200px] mx-auto px-4 sm:px-6 h-full flex items-center justify-between gap-4"
      >
        {/* Start side: Logo ("D" mark in brand blue token + Daly Dev) */}
        <Link
          href={isAr ? "/" : "/en"}
          onClick={handleLogoClick}
          className="flex items-center gap-2.5 font-latin font-bold text-base text-main shrink-0 group focus-visible:ring-2 focus-visible:ring-brand rounded-lg"
        >
          <span className="grid place-items-center w-8 h-8 rounded-lg bg-brand text-white text-sm font-bold transition-transform duration-150 group-hover:scale-105">
            D
          </span>
          <span>Daly Dev</span>
        </Link>

        {/* Center: Existing nav links (Desktop) */}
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
                  "text-sm font-medium transition-colors hover:text-brand",
                  active ? "text-brand font-semibold" : "text-secondary"
                )}
              >
                {isAr ? l.ar : l.en}
              </Link>
            );
          })}
        </div>

        {/* End side: Language switch, Theme toggle, Primary CTA */}
        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle className="w-9 h-9 rounded-lg border border-border text-secondary hover:text-main hover:bg-surface-2 transition-colors flex items-center justify-center" />
          <LanguageSwitcher className="h-9 px-3 text-xs rounded-lg border border-border text-secondary hover:text-main hover:bg-surface-2 transition-colors" />
          <Link
            href={contactHref}
            className="btn-primary !h-9 !px-4 !text-xs !rounded-lg"
          >
            <span>{isAr ? "ابدأ مشروعك" : "Start a project"}</span>
          </Link>
        </div>

        {/* Mobile controls (< md) */}
        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle className="w-8 h-8 rounded-lg border border-border text-secondary hover:text-main flex items-center justify-center" />
          <LanguageSwitcher className="h-8 px-2 text-xs rounded-lg border border-border text-secondary hover:text-main" />
          <button
            ref={menuButtonRef}
            type="button"
            onClick={handleToggleMenu}
            aria-expanded={open}
            aria-controls="mobile-nav-panel"
            aria-label={isAr ? (open ? "إغلاق القائمة" : "فتح القائمة") : (open ? "Close menu" : "Open menu")}
            className="w-9 h-9 rounded-lg border border-border flex items-center justify-center text-main hover:bg-surface-2 transition-colors"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile full-width panel under the bar */}
      {open && (
        <div
          id="mobile-nav-panel"
          ref={dropdownRef}
          role="dialog"
          aria-modal="true"
          aria-label={isAr ? "قائمة التنقل" : "Navigation Menu"}
          className="md:hidden absolute top-16 inset-x-0 bg-surface border-b border-border p-4 shadow-lg animate-fade-up"
        >
          <div className="flex flex-col gap-1 pb-4 border-b border-border">
            {navLinks.map((l) => {
              const active = isLinkActive(l);
              return (
                <Link
                  key={l.id}
                  href={isHome ? l.hash : l.href}
                  onClick={(e) => handleLinkClick(e, l)}
                  className={cn(
                    "flex items-center h-10 px-3 rounded-lg text-sm font-medium transition-colors",
                    active
                      ? "text-brand bg-brand-soft font-semibold"
                      : "text-main hover:bg-surface-2"
                  )}
                >
                  {isAr ? l.ar : l.en}
                </Link>
              );
            })}
          </div>

          <div className="pt-3">
            <Link
              href={contactHref}
              onClick={() => {
                setOpen(false);
                setIsMobileMenuOpen(false);
              }}
              className="btn-primary w-full !h-10 !text-sm"
            >
              <span>{isAr ? "ابدأ مشروعك" : "Start a project"}</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
