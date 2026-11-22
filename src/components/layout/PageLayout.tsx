"use client";

import { Locale } from "@/content/site";
import { LanguageProvider, useLanguage } from "@/context/LanguageContext";
import { NavProvider } from "@/components/layout/NavContext";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import { FinalCta } from "@/components/sections/FinalCta";
import { FadeIn } from "@/components/ui/FadeIn";
import { cn } from "@/lib/utils";

interface PageLayoutInnerProps {
  breadcrumb?: string;
  badge?: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
  showFinalCta?: boolean;
}

function PageLayoutInner({
  badge,
  title,
  subtitle,
  children,
  showFinalCta = true,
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

      {/* Page Header (H1 + one-line intro on surface-2, no breadcrumb, no glow/grid) */}
      <div className="bg-surface-2 border-b border-border py-14 sm:py-16 md:py-20 transition-colors">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          {badge && (
            <FadeIn delay={0} immediate>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-surface text-brand border border-border mb-4">
                <span>{badge}</span>
              </div>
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
      <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6 py-12 sm:py-16">
        {children}
      </main>

      {/* Final CTA Section */}
      {showFinalCta && <FinalCta />}

      {/* Global Footer */}
      <Footer />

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
