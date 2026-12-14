"use client";

import { Locale } from "@/content/site";
import { LanguageProvider } from "@/context/LanguageContext";
import { NavProvider } from "@/components/layout/NavContext";
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { WorkShowcase } from "@/components/sections/WorkShowcase";
import { Services } from "@/components/sections/Services";
import { WhyDalyDev } from "@/components/sections/WhyDalyDev";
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
            {/* 1. Hero (dark, with frosted TechStrip marquee at bottom) */}
            <Hero />

            {/* 2. WorkShowcase = light */}
            <div className="section-light">
              <WorkShowcase />
            </div>

            {/* 3. Services = dark */}
            <div className="section-dark">
              <Services surface="dark" />
            </div>

            {/* 4. WhyDalyDev + Process = light */}
            <div className="section-light">
              <WhyDalyDev />
              <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
                <div className="border-t border-border" />
              </div>
              <Process />
            </div>

            {/* 5. Portfolio = dark */}
            <div className="section-dark">
              <Portfolio featuredOnly />
            </div>

            {/* 6. Packages = light (featured card uses Hero video) */}
            <div className="section-light">
              <Packages />
            </div>

            {/* 7. AboutTeam = dark */}
            <div className="section-dark">
              <AboutTeam />
            </div>

            {/* 8. Faq = light */}
            <div className="section-light">
              <Faq />
            </div>

            {/* 9. FinalCta (+ SpeedAuditCta merged inside) = dark */}
            <div className="section-dark">
              <FinalCta includeSpeedAudit />
            </div>
          </main>

          {/* 10. Footer = dark (seamless transition from FinalCta) */}
          <div className="section-dark">
            <Footer />
          </div>

          <FloatingWhatsApp />
        </div>
      </NavProvider>
    </LanguageProvider>
  );
}
