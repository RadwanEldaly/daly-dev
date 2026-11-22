"use client";

import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { landingCopy } from "@/content/landing";
import type { TeamMember } from "@/content/site";

export function TeamStack() {
  const { content, locale } = useLanguage();
  const copy = landingCopy[locale].team;
  const members = (content.team.members as TeamMember[]).filter(
    (m) => !m.isPlaceholder && m.image && m.name && !m.name.includes("شاغر") && !m.name.includes("Open")
  );

  return (
    <section id="team" className="py-12 bg-bg text-main border-b border-border transition-colors">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <h3 className="text-xl font-bold text-main mb-6">{copy.title}</h3>

        <div className="space-y-4">
          {members.map((m, idx) => (
            <div
              key={m.number}
              className="stack-card card-classic p-6 sm:p-7 bg-surface flex items-center gap-5"
              style={{ ["--stack-idx" as any]: idx }}
            >
              <div className="relative w-16 h-16 rounded-xl overflow-hidden border border-border bg-surface-2 shrink-0">
                {m.image ? (
                  <Image
                    src={m.image}
                    alt={m.name}
                    fill
                    sizes="64px"
                    className="object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center font-bold text-main">
                    {m.initials}
                  </div>
                )}
              </div>

              <div className="min-w-0 flex-1">
                <h4 className="text-base sm:text-lg font-bold text-main truncate font-latin">
                  {m.name}
                </h4>
                <p className="text-xs sm:text-sm text-secondary truncate font-latin mt-0.5">
                  {m.role}
                </p>
                <p className="text-xs text-muted font-latin mt-2">
                  {m.specialties.slice(0, 3).join(" · ")}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
