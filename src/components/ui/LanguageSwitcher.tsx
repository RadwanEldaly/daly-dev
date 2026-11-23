"use client";

import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

interface LanguageSwitcherProps {
  className?: string;
  variant?: "default" | "notch";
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

  if (variant === "notch") {
    return (
      <a
        href={targetPath}
        onClick={handleSwitch}
        aria-label={ariaLabel}
        title={ariaLabel}
        className={cn(
          "h-7 px-2.5 text-[11px] font-semibold font-latin rounded-full bg-white/10 hover:bg-white/20 text-white border-0 inline-flex items-center justify-center transition-colors select-none cursor-pointer shrink-0",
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
        "inline-flex items-center justify-center px-2.5 py-1.5 rounded-lg text-xs font-semibold font-latin border border-subtle bg-surface hover:border-brand-border hover:bg-surface-2 text-secondary hover:text-brand transition-colors select-none",
        className
      )}
    >
      <span>{label}</span>
    </a>
  );
}
