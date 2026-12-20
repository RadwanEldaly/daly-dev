"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { useNav } from "./NavContext";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { ArrowCircle } from "@/components/ui/ArrowCircle";
import { cn } from "@/lib/utils";

interface NavItem {
  id: string;
  href: string;
  ar: string;
  en: string;
}

type NavTheme = "light" | "dark";

const NAV_ITEMS: NavItem[] = [
  { id: "home", href: "/", ar: "الرئيسية", en: "Home" },
  { id: "services", href: "/services", ar: "خدماتنا", en: "Services" },
  { id: "portfolio", href: "/portfolio", ar: "أعمالنا", en: "Work" },
  { id: "pricing", href: "/pricing", ar: "الأسعار", en: "Pricing" },
  { id: "about", href: "/about", ar: "من نحن", en: "About" },
  { id: "systems", href: "/systems", ar: "الأنظمة", en: "Systems" },
  { id: "blog", href: "/blog", ar: "المدونة", en: "Journal" },
  { id: "contact", href: "/contact", ar: "تواصل", en: "Contact" },
  { id: "privacy", href: "/privacy", ar: "الخصوصية", en: "Privacy" },
];

function getThemeFromPoint(x: number, y: number): NavTheme {
  let element = document.elementFromPoint(x, y) as HTMLElement | null;

  while (element && element !== document.body) {
    const declaredTheme = element.dataset.navTheme;
    if (declaredTheme === "light" || declaredTheme === "dark") return declaredTheme;
    if (element.classList.contains("section-light")) return "light";
    if (element.classList.contains("section-dark")) return "dark";

    const background = window.getComputedStyle(element).backgroundColor;
    const channels = background.match(/[\d.]+/g)?.map(Number);
    if (channels && channels.length >= 3 && (channels[3] ?? 1) > 0.02) {
      const [red = 0, green = 0, blue = 0] = channels;
      const luminance = (0.2126 * red + 0.7152 * green + 0.0722 * blue) / 255;
      return luminance > 0.52 ? "light" : "dark";
    }

    element = element.parentElement;
  }

  return "dark";
}

