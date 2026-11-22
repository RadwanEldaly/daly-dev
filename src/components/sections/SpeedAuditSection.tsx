"use client";

import { SpeedAuditCta } from "@/components/ui/SpeedAuditCta";
import { FadeIn } from "@/components/ui/FadeIn";

export function SpeedAuditSection() {
  return (
    <section className="py-12 sm:py-16 bg-bg border-b border-border transition-colors">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <FadeIn>
          <SpeedAuditCta />
        </FadeIn>
      </div>
    </section>
  );
}
