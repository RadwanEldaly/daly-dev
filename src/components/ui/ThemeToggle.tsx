"use client";

import { useState, useEffect } from "react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

interface ThemeToggleProps {
  className?: string;
  variant?: "default" | "notch";
}

export function ThemeToggle({ className, variant = "default" }: ThemeToggleProps) {
  const { resolvedTheme, toggleTheme } = useTheme();
  const { content } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = resolvedTheme === "dark";
  const label = isDark
    ? content.navigation.themeToggleLabel.light
    : content.navigation.themeToggleLabel.dark;

  if (variant === "notch") {
    if (!mounted) {
      return (
        <div
          className={cn(
            "w-7 h-7 rounded-full bg-white/10 shrink-0",
            className
          )}
        />
      );
    }

    return (
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={label}
        title={label}
        className={cn(
          "w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-white border-0 flex items-center justify-center transition-colors cursor-pointer shrink-0",
          className
        )}
      >
        {isDark ? (
          <Sun className="w-3.5 h-3.5 text-white transition-transform duration-200" />
        ) : (
          <Moon className="w-3.5 h-3.5 text-white transition-transform duration-200" />
        )}
      </button>
    );
  }

  if (!mounted) {
    return (
      <div
        className={cn(
          "w-9 h-9 rounded-lg border border-subtle bg-surface",
          className
        )}
      />
    );
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className={cn(
        "relative p-2 rounded-lg border border-subtle bg-surface hover:border-brand-border hover:bg-surface-2 text-secondary hover:text-brand transition-colors focus-visible:outline-2 focus-visible:outline-offset-2",
        className
      )}
    >
      {isDark ? (
        <Sun className="w-4 h-4 transition-transform duration-200" />
      ) : (
        <Moon className="w-4 h-4 transition-transform duration-200" />
      )}
    </button>
  );
}
