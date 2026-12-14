"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { SystemsShowcase } from "@/components/sections/SystemsShowcase";
import { SystemsDetail } from "@/components/sections/SystemsDetail";

export function SystemsView() {
  const { content, locale } = useLanguage();
  const { systemsPage } = content;
  const isAr = locale === "ar";

  const [activeId, setActiveId] = useState<string>(
    systemsPage.items[0]?.id || "eldaly-wood"
  );

  const currentSystem =
    systemsPage.items.find((item) => item.id === activeId) ||
    systemsPage.items[0];

  return (
    <div className="py-6 bg-bg text-main">
      {/* Intro, Interactive System Tabs & Preview Panel */}
      <SystemsShowcase
        activeId={activeId}
        onSelectSystem={setActiveId}
        detailsHref="#system-details"
      />

      {/* Active System Detail Breakdown (Modules Strip, 7/5 Specs Grid, Stepper) */}
      <SystemsDetail system={currentSystem} isAr={isAr} />
    </div>
  );
}
