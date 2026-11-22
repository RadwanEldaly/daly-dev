"use client";

import { Locale } from "@/content/site";
import { LanguageProvider } from "@/context/LanguageContext";
import { NavProvider } from "@/components/layout/NavContext";
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Portfolio } from "@/components/sections/Portfolio";
import { Marquee } from "@/components/motion/Marquee";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { Preloader } from "@/components/motion/Preloader";
import { Cursor } from "@/components/motion/Cursor";
import { landingCopy } from "@/content/landing";
import { FinalCta } from "@/components/sections/FinalCta";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";

interface LandingPageProps {
  locale: Locale;
}

export function LandingPage({ locale }: LandingPageProps) {
  const isArabic = locale === "ar";

  return (
    <LanguageProvider locale={locale}>
      <NavProvider>
        <div
          className={`relative min-h-screen bg-bg text-main flex flex-col ${
            isArabic ? "font-arabic" : "font-latin"
          }`}
          dir={isArabic ? "rtl" : "ltr"}
        >
          <Preloader />
          <SmoothScroll />
          <Cursor />
          <Navbar />

          {/* Slim 4-Block Homepage Architecture */}
          <main className="flex-1">
            {/* 1. Hero */}
            <Hero />

            {/* 2. Full-bleed Signal Marquee Strip */}
            <Marquee items={landingCopy[locale].marquee} />

            {/* 3. 3 Featured Projects with link to /portfolio */}
            <Portfolio featuredOnly />

            {/* 4. Full-bleed Signal Final CTA */}
            <FinalCta />
          </main>

          {/* Footer */}
          <Footer />

          {/* Floating WhatsApp Quick Action */}
          <FloatingWhatsApp />
        </div>
      </NavProvider>
    </LanguageProvider>
  );
}
