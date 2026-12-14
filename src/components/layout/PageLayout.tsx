"use client";

import { Locale } from "@/content/site";
import { LanguageProvider, useLanguage } from "@/context/LanguageContext";
import { NavProvider } from "@/components/layout/NavContext";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import { FinalCta } from "@/components/sections/FinalCta";
import { AmbientGlow } from "@/components/ui/AmbientGlow";
import { FadeIn } from "@/components/ui/FadeIn";
import { cn } from "@/lib/utils";

interface PageLayoutInnerProps {
  breadcrumb?: string;
  badge?: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
  showFinalCta?: boolean;
  contentTheme?: "light" | "dark";
  fullBleed?: boolean;
  headerAmbientGlow?: boolean;
}

function PageLayoutInner({
  badge,
  title,
  subtitle,
  children,
  showFinalCta = true,
  contentTheme = "light",
  fullBleed = false,
  headerAmbientGlow = false,
}: PageLayoutInnerProps) {
  const { locale } = useLanguage();
  const isAr = locale === "ar";

  return (
    <div
      className={`relative min-h-screen bg-bg text-main flex flex-col ${
        isAr ? "font-arabic" : "font-latin"
      }`}
      dir={isAr ? "rtl" : "ltr"}
    >
      {/* Header Navbar */}
      <Navbar />

      {/* Page Header (Dark) — top padding clears the fixed 48px docked notch cleanly */}
      <div
        className={cn(
          "section-dark transition-colors",
          headerAmbientGlow
            ? "relative overflow-hidden isolate [contain:layout_paint_style] pt-[calc(48px+48px+env(safe-area-inset-top,0px))] pb-14 sm:pb-16 lg:pb-20"
            : "pt-[calc(48px+40px+env(safe-area-inset-top,0px))] pb-12 sm:pt-[calc(48px+48px)] sm:pb-16 md:pb-20"
        )}
      >
        {headerAmbientGlow && <AmbientGlow variant="hero" />}
        <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6">
          {badge && (
            <FadeIn delay={0} immediate>
              <p className="text-sm font-medium text-secondary mb-3">
                {badge}
              </p>
            </FadeIn>
          )}

          <FadeIn delay={0.05} immediate>
            <h1
              className={cn(
                "text-2xl sm:text-3xl md:text-5xl font-bold text-main mb-3 [text-wrap:balance]",
                isAr ? "leading-[1.3] tracking-normal" : "leading-[1.15] tracking-tight"
              )}
            >
              {title}
            </h1>
          </FadeIn>

          <FadeIn delay={0.1} immediate>
            <p className="text-sm sm:text-base md:text-lg text-secondary max-w-2xl leading-relaxed">
              {subtitle}
            </p>
          </FadeIn>
        </div>
      </div>

      {/* Main Page Content */}
      <main
        className={cn(
          "flex-1 w-full",
          contentTheme === "dark" ? "section-dark" : "section-light",
          !fullBleed && "py-12 sm:py-16"
        )}
      >
        {fullBleed ? (
          children
        ) : (
          <div className="max-w-[1200px] w-full mx-auto px-4 sm:px-6">
            {children}
          </div>
        )}
      </main>

      {/* Final CTA Section (Dark) */}
      {showFinalCta && (
        <div className="section-dark">
          <FinalCta />
        </div>
      )}

      {/* Global Footer (Dark) */}
      <div className="section-dark">
        <Footer />
      </div>

      {/* Floating WhatsApp Quick Action */}
      <FloatingWhatsApp />
    </div>
  );
}

export function PageLayout({
  locale,
  ...props
}: PageLayoutInnerProps & { locale: Locale }) {
  return (
    <LanguageProvider locale={locale}>
      <NavProvider>
        <PageLayoutInner {...props} />
      </NavProvider>
    </LanguageProvider>
  );
}
