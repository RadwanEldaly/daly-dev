"use client";

import { Locale } from "@/content/site";
import { LanguageProvider } from "@/context/LanguageContext";
import { NavProvider } from "@/components/layout/NavContext";
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { TechStrip } from "@/components/sections/TechStrip";
import { WorkShowcase } from "@/components/sections/WorkShowcase";
import { Services } from "@/components/sections/Services";
import { Process } from "@/components/sections/Process";
import { Portfolio } from "@/components/sections/Portfolio";
import { Packages } from "@/components/sections/Packages";
import { AboutTeam } from "@/components/sections/AboutTeam";
import { Faq } from "@/components/sections/Faq";
import { SpeedAuditSection } from "@/components/sections/SpeedAuditSection";
import { FinalCta } from "@/components/sections/FinalCta";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { Preloader } from "@/components/motion/Preloader";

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
          {/* Initial Visit Fast & Smooth Preloader Counter (0 -> 100) */}
          <Preloader />

          {/* Smooth Scroll (desktop only, Lenis) */}
          <SmoothScroll />

          {/* 1. Classic Sticky Navbar */}
          <Navbar />

          <main className="flex-1">
            {/* 2. Hero */}
            <Hero />

            {/* 3. Tech Strip */}
            <TechStrip />

            {/* 3.5 Dedicated Selected Work Showcase */}
            <WorkShowcase />

            {/* 4. Services */}
            <Services />

            {/* 5. Process */}
            <Process />

            {/* 6. Portfolio (Featured 3 projects) */}
            <Portfolio featuredOnly />

            {/* 7. Stats band: Skipped as instructed (unverified numbers) */}

            {/* 8. Packages */}
            <Packages />

            {/* 9. About & Team */}
            <AboutTeam />

            {/* 10. FAQ */}
            <Faq />

            {/* 11. Speed Audit Lead Magnet */}
            <SpeedAuditSection />

            {/* 12. Final CTA */}
            <FinalCta />
          </main>

          {/* 13. Footer */}
          <Footer />

          {/* Floating WhatsApp Quick Action */}
          <FloatingWhatsApp />
        </div>
      </NavProvider>
    </LanguageProvider>
  );
}
