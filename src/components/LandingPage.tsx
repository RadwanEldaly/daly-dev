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
            {/* 2. Hero (Dark) */}
            <Hero />

            {/* 3. Tech Strip (Light) */}
            <div className="section-light border-b border-border">
              <TechStrip />
            </div>

            {/* 3.5 Dedicated Selected Work Showcase (Light) */}
            <div className="section-light border-b border-border">
              <WorkShowcase />
            </div>

            {/* 4. Services (Dark) */}
            <div className="section-dark border-b border-border">
              <Services />
            </div>

            {/* 5. Process (Dark) */}
            <div className="section-dark border-b border-border">
              <Process />
            </div>

            {/* 6. Portfolio (Featured 3 projects - Light) */}
            <div className="section-light border-b border-border">
              <Portfolio featuredOnly />
            </div>

            {/* 8. Packages (Light) */}
            <div className="section-light border-b border-border">
              <Packages />
            </div>

            {/* 9. About & Team (Dark) */}
            <div className="section-dark border-b border-border">
              <AboutTeam />
            </div>

            {/* 10. FAQ (Light) */}
            <div className="section-light border-b border-border">
              <Faq />
            </div>

            {/* 11. Speed Audit Lead Magnet (Light) */}
            <div className="section-light border-b border-border">
              <SpeedAuditSection />
            </div>

            {/* 12. Final CTA (Dark) */}
            <div className="section-dark border-b border-border">
              <FinalCta />
            </div>
          </main>

          {/* 13. Footer (Dark) */}
          <div className="section-dark">
            <Footer />
          </div>

          {/* Floating WhatsApp Quick Action */}
          <FloatingWhatsApp />
        </div>
      </NavProvider>
    </LanguageProvider>
  );
}
