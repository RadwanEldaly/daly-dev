"use client";

import { useState } from "react";
import Image from "next/image";

interface FounderAvatarProps {
  imagePath: string;
  name: string;
}

export function FounderAvatar({ imagePath, name }: FounderAvatarProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="relative w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 lg:w-44 lg:h-44 shrink-0 rounded-xl overflow-hidden border border-subtle bg-surface shadow-sm">
      {!hasError ? (
        <Image
          src={imagePath}
          alt={name}
          fill
          sizes="(max-width: 640px) 96px, (max-width: 1024px) 144px, 176px"
          className="object-cover"
          onError={() => setHasError(true)}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center bg-surface-2">
          <span className="text-2xl sm:text-3xl font-bold font-latin text-brand">
            RE
          </span>
        </div>
      )}
    </div>
  );
}
