"use client";

import { cn } from "@/lib/utils";

interface BrandLogoProps {
  size?: "nav" | "footer";
  showText?: boolean;
  className?: string;
}

export function BrandLogo({
  size = "nav",
  showText = true,
  className,
}: BrandLogoProps) {
  const isFooter = size === "footer";

  return (
    <div className={cn("flex items-center gap-2.5 select-none", className)}>
      <div
        className={cn(
          "rounded-full bg-gradient-to-br from-[#5B86FF] to-[#2F5BFF] text-white flex items-center justify-center font-black font-latin shrink-0 shadow-sm transition-transform duration-200 hover:scale-105",
          isFooter ? "w-11 h-11 text-xl" : "w-8 h-8 text-sm"
        )}
      >
        D
      </div>

      {showText && (
        <div className="flex flex-col text-start">
          <span
            className={cn(
              "font-bold font-latin tracking-tight text-main leading-tight",
              isFooter ? "text-xl sm:text-2xl" : "text-base sm:text-lg"
            )}
          >
            Daly Dev
          </span>
          {isFooter && (
            <span className="text-xs text-muted font-medium mt-0.5">
              Software & Web Engineering Studio
            </span>
          )}
        </div>
      )}
    </div>
  );
}
