"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Locale } from "@/content/site";
import { LanguageProvider, useLanguage } from "@/context/LanguageContext";
import { NavProvider } from "@/components/layout/NavContext";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import { FinalCta } from "@/components/sections/FinalCta";
import { FadeIn } from "@/components/ui/FadeIn";
import { SplitText } from "@/components/motion/SplitText";
import { cn } from "@/lib/utils";

interface PageLayoutInnerProps {
  breadcrumb: string;
  badge?: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
  showFinalCta?: boolean;
}

function PageLayoutInner({
  breadcrumb,
  badge,
  title,
  subtitle,
  children,
  showFinalCta = true,
}: PageLayoutInnerProps) {
  const { locale } = useLanguage();
  const isAr = locale === "ar";
  const homeHref = isAr ? "/" : "/en";
  const homeLabel = isAr ? "الرئيسية" : "Home";
  const ChevronIcon = isAr ? ChevronLeft : ChevronRight;

  return (
    <div
      className={`relative min-h-screen bg-bg text-main flex flex-col ${
        isAr ? "font-arabic" : "font-latin"
      }`}
      dir={isAr ? "rtl" : "ltr"}
    >
      {/* Header Navbar */}
      <Navbar />

      {/* Page Hero Header with Architectural Precision Grid */}
      <div className="relative border-b border-subtle bg-surface text-main pt-20 sm:pt-24 pb-10 sm:pb-14 md:pb-16 overflow-hidden workshop-grid-dark">
        {/* Soft Signal Sun Ambient Glow */}
        <div
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
          aria-hidden="true"
        >
          <div className="absolute top-0 start-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(255,106,61,0.12),transparent_70%)]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb Navigation */}
          <FadeIn delay={0} immediate={true}>
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs sm:text-sm text-secondary/70 mb-5 sm:mb-6">
              <Link
                href={homeHref}
                className="hover:text-brand transition-colors"
              >
                {homeLabel}
              </Link>
              <ChevronIcon className="w-3.5 h-3.5 opacity-60 shrink-0" />
              <span className="text-main font-medium">{breadcrumb}</span>
            </nav>
          </FadeIn>

          {/* Eyebrow badge */}
          {badge && (
            <FadeIn delay={0.05} immediate={true}>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-surface-2 text-brand border border-subtle mb-4 shadow-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" />
                <span>{badge}</span>
              </span>
            </FadeIn>
          )}

          {/* Page Title */}
          <FadeIn delay={0.1} immediate={true}>
            <h1
              className={cn(
                "text-2xl sm:text-3xl md:text-5xl font-bold text-main mb-4 [text-wrap:balance]",
                isAr ? "leading-[1.32] tracking-normal" : "leading-[1.14] tracking-tight"
              )}
            >
              {title}
            </h1>
          </FadeIn>

          {/* Page Subtitle */}
          <FadeIn delay={0.15} immediate={true}>
            <p className="text-sm sm:text-base md:text-lg text-secondary max-w-3xl leading-[1.8]">
              {subtitle}
            </p>
          </FadeIn>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1">
        {children}
        {showFinalCta && <FinalCta />}
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating WhatsApp CTA */}
      <FloatingWhatsApp />
    </div>
  );
}

interface PageLayoutProps {
  locale: Locale;
  breadcrumb: string;
  badge?: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
  showFinalCta?: boolean;
}

export function PageLayout(props: PageLayoutProps) {
  return (
    <LanguageProvider locale={props.locale}>
      <NavProvider>
        <PageLayoutInner {...props} />
      </NavProvider>
    </LanguageProvider>
  );
}
