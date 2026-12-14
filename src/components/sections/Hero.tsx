"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { landingCopy } from "@/content/landing";
import { formatDeliveryWindow, getPackageDeliveryBounds } from "@/content/pricing";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { FadeIn } from "@/components/ui/FadeIn";
import { RevealText } from "@/components/motion/RevealText";
import { TechStrip } from "@/components/sections/TechStrip";
import { renderBidiText } from "@/lib/format-bidi";
import { cn } from "@/lib/utils";

const HERO_PROJECTS = [
  {
    src: "/projects/dentista.webp",
    domain: "dentista-clinic.store",
    altAr: "مشروع متجر Dentista الطبي",
    altEn: "Dentista medical store project",
  },
  {
    src: "/projects/mg-home.webp",
    domain: "mg-home.online",
    altAr: "موقع شركة MG Home لخدمات الصيانة",
    altEn: "MG Home maintenance services website",
  },
  {
    src: "/projects/eldaly-wood.webp",
    domain: "eldaly-erp.online",
    altAr: "نظام الدالي لإدارة المخزون والمبيعات",
    altEn: "Eldaly Wood ERP sales and inventory dashboard",
  },
  {
    src: "/projects/disney-kidz.webp",
    domain: "disneykidz.online",
    altAr: "متجر Disney Kidz لملابس الأطفال",
    altEn: "Disney Kidz Shopify store",
  },
];

const [showProjectBrowser, setShowProjectBrowser] = useState(false);

useEffect(() => {
  const mq = window.matchMedia("(min-width: 1024px)");
  const update = () => setShowProjectBrowser(mq.matches);
  update();
  mq.addEventListener("change", update);
  return () => mq.removeEventListener("change", update);
}, []);

function HeroProjectBrowser({ isAr }: { isAr: boolean }) {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % HERO_PROJECTS.length);
    }, 5000);
    return () => window.clearInterval(id);
  }, []);

  const current = HERO_PROJECTS[activeIdx];

  return (
    <div className="w-full rounded-[14px] border border-white/15 bg-[#0A0A0A] overflow-hidden">
      {/* Simple Browser Top Bar */}
      <div className="h-9 px-4 bg-[#111111] border-b border-white/10 flex items-center justify-between">
        <span className="tabular-nums text-[11px] text-neutral-400 truncate" dir="ltr">
          https://{current.domain}
        </span>
      </div>

      {/* Crossfading Real Project Screenshot */}
      <div className="relative aspect-[16/10] w-full bg-black">
        {HERO_PROJECTS.map((proj, idx) => (
          <Image
            key={proj.src}
            src={proj.src}
            alt={isAr ? proj.altAr : proj.altEn}
            fill
            priority={idx === 0}
            sizes="(min-width: 1024px) 560px, 100vw"
            className={cn(
              "object-cover object-top transition-opacity duration-700 ease-out",
              idx === activeIdx ? "opacity-100" : "opacity-0 pointer-events-none"
            )}
          />
        ))}
      </div>
    </div>
  );
}

