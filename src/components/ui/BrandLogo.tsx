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
          "rounded-lg bg-brand text-white flex items-center justify-center font-bold font-latin shrink-0 transition-colors",
          isFooter ? "w-10 h-10 text-xl" : "w-8 h-8 text-sm"
        )}
      >
        D
      </div>

      {showText && (
        <div className="flex flex-col text-start">
          <span
            className={cn(
              "font-bold font-latin tracking-tight text-main leading-tight",
              isFooter ? "text-lg sm:text-xl" : "text-base"
            )}
          >
            Daly Dev
          </span>
          {isFooter && (
            <span className="text-xs text-muted font-normal mt-0.5">
              Software & Web Engineering Studio
            </span>
          )}
        </div>
      )}
    </div>
  );
}
