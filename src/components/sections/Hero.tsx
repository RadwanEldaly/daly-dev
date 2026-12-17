"use client";

import { useEffect, useRef } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { landingCopy, type HeroStackKey } from "@/content/landing";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { ArrowButton } from "@/components/ui/ArrowButton";
import { renderBidiText } from "@/lib/format-bidi";
import { cn } from "@/lib/utils";
import styles from "./Hero.module.css";

const STACK_LABELS: Record<HeroStackKey, string> = {
  nextjs: "Next.js",
  react: "React",
  typescript: "TypeScript",
  tailwindcss: "Tailwind CSS",
  shopify: "Shopify",
  liquid: "Liquid",
  supabase: "Supabase",
  postgresql: "PostgreSQL",
  nodejs: "Node.js",
};

function StackMark({ id }: { id: HeroStackKey }) {
  const marks: Record<HeroStackKey, string> = {
    nextjs: "N",
    react: "◎",
    typescript: "TS",
    tailwindcss: "≋",
    shopify: "S",
    liquid: "◌",
    supabase: "⌁",
    postgresql: "◉",
    nodejs: "JS",
  };

  return <span className={styles.stackMark} aria-hidden="true">{marks[id]}</span>;
}

const CODE_FRAGMENTS = [
  { text: "</>", className: styles.codeOne },
  { text: "const growth = true;", className: styles.codeTwo },
  { text: "{ ... }", className: styles.codeThree },
  { text: "01 / 10", className: styles.codeFour },
  { text: "=>", className: styles.codeFive },
  { text: "npm run build", className: styles.codeSix },
];

export function Hero() {
  const { locale, content } = useLanguage();
  const copy = landingCopy[locale].hero;
  const isAr = locale === "ar";
  const whatsAppUrl = buildWhatsAppUrl(content.hero.primaryCtaMessage);
  const contactHref = isAr ? "/contact" : "/en/contact";
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (reducedMotion.matches || !finePointer.matches) return;

    let frame = 0;
    let targetX = 50;
    let targetY = 44;
    let currentX = targetX;
    let currentY = targetY;

    const render = () => {
      currentX += (targetX - currentX) * 0.075;
      currentY += (targetY - currentY) * 0.075;
      hero.style.setProperty("--pointer-x", `${currentX}%`);
      hero.style.setProperty("--pointer-y", `${currentY}%`);

      if (Math.abs(targetX - currentX) > 0.08 || Math.abs(targetY - currentY) > 0.08) {
        frame = window.requestAnimationFrame(render);
      } else {
        frame = 0;
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = hero.getBoundingClientRect();
      targetX = ((event.clientX - rect.left) / rect.width) * 100;
      targetY = ((event.clientY - rect.top) / rect.height) * 100;
      if (!frame) frame = window.requestAnimationFrame(render);
    };

    const onPointerLeave = () => {
      targetX = 50;
      targetY = 44;
      if (!frame) frame = window.requestAnimationFrame(render);
    };

    hero.addEventListener("pointermove", onPointerMove, { passive: true });
    hero.addEventListener("pointerleave", onPointerLeave, { passive: true });

    return () => {
      hero.removeEventListener("pointermove", onPointerMove);
      hero.removeEventListener("pointerleave", onPointerLeave);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const heading = isAr ? "مواقع ومتاجر وأنظمة أعمال تقود نموك." : copy.heading;
  const highlight = isAr ? "نموك." : copy.highlight;
  const highlightIndex = heading.indexOf(highlight);
  const trustItems = isAr
    ? ["تسليم حسب النطاق", "دومين .online مجاني", "تواصل مباشر مع المهندس"]
    : ["Project-based delivery", "Free .online domain", "Direct engineer communication"];

  return (
    <section
      id="hero"
      ref={heroRef}
      dir={isAr ? "rtl" : "ltr"}
      className={cn(
        styles.hero,
        "relative flex min-h-[100svh] w-full flex-col overflow-hidden"
      )}
    >
      <div className={styles.grid} aria-hidden="true" />
      <div className={styles.pointerGlow} aria-hidden="true" />
      <div className={styles.headlineGlow} aria-hidden="true" />
      <div className={styles.codeLayer} aria-hidden="true">
        {CODE_FRAGMENTS.map((fragment) => (
          <span key={fragment.text} className={fragment.className}>{fragment.text}</span>
        ))}
      </div>

      <div className={styles.content}>
        <div className={styles.copy}>
          <p className={styles.eyebrow} data-hero-stagger>
            {isAr ? "Web · E-commerce · Systems" : "Web · E-commerce · Systems"}
          </p>

          <h1 className={styles.title} data-hero-stagger>
            {highlightIndex < 0 ? (
              heading
            ) : (
              <>
                {heading.slice(0, highlightIndex)}
                <span className={styles.highlight}>
                  {heading.slice(highlightIndex, highlightIndex + highlight.length)}
                </span>
                {heading.slice(highlightIndex + highlight.length)}
              </>
            )}
          </h1>

          <p className={styles.description} data-hero-stagger>
            {isAr
              ? "نصمم ونبرمج مواقع احترافية ومتاجر إلكترونية وأنظمة إدارة مخصصة للأعمال النامية في مصر."
              : renderBidiText(copy.sub)}
          </p>

          <div className={styles.actions} data-hero-stagger>
            <ArrowButton
              variant="primary"
              size="lg"
              href={whatsAppUrl}
              whatsAppSource="hero"
              className={styles.primaryButton}
            >
              {isAr ? "تواصل عبر واتساب" : copy.cta}
            </ArrowButton>
            <ArrowButton
              variant="secondary"
              size="lg"
              href={contactHref}
              arrowDirection="horizontal"
              className={styles.secondaryButton}
            >
              {isAr ? "اطلب عرض سعر" : copy.secondary}
            </ArrowButton>
          </div>

          <ul className={styles.trust} data-hero-stagger>
            {trustItems.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </div>

      <div className={styles.techStrip}>
        <div className={styles.techInner}>
          <span className={styles.techLabel}>
            {isAr ? "تقنيات التنفيذ الأساسية" : "Built with proven stack"}
          </span>
          <ul className={styles.techList}>
            {copy.stackOrder.map((key) => (
              <li key={key}>
                <StackMark id={key} />
                <span>{STACK_LABELS[key]}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