export function Hero() {
  const { locale, content } = useLanguage();
  const copy = landingCopy[locale].hero;
  const isAr = locale === "ar";
  const DirectionArrow = isAr ? ArrowLeft : ArrowRight;
  const whatsAppUrl = buildWhatsAppUrl(content.hero.primaryCtaMessage);
  const contactHref = isAr ? "/contact" : "/en/contact";

  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [canPlayVideo, setCanPlayVideo] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const checkVideoSuitability = () => {
      const isDesktop = window.matchMedia("(min-width: 768px)").matches;
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const isSaveData = Boolean(
        "connection" in navigator &&
          (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
      );
      return isDesktop && !prefersReducedMotion && !isSaveData;
    };

    setCanPlayVideo(checkVideoSuitability());

    const mqWidth = window.matchMedia("(min-width: 768px)");
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = () => setCanPlayVideo(checkVideoSuitability());

    mqWidth.addEventListener?.("change", handleChange);
    mqMotion.addEventListener?.("change", handleChange);

    return () => {
      mqWidth.removeEventListener?.("change", handleChange);
      mqMotion.removeEventListener?.("change", handleChange);
    };
  }, []);

  useEffect(() => {
    if (!canPlayVideo) return;
    const videoEl = videoRef.current;
    if (videoEl) {
      videoEl.defaultMuted = true;
      videoEl.muted = true;
      videoEl.play().catch(() => {});
    }

    const heroEl = heroRef.current;
    if (!heroEl || !videoEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            videoEl.play().catch(() => {});
          } else {
            videoEl.pause();
          }
        });
      },
      { threshold: 0.05 }
    );

    observer.observe(heroEl);
    return () => observer.disconnect();
  }, [canPlayVideo]);

  const deliveryBounds = getPackageDeliveryBounds();
  const deliveryText = formatDeliveryWindow(locale, deliveryBounds);
  const proofItems = isAr
    ? [
        `تسليم حسب الخدمة (${deliveryText})`,
        "دومين .online مجاني",
        "COD و InstaPay",
      ]
    : [
        `Delivery by scope (${deliveryText})`,
        "Free .online domain",
        "COD & InstaPay",
      ];

  return (
    <section
      id="hero"
      ref={heroRef}
      className="section-dark relative w-full min-h-[calc(100svh-64px)] flex flex-col justify-between overflow-hidden"
    >
      {/* Background Video (desktop) / Poster Fallback (mobile, save-data, reduced-motion) */}
      <div
        className="pointer-events-none absolute inset-0 w-full h-full overflow-hidden [contain:strict] -z-0"
        aria-hidden="true"
      >
        {canPlayVideo ? (
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            poster="/hero/beam-poster.webp"
            className="w-full h-full object-cover object-center pointer-events-none opacity-60"
            style={{
              contain: "strict",
              transform: "translate3d(0, 0, 0)",
              backfaceVisibility: "hidden",
            }}
          >
            <source src="/hero/beam.mp4" type="video/mp4" />
          </video>
        ) : (
          <div
            className="w-full h-full bg-cover bg-center opacity-45"
            style={{ backgroundImage: "url('/hero/beam-poster.webp')" }}
          />
        )}
      </div>

      {/* 2-Column Hero Grid (>=1024px) */}
      <div className="max-w-[1200px] w-full mx-auto px-4 sm:px-6 relative z-20 flex-1 flex items-center py-8 sm:py-14 lg:py-18">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Start Column: H1, Sub, 2 Buttons, 1 Plain Sentence */}
          <div className="lg:col-span-6 flex flex-col items-start text-start">
            <RevealText
              as="h1"
              immediate
              text={copy.heading}
              highlight={copy.highlight}
              className="text-[clamp(34px,5vw,60px)] font-semibold leading-[1.2] max-w-[18ch] mb-5"
            />

            <FadeIn delay={0.05} immediate>
              <p className="text-[15px] sm:text-[17px] text-secondary max-w-[50ch] leading-relaxed font-normal mb-8">
                {renderBidiText(copy.sub)}
              </p>
            </FadeIn>

            <FadeIn delay={0.1} immediate className="w-full sm:w-auto">
              <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 w-full sm:w-auto mb-6">
                <Link
                  href={contactHref}
                  className="btn-primary !h-12 !px-6 w-full sm:w-auto text-sm font-semibold group"
                >
                  <span>{copy.cta}</span>
                  <DirectionArrow className="w-4 h-4 shrink-0" />
                </Link>

                <WhatsAppLink
                  href={whatsAppUrl}
                  source="hero"
                  className="btn-secondary !h-12 !px-5 w-full sm:w-auto text-sm font-semibold"
                >
                  <WhatsAppIcon className="w-4 h-4 text-current shrink-0" />
                  <span>{copy.secondary}</span>
                </WhatsAppLink>
              </div>
            </FadeIn>

            <FadeIn delay={0.14} immediate>
              <ul className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-secondary leading-relaxed">
                {proofItems.map((item) => (
                  <li key={item} className="inline-flex items-center">
                    {renderBidiText(item)}
                  </li>
                ))}
              </ul>
            </FadeIn>
          </div>

          {/* End Column: Real Project Screenshot in Plain Browser Mockup */}
          <div className="hidden lg:block lg:col-span-6 w-full">
            {showProjectBrowser && <HeroProjectBrowser isAr={isAr} />}
          </div>
        </div>
      </div>

      {/* Frosted Blur Technology Marquee Bar at Bottom of Hero */}
      <TechStrip variant="hero" />
    </section>
  );
}
