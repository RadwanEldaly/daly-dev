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
import { OurWorksSection } from "@/components/sections/OurWorksSection";
import { Packages } from "@/components/sections/Packages";
import { AboutTeam } from "@/components/sections/AboutTeam";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { Preloader } from "@/components/motion/Preloader";
import { StackingSections } from "@/components/motion/StackingSections";

interface LandingPageProps {
  locale: Locale;
}

export function LandingPage({ locale }: LandingPageProps) {
  const isArabic = locale === "ar";

  return (
    <LanguageProvider locale={locale}>
      <NavProvider>
        <div
          className={`home-stack-frame relative min-h-screen bg-bg text-main flex flex-col ${
            isArabic ? "font-arabic" : "font-latin"
          }`}
          dir={isArabic ? "rtl" : "ltr"}
        >
          <Preloader />
          <SmoothScroll />
          <Navbar />

          <main className="flex-1">
            <StackingSections
              sections={[
                {
                  id: "hero",
                  className: "section-dark",
                  content: <Hero />,
                },
                {
                  id: "work-showcase",
                  className: "section-light",
                  content: <WorkShowcase />,
                },
                {
                  id: "services",
                  className: "section-dark",
                  content: <Services surface="dark" />,
                },
              ]}
            />

            <div className="home-stack-panel section-light">
              <WhyDalyDev />
              <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
                <div className="border-t border-border" />
              </div>
            </div>

            <div className="home-stack-panel home-stack-panel-flow section-light">
              <Process />
            </div>

            <div className="home-stack-panel section-light">
              <OurWorksSection />
            </div>

            <div className="home-stack-panel section-light">
              <Packages />
            </div>

            <div className="home-stack-panel section-dark">
              <AboutTeam />
            </div>

            <div className="home-stack-panel section-light">
              <Faq />
            </div>

            <div className="home-stack-panel section-dark">
              <FinalCta includeSpeedAudit />
            </div>
          </main>

          <div className="home-stack-panel section-dark">
            <Footer />
          </div>

          <FloatingWhatsApp />
        </div>
      </NavProvider>
    </LanguageProvider>
  );
}
