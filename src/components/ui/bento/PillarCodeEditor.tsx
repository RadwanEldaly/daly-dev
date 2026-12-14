import { PillarsUiContent } from "@/content/site";

interface PillarCodeEditorProps {
  data: PillarsUiContent["codeEditor"];
}

const CODE_LINES = [
  { num: "01", tokens: [{ t: "kw", v: "import " }, { t: "tx", v: "{ buildStore } " }, { t: "kw", v: "from " }, { t: "str", v: '"@/lib/core"' }, { t: "tx", v: ";" }] },
  { num: "02", tokens: [] },
  { num: "03", tokens: [{ t: "kw", v: "export async function " }, { t: "fn", v: "StorePage" }, { t: "tx", v: "() {" }] },
  { num: "04", tokens: [{ t: "tx", v: "  " }, { t: "kw", v: "const " }, { t: "tx", v: "cfg = " }, { t: "kw", v: "await " }, { t: "fn", v: "getStoreConfig" }, { t: "tx", v: "();" }] },
  { num: "05", tokens: [{ t: "tx", v: "  " }, { t: "kw", v: "return " }, { t: "tx", v: "(" }] },
  { num: "06", tokens: [{ t: "tx", v: "    <" }, { t: "tag", v: "HeroFrame" }, { t: "prop", v: " locale" }, { t: "tx", v: "={cfg.lang}" }], active: true },
  { num: "07", tokens: [{ t: "prop", v: "      checkout" }, { t: "tx", v: "=" }, { t: "str", v: '"native-egp"' }] },
  { num: "08", tokens: [{ t: "prop", v: "      bloatPlugins" }, { t: "tx", v: "={" }, { t: "num", v: "0" }, { t: "tx", v: "}" }] },
  { num: "09", tokens: [{ t: "tx", v: "    />" }] },
  { num: "10", tokens: [{ t: "tx", v: "  );" }] },
] as const;

const TOKEN_CLASSES: Record<string, string> = {
  kw: "text-[#7DD3FC]",
  fn: "text-[#FDE68A]",
  tag: "text-[#5EEAD4]",
  prop: "text-[#93C5FD]",
  str: "text-[#86EFAC]",
  num: "text-[#FCA5A5]",
  tx: "text-[#E2E8F0]",
};

export function PillarCodeEditor({ data }: PillarCodeEditorProps) {
  return (
    <div
      aria-hidden="true"
      className="relative w-full pt-3 select-none"
    >
      {/* Floating zero-bloat chip in document direction */}
      <div className="bento-parallax-secondary absolute end-8 lg:end-10 -top-1 z-20 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium bento-floating-chip">
        <span className="h-2 w-2 rounded-full bg-[#4F46E5]" />
        <span className="whitespace-nowrap">{data.floatingChip}</span>
      </div>

      {/* Back subtle layered surface */}
      <div
        className="hidden sm:block absolute inset-x-4 top-2 h-16 rounded-t-xl border border-white/20 bg-white/12"
      />

      {/* Primary IDE window: always LTR for authentic code rendering */}
      <div
        dir="ltr"
        className="bento-parallax-primary relative z-10 overflow-hidden rounded-t-xl border border-white/25 bg-[#0F1722] text-left shadow-[0_14px_28px_rgba(15,23,42,0.22)]"
      >
        {/* Title bar + tabs */}
        <div className="flex items-center justify-between border-b border-white/10 bg-[#141E2B] px-3 py-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]/90" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]/90" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]/90" />
            <div className="ms-3 flex items-center gap-1 font-mono text-[10.5px]">
              <span className="rounded-md bg-[#0F1722] px-2.5 py-1 text-[#F8FAFC] border border-white/10">
                page.tsx
              </span>
              <span className="rounded-md px-2 py-1 text-[#94A3B8]">
                theme.css
              </span>
            </div>
          </div>
          <span className="hidden sm:inline font-mono text-[10px] text-[#7DD3FC]/80">
            Next.js 16
          </span>
        </div>

        {/* Editor body: sidebar + code */}
        <div className="grid grid-cols-1 sm:grid-cols-[106px_1fr]">
          {/* Compact file tree */}
          <div className="hidden sm:flex flex-col gap-1 border-e border-white/10 bg-[#111A26] px-2.5 py-3 font-mono text-[10px] text-[#94A3B8]">
            <span className="text-[#CBD5E1] font-medium">app/</span>
            <span className="ps-2 rounded bg-[#1E293B] py-0.5 text-[#7DD3FC]">
              page.tsx
            </span>
            <span className="ps-2 py-0.5">layout.tsx</span>
            <span className="mt-1 text-[#CBD5E1] font-medium">components/</span>
            <span className="ps-2 py-0.5">HeroFrame.tsx</span>
            <span className="mt-1 text-[#CBD5E1] font-medium">lib/</span>
            <span className="ps-2 py-0.5">core.ts</span>
          </div>

          {/* Syntax-highlighted lines */}
          <div className="py-2.5 px-2.5 sm:px-3 font-mono text-[10.5px] leading-[1.6] overflow-hidden">
            {CODE_LINES.map((line) => (
              <div
                key={line.num}
                className={
                  "active" in line && line.active
                    ? "flex items-center rounded bg-[#38BDF8]/12 border-l-2 border-[#38BDF8] -mx-1 px-1"
                    : "flex items-center"
                }
              >
                <span className="w-5 shrink-0 select-none text-[9.5px] tabular-nums text-[#64748B]">
                  {line.num}
                </span>
                <span className="whitespace-pre truncate">
                  {line.tokens.map((tok, i) => (
                    <span key={i} className={TOKEN_CLASSES[tok.t]}>
                      {tok.v}
                    </span>
                  ))}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Status bar */}
        <div className="flex items-center justify-between border-t border-white/10 bg-[#141E2B] px-3 py-1.5 font-mono text-[10px] text-[#94A3B8]">
          <div className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span>TypeScript · Strict</span>
          </div>
          <span className="text-[#CBD5E1] truncate">{data.statusRight}</span>
        </div>
      </div>
    </div>
  );
}
