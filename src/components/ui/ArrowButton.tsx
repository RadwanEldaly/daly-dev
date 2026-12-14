"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpLeft,
  ArrowUpRight,
  Loader2,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { Locale } from "@/content/site";
import { WhatsAppLink, type WhatsAppSource } from "@/components/ui/WhatsAppLink";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "whatsapp" | "secondary" | "icon";
export type ButtonSize = "xs" | "sm" | "md" | "lg";

export interface ArrowButtonProps {
  children?: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  locale?: Locale;
  className?: string;
  fullWidth?: boolean;
  arrowDirection?: "horizontal" | "diagonal" | "none";
  loading?: boolean;
  disabled?: boolean;
  leadingIcon?: React.ReactNode;
  /** Render as internal Link, external anchor, or WhatsAppLink when href is set */
  href?: string;
  external?: boolean;
  whatsAppSource?: WhatsAppSource;
  whatsAppPlan?: string;
  target?: string;
  rel?: string;
  onClick?: React.MouseEventHandler<HTMLElement>;
  type?: "button" | "submit" | "reset";
  "aria-label"?: string;
  "aria-current"?: React.AriaAttributes["aria-current"];
  title?: string;
  id?: string;
}

const PILL_SIZE_CLASSES: Record<
  ButtonSize,
  {
    root: string;
    circle: string;
    icon: string;
    railInset: string;
    labelShift: string;
  }
> = {
  xs: {
    root: "min-h-8 h-8 ps-3.5 pe-1 gap-2 text-xs font-semibold",
    circle: "h-6 w-6",
    icon: "h-3.5 w-3.5",
    railInset: "inset-x-1",
    labelShift:
      "motion-safe:[@media(hover:hover)]:group-hover:translate-x-[22px] motion-safe:[@media(hover:hover)]:rtl:group-hover:-translate-x-[22px]",
  },
  sm: {
    root: "min-h-10 h-10 ps-4 pe-1.5 gap-2.5 text-[13px] font-semibold",
    circle: "h-7 w-7",
    icon: "h-3.5 w-3.5",
    railInset: "inset-x-1.5",
    labelShift:
      "motion-safe:[@media(hover:hover)]:group-hover:translate-x-[28px] motion-safe:[@media(hover:hover)]:rtl:group-hover:-translate-x-[28px]",
  },
  md: {
    root: "min-h-12 ps-6 pe-1.5 py-1.5 gap-3.5 text-sm font-semibold",
    circle: "h-9 w-9",
    icon: "h-4 w-4",
    railInset: "inset-x-1.5",
    labelShift:
      "motion-safe:[@media(hover:hover)]:group-hover:translate-x-8 motion-safe:[@media(hover:hover)]:rtl:group-hover:-translate-x-8",
  },
  lg: {
    root: "min-h-[52px] ps-7 pe-1.5 py-1.5 gap-4 text-[15px] font-semibold",
    circle: "h-10 w-10",
    icon: "h-4 w-4",
    railInset: "inset-x-1.5",
    labelShift:
      "motion-safe:[@media(hover:hover)]:group-hover:translate-x-[34px] motion-safe:[@media(hover:hover)]:rtl:group-hover:-translate-x-[34px]",
  },
};

const SECONDARY_SIZE_CLASSES: Record<ButtonSize, string> = {
  xs: "min-h-9 px-3 gap-1.5 text-xs font-semibold",
  sm: "min-h-11 px-3.5 gap-2 text-[13px] font-semibold",
  md: "min-h-11 px-4 gap-2 text-sm font-semibold",
  lg: "min-h-12 px-5 gap-2.5 text-[15px] font-semibold",
};

const ICON_SIZE_CLASSES: Record<ButtonSize, string> = {
  xs: "h-9 w-9",
  sm: "h-10 w-10",
  md: "h-11 w-11",
  lg: "h-12 w-12",
};

