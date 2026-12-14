import { PillarsUiContent } from "@/content/site";
import { WhatsAppIcon } from "@/components/ui/Icons";

interface PillarCheckoutProps {
  data: PillarsUiContent["checkout"];
}

export function PillarCheckout({ data }: PillarCheckoutProps) {
  return (
    <div aria-hidden="true" className="relative w-full pt-4 select-none">
      {/* Floating WhatsApp confirmation toast */}
      <div className="bento-parallax-secondary absolute start-0 top-0 z-20 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[11px] font-medium bento-floating-chip">
        <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#059669] text-white">
          <WhatsAppIcon className="h-2.5 w-2.5" />
        </span>
        <span className="whitespace-nowrap">{data.toastText}</span>
      </div>

      {/* Back subtle ghost sheet for depth */}
      <div className="hidden sm:block absolute top-3 end-2 -start-2 h-24 rounded-2xl border border-white/30 bg-white/25" />

      {/* Main mobile checkout sheet */}
      <div className="bento-parallax-primary relative z-10 ms-4 sm:ms-6 rounded-ts-2xl rounded-te-xl bento-ui-panel p-3.5 sm:p-4 text-[11.5px]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[var(--bento-panel-border)] pb-2.5">
          <span className="font-semibold text-main tabular-nums">
            {data.orderLabel}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/12 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            EGP
          </span>
        </div>

        {/* Cart items */}
        <div className="mt-2.5 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <span className="h-6 w-6 shrink-0 rounded-md border border-black/10 bg-[#D4A373]/35" />
              <span className="truncate font-medium text-main">
                {data.item1Name}
              </span>
            </div>
            <span className="shrink-0 tabular-nums text-secondary">
              {data.item1Price}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <span className="h-6 w-6 shrink-0 rounded-md border border-black/10 bg-[#94A3B8]/30" />
              <span className="truncate font-medium text-main">
                {data.item2Name}
              </span>
            </div>
            <span className="shrink-0 tabular-nums text-secondary">
              {data.item2Price}
            </span>
          </div>
        </div>

        {/* Totals */}
        <div className="mt-3 space-y-1 border-t border-[var(--bento-panel-border)] pt-2 text-[11px]">
          <div className="flex items-center justify-between text-secondary">
            <span>{data.subtotalLabel}</span>
            <span className="tabular-nums">{data.subtotalValue}</span>
          </div>
          <div className="flex items-center justify-between text-secondary">
            <span>{data.shippingLabel}</span>
            <span className="tabular-nums">{data.shippingValue}</span>
          </div>
          <div className="flex items-center justify-between pt-1 font-semibold text-main">
            <span>{data.totalLabel}</span>
            <span className="tabular-nums">{data.totalValue}</span>
          </div>
        </div>

        {/* Payment method strip */}
        <div className="mt-3 rounded-lg bg-[var(--bento-panel-subtle)] p-2">
          <p className="mb-1.5 text-[10px] font-medium text-secondary">
            {data.paymentTitle}
          </p>
          <div className="flex flex-wrap items-center gap-1.5 text-[10px]">
            <span className="inline-flex items-center gap-1 rounded-md border border-emerald-600/35 bg-emerald-500/12 px-2 py-1 font-medium text-emerald-800 dark:text-emerald-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400" />
              {data.methodCod}
            </span>
            <span className="rounded-md border border-[var(--bento-panel-border)] px-2 py-1 text-secondary">
              {data.methodInstapay}
            </span>
            <span className="inline-flex items-center gap-1 rounded-md border border-[var(--bento-panel-border)] px-2 py-1 text-secondary">
              <span>{data.methodCard}</span>
              <span className="rounded bg-black/5 dark:bg-white/10 px-1 text-[9px]">
                {data.soonTag}
              </span>
            </span>
          </div>
        </div>

        {/* Bottom decorative pill */}
        <div className="mt-2.5 flex items-center justify-center rounded-lg bg-[#0F172A] dark:bg-white py-1.5 text-[11px] font-medium text-white dark:text-[#090D10]">
          {data.confirmCta}
        </div>
      </div>
    </div>
  );
}