export function Navbar() {
  const { locale } = useLanguage();
  const { setIsMobileMenuOpen: setNavMenuOpen } = useNav();
  const isAr = locale === "ar";
  const pathname = usePathname() || (isAr ? "/" : "/en");
  const base = isAr ? "" : "/en";
  const contactHref = `${base}/contact`;
  const navRef = useRef<HTMLElement>(null);
  const [navTheme, setNavTheme] = useState<NavTheme>("dark");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = NAV_ITEMS.map((item) => ({
    ...item,
    href: item.id === "home" ? (isAr ? "/" : "/en") : `${base}${item.href}`,
  }));

  useLayoutEffect(() => {
    let frame = 0;

    const updateTheme = () => {
      const header = navRef.current;
      if (!header) return;
      const bounds = header.getBoundingClientRect();
      const x = Math.min(window.innerWidth - 1, Math.max(0, bounds.left + bounds.width / 2));
      const y = Math.min(window.innerHeight - 1, Math.max(0, bounds.bottom + 1));
      setNavTheme(getThemeFromPoint(x, y));
    };

    const syncTheme = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateTheme);
    };

    const observedSections = document.querySelectorAll<HTMLElement>(
      ".section-dark, .section-light, [data-nav-theme]"
    );
    const observer = new IntersectionObserver(syncTheme, {
      rootMargin: "0px 0px -82% 0px",
      threshold: [0, 0.01, 0.1],
    });

    observedSections.forEach((section) => observer.observe(section));
    window.addEventListener("scroll", syncTheme, { passive: true });
    window.addEventListener("resize", syncTheme);
    updateTheme();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", syncTheme);
      window.removeEventListener("resize", syncTheme);
    };
  }, [pathname]);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    setNavMenuOpen(isMobileMenuOpen);
  }, [isMobileMenuOpen, setNavMenuOpen]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMobileMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isMobileMenuOpen]);

  const normalizedPath = pathname.replace(/\/$/, "") || "/";
  const isActive = (item: NavItem) => {
    const itemPath = item.href.replace(/\/$/, "") || "/";
    return normalizedPath === itemPath ||
      (item.id !== "home" && normalizedPath.startsWith(itemPath + "/"));
  };
  const closeMenu = () => setIsMobileMenuOpen(false);
  const foreground = navTheme === "light" ? "#0A0A0A" : "#FFFFFF";

  return (
    <header
      ref={navRef}
      className="hero-navbar fixed inset-x-0 top-0 z-50 text-current"
      style={{ color: foreground }}
    >
      <nav
        aria-label={isAr ? "التنقل الرئيسي" : "Main navigation"}
        dir={isAr ? "rtl" : "ltr"}
        className="hero-navbar__inner relative mx-auto flex h-16 w-full max-w-[1600px] items-center justify-between gap-2 px-4 transition-[color] duration-300 sm:h-[72px] sm:px-6 lg:px-10"
      >
        <Link
          href={isAr ? "/" : "/en"}
          aria-label="Daly Dev Home"
          className="relative z-20 shrink-0 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
        >
          <BrandLogo size="nav" tone={navTheme === "dark" ? "light" : "dark"} />
        </Link>

        <div
          dir={isAr ? "rtl" : "ltr"}
          className="hero-nav-links absolute hidden items-center gap-3 xl:flex 2xl:gap-4"
        >
          {navLinks.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              aria-current={isActive(item) ? "page" : undefined}
              className={cn(
                "relative whitespace-nowrap py-2 text-[11px] font-semibold transition-opacity duration-200 2xl:text-xs",
                isActive(item) ? "opacity-100" : "opacity-65 hover:opacity-100",
                "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-center after:scale-x-0 after:bg-current after:transition-transform after:duration-200",
                isActive(item) && "after:scale-x-100"
              )}
            >
              {isAr ? item.ar : item.en}
            </Link>
          ))}
        </div>

        <div className="relative z-20 flex shrink-0 items-center">
          <div className="hidden items-center gap-2 sm:gap-3 xl:flex">
            <LanguageSwitcher variant="plain" className="text-current" />
            <Link
              href={contactHref}
              aria-label={isAr ? "ابدأ مشروعك" : "Start a project"}
              className="arrow-pill arrow-pill-secondary hero-cta hero-cta--nav shrink-0 text-xs font-semibold text-current focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current sm:text-sm"
              style={{
                "--cta-circle-bg": foreground,
                "--cta-circle-ink": navTheme === "light" ? "#FFFFFF" : "#000000",
              } as React.CSSProperties}
            >
              <span className="hero-cta__label">
                <span className="hero-cta__label-default">{isAr ? "ابدأ مشروعك" : "Start a project"}</span>
                <span className="hero-cta__label-hover" aria-hidden="true">{isAr ? "يلا نبدأ" : "Go a Project"}</span>
              </span>
              <ArrowCircle direction={isAr ? "rtl" : "ltr"} />
            </Link>
          </div>
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            aria-label={
              isMobileMenuOpen
                ? isAr ? "إغلاق القائمة" : "Close menu"
                : isAr ? "فتح القائمة" : "Open menu"
            }
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav-menu"
            className="nav-menu-trigger relative z-[80] inline-flex min-h-11 items-center gap-2 px-3 text-xs font-semibold text-current focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current xl:hidden"
          >
            <span aria-hidden="true" className="flex w-4 flex-col gap-1">
              <span className="h-px w-full bg-current" />
              <span className="h-px w-full bg-current" />
            </span>
            <span>{isAr ? "القائمة" : "Menu"}</span>
          </button>
        </div>
      </nav>

      {isMobileMenuOpen && typeof document !== "undefined" && createPortal(
        <>
            <button
              type="button"
              aria-label={isAr ? "إغلاق القائمة" : "Close menu"}
              onClick={closeMenu}
              className="nav-menu-backdrop fixed inset-0 z-[9998] bg-black/55 xl:hidden"
            />
            <nav
              id="mobile-nav-menu"
              aria-label={isAr ? "قائمة التنقل" : "Mobile navigation"}
              dir={isAr ? "rtl" : "ltr"}
              className="nav-mobile-panel fixed inset-x-3 top-[calc(4rem+0.5rem)] z-[9999] max-h-[calc(100svh-5rem)] overscroll-contain overflow-y-auto p-4 text-white touch-pan-y sm:top-[calc(4.5rem+0.5rem)] xl:hidden"
            >
              <div className="flex flex-col">
                {navLinks.map((item) => (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={closeMenu}
                    aria-current={isActive(item) ? "page" : undefined}
                    className={cn(
                      "nav-mobile-link flex min-h-12 items-center border-b border-white/10 py-3 text-sm font-semibold transition-colors last:border-b-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
                      isActive(item) ? "text-white" : "text-white/65 hover:text-white"
                    )}
                  >
                    {isAr ? item.ar : item.en}
                  </Link>
                ))}
              </div>
              <div className="mt-4 flex flex-col gap-3 border-t border-white/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
                <Link
                  href={contactHref}
                  onClick={closeMenu}
                  aria-label={isAr ? "ابدأ مشروعك" : "Start a project"}
                  className="arrow-pill arrow-pill-secondary hero-cta hero-cta--nav inline-flex w-full justify-between text-sm font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-auto"
                  style={{
                    "--cta-circle-bg": "#FFFFFF",
                    "--cta-circle-ink": "#090909",
                  } as React.CSSProperties}
                >
                  <span className="hero-cta__label">
                    <span className="hero-cta__label-default">{isAr ? "ابدأ مشروعك" : "Start a project"}</span>
                    <span className="hero-cta__label-hover" aria-hidden="true">{isAr ? "يلا نبدأ" : "Let’s start"}</span>
                  </span>
                  <ArrowCircle direction={isAr ? "rtl" : "ltr"} />
                </Link>
                <div className="flex min-h-11 items-center justify-start text-white">
                  <LanguageSwitcher variant="plain" className="text-white" />
                </div>
              </div>
            </nav>
        </>,
        document.body
      )}
    </header>
  );
}
