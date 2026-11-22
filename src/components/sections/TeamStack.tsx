"use client";

import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { landingCopy } from "@/content/landing";
import type { TeamMember } from "@/content/site";
import { FadeIn } from "@/components/ui/FadeIn";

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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {members.map((m, idx) => (
            <FadeIn key={m.number} delay={0.06 * idx}>
              <div className="card-classic p-5 bg-surface flex items-center gap-4">
                <div className="relative w-16 h-16 rounded-lg overflow-hidden border border-border bg-surface-2 shrink-0">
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
                  <h4 className="text-base font-bold text-main truncate font-latin">
                    {m.name}
                  </h4>
                  <p className="text-xs text-secondary truncate font-latin mt-0.5">
                    {m.role}
                  </p>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {m.specialties.slice(0, 3).map((s) => (
                      <span
                        key={s}
                        className="px-2 py-0.5 rounded text-[11px] bg-surface-2 border border-border text-muted font-latin"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
