"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  size?: "nav" | "footer";
  showText?: boolean;
  className?: string;
  markOnly?: boolean;
}

export function BrandLogo({
  size = "nav",
  showText = true,
  className,
  markOnly = false,
}: BrandLogoProps) {
  const isFooter = size === "footer";
  const markSize = isFooter ? 34 : 26;

  return (
    <span
      dir="ltr"
      className={cn("inline-flex items-center gap-2.5 select-none", className)}
    >
      <span className="relative flex items-center justify-center shrink-0">
        {/* Dark Mode Mark (Crisp Pure White) */}
        <Image
          src="/brand/mark.png"
          alt="Daly Dev"
          width={markSize}
          height={markSize}
          className="hidden dark:block object-contain shrink-0"
          priority
        />
        {/* Light Mode Mark (Crisp Charcoal / Black) */}
        <Image
          src="/brand/mark-dark.png"
          alt="Daly Dev"
          width={markSize}
          height={markSize}
          className="block dark:hidden object-contain shrink-0"
          priority
        />
      </span>

      {showText && !markOnly && (
        <span className="flex flex-col text-start">
          <span
            className={cn(
              "font-bold font-latin tracking-tight text-main leading-tight",
              isFooter ? "text-lg" : "text-[15px]"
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
