"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "@/context/LanguageContext";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { ArrowCircle } from "@/components/ui/ArrowCircle";
import { useNav } from "./NavContext";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface NavItem {
  id: string;
  href: string;
  ar: string;
  en: string;
}

export function Navbar() {
  const { locale } = useLanguage();
  const { setIsMobileMenuOpen: setNavMenuOpen } = useNav();
  const isAr = locale === "ar";
  const pathname = usePathname() || (isAr ? "/" : "/en");
  const isHome = pathname === "/" || pathname === "/en";
  const base = isAr ? "" : "/en";
  const contactHref = `${base}/contact`;
  const navRef = useRef<HTMLElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const showGlass = isScrolled || !isHome;

  const coreNavLinks: NavItem[] = [
    { id: "services", href: `${base}/services`, ar: "خدماتنا", en: "Services" },
    { id: "portfolio", href: `${base}/portfolio`, ar: "أعمالنا", en: "Work" },
    { id: "pricing", href: `${base}/pricing`, ar: "الأسعار", en: "Pricing" },
    { id: "about", href: `${base}/about`, ar: "من نحن", en: "About" },
  ];
  const navLinks: NavItem[] = isHome
    ? [
        ...coreNavLinks,
        { id: "systems", href: `${base}/systems`, ar: "الأنظمة", en: "Systems" },
        { id: "blog", href: `${base}/blog`, ar: "المدونة", en: "Blog" },
        { id: "contact", href: contactHref, ar: "تواصل", en: "Contact" },
        { id: "privacy", href: `${base}/privacy`, ar: "الخصوصية", en: "Privacy" },
      ]
    : coreNavLinks;

  useEffect(() => {
    setIsScrolled(window.scrollY > 80);
    const context = gsap.context(() => {
      ScrollTrigger.create({
        start: 80,
        end: "max",
        onUpdate: () => setIsScrolled(window.scrollY > 80),
      });
    }, navRef);
    return () => context.revert();
  }, []);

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

  const isActive = (item: NavItem) =>
    pathname.replace(/\/$/, "") === item.href.replace(/\/$/, "");
  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <header
      ref={navRef}
      className={cn(
        "hero-navbar fixed inset-x-0 top-0 z-50",
        showGlass && "hero-nav-glass"
      )}
    >
      <nav
        aria-label={isAr ? "التنقل الرئيسي" : "Main navigation"}
        dir={isAr ? "rtl" : "ltr"}
        className="relative mx-auto flex h-[76px] w-full max-w-[1280px] items-center justify-between gap-3 px-5 sm:px-8"
      >
        <Link
          href={isAr ? "/" : "/en"}
          aria-label="Daly Dev Home"
          className="shrink-0 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
        >
          <BrandLogo size="nav" />
        </Link>

        <div
          dir={isAr ? "rtl" : "ltr"}
          className="hero-nav-links absolute hidden items-center gap-7 md:flex lg:gap-9"
        >
          {navLinks.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              aria-current={isActive(item) ? "page" : undefined}
              className={cn(
                "whitespace-nowrap text-[13px] font-medium focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]",
                isActive(item) ? "text-white" : "text-white/65 hover:text-white"
              )}
            >
              {isAr ? item.ar : item.en}
            </Link>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-4">
          <LanguageSwitcher variant="plain" />
          <Link
            href={contactHref}
            className="arrow-pill arrow-pill-primary arrow-pill-compact text-xs font-semibold sm:text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
          >
            <span>{isAr ? "ابدأ مشروعك" : "Start a project"}</span>
            {isHome ? <span aria-hidden="true" className="text-base font-bold">↗</span> : <ArrowCircle direction={isAr ? "rtl" : "ltr"} size="small" />}
          </Link>
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            aria-label={isMobileMenuOpen ? (isAr ? "إغلاق القائمة" : "Close menu") : (isAr ? "فتح القائمة" : "Open menu")}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav-menu"
            className="inline-flex min-h-11 items-center gap-2 rounded-sm px-1 text-xs font-medium text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] md:hidden"
          >
            <span aria-hidden="true" className="flex w-4 flex-col gap-1">
              <span className="h-px w-full bg-current" />
              <span className="h-px w-full bg-current" />
            </span>
            <span>{isAr ? "القائمة" : "Menu"}</span>
          </button>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <>
          <button
            type="button"
            aria-label={isAr ? "إغلاق القائمة" : "Close menu"}
            onClick={closeMenu}
            className="fixed inset-0 z-40 bg-black/55 md:hidden"
          />
          <nav
            id="mobile-nav-menu"
            aria-label={isAr ? "قائمة التنقل" : "Mobile navigation"}
            dir={isAr ? "rtl" : "ltr"}
            className="absolute inset-x-3 top-[calc(100%+0.5rem)] z-50 rounded-2xl border border-white/10 bg-[#111315] p-4 md:hidden"
          >
            <div className="flex flex-col">
              {navLinks.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={closeMenu}
                  aria-current={isActive(item) ? "page" : undefined}
                  className="min-h-12 py-3 text-sm text-white/85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  {isAr ? item.ar : item.en}
                </Link>
              ))}
            </div>
          </nav>
        </>
      )}
    </header>
  );
}
