"use client";

/** Product-shot style hero scene matching the approved Arabic reference:
 * MacBook dashboard + floating Shopify bag + code card + performance card + phone.
 */

function ShopifyBag() {
  return (
    <div className="relative grid h-[70px] w-[62px] place-items-center drop-shadow-[0_14px_28px_rgba(0,0,0,.6)] sm:h-[88px] sm:w-[78px]">
      <svg viewBox="0 0 68 76" className="h-full w-full" aria-hidden="true">
        <path d="M14 18 54 14 60 68 8 68 14 18Z" fill="#95BF47" />
        <path
          d="M23 20c0-9 5-15 12-15s12 6 12 15"
          fill="none"
          stroke="#95BF47"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M24 39c4-5 15-5 19 0 3 4 0 8-6 9l-6 2c-3 1-2 4 1 4 3 0 5-1 7-3l4 5c-4 4-9 5-14 4-7-1-10-7-6-12 2-3 6-4 10-5 3-1 3-3 0-3-2 0-4 1-6 2l-3-3Z"
          fill="white"
        />
      </svg>
    </div>
  );
}

function Dashboard() {
  return (
    <div className="h-full w-full overflow-hidden rounded-[10px] bg-[#0c0d0f] text-white sm:rounded-[12px]">
      <div className="flex h-8 items-center justify-between border-b border-white/[0.08] px-2.5 sm:h-10 sm:px-4">
        <div className="flex items-center gap-1.5 sm:gap-2">
          <span className="grid h-4 w-4 place-items-center rounded bg-white text-[8px] font-black text-black sm:h-5 sm:w-5 sm:text-[9px]">
            N
          </span>
          <span className="text-[7px] font-bold tracking-[0.12em] sm:text-[10px]">
            NEXUS COMMERCE
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          <span className="text-[6px] text-white/45 sm:text-[8px]">LIVE STORE</span>
        </div>
      </div>

      <div className="flex h-6 items-center gap-2.5 border-b border-white/[0.06] px-2.5 text-[6px] text-white/40 sm:h-8 sm:gap-5 sm:px-4 sm:text-[8px]">
        <span className="border-b border-white pb-1.5 pt-1.5 text-white">Dashboard</span>
        <span>Analytics</span>
        <span>Inventory</span>
        <span>Settings</span>
      </div>

      <div className="p-2 sm:p-3.5">
        <div className="mb-1.5 flex items-end justify-between sm:mb-2">
          <div>
            <p className="text-[5px] text-white/35 sm:text-[7px]">OVERVIEW</p>
            <p className="mt-0.5 text-[9px] font-semibold sm:mt-1 sm:text-[13px]">
              Store performance
            </p>
          </div>
          <span className="rounded border border-white/10 px-1.5 py-0.5 text-[5px] text-white/50 sm:px-2 sm:py-1 sm:text-[7px]">
            Last 30 days
          </span>
        </div>

        <div className="grid grid-cols-3 gap-1 sm:gap-2">
          {[
            ["$48,210", "Sales Today", "+12.8%"],
            ["1,985", "Active Users", "+8.2%"],
            ["$2,373", "Revenue Month", "+18.4%"],
          ].map(([v, l, d]) => (
            <div
              key={l}
              className="rounded-md border border-white/[0.07] bg-white/[0.03] p-1.5 sm:rounded-lg sm:p-2.5"
            >
              <p className="text-[5px] text-white/40 sm:text-[7px]">{l}</p>
              <p className="mt-0.5 text-[8px] font-semibold tracking-tight sm:mt-1 sm:text-[13px]">
                {v}
              </p>
              <p className="mt-0.5 text-[5px] text-emerald-400/80 sm:text-[7px]">{d}</p>
            </div>
          ))}
        </div>

        <div className="mt-1.5 rounded-md border border-white/[0.07] p-1.5 sm:mt-2.5 sm:rounded-lg sm:p-2.5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[5px] text-white/40 sm:text-[7px]">REVENUE GROWTH</p>
              <p className="mt-0.5 text-[8px] font-semibold sm:text-[11px]">$186,420.00</p>
            </div>
            <span className="text-[5px] text-[#95BF47] sm:text-[8px]">+24.6% ↗</span>
          </div>
          <div className="mt-1.5 flex h-[48px] items-end gap-0.5 border-b border-white/10 px-0.5 sm:mt-2 sm:h-[80px] sm:gap-1.5">
            {[22, 34, 29, 46, 39, 55, 49, 66, 58, 73, 65, 88, 78, 100, 91, 112, 103, 126].map(
              (h, i) => (
                <span
                  key={i}
                  className="flex-1 rounded-t-[2px] bg-gradient-to-t from-white/15 to-white/70"
                  style={{ height: `${h / 1.3}%` }}
                />
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Phone() {
  return (
    <div className="relative h-[220px] w-[104px] rounded-[20px] border-[3px] border-[#2e3032] bg-[#080909] p-[4px] shadow-[0_28px_60px_rgba(0,0,0,.75)] sm:h-[300px] sm:w-[142px] sm:rounded-[26px] sm:border-[3.5px] sm:p-[5px]">
      <div className="relative h-full overflow-hidden rounded-[15px] bg-[#f3f3f0] text-[#101010] sm:rounded-[20px]">
        <div className="absolute left-1/2 top-1 z-10 h-2.5 w-10 -translate-x-1/2 rounded-full bg-black sm:h-3 sm:w-12" />
        <div className="flex items-center justify-between px-2.5 pt-4 text-[5px] font-bold tracking-[0.12em] sm:px-3.5 sm:pt-6 sm:text-[7px]">
          <span>NEXUS</span>
          <span>☰</span>
        </div>
        <div className="px-2.5 pt-3 sm:px-3.5 sm:pt-5">
          <p className="text-[5px] text-black/45 sm:text-[7px]">WELCOME BACK</p>
          <p className="mt-0.5 text-[11px] font-bold leading-tight sm:mt-1 sm:text-[15px]">
            Nexus
            <br />
            Mobile.
          </p>
        </div>
        <div className="mx-2 mt-2.5 rounded-lg bg-[#171817] p-2 text-white sm:mx-2.5 sm:mt-3.5 sm:p-2.5">
          <p className="text-[5px] text-white/50 sm:text-[6px]">TOTAL SALES</p>
          <p className="mt-0.5 text-[12px] font-bold sm:text-[17px]">$12,450</p>
          <p className="mt-0.5 text-[5px] text-emerald-400/90 sm:text-[6px]">↑ 18.2% this month</p>
        </div>
        <div className="px-2.5 pt-2.5 sm:px-3.5 sm:pt-3.5">
          <div className="flex justify-between text-[5px] font-bold sm:text-[7px]">
            <span>Featured</span>
            <span className="text-black/40">VIEW ALL</span>
          </div>
          <div className="mt-1.5 grid grid-cols-2 gap-1 sm:mt-2 sm:gap-1.5">
            <div className="h-10 rounded-md bg-[#deded9] sm:h-14" />
            <div className="h-10 rounded-md bg-[#e7e7e2] sm:h-14" />
          </div>
        </div>
        <div className="absolute bottom-1.5 left-2 right-2 flex justify-between border-t border-black/10 pt-1.5 text-[5px] text-black/45 sm:bottom-2 sm:left-3 sm:right-3 sm:pt-2 sm:text-[6px]">
          <span>Home</span>
          <span>Shop</span>
          <span>Cart</span>
        </div>
      </div>
    </div>
  );
}

export function HeroProductScene({ isAr }: { isAr: boolean }) {
  return (
    <div
      className="relative mx-auto h-[360px] w-full max-w-[860px] select-none sm:h-[480px] lg:h-[560px]"
      aria-label={
        isAr
          ? "عرض بصري للابتوب ولوحة التحكم ومتجر الهاتف"
          : "Laptop dashboard and mobile store product scene"
      }
    >
      <div
        aria-hidden="true"
        className="absolute left-[12%] right-[10%] top-[22%] h-[55%] rounded-full bg-white/[0.045] blur-[50px]"
      />

      {/* Code card — top-left floating */}
      <div className="absolute left-[2%] top-[6%] z-30 w-[128px] rounded-xl border border-white/12 bg-[#141516]/95 p-2.5 shadow-[0_18px_50px_rgba(0,0,0,.55)] backdrop-blur-xl sm:left-[1%] sm:top-[7%] sm:w-[180px] sm:rounded-2xl sm:p-3.5">
        <div className="mb-2 flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-white/80" />
          <span className="text-[6px] font-semibold tracking-[0.12em] text-white/50 sm:text-[8px]">
            SOURCE / API
          </span>
        </div>
        <code className="block text-[6.5px] leading-[1.85] text-white/80 sm:text-[9.5px]">
          <span className="text-white/35">01</span> <span className="text-white">const</span> user =
          <br />
          <span className="text-white/35">02</span> fetchData();
          <br />
          <span className="text-white/35">03</span> <span className="text-white">api</span>.render();
        </code>
        <div className="mt-2.5 h-px bg-white/10" />
        <div className="mt-1.5 flex items-center justify-between text-[6px] text-white/40 sm:text-[8px]">
          <span>BUILD STATUS</span>
          <span className="text-white/75">● READY</span>
        </div>
      </div>

      {/* Performance card — bottom-left */}
      <div className="absolute bottom-[6%] left-[0%] z-30 flex items-center gap-2 rounded-xl border border-white/12 bg-[#141516]/95 px-2.5 py-2 shadow-[0_18px_50px_rgba(0,0,0,.55)] backdrop-blur-xl sm:bottom-[5%] sm:left-[0.5%] sm:gap-2.5 sm:rounded-2xl sm:px-3.5 sm:py-2.5">
        <div className="relative grid h-10 w-10 place-items-center rounded-full border-[2.5px] border-white/70 sm:h-12 sm:w-12 sm:border-[3px]">
          <span className="text-[10px] font-bold text-white sm:text-xs">100%</span>
        </div>
        <div>
          <p className="text-[6px] font-semibold tracking-[0.12em] text-white/45 sm:text-[7px]">
            PERFORMANCE
          </p>
          <p className="mt-0.5 text-[8px] font-bold text-white sm:text-[11px]">
            LOAD SPEED <span className="text-white">0.6s</span>
          </p>
        </div>
      </div>

      {/* MacBook */}
      <div className="absolute left-[10%] top-[18%] z-10 w-[78%] sm:left-[9%] sm:top-[15%] sm:w-[80%]">
        <div className="relative rounded-t-[10px] border-[5px] border-b-0 border-[#2c2e30] bg-[#0a0a0b] p-[4px] shadow-[0_28px_70px_rgba(0,0,0,.7)] sm:rounded-t-[14px] sm:border-[6px] sm:p-[6px]">
          <div className="absolute left-1/2 top-0 z-20 h-1 w-1 -translate-x-1/2 rounded-full bg-black/80" />
          <div className="aspect-[1.6/1] overflow-hidden rounded-[3px] border border-white/8 sm:rounded-[6px]">
            <Dashboard />
          </div>
        </div>
        {/* Base */}
        <div className="relative -mx-[4%] h-[8px] rounded-b-[50%] border-t border-[#6a6c6e] bg-gradient-to-b from-[#6a6c6e] via-[#2f3133] to-[#121314] shadow-[0_12px_20px_rgba(0,0,0,.55)] sm:h-[11px] sm:-mx-[5%]" />
        <div className="absolute bottom-[0px] left-1/2 h-[2px] w-[12%] -translate-x-1/2 rounded-full bg-[#0e0f10]" />
      </div>

      {/* Phone — right of laptop, modest size */}
      <div className="absolute right-[0%] top-[26%] z-30 rotate-[6deg] sm:right-[-1%] sm:top-[24%]">
        <Phone />
      </div>

      {/* Shopify bag — centered over laptop screen */}
      <div className="absolute left-[47%] top-[9%] z-40 -translate-x-1/2 -rotate-[7deg] sm:left-[48%] sm:top-[6%]">
        <ShopifyBag />
      </div>

      {/* Status chip under laptop */}
      <div className="absolute bottom-[2%] right-[24%] z-20 rounded-lg border border-white/10 bg-[#121314]/92 px-2.5 py-1.5 text-[6px] tracking-[0.1em] text-white/45 shadow-xl sm:right-[22%] sm:px-3.5 sm:py-2 sm:text-[8px]">
        <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
        COMMERCE SYSTEM ONLINE
      </div>
    </div>
  );
}
