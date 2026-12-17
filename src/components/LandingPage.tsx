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
          className={`relative min-h-screen bg-bg text-main flex flex-col ${
            isArabic ? "font-arabic" : "font-latin"
          }`}
          dir={isArabic ? "rtl" : "ltr"}
        >
          <Preloader />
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

            <div className="home-flow-panel section-light">
              <Process />
            </div>

            <StackingSections
              sections={[
                {
                  id: "why-daly-dev",
                  className: "section-light",
                  content: (
                    <>
                      <WhyDalyDev />
                      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
                        <div className="border-t border-border" />
                      </div>
                    </>
                  ),
                },
                {
                  id: "projects",
                  className: "section-light",
                  content: <OurWorksSection />,
                },
                {
                  id: "packages",
                  className: "section-light",
                  content: <Packages />,
                },
              ]}
            />

            <div className="home-flow-panel section-dark">
              <AboutTeam />
            </div>

            <StackingSections
              sections={[
                {
                  id: "faq",
                  className: "section-light",
                  content: <Faq />,
                },
                {
                  id: "final-cta",
                  className: "section-dark",
                  content: <FinalCta includeSpeedAudit />,
                },
              ]}
            />
          </main>

          <div className="home-flow-panel home-flow-panel-compact section-dark">
            <Footer />
          </div>

          <FloatingWhatsApp />
        </div>
      </NavProvider>
    </LanguageProvider>
  );
}
