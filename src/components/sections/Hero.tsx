"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { useLanguage } from "@/context/LanguageContext";
import { landingCopy } from "@/content/landing";
import { ArrowCircle } from "@/components/ui/ArrowCircle";

export function Hero() {
  const { locale } = useLanguage();
  const copy = landingCopy[locale].hero;
  const isAr = locale === "ar";
  const widestWord = copy.rotatingWords.reduce(
    (widest, word) => (word.length > widest.length ? word : widest),
    ""
  );
  const heroRef = useRef<HTMLElement>(null);
  const wordRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const primaryCtaRef = useRef<HTMLAnchorElement>(null);
  const secondaryCtaRef = useRef<HTMLAnchorElement>(null);
  const contactHref = isAr ? "/contact" : "/en/contact";
  const portfolioHref = isAr ? "/portfolio" : "/en/portfolio";

  useEffect(() => {
    const words = copy.rotatingWords
      .map((_, index) => wordRefs.current[index])
      .filter((word): word is HTMLSpanElement => word !== null);

    if (!heroRef.current || words.length === 0) return;

    const magnetCleanup: Array<() => void> = [];
    const context = gsap.context(() => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      gsap.set(words, {
        opacity: 0,
        yPercent: prefersReducedMotion ? 0 : 110,
      });
      gsap.set(words[0], { opacity: 1, yPercent: 0 });

      if (!prefersReducedMotion) {
        const timeline = gsap.timeline({ repeat: -1 });
        words.forEach((currentWord, index) => {
          const nextWord = words[(index + 1) % words.length];
          timeline
            .to({}, { duration: 2.5 })
            .set(nextWord, { opacity: 0, yPercent: 110 })
            .to(currentWord, {
              opacity: 0,
              yPercent: -110,
              duration: 0.42,
              ease: "power2.in",
            })
            .to(
              nextWord,
              { opacity: 1, yPercent: 0, duration: 0.46, ease: "power3.out" },
              "<0.08"
            );
        });

        if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
          const buttons = [primaryCtaRef.current, secondaryCtaRef.current].filter(
            (button): button is HTMLAnchorElement => button !== null
          );
          buttons.forEach((button) => {
            const moveX = gsap.quickTo(button, "x", {
              duration: 0.22,
              ease: "power3.out",
            });
            const moveY = gsap.quickTo(button, "y", {
              duration: 0.22,
              ease: "power3.out",
            });
            const handlePointerMove = (event: PointerEvent) => {
              const bounds = button.getBoundingClientRect();
              const offsetX = (event.clientX - bounds.left) / bounds.width - 0.5;
              const offsetY = (event.clientY - bounds.top) / bounds.height - 0.5;
              moveX(gsap.utils.clamp(-8, 8, offsetX * 16) * (isAr ? -1 : 1));
              moveY(gsap.utils.clamp(-8, 8, offsetY * 16));
            };
            const reset = () => {
              moveX(0);
              moveY(0);
            };

            button.addEventListener("pointermove", handlePointerMove);
            button.addEventListener("pointerleave", reset);
            magnetCleanup.push(() => {
              button.removeEventListener("pointermove", handlePointerMove);
              button.removeEventListener("pointerleave", reset);
            });
          });
        }
      }
    }, heroRef);

    return () => {
      magnetCleanup.forEach((cleanup) => cleanup());
      context.revert();
    };
  }, [copy.rotatingWords, isAr]);

  return (
    <section
      id="hero"
      ref={heroRef}
      dir={isAr ? "rtl" : "ltr"}
      className="hero-panel relative isolate flex min-h-[100svh] w-full flex-col overflow-hidden px-5 pb-6 pt-24 text-center sm:px-8 sm:pb-9 sm:pt-28"
    >
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-1 items-center justify-center">
        <div className="flex w-full flex-col items-center">
          <p
            className={`mb-6 text-xs font-medium text-[var(--muted)] sm:mb-8 sm:text-sm ${
              isAr ? "tracking-normal" : "tracking-[0.14em]"
            }`}
          >
            {copy.badge}
          </p>

          <h1
            aria-label={`${isAr ? "نبني لك" : "We build you"} ${copy.rotatingWords[0]} ${
              isAr ? "يشتغل لصالحك." : "that works for you."
            }`}
            className={`mb-5 max-w-full text-[clamp(1.9rem,7vw,5.5rem)] font-medium text-[var(--text)] sm:mb-7 ${
              isAr
                ? "leading-[1.32] tracking-normal"
                : "leading-[1.12] tracking-[-0.04em]"
            }`}
          >
            <span className="block">
              {isAr ? "نبني لك" : "We build you a"}{" "}
              <span className="hero-rotator text-[var(--accent)]" aria-hidden="true">
                <span className="hero-rotator-reserve">{widestWord}</span>
                {copy.rotatingWords.map((word, index) => (
                  <span
                    key={word}
                    ref={(element) => {
                      wordRefs.current[index] = element;
                    }}
                    className={`hero-word ${index === 0 ? "hero-word-active" : ""}`}
                    style={
                      index === 0
                        ? { opacity: 1, transform: "translateY(0)" }
                        : undefined
                    }
                  >
                    {word}
                  </span>
                ))}
              </span>
            </span>
            <span className="block">
              {isAr ? "يشتغل لصالحك." : "that works for you."}
            </span>
          </h1>

          <p className="mb-8 max-w-[620px] text-sm leading-7 text-[var(--muted)] sm:mb-10 sm:text-base sm:leading-8">
            {copy.sub}
          </p>

          <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-8">
            <Link
              ref={primaryCtaRef}
              href={contactHref}
              className="arrow-pill arrow-pill-primary arrow-pill-large hero-magnetic text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
            >
              <span>{copy.cta}</span>
              <ArrowCircle direction={isAr ? "rtl" : "ltr"} />
            </Link>
            <Link
              ref={secondaryCtaRef}
              href={portfolioHref}
              className="arrow-pill arrow-pill-secondary arrow-pill-large hero-secondary hero-magnetic text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
            >
              <span className="hero-secondary-label">{copy.secondary}</span>
              <ArrowCircle direction={isAr ? "rtl" : "ltr"} variant="outlined" />
            </Link>
          </div>
        </div>
      </div>

      <ul className="relative z-10 mx-auto grid w-full max-w-[960px] grid-cols-3 border-t border-[var(--hairline)] pt-5 sm:pt-6">
        {copy.stats.map((stat, index) => (
          <li
            key={stat.label}
            className="flex flex-col items-center gap-1 px-1 sm:gap-2 sm:px-3"
          >
            <span
              dir={index === 2 ? "ltr" : "auto"}
              className="text-[11px] font-medium text-[var(--text)] sm:text-sm"
            >
              {stat.value}
            </span>
            <span className="text-[9px] leading-4 text-[var(--muted)] sm:text-xs">
              {stat.label}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
