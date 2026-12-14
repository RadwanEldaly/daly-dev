import { Check } from "lucide-react";
import { PillarsUiContent } from "@/content/site";
import { cn } from "@/lib/utils";

interface PillarChatProps {
  data: PillarsUiContent["chat"];
}

export function PillarChat({ data }: PillarChatProps) {
  return (
    <div aria-hidden="true" className="relative w-full pt-3 select-none">
      {/* Floating live update chip */}
      <div className="bento-parallax-secondary absolute end-8 lg:end-10 -top-1 z-20 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium bento-floating-chip">
        <span className="h-2 w-2 rounded-full bg-[#E11D48]" />
        <span className="whitespace-nowrap">{data.updateChip}</span>
      </div>

      {/* Layered two-panel conversation + milestone view */}
      <div className="grid grid-cols-1 md:grid-cols-[1.15fr_0.85fr] gap-3 items-end">
        {/* Direct Engineer Chat Thread */}
        <div className="bento-parallax-primary rounded-t-2xl md:rounded-2xl bento-ui-panel p-4 text-[11.5px]">
          <div className="flex items-center justify-between border-b border-[var(--bento-panel-border)] pb-2.5">
            <div className="flex items-center gap-2 min-w-0">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0F172A] dark:bg-white text-[10px] font-semibold text-white dark:text-[#090D10]">
                {data.engineerInitials}
              </span>
              <span className="font-semibold text-main truncate">
                {data.engineerName}
              </span>
            </div>
            <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
          </div>

          <div className="mt-3 space-y-2.5">
            {data.messages.map((msg, index) => {
              const isEngineer = msg.sender === "engineer";
              return (
                <div
                  key={index}
                  className={cn(
                    "flex flex-col",
                    isEngineer ? "items-end" : "items-start"
                  )}
                >
                  <div
                    className={cn(
                      "max-w-[92%] rounded-xl px-3 py-2 leading-[1.45]",
                      isEngineer
                        ? "bg-[#0F172A] text-white dark:bg-[#E2E8F0] dark:text-[#090D10]"
                        : "bg-[var(--bento-panel-subtle)] text-main"
                    )}
                  >
                    {msg.text}
                  </div>
                  <span className="mt-1 px-1 text-[9.5px] tabular-nums text-secondary">
                    {isEngineer ? data.engineerInitials : data.clientLabel} · {msg.time}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Layered Milestone & Review Sheet */}
        <div className="bento-parallax-secondary rounded-t-2xl md:rounded-2xl bento-ui-panel p-4 text-[11.5px]">
          <div className="flex items-center justify-between gap-2">
            <span className="font-semibold text-main truncate">
              {data.progressTitle}
            </span>
            <span className="font-semibold tabular-nums text-main">
              {data.progressPercent}
            </span>
          </div>

          {/* 3-segment milestone track */}
          <div className="mt-2 grid grid-cols-3 gap-1">
            <span className="h-1.5 rounded-full bg-emerald-500" />
            <span className="h-1.5 rounded-full bg-emerald-500" />
            <span className="relative h-1.5 overflow-hidden rounded-full bg-black/10 dark:bg-white/15">
              <span className="block h-full w-1/2 rounded-full bg-emerald-500" />
            </span>
          </div>

          {/* Steps */}
          <div className="mt-2.5 space-y-1.5">
            {data.steps.map((step, i) => {
              const done = i < 2;
              return (
                <div key={step} className="flex items-center gap-1.5">
                  <span
                    className={cn(
                      "flex h-4 w-4 shrink-0 items-center justify-center rounded-full border text-[9px]",
                      done
                        ? "border-emerald-500/30 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                        : "border-[var(--bento-panel-border)] bg-[var(--bento-panel-subtle)] text-secondary"
                    )}
                  >
                    {done ? <Check className="h-2.5 w-2.5" /> : "3"}
                  </span>
                  <span
                    className={cn(
                      "truncate",
                      done ? "text-main font-medium" : "text-secondary"
                    )}
                  >
                    {step}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Approval preview bar */}
          <div className="mt-3 border-t border-[var(--bento-panel-border)] pt-2.5">
            <p className="mb-1.5 text-[10px] text-secondary">
              {data.reviewLabel}
            </p>
            <div className="flex items-center gap-1.5">
              <span className="flex-1 rounded-md bg-[#0F172A] dark:bg-white py-1 text-center text-[10px] font-medium text-white dark:text-[#090D10]">
                {data.approveBtn}
              </span>
              <span className="flex-1 rounded-md border border-[var(--bento-panel-border)] bg-[var(--bento-panel-subtle)] py-1 text-center text-[10px] font-medium text-secondary">
                {data.requestChangeBtn}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
