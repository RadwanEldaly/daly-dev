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
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

interface LandingPageProps {
  locale: Locale;
}

function StackedPanel({ children, order }: { children: ReactNode; order: number }) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;

    let previousHeight = 0;
    const updatePanelHeight = (height: number) => {
      const roundedHeight = Math.ceil(height);
      if (Math.abs(roundedHeight - previousHeight) < 1) return;
      previousHeight = roundedHeight;
      panel.style.setProperty("--panel-height", `${roundedHeight}px`);
    };

    updatePanelHeight(panel.getBoundingClientRect().height);

    if (typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver(([entry]) => {
      updatePanelHeight(entry.contentRect.height);
    });
    observer.observe(panel);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={panelRef}
      className="home-panel"
      style={{ "--panel-order": order } as CSSProperties}
    >
      {children}
    </div>
  );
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
            <StackedPanel order={1}>
              <Hero />
            </StackedPanel>

            {/* 2. WorkShowcase = light */}
            <StackedPanel order={2}>
              <div className="section-light">
                <WorkShowcase />
              </div>
            </StackedPanel>

            {/* 3. Services = dark */}
            <StackedPanel order={3}>
              <div className="section-dark">
                <Services surface="dark" />
              </div>
            </StackedPanel>

            {/* 4. WhyDalyDev + Process = light */}
            <StackedPanel order={4}>
              <div className="section-light">
                <WhyDalyDev />
                <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
                  <div className="border-t border-border" />
                </div>
                <Process />
              </div>
            </StackedPanel>

            {/* 5. Our Works (Mac Folder Portfolio) = warm neutral */}
            <StackedPanel order={5}>
              <div className="section-light">
                <OurWorksSection />
              </div>
            </StackedPanel>

            {/* 6. Packages = light (featured card uses Hero video) */}
            <StackedPanel order={6}>
              <div className="section-light">
                <Packages />
              </div>
            </StackedPanel>

            {/* 7. AboutTeam = dark */}
            <StackedPanel order={7}>
              <div className="section-dark">
                <AboutTeam />
              </div>
            </StackedPanel>

            {/* 8. Faq = light */}
            <StackedPanel order={8}>
              <div className="section-light">
                <Faq />
              </div>
            </StackedPanel>

            {/* 9. FinalCta (+ SpeedAuditCta merged inside) = dark */}
            <StackedPanel order={9}>
              <div className="section-dark">
                <FinalCta includeSpeedAudit />
              </div>
            </StackedPanel>
          </main>

          {/* 10. Footer = dark (seamless transition from FinalCta) */}
          <StackedPanel order={10}>
            <div className="section-dark">
              <Footer />
            </div>
          </StackedPanel>

          <FloatingWhatsApp />
        </div>
      </NavProvider>
    </LanguageProvider>
  );
}
