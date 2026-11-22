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
    <span
      dir="ltr"
      className={cn("inline-flex items-center gap-2 select-none", className)}
    >
      <span
        className={cn(
          "font-bold font-latin text-main leading-none",
          isFooter ? "text-2xl" : "text-lg"
        )}
      >
        D
      </span>

      {showText && (
        <span className="flex flex-col text-start">
          <span
            className={cn(
              "font-semibold font-latin tracking-tight text-main leading-tight",
              isFooter ? "text-lg" : "text-base"
            )}
          >
            Daly Dev
          </span>
          {isFooter && (
            <span className="text-xs text-muted font-normal mt-0.5">
              Software & Web Engineering Studio
            </span>
          )}
        </span>
      )}
    </span>
  );
}
