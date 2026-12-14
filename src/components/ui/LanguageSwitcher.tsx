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

  // Calculate target path preserving current route
  let targetPath = "/";
  if (isArabic) {
    // Switching from Arabic to English: prefix with /en
    targetPath = pathname === "/" ? "/en" : `/en${pathname.startsWith("/") ? "" : "/"}${pathname}`;
  } else {
    // Switching from English to Arabic: remove /en prefix
    const cleanPath = pathname.replace(/^\/en/, "");
    targetPath = cleanPath === "" ? "/" : cleanPath;
  }

  const handleSwitch = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const currentHash = typeof window !== "undefined" ? window.location.hash : "";
    window.location.href = `${targetPath}${currentHash}`;
  };

  const label = content.navigation.langSwitchLabel;
  const ariaLabel = isArabic ? "Switch language to English" : "تغيير اللغة إلى العربية";

  if (variant === "plain") {
    return (
      <a
        href={targetPath}
        onClick={handleSwitch}
        aria-label={ariaLabel}
        title={ariaLabel}
        className={cn(
          "inline-flex min-h-11 items-center justify-center px-1 text-xs font-medium font-latin text-white/75 transition-opacity hover:opacity-100 focus-visible:rounded-sm",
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
        onClick={handleSwitch}
        aria-label={ariaLabel}
        title={ariaLabel}
        className={cn(
          "min-h-11 min-w-11 px-3 text-[13px] font-semibold font-latin rounded-[var(--radius-button)] bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center transition-colors select-none cursor-pointer shrink-0",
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
      onClick={handleSwitch}
      aria-label={ariaLabel}
      title={ariaLabel}
      className={cn(
        "inline-flex items-center justify-center min-h-11 min-w-11 px-3 py-2 rounded-[var(--radius-button)] text-[13px] font-semibold font-latin border border-subtle bg-surface hover:border-brand-border hover:bg-surface-2 text-secondary hover:text-brand transition-colors select-none",
        className
      )}
    >
      <span>{label}</span>
    </a>
  );
}
