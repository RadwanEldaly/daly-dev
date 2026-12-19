"use client";

import type { Locale } from "@/content/site";
import { LanguageProvider } from "@/context/LanguageContext";
import { NavProvider } from "@/components/layout/NavContext";
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { AboutSection } from "@/components/sections/AboutSection";
import { Portfolio } from "@/components/sections/Portfolio";
import { Footer } from "@/components/layout/Footer";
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
          className={isArabic ? "homepage-shell locale-ar" : "homepage-shell locale-en"}
          dir={isArabic ? "rtl" : "ltr"}
        >
          <Preloader />
          <SmoothScroll />
          <Navbar />

          <main id="main-content">
            <Hero />
            <AboutSection />
            <section className="homepage-work" aria-label={isArabic ? "أعمال مختارة" : "Selected work"}>
              <Portfolio featuredOnly />
            </section>
          </main>

          <Footer />
        </div>
      </NavProvider>
    </LanguageProvider>
  );
}
