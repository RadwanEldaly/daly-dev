"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Briefcase,
  GitBranch,
  Home,
  Layers,
  LayoutDashboard,
  Menu,
  MessageSquare,
  Shield,
  Tag,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  NAV_GROUP_LABELS,
  SITE_PAGES,
  getNavHref,
  isNavItemActive,
  type NavGroupId,
  type NavIconName,
  type SitePageItem,
} from "@/content/navigation";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { ArrowButton } from "@/components/ui/ArrowButton";
import { useNav } from "./NavContext";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<NavIconName, LucideIcon> = {
  home: Home,
  briefcase: Briefcase,
  "layout-dashboard": LayoutDashboard,
  layers: Layers,
  tag: Tag,
  "git-branch": GitBranch,
  users: Users,
  "message-square": MessageSquare,
  "book-open": BookOpen,
  shield: Shield,
};

const GROUP_ORDER: NavGroupId[] = ["core", "company", "other"];

export function Navbar() {
  const { locale } = useLanguage();
  const { setIsMobileMenuOpen } = useNav();
  const isAr = locale === "ar";
  const pathname = usePathname() || (isAr ? "/" : "/en");
  const isHome = pathname === "/" || pathname === "/en";
  const contactHref = isAr ? "/contact" : "/en/contact";

  const [isOpen, setIsOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [hasFocusWithin, setHasFocusWithin] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  const notchRef = useRef<HTMLDivElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const lastScrollYRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const wasOpenRef = useRef(false);

  // Sync NavContext for sibling components (e.g. FloatingWhatsApp)
  useEffect(() => {
    setIsMobileMenuOpen(isOpen);
  }, [isOpen, setIsMobileMenuOpen]);

  // Close expanded panel cleanly on route change
  useEffect(() => {
    setIsOpen(false);
    setIsHidden(false);
  }, [pathname]);

  // Track active in-page section when on Home
  useEffect(() => {
    if (!isHome) {
      setActiveSection("");
      return;
    }
    const target = document.getElementById("process");
    if (!target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setActiveSection(entry.isIntersecting ? "process" : "");
        });
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [isHome]);

  // Passive scroll listener with requestAnimationFrame + 6px threshold
  useEffect(() => {
    if (typeof window === "undefined") return;
    lastScrollYRef.current = window.scrollY;

    const onScroll = () => {
      if (rafRef.current !== null) return;
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        const currentY = window.scrollY;
        const delta = currentY - lastScrollYRef.current;

        if (currentY < 8) {
          setIsHidden(false);
          lastScrollYRef.current = currentY;
          return;
        }

        if (isOpen || hasFocusWithin) {
          setIsHidden(false);
          lastScrollYRef.current = currentY;
          return;
        }

        if (delta > 6 && currentY > 80) {
          setIsHidden(true);
          lastScrollYRef.current = currentY;
        } else if (delta < -6) {
          setIsHidden(false);
          lastScrollYRef.current = currentY;
        }
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [isOpen, hasFocusWithin]);

  // Mobile-only body scroll lock when menu is open (< 1024px)
  useEffect(() => {
    if (!isOpen || typeof window === "undefined") return;
    if (window.innerWidth >= 1024) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  // Focus trap + Escape handling inside expanded menu panel
  useEffect(() => {
    if (!isOpen) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        menuBtnRef.current?.focus();
      }
      return;
    }
    wasOpenRef.current = true;

    const container = notchRef.current;
    if (container) {
      const firstLink = container.querySelector<HTMLElement>(
        "#notch-nav-panel a, #notch-nav-panel button"
      );
      firstLink?.focus();
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setIsOpen(false);
        return;
      }

      if (e.key === "Tab" && notchRef.current) {
        const focusables = Array.from(
          notchRef.current.querySelectorAll<HTMLElement>(
            "a[href], button:not([disabled]), [tabindex]:not([tabindex='-1'])"
          )
        ).filter((el) => el.offsetParent !== null);

        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const handleLinkClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, item: SitePageItem) => {
      setIsOpen(false);
      if (item.hash && isHome) {
        const target = document.querySelector(item.hash);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: "smooth" });
        }
      }
    },
    [isHome]
  );

  const handleLogoClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      setIsOpen(false);
      if (isHome) {
        e.preventDefault();
        const reduce =
          typeof window !== "undefined" &&
          window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      }
    },
    [isHome]
  );

  const visibleWhenHidden = isOpen || hasFocusWithin;
  const shouldHide = isHidden && !visibleWhenHidden;

  return (
    <>
      {/* Backdrop click target when panel is open */}
      {isOpen && (
        <div
          aria-hidden="true"
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 transition-opacity duration-200 motion-reduce:transition-none"
        />
      )}

      {/* Docked Notch Container: centered horizontally, touching top edge (top: 0) */}
      <div
        className="fixed top-0 inset-x-0 z-50 flex justify-center pointer-events-none"
        dir={isAr ? "rtl" : "ltr"}
      >
        <div
          ref={notchRef}
          onFocusCapture={() => setHasFocusWithin(true)}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              setHasFocusWithin(false);
            }
          }}
          className={cn(
            "pointer-events-auto bg-[#0A0A0A] text-white border-x border-b border-white/10 rounded-b-3xl",
            "pt-[env(safe-area-inset-top,0px)] shadow-[0_14px_34px_rgba(0,0,0,0.34)]",
            "transition-[transform,opacity] duration-300 ease-out",
            "motion-reduce:transition-none",
            isOpen
              ? "w-[calc(100vw-16px)] max-w-[720px] max-h-[calc(100svh-12px)] overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              : "w-auto",
            shouldHide
              ? "-translate-y-full motion-reduce:translate-y-0 motion-reduce:opacity-0 motion-reduce:pointer-events-none"
              : "translate-y-0 opacity-100"
          )}
        >
          {/* Compact Top Notch Bar */}
          <div className="flex items-center justify-between gap-3 h-12 px-4 sm:px-5 min-w-[232px]">
            <Link
              href={isAr ? "/" : "/en"}
              onClick={handleLogoClick}
              className="inline-flex items-center gap-2 py-1 text-white hover:text-neutral-200 transition-colors rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white shrink-0"
              aria-label="Daly Dev Home"
            >
              <span dir="ltr" className="inline-flex items-center gap-2">
                <Image
                  src="/brand/mark.png"
                  alt=""
                  width={20}
                  height={20}
                  style={{ width: "20px", height: "20px" }}
                  className="shrink-0 object-contain"
                  priority
                />
                <span className="font-bold font-latin text-sm tracking-tight text-white">
                  Daly Dev
                </span>
              </span>
            </Link>

            <div className="h-4 w-px bg-white/15 shrink-0" aria-hidden="true" />

            <button
              ref={menuBtnRef}
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-expanded={isOpen}
              aria-controls="notch-nav-panel"
              aria-label={
                isOpen
                  ? isAr
                    ? "إغلاق القائمة"
                    : "Close menu"
                  : isAr
                    ? "فتح القائمة"
                    : "Open menu"
              }
              className="inline-flex items-center gap-2 min-h-9 px-2.5 rounded-xl text-xs sm:text-[13px] font-medium text-white/90 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white shrink-0"
            >
              <span>{isOpen ? (isAr ? "إغلاق" : "Close") : isAr ? "القائمة" : "Menu"}</span>
              {isOpen ? (
                <X className="w-4 h-4 shrink-0" aria-hidden="true" />
              ) : (
                <Menu className="w-4 h-4 shrink-0" aria-hidden="true" />
              )}
            </button>
          </div>

          {/* Expanded Full-Directory Panel */}
          {isOpen && (
            <div
              id="notch-nav-panel"
              role="dialog"
              aria-modal="true"
              aria-label={isAr ? "قائمة صفحات الموقع" : "Site navigation menu"}
              className="systems-panel-enter px-4 sm:px-6 pb-4 sm:pb-5 pt-2 border-t border-white/10"
            >
              <nav aria-label={isAr ? "جميع الصفحات" : "All pages"} className="space-y-3 sm:space-y-4">
                {GROUP_ORDER.map((groupId) => {
                  const groupItems = SITE_PAGES.filter((p) => p.group === groupId);
                  if (groupItems.length === 0) return null;

                  return (
                    <div key={groupId}>
                      <p
                        className={cn(
                          "text-[11px] font-semibold text-white/45 mb-1.5 sm:mb-2 px-1",
                          isAr ? "leading-[1.6] tracking-normal" : "uppercase tracking-wider"
                        )}
                      >
                        {NAV_GROUP_LABELS[locale][groupId]}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-1.5">
                        {groupItems.map((item) => {
                          const IconComp = ICON_MAP[item.icon];
                          const active = isNavItemActive(
                            item,
                            pathname,
                            locale,
                            activeSection
                          );
                          const href = getNavHref(item, locale, isHome);

                          return (
                            <Link
                              key={item.id}
                              href={href}
                              onClick={(e) => handleLinkClick(e, item)}
                              aria-current={active ? "page" : undefined}
                              className={cn(
                                "group flex items-center gap-3 px-2.5 py-2 sm:p-2.5 rounded-xl border transition-colors text-start focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
                                active
                                  ? "bg-white/[0.14] border-white/25 text-white"
                                  : "bg-transparent border-transparent hover:bg-white/[0.07] hover:border-white/10 text-white/90"
                              )}
                            >
                              <span
                                aria-hidden="true"
                                className={cn(
                                  "h-7 w-7 sm:h-8 sm:w-8 rounded-lg flex items-center justify-center shrink-0 transition-colors",
                                  active
                                    ? "bg-white text-[#0A0A0A]"
                                    : "bg-white/[0.08] text-white/80 group-hover:bg-white/[0.12] group-hover:text-white"
                                )}
                              >
                                <IconComp className="w-3.5 h-3.5 sm:w-4 sm:h-4" strokeWidth={1.9} />
                              </span>

                              <span className="min-w-0 flex-1">
                                <span
                                  className={cn(
                                    "block text-[13px] sm:text-sm font-semibold truncate text-white",
                                    isAr && "leading-[1.45] tracking-normal"
                                  )}
                                >
                                  {item.title[locale]}
                                </span>
                                <span
                                  className={cn(
                                    "block text-[11px] sm:text-xs text-white/60 truncate",
                                    isAr && "leading-[1.6] tracking-normal"
                                  )}
                                >
                                  {item.descriptor[locale]}
                                </span>
                              </span>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </nav>

              {/* Bottom Controls Row: Language Circular Button + Start a Project ArrowButton */}
              <div className="mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                <LanguageSwitcher
                  variant="notch"
                  className="h-10 w-10 min-h-10 min-w-10"
                />

                <ArrowButton
                  variant="primary"
                  size="sm"
                  href={contactHref}
                  onClick={() => setIsOpen(false)}
                >
                  {isAr ? "ابدأ مشروعك" : "Start a project"}
                </ArrowButton>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
