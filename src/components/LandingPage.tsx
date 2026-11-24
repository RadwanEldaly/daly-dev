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
          <Preloader />
          <SmoothScroll />
          <Navbar />

          <main className="flex-1">
            {/* 1. Hero = dark */}
            <Hero />

            {/* 2. TechStrip = light */}
            <div className="section-light border-y border-border">
              <TechStrip />
            </div>

            {/* 3. WorkShowcase = dark */}
            <div className="section-dark border-b border-border">
              <WorkShowcase />
            </div>

            {/* 4. Services = light */}
            <div className="section-light border-b border-border">
              <Services />
            </div>

            {/* 5. Process = dark */}
            <div className="section-dark border-b border-border">
              <Process />
            </div>

            {/* 6. Portfolio = light */}
            <div className="section-light border-b border-border">
              <Portfolio featuredOnly />
            </div>

            {/* 7. Packages = dark */}
            <div className="section-dark border-b border-border">
              <Packages />
            </div>

            {/* 8. AboutTeam = light */}
            <div className="section-light border-b border-border">
              <AboutTeam />
            </div>

            {/* 9. Faq = dark */}
            <div className="section-dark border-b border-border">
              <Faq />
            </div>

            {/* 10. FinalCta (+ SpeedAuditCta merged inside) = light */}
            <div className="section-light border-b border-border">
              <FinalCta includeSpeedAudit />
            </div>
          </main>

          {/* 11. Footer = dark */}
          <div className="section-dark">
            <Footer />
          </div>

          <FloatingWhatsApp />
        </div>
      </NavProvider>
    </LanguageProvider>
  );
}
