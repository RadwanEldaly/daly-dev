"use client";

import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

interface LanguageSwitcherProps {
  className?: string;
}

export function LanguageSwitcher({ className }: LanguageSwitcherProps) {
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
