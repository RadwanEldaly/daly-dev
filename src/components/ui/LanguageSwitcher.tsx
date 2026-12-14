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
          "min-h-9 min-w-9 h-9 w-9 px-0 text-[12px] font-semibold font-latin rounded-full border border-white/25 bg-transparent text-white inline-flex items-center justify-center transition-all duration-300 ease-out [@media(hover:hover)]:hover:bg-white [@media(hover:hover)]:hover:text-[#090D10] [@media(hover:hover)]:hover:border-white motion-safe:active:scale-95 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B9EB8] select-none cursor-pointer shrink-0",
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
        "inline-flex items-center justify-center min-h-10 min-w-10 h-10 w-10 rounded-full text-xs font-semibold font-latin border border-white/25 bg-transparent text-white transition-all duration-300 ease-out [@media(hover:hover)]:hover:bg-white [@media(hover:hover)]:hover:text-[#090D10] [@media(hover:hover)]:hover:border-white motion-safe:active:scale-95 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B9EB8] select-none cursor-pointer shrink-0",
        className
      )}
    >
      <span>{label}</span>
    </a>
  );
}
