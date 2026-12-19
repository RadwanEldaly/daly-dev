"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Locale } from "@/content/site";
import { LanguageProvider } from "@/context/LanguageContext";
import { NavProvider } from "@/components/layout/NavContext";
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { AboutSection } from "@/components/sections/AboutSection";
import { Portfolio } from "@/components/sections/Portfolio";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/motion/SmoothScroll";

gsap.registerPlugin(ScrollTrigger);

interface LandingPageProps {
  locale: Locale;
}

export function LandingPage({ locale }: LandingPageProps) {
  const isArabic = locale === "ar";
  const shellRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const shell = shellRef.current;
    if (!shell) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let removeSnapRefresh: (() => void) | null = null;
    const context = gsap.context(() => {
      if (!reducedMotion) {
        gsap.utils.toArray<HTMLElement>("[data-home-reveal]").forEach((element) => {
          gsap.fromTo(
            element,
            { autoAlpha: 0, y: 20 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.62,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: element,
                start: "top 90%",
                once: true,
              },
            }
          );
        });

        const snapSections = Array.from(
          shell.querySelectorAll<HTMLElement>("[data-home-snap]")
        );
        if (snapSections.length > 1) {
          const snapTimeline = gsap.timeline({
            scrollTrigger: {
              trigger: shell,
              start: "top top",
              end: () => "+=" + Math.max(1, ScrollTrigger.maxScroll(window)),
              scrub: 0.12,
              invalidateOnRefresh: true,
              snap: {
                snapTo: "labelsDirectional",
                duration: { min: 0.2, max: 0.48 },
                delay: 0.06,
                ease: "power2.out",
                inertia: false,
              },
            },
          });

          snapTimeline.to({}, { duration: 1, ease: "none" });

          const refreshSnapLabels = () => {
            Object.keys(snapTimeline.labels).forEach((name) => snapTimeline.removeLabel(name));
            const maxScroll = Math.max(1, ScrollTrigger.maxScroll(window));
            snapSections.forEach((section, index) => {
              const sectionTop = section.getBoundingClientRect().top + window.scrollY;
              const progress = Math.min(1, Math.max(0, sectionTop / maxScroll));
              snapTimeline.addLabel(`section-${index + 1}`, progress);
            });
          };

          ScrollTrigger.addEventListener("refresh", refreshSnapLabels);
          removeSnapRefresh = () => ScrollTrigger.removeEventListener("refresh", refreshSnapLabels);
          refreshSnapLabels();
        }
      }
    }, shell);

    ScrollTrigger.refresh();

    return () => {
      removeSnapRefresh?.();
      context.revert();
      ScrollTrigger.refresh();
    };
  }, []);

  return (
    <LanguageProvider locale={locale}>
      <NavProvider>
        <div
          ref={shellRef}
          className={isArabic ? "homepage-shell locale-ar" : "homepage-shell locale-en"}
          dir={isArabic ? "rtl" : "ltr"}
        >
          <SmoothScroll />
          <Navbar />

          <main id="main-content">
            <Hero />
            <AboutSection />
            <Portfolio featuredOnly />
          </main>

          <Footer />
        </div>
      </NavProvider>
    </LanguageProvider>
  );
}
