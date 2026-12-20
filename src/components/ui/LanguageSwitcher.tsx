"use client";

import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

interface LanguageSwitcherProps {
  className?: string;
  variant?: "default" | "notch" | "plain";
}

export function LanguageSwitcher({ className, variant = "default" }: LanguageSwitcherProps) {
  const { locale, content } = useLanguage();
  const pathname = usePathname() || "/";
  const isArabic = locale === "ar";

  let targetPath = "/";
  if (isArabic) {
    targetPath = pathname === "/" ? "/en" : `/en${pathname.startsWith("/") ? "" : "/"}${pathname}`;
  } else {
    const cleanPath = pathname.replace(/^\/en/, "");
    targetPath = cleanPath === "" ? "/" : cleanPath;
  }

  const label = content.navigation.langSwitchLabel;
  const ariaLabel = isArabic ? "Switch language to English" : "تغيير اللغة إلى العربية";

  if (variant === "plain") {
    return (
      <a
        href={targetPath}
        aria-label={ariaLabel}
        title={ariaLabel}
        className={cn(
          "language-switcher language-switcher--plain inline-flex min-h-11 items-center justify-center px-3 text-xs font-medium font-latin text-current transition-opacity hover:opacity-100 focus-visible:rounded-full",
          className
        )}
      >
        <span>{label}</span>
      </a>
    );
  }

  if (variant === "notch") {
    return (
      <a
        href={targetPath}
        aria-label={ariaLabel}
        title={ariaLabel}
        className={cn(
          "language-switcher min-h-11 min-w-11 px-3 text-[13px] font-semibold font-latin rounded-[var(--radius-button)] text-white inline-flex items-center justify-center transition-colors select-none cursor-pointer shrink-0",
          className
        )}
      >
        <span>{label}</span>
      </a>
    );
  }

  return (
    <a
      href={targetPath}
      aria-label={ariaLabel}
      title={ariaLabel}
      className={cn(
        "language-switcher inline-flex items-center justify-center min-h-11 min-w-11 px-3 py-2 rounded-[var(--radius-button)] text-[13px] font-semibold font-latin text-secondary hover:text-brand transition-colors select-none cursor-pointer",
        className
      )}
    >
      <span>{label}</span>
    </a>
  );
}
