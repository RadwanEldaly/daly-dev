"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface ProjectCardImageProps {
  slug: string;
  title: string;
  initials: string;
  image?: string;
  domainUrl?: string;
  aspectRatio?: string;
}

export function ProjectCardImage({
  slug,
  title,
  initials,
  image,
  domainUrl,
  aspectRatio = "aspect-[16/10]",
}: ProjectCardImageProps) {
  const [hasError, setHasError] = useState(false);
  const imageSrc = image || `/projects/${slug}.webp`;

  return (
    <div
      className={cn(
        "relative w-full bg-bg overflow-hidden select-none border-b border-subtle flex flex-col",
        aspectRatio
      )}
    >
      {/* Clean minimal address bar */}
      <div className="h-7 px-3.5 bg-surface border-b border-subtle flex items-center justify-between shrink-0 text-[11px] text-muted z-10">
        <span className="font-latin text-secondary">{domainUrl || `${slug}.online`}</span>
      </div>

      {!hasError ? (
        <div className="relative flex-1 w-full h-full overflow-hidden">
          <Image
            src={imageSrc}
            alt={title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
            loading="lazy"
            onError={() => setHasError(true)}
          />
        </div>
      ) : (
        /* Clean minimal placeholder */
        <div className="flex-1 w-full flex flex-col items-center justify-center bg-surface">
          <span className="text-3xl font-bold font-latin tracking-wider text-brand">
            {initials}
          </span>
          <span className="text-xs text-muted mt-1">
            {title}
          </span>
        </div>
      )}
    </div>
  );
}
