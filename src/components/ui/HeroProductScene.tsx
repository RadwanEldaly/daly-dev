"use client";

function ShopifyBag() {
  return (
    <div className="relative grid h-[62px] w-[55px] place-items-center drop-shadow-[0_12px_22px_rgba(0,0,0,.55)] sm:h-[76px] sm:w-[68px]">
      <svg viewBox="0 0 68 76" className="h-full w-full" aria-hidden="true">
        <path d="M14 18 54 14 60 68 8 68 14 18Z" fill="#95BF47" />
        <path d="M23 20c0-9 5-15 12-15s12 6 12 15" fill="none" stroke="#95BF47" strokeWidth="5" strokeLinecap="round" />
        <path d="M24 39c4-5 15-5 19 0 3 4 0 8-6 9l-6 2c-3 1-2 4 1 4 3 0 5-1 7-3l4 5c-4 4-9 5-14 4-7-1-10-7-6-12 2-3 6-4 10-5 3-1 3-3 0-3-2 0-4 1-6 2l-3-3Z" fill="white" />
      </svg>
    </div>
  );
}

function Dashboard() {
  return (
    <div className="h-full w-full overflow-hidden rounded-[13px] bg-[#101112] text-white">
      <div className="flex h-9 items-center justify-between border-b border-white/[0.08] px-3 sm:h-11 sm:px-5">
        <div className="flex items-center gap-2">
          <span className="grid h-5 w-5 place-items-center rounded-md bg-white text-[9px] font-black text-black">N</span>
          <span className="text-[8px] font-bold tracking-[0.14em] sm:text-[10px]">NEXUS COMMERCE</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#95BF47]" />
          <span className="text-[6px] text-white/45 sm:text-[8px]">LIVE STORE</span>
        </div>
      </div>
      <div className="flex h-7 items-center gap-3 border-b border-white/[0.07] px-3 text-[6px] text-white/40 sm:h-9 sm:gap-6 sm:px-5 sm:text-[8px]">
        <span className="border-b border-white pb-2 pt-2 text-white">Dashboard</span>
        <span>Analytics</span><span>Inventory</span><span>Settings</span>
      </div>
      <div className="p-3 sm:p-5">
        <div className="mb-2 flex items-end justify-between">
          <div><p className="text-[6px] text-white/35 sm:text-[8px]">OVERVIEW</p><p className="mt-1 text-[10px] font-semibold sm:text-sm">Store performance</p></div>
          <span className="rounded-md border border-white/10 px-2 py-1 text-[6px] text-white/50 sm:text-[8px]">Last 30 days⌄</span>
        </div>
        <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
          {[["$48,210","Sales Today","+12.8%"],["1,985","Active Users","+8.2%"],["$2,373","Revenue Month","+18.4%"]].map(([v,l,d])=>(
            <div key={l} className="rounded-md border border-white/[0.07] bg-white/[0.025] p-2 sm:rounded-lg sm:p-3">
              <p className="text-[5px] text-white/40 sm:text-[7px]">{l}</p><p className="mt-1 text-[9px] font-semibold tracking-tight sm:text-sm">{v}</p><p className="mt-1 text-[5px] text-[#95BF47] sm:text-[7px]">{d}</p>
            </div>
          ))}
        </div>
        <div className="mt-2 rounded-lg border border-white/[0.07] p-2 sm:mt-3 sm:p-3">
          <div className="flex items-center justify-between"><div><p className="text-[6px] text-white/40 sm:text-[8px]">REVENUE GROWTH</p><p className="mt-1 text-[9px] font-semibold sm:text-xs">$186,420.00</p></div><span className="text-[6px] text-[#95BF47] sm:text-[8px]">+24.6% ↗</span></div>
          <div className="mt-2 flex h-[58px] items-end gap-1 border-b border-white/10 px-1 sm:h-[92px] sm:gap-2">
            {[22,34,29,46,39,55,49,66,58,73,65,88,78,100,91,112,103,126].map((h,i)=><span key={i} className="flex-1 rounded-t-[2px] bg-gradient-to-t from-white/15 to-white/65" style={{height:`${h/1.3}%`}} />)}
          </div>
          <div className="mt-1 flex justify-between text-[5px] text-white/25 sm:text-[7px]"><span>01 JUN</span><span>08 JUN</span><span>15 JUN</span><span>22 JUN</span><span>30 JUN</span></div>
        </div>
      </div>
    </div>
  );
}

function Phone() {
  return (
    <div className="relative h-[250px] w-[118px] rounded-[22px] border-[3px] border-[#343638] bg-[#080909] p-[5px] shadow-[0_28px_65px_rgba(0,0,0,.7)] sm:h-[320px] sm:w-[152px] sm:rounded-[27px] sm:p-[6px]">
      <div className="relative h-full overflow-hidden rounded-[17px] bg-[#f4f4f1] text-[#101010]">
        <div className="absolute left-1/2 top-1 z-10 h-3 w-12 -translate-x-1/2 rounded-full bg-black" />
        <div className="flex items-center justify-between px-3 pt-5 text-[6px] font-bold tracking-[0.12em] sm:px-4 sm:pt-7 sm:text-[7px]"><span>NEXUS</span><span>☰</span></div>
        <div className="px-3 pt-4 sm:px-4 sm:pt-6"><p className="text-[6px] text-black/45 sm:text-[7px]">WELCOME BACK</p><p className="mt-1 text-[12px] font-bold leading-tight sm:text-base">Nexus<br/>Mobile.</p></div>
        <div className="mx-2 mt-3 rounded-lg bg-[#171817] p-2 text-white sm:mx-3 sm:mt-4 sm:p-3"><p className="text-[5px] text-white/50 sm:text-[6px]">TOTAL SALES</p><p className="mt-1 text-[13px] font-bold sm:text-lg">$12,450</p><p className="mt-1 text-[5px] text-[#95BF47] sm:text-[6px]">↑ 18.2% this month</p></div>
        <div className="px-3 pt-3 sm:px-4 sm:pt-4"><div className="flex justify-between text-[6px] font-bold sm:text-[7px]"><span>Featured</span><span className="text-black/40">VIEW ALL</span></div><div className="mt-2 grid grid-cols-2 gap-1.5"><div className="h-12 rounded-md bg-[#deded9] sm:h-16"/><div className="h-12 rounded-md bg-[#e7e7e2] sm:h-16"/></div><div className="mt-2 h-1.5 w-4/5 rounded-full bg-black/10"/><div className="mt-1.5 h-1.5 w-1/2 rounded-full bg-black/10"/></div>
        <div className="absolute bottom-2 left-3 right-3 flex justify-between border-t border-black/10 pt-2 text-[6px] text-black/45"><span>Home</span><span>Shop</span><span>Cart</span></div>
      </div>
    </div>
  );
}

