"use client";

import Image from "next/image";
import { getTech, type TechId } from "@/content/tech";
import { cn } from "@/lib/utils";

interface TechLogoProps {
  id: TechId;
  size?: number;
  /** Pass "dark" when rendered directly on a dark section so dark-ink logos get a white 10px-radius tile. */
  surface?: "light" | "dark";
  /** Set true when the technology name is rendered right beside the logo (sets alt=""). */
  withLabel?: boolean;
  className?: string;
}

export function TechLogo({
  id,
  size = 24,
  surface = "light",
  withLabel = false,
  className,
}: TechLogoProps) {
  const tech = getTech(id);
  if (!tech.logo) return null;

  const img = (
    <Image
      src={tech.logo}
      alt={withLabel ? "" : tech.name}
      width={size}
      height={size}
      style={{ width: size, height: size }}
      loading="eager"
      className={cn("shrink-0 object-contain", className)}
    />
  );

  if (tech.needsTileOnDark && surface === "dark") {
    return (
      <span className="inline-flex items-center justify-center rounded-[8px] p-1.5 bg-white shrink-0">
        {img}
      </span>
    );
  }

  return img;
}

interface TechNameProps {
  id: TechId;
  size?: number;
  surface?: "light" | "dark";
  className?: string;
}

export function TechName({
  id,
  size = 20,
  surface = "light",
  className,
}: TechNameProps) {
  const tech = getTech(id);

  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <TechLogo id={id} size={size} surface={surface} withLabel />
      <span>{tech.name}</span>
    </span>
  );
}