export function ArrowButton({
  children,
  variant = "primary",
  size = "md",
  locale: localeProp,
  className,
  fullWidth = false,
  arrowDirection = "horizontal",
  loading = false,
  disabled = false,
  leadingIcon,
  href,
  external,
  whatsAppSource,
  whatsAppPlan,
  target,
  rel,
  onClick,
  type = "button",
  ...rest
}: ArrowButtonProps) {
  const ctx = useLanguage();
  const locale = localeProp ?? ctx.locale;
  const isAr = locale === "ar";

  const ArrowComp =
    arrowDirection === "diagonal"
      ? isAr
        ? ArrowUpLeft
        : ArrowUpRight
      : isAr
        ? ArrowLeft
        : ArrowRight;

  const isPill = variant === "primary" || variant === "whatsapp";
  const pillSpec = PILL_SIZE_CLASSES[size];

  const baseClasses = cn(
    "group relative inline-flex items-center rounded-full transition-all duration-300 ease-out motion-reduce:transition-none motion-safe:active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B9EB8] select-none cursor-pointer",
    fullWidth && "w-full",
    isPill && [
      "btn-pill justify-between border bg-[var(--btn-pill-bg)] text-[var(--btn-pill-fg)] border-[var(--btn-pill-border)]",
      "[@media(hover:hover)]:hover:bg-[#090D10] [@media(hover:hover)]:hover:text-white [@media(hover:hover)]:hover:border-white/25",
      pillSpec.root,
    ],
    variant === "secondary" && [
      "btn-glass-secondary justify-center border border-transparent bg-transparent text-main",
      SECONDARY_SIZE_CLASSES[size],
    ],
    variant === "icon" && [
      "btn-icon justify-center border border-[var(--border-strong)] bg-transparent text-main p-0 shrink-0",
      "[@media(hover:hover)]:hover:bg-[var(--btn-icon-hover-bg)] [@media(hover:hover)]:hover:border-[var(--btn-glass-hover-border)]",
      ICON_SIZE_CLASSES[size],
    ],
    (disabled || loading) && "opacity-50 pointer-events-none",
    className
  );

  const backwardArrowMotion =
    "btn-arrow-icon transition-transform duration-300 ease-out motion-reduce:transition-none motion-safe:[@media(hover:hover)]:group-hover:-translate-x-1 motion-safe:[@media(hover:hover)]:rtl:group-hover:translate-x-1 motion-safe:group-active:-translate-x-2 motion-safe:rtl:group-active:translate-x-2";

  const innerContent =
    variant === "icon" ? (
      loading ? (
        <Loader2 className="h-4 w-4 animate-spin motion-reduce:animate-none" aria-hidden="true" />
      ) : (
        children
      )
    ) : isPill ? (
      <>
        <span
          className={cn(
            "btn-pill-label inline-flex items-center gap-2 min-w-0 leading-snug text-start transition-transform duration-300 ease-out motion-reduce:transition-none motion-reduce:transform-none",
            arrowDirection !== "none" && pillSpec.labelShift
          )}
        >
          {leadingIcon}
          <span>{children}</span>
        </span>

        {arrowDirection !== "none" && (
          <span
            aria-hidden="true"
            className={cn("shrink-0 opacity-0 pointer-events-none", pillSpec.circle)}
          />
        )}

        {arrowDirection !== "none" && (
          <span
            aria-hidden="true"
            className={cn("pointer-events-none absolute inset-y-0", pillSpec.railInset)}
          >
            <span
              className={cn(
                "btn-pill-circle btn-pill-circle-swap rounded-full flex items-center justify-center",
                pillSpec.circle,
                variant === "whatsapp" ? "bg-[#25D366] text-white" : "bg-[#090D10] text-white",
                "[@media(hover:hover)]:group-hover:bg-[#090D10] [@media(hover:hover)]:group-hover:text-white [@media(hover:hover)]:group-hover:ring-1 [@media(hover:hover)]:group-hover:ring-white/30"
              )}
            >
              {loading ? (
                <Loader2
                  className={cn(pillSpec.icon, "animate-spin motion-reduce:animate-none")}
                />
              ) : (
                <ArrowComp className={pillSpec.icon} strokeWidth={2} />
              )}
            </span>
          </span>
        )}
      </>
    ) : (
      <>
        {leadingIcon}
        <span className="relative leading-snug after:content-[''] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[1.5px] after:bg-current after:scale-x-0 after:[transform-origin:left] rtl:after:[transform-origin:right] after:transition-transform after:duration-300 after:ease-out [@media(hover:hover)]:group-hover:after:scale-x-100 motion-reduce:after:transition-none">
          {children}
        </span>
        {loading ? (
          <Loader2
            className="h-4 w-4 shrink-0 animate-spin motion-reduce:animate-none"
            aria-hidden="true"
          />
        ) : (
          arrowDirection !== "none" && (
            <ArrowComp
              aria-hidden="true"
              className={cn("h-4 w-4 shrink-0", backwardArrowMotion)}
              strokeWidth={1.9}
            />
          )
        )}
      </>
    );

  // WhatsApp tracked destination anchor
  if (href && whatsAppSource) {
    return (
      <WhatsAppLink
        href={href}
        source={whatsAppSource}
        plan={whatsAppPlan}
        className={baseClasses}
        onClick={onClick as React.MouseEventHandler<HTMLAnchorElement>}
        {...rest}
      >
        {innerContent}
      </WhatsAppLink>
    );
  }

  // External link, tel:, mailto:, or explicit external prop
  const isExternalUrl =
    external ||
    (href &&
      (href.startsWith("http://") ||
        href.startsWith("https://") ||
        href.startsWith("tel:") ||
        href.startsWith("mailto:")));

  if (href && isExternalUrl) {
    return (
      <a
        href={href}
        target={target ?? (href.startsWith("http") ? "_blank" : undefined)}
        rel={rel ?? (href.startsWith("http") ? "noopener noreferrer" : undefined)}
        className={baseClasses}
        onClick={onClick as React.MouseEventHandler<HTMLAnchorElement>}
        {...rest}
      >
        {innerContent}
      </a>
    );
  }

  // Internal Next.js route Link
  if (href) {
    return (
      <Link
        href={href}
        className={baseClasses}
        onClick={onClick as React.MouseEventHandler<HTMLAnchorElement>}
        {...rest}
      >
        {innerContent}
      </Link>
    );
  }

  // Native <button>
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={baseClasses}
      onClick={onClick as React.MouseEventHandler<HTMLButtonElement>}
      {...rest}
    >
      {innerContent}
    </button>
  );
}

export { ArrowButton as Button };
