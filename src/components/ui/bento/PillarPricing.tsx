import { Check, Lock } from "lucide-react";
import { PillarsUiContent } from "@/content/site";

interface PillarPricingProps {
  data: PillarsUiContent["pricingDoc"];
}

export function PillarPricing({ data }: PillarPricingProps) {
  return (
    <div aria-hidden="true" className="relative w-full pt-4 select-none">
      {/* Floating fixed-price chip */}
      <div className="bento-parallax-secondary absolute end-8 lg:end-10 top-0 z-20 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium bento-floating-chip">
        <span className="h-2 w-2 rounded-full bg-[#D97706]" />
        <Lock className="h-3 w-3 text-[#B45309]" />
        <span className="whitespace-nowrap">{data.floatingChip}</span>
      </div>

      {/* Back subtle tilted proposal card */}
      <div className="hidden sm:block absolute top-3 start-2 end-6 h-28 rounded-2xl border border-white/35 bg-white/25" />

      {/* Main Proposal & Scope sheet */}
      <div className="bento-parallax-primary relative z-10 me-2 sm:me-3 rounded-t-2xl bento-ui-panel p-3 sm:p-3.5 text-[11px]">
        {/* Header */}
        <div className="flex items-center justify-between gap-2 border-b border-[var(--bento-panel-border)] pb-2">
          <span className="font-semibold text-main truncate">
            {data.projectTitle}
          </span>
          <span className="shrink-0 rounded-full bg-emerald-500/12 px-2 py-0.5 text-[9.5px] font-semibold text-emerald-700 dark:text-emerald-300">
            {data.statusApproved}
          </span>
        </div>

        {/* Itemized Scope rows */}
        <div className="mt-2">
          <p className="mb-1 text-[9.5px] font-medium text-secondary">
            {data.scopeTitle}
          </p>
          <div className="divide-y divide-[var(--bento-panel-border)]">
            {data.rows.map((row) => (
              <div
                key={row.name}
                className="flex items-center justify-between gap-2 py-1"
              >
                <div className="min-w-0">
                  <p className="font-medium text-main truncate">{row.name}</p>
                  <p className="text-[9.5px] text-secondary truncate">
                    {row.note}
                  </p>
                </div>
                <span className="shrink-0 font-medium tabular-nums text-main">
                  {row.price}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Fixed Total row */}
        <div className="mt-1.5 flex items-center justify-between rounded-lg bg-[var(--bento-panel-subtle)] px-2.5 py-1.5 font-semibold text-main">
          <span>{data.totalLabel}</span>
          <span className="text-[12px] tabular-nums">{data.totalValue}</span>
        </div>

        {/* Deliverables */}
        <div className="mt-2 flex flex-wrap items-center gap-1.5">
          <span className="text-[9.5px] font-medium text-secondary">
            {data.deliverablesTitle}:
          </span>
          {data.deliverables.map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-1 rounded-md bg-[var(--bento-panel-subtle)] px-1.5 py-0.5 text-[9.5px] text-main"
            >
              <Check className="h-2.5 w-2.5 text-emerald-600 dark:text-emerald-400" />
              {item}
            </span>
          ))}
        </div>

        {/* Sign-off bar */}
        <div className="mt-2 flex items-center justify-between border-t border-[var(--bento-panel-border)] pt-2 pb-1">
          <div className="flex items-center gap-2 min-w-0">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0F172A] dark:bg-white text-[9.5px] font-semibold text-white dark:text-[#090D10]">
              {data.clientInitials}
            </span>
            <div className="min-w-0">
              <p className="text-[10.5px] font-medium text-main truncate">
                {data.approvedLabel}
              </p>
              <p className="text-[9.5px] text-secondary truncate">
                {data.dateLabel}
              </p>
            </div>
          </div>

          {/* Crisp SVG signature stroke */}
          <svg
            viewBox="0 0 64 22"
            fill="none"
            className="h-5 w-14 shrink-0 text-secondary"
          >
            <path
              d="M3 16C9 7 14 4 15 13C16 19 22 6 26 11C29 15 33 8 38 12C43 16 50 9 61 11"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