export function HeroProductScene({ isAr }: { isAr: boolean }) {
  return (
    <div className="relative mx-auto h-[390px] w-full max-w-[820px] select-none sm:h-[510px] lg:h-[590px]" aria-label={isAr ? "عرض بصري للابتوب ولوحة التحكم ومتجر الهاتف" : "Laptop dashboard and mobile store product scene"}>
      <div aria-hidden="true" className="absolute left-[15%] right-[12%] top-[25%] h-[55%] rounded-full bg-white/[0.055] blur-[55px]" />
      <div className="absolute left-[3%] top-[8%] z-30 w-[132px] rounded-xl border border-white/15 bg-[#171819]/95 p-3 shadow-[0_18px_55px_rgba(0,0,0,.55)] backdrop-blur-xl sm:left-[2%] sm:top-[9%] sm:w-[190px] sm:rounded-2xl sm:p-4">
        <div className="mb-3 flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-white/80"/><span className="text-[7px] font-semibold tracking-[0.12em] text-white/55 sm:text-[9px]">SOURCE / API</span></div>
        <code className="block text-[7px] leading-[1.9] text-white/80 sm:text-[10px]"><span className="text-white/35">01</span> <span className="text-white">const</span> user =<br/><span className="text-white/35">02</span> fetchData();<br/><span className="text-white/35">03</span> <span className="text-white">api</span>.render();</code>
        <div className="mt-3 h-px bg-white/10"/><div className="mt-2 flex items-center justify-between text-[6px] text-white/40 sm:text-[8px]"><span>BUILD STATUS</span><span className="text-[#95BF47]">● READY</span></div>
      </div>

      <div className="absolute bottom-[8%] left-[0%] z-30 flex items-center gap-2 rounded-xl border border-white/15 bg-[#171819]/95 px-3 py-2.5 shadow-[0_18px_55px_rgba(0,0,0,.55)] backdrop-blur-xl sm:bottom-[7%] sm:left-[1%] sm:gap-3 sm:rounded-2xl sm:px-4 sm:py-3">
        <div className="relative grid h-11 w-11 place-items-center rounded-full border-[3px] border-[#95BF47] sm:h-14 sm:w-14"><span className="text-[11px] font-bold text-white sm:text-sm">100%</span><span className="absolute -bottom-1 h-2 w-2 rounded-full bg-[#95BF47]"/></div>
        <div><p className="text-[6px] font-semibold tracking-[0.14em] text-white/45 sm:text-[8px]">PERFORMANCE</p><p className="mt-1 text-[9px] font-bold text-white sm:text-xs">LOAD SPEED <span className="text-[#95BF47]">0.6s</span></p></div>
      </div>

      <div className="absolute left-[13%] top-[22%] z-10 w-[74%] sm:left-[12%] sm:top-[19%] sm:w-[76%]">
        <div className="relative rounded-t-[12px] border-[5px] border-b-0 border-[#393b3d] bg-[#090a0a] p-[5px] shadow-[0_25px_65px_rgba(0,0,0,.65)] sm:rounded-t-[17px] sm:border-[7px] sm:p-[7px]">
          <div className="absolute left-1/2 top-0 z-20 h-1 w-1 -translate-x-1/2 rounded-full bg-black"/>
          <div className="aspect-[1.62/1] overflow-hidden rounded-[4px] border border-white/10 sm:rounded-[7px]"><Dashboard/></div>
        </div>
        <div className="relative -mx-[5%] h-[9px] rounded-b-[55%] border-t border-[#77797a] bg-gradient-to-b from-[#77797a] via-[#353739] to-[#141516] shadow-[0_14px_22px_rgba(0,0,0,.6)] sm:h-[13px] sm:-mx-[6%]"/>
        <div className="absolute bottom-[1px] left-1/2 h-[2px] w-[13%] -translate-x-1/2 rounded-full bg-[#171819]"/>
      </div>

      <div className="absolute right-[1%] top-[30%] z-30 rotate-[5deg] sm:right-[0%] sm:top-[28%]"><Phone/></div>
      <div className="absolute left-[48%] top-[12%] z-40 -translate-x-1/2 -rotate-[8deg] sm:left-[49%] sm:top-[9%]"><ShopifyBag/></div>
      <div className="absolute bottom-[3%] right-[27%] z-20 rounded-lg border border-white/10 bg-[#151617]/90 px-3 py-2 text-[7px] tracking-[0.1em] text-white/50 shadow-xl sm:right-[25%] sm:px-4 sm:py-2.5 sm:text-[9px]"><span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[#95BF47]"/>COMMERCE SYSTEM ONLINE</div>
    </div>
  );
}
