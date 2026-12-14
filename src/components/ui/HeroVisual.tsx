"use client";

import type { HeroVisualCopy, HeroVisualOrder, HeroVisualProduct } from "@/content/landing";

interface HeroVisualProps {
  visual: HeroVisualCopy;
  isAr: boolean;
}

const BRAND_FROM = "#FF5A1F";
const BRAND_TO = "#FFB36B";
const BRAND_INK = "#C2410C";
const WA_GREEN = "#25D366";

const STATUS_STYLE: Record<HeroVisualOrder["tone"], { bg: string; fg: string }> = {
  paid: { bg: "#FFF1EB", fg: BRAND_INK },
  cod: { bg: "#F4F4F5", fg: "#3F3F46" },
  shipped: { bg: "#E4E4E7", fg: "#18181B" },
};

const CHART_BARS = [
  { x: 14, h: 38, fill: "#E4E4E7" },
  { x: 40, h: 54, fill: "#E4E4E7" },
  { x: 66, h: 46, fill: "#D4D4D8" },
  { x: 92, h: 70, fill: "#FED7AA" },
  { x: 118, h: 62, fill: BRAND_TO },
  { x: 144, h: 90, fill: BRAND_FROM },
];

function ProductShape({ kind }: { kind: HeroVisualProduct["kind"] }) {
  switch (kind) {
    case "tee":
      return (
        <g>
          <path
            d="M-12 -10 L-5 -14 L0 -11 L5 -14 L12 -10 L17 -3 L12 1 L10 -2 L10 13 L-10 13 L-10 -2 L-12 1 L-17 -3 Z"
            fill={BRAND_FROM}
          />
          <path d="M-4 -14 Q0 -9 4 -14" fill="none" stroke="#FFF7ED" strokeWidth="1.6" />
        </g>
      );
    case "tote":
      return (
        <g>
          <path
            d="M-6 -6 V-11 A6 6 0 0 1 6 -11 V-6"
            fill="none"
            stroke="#92400E"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <rect x="-11" y="-6" width="22" height="20" rx="3" fill="#D97706" />
          <rect x="-7" y="-2" width="14" height="2" rx="1" fill="#FDE68A" />
        </g>
      );
    case "bottle":
      return (
        <g>
          <rect x="-4" y="-15" width="8" height="4" rx="1.5" fill={BRAND_FROM} />
          <rect x="-5" y="-11" width="10" height="3" rx="1" fill="#52525B" />
          <rect x="-7" y="-8" width="14" height="22" rx="4" fill="#27272A" />
          <rect x="-7" y="1" width="14" height="4" fill={BRAND_TO} fillOpacity="0.6" />
        </g>
      );
    case "cap":
      return (
        <g>
          <path d="M-12 3 A12 11 0 0 1 12 3 Z" fill="#3F3F46" />
          <path d="M-12 3 Q2 0 17 5 Q7 8 -12 5 Z" fill="#18181B" />
          <circle cx="0" cy="-8" r="1.5" fill={BRAND_FROM} />
        </g>
      );
  }
}

function TabletDevice({
  visual,
  isAr,
  x,
  y,
  angle,
}: {
  visual: HeroVisualCopy;
  isAr: boolean;
  x: number;
  y: number;
  angle: number;
}) {
  const sidebarX = isAr ? 410 : 14;
  const contentStart = isAr ? 396 : 70;
  const contentLeft = isAr ? 20 : 70;
  const dirAttr = isAr ? "rtl" : "ltr";

  const stats = [
    { label: visual.statOrdersLabel, value: visual.statOrdersValue },
    { label: visual.statPendingLabel, value: visual.statPendingValue },
    { label: visual.statShippedLabel, value: visual.statShippedValue },
  ];

  const chartX = isAr ? 236 : 70;
  const ordersX = isAr ? 20 : 244;

  return (
    <g transform={`translate(${x} ${y}) rotate(${angle} 234 164)`}>
      <g className="hero-device-laptop hero-visual-parallax hero-visual-parallax-laptop">
        {/* Layered Soft Drop Shadows (no blur filters) */}
        <rect x="8" y="16" width="468" height="328" rx="24" fill="#000000" fillOpacity="0.22" />
        <rect x="4" y="9" width="468" height="328" rx="24" fill="#000000" fillOpacity="0.28" />

        {/* Graphite Tablet Chassis */}
        <rect x="0" y="0" width="468" height="328" rx="24" fill="#23262E" stroke="#383C47" strokeWidth="1.5" />
        <circle cx="234" cy="7.5" r="2" fill="#4B505E" />

        {/* Light Business Dashboard Screen */}
        <rect x="14" y="14" width="440" height="300" rx="14" fill="#FFFFFF" />

        {/* Slim Sidebar */}
        <rect x={sidebarX} y="14" width="44" height="300" rx="10" fill="#F4F4F5" />
        <rect x={sidebarX + 11} y="30" width="22" height="22" rx="6" fill="#FFF1EB" />
        <rect x={sidebarX + 17} y="36" width="10" height="10" rx="2.5" fill={BRAND_FROM} />
        {[66, 98, 130, 162].map((iconY) => (
          <rect key={iconY} x={sidebarX + 15} y={iconY} width="14" height="14" rx="4" fill="#D4D4D8" />
        ))}
        <circle cx={sidebarX + 22} cy="288" r="10" fill="#E4E4E7" />

        {/* Dashboard Header */}
        <text
          x={isAr ? contentStart : contentLeft}
          y="40"
          textAnchor="start"
          direction={dirAttr}
          fill="#18181B"
          fontSize="13.5"
          fontWeight="700"
          fontFamily="inherit"
        >
          {visual.dashboardTitle}
        </text>

        <rect x={isAr ? 22 : 386} y="24" width="56" height="20" rx="10" fill="#F4F4F5" />
        <text
          x={isAr ? 50 : 414}
          y="37.5"
          textAnchor="middle"
          direction={dirAttr}
          fill="#52525B"
          fontSize="10"
          fontWeight="600"
          fontFamily="inherit"
        >
          {visual.dashboardPeriod}
        </text>

        {/* 3 Stat Tiles */}
        {stats.map((stat, idx) => {
          const tileX = isAr ? 20 + (2 - idx) * 128 : 70 + idx * 128;
          return (
            <g key={stat.label} transform={`translate(${tileX} 56)`}>
              <rect x="0" y="0" width="120" height="50" rx="10" fill="#FAFAFA" stroke="#E4E4E7" strokeWidth="1" />
              <text
                x={isAr ? 108 : 11}
                y="19.5"
                textAnchor="start"
                direction={dirAttr}
                fill="#71717A"
                fontSize="9.2"
                fontWeight="500"
                fontFamily="inherit"
              >
                {stat.label}
              </text>
              <text
                x={isAr ? 108 : 11}
                y="40"
                textAnchor="start"
                direction={dirAttr}
                fill="#18181B"
                fontSize="15.5"
                fontWeight="700"
                fontFamily="inherit"
              >
                {stat.value}
              </text>
            </g>
          );
        })}

        {/* Weekly Orders Chart Panel */}
        <g transform={`translate(${chartX} 118)`}>
          <rect x="0" y="0" width="166" height="184" rx="10" fill="#FAFAFA" stroke="#E4E4E7" strokeWidth="1" />
          <text
            x={isAr ? 152 : 14}
            y="22"
            textAnchor="start"
            direction={dirAttr}
            fill="#3F3F46"
            fontSize="10"
            fontWeight="600"
            fontFamily="inherit"
          >
            {visual.chartTitle}
          </text>
          <line x1="12" y1="68" x2="154" y2="68" stroke="#E4E4E7" strokeDasharray="3 3" strokeWidth="1" />
          <line x1="12" y1="108" x2="154" y2="108" stroke="#E4E4E7" strokeDasharray="3 3" strokeWidth="1" />
          <line x1="12" y1="156" x2="154" y2="156" stroke="#D4D4D8" strokeWidth="1" />

          {CHART_BARS.map((bar) => (
            <rect key={bar.x} x={bar.x} y={156 - bar.h} width="14" height={bar.h} rx="4" fill={bar.fill} />
          ))}
          <path
            d="M21 110 L47 92 L73 102 L99 76 L125 84 L151 52"
            fill="none"
            stroke={BRAND_FROM}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="151" cy="52" r="3.8" fill={BRAND_FROM} />
        </g>

        {/* 4-Row Orders Table */}
        <g transform={`translate(${ordersX} 118)`}>
          <rect x="0" y="0" width="204" height="184" rx="10" fill="#FAFAFA" stroke="#E4E4E7" strokeWidth="1" />
          {visual.orders.map((order, idx) => {
            const rowY = 10 + idx * 42;
            const badge = STATUS_STYLE[order.tone];
            return (
              <g key={order.id} transform={`translate(10 ${rowY})`}>
                {idx > 0 && <line x1="0" y1="-2" x2="184" y2="-2" stroke="#E4E4E7" strokeWidth="1" />}
                <rect x={isAr ? 168 : 2} y="9" width="15" height="15" rx="4" fill={order.swatch} />
                <text
                  x={isAr ? 160 : 24}
                  y="15"
                  textAnchor="start"
                  direction={dirAttr}
                  fill="#18181B"
                  fontSize="9.2"
                  fontWeight="600"
                  fontFamily="inherit"
                >
                  {order.item}
                </text>
                <text
                  x={isAr ? 160 : 24}
                  y="27.5"
                  textAnchor="start"
                  direction={dirAttr}
                  fill="#71717A"
                  fontSize="8.2"
                  fontFamily="inherit"
                >
                  {`${order.id} · ${order.price}`}
                </text>
                <rect x={isAr ? 2 : 134} y="8" width="48" height="17" rx="8.5" fill={badge.bg} />
                <text
                  x={isAr ? 26 : 158}
                  y="19.5"
                  textAnchor="middle"
                  direction={dirAttr}
                  fill={badge.fg}
                  fontSize="8.2"
                  fontWeight="600"
                  fontFamily="inherit"
                >
                  {order.status}
                </text>
              </g>
            );
          })}
        </g>
      </g>
    </g>
  );
}

function PhoneDevice({
  visual,
  isAr,
  x,
  y,
  angle,
}: {
  visual: HeroVisualCopy;
  isAr: boolean;
  x: number;
  y: number;
  angle: number;
}) {
  const dirAttr = isAr ? "rtl" : "ltr";

  return (
    <g transform={`translate(${x} ${y}) rotate(${angle} 108 180)`}>
      <g className="hero-device-phone hero-visual-parallax hero-visual-parallax-phone">
        {/* Layered Soft Drop Shadows */}
        <rect x="8" y="16" width="216" height="360" rx="28" fill="#000000" fillOpacity="0.28" />
        <rect x="4" y="8" width="216" height="360" rx="28" fill="#000000" fillOpacity="0.34" />

        {/* Graphite Phone Chassis */}
        <rect x="0" y="0" width="216" height="360" rx="28" fill="#23262E" stroke="#3B3F4C" strokeWidth="1.5" />
        <rect x="88" y="10" width="40" height="4.5" rx="2.25" fill="#4B505E" />
        <rect x="9" y="18" width="198" height="333" rx="20" fill="#FFFFFF" />

        {/* Store Header */}
        <rect x={isAr ? 179 : 19} y="29" width="18" height="18" rx="5" fill="#18181B" />
        <circle cx={isAr ? 188 : 28} cy="38" r="3.5" fill={BRAND_FROM} />
        <text
          x={isAr ? 173 : 43}
          y="41.5"
          textAnchor="start"
          direction={dirAttr}
          fill="#18181B"
          fontSize="11"
          fontWeight="700"
          fontFamily="inherit"
        >
          {visual.storeTitle}
        </text>
        <rect x={isAr ? 19 : 179} y="31" width="18" height="14" rx="4" fill="#FFF1EB" />
        <circle cx={isAr ? 28 : 188} cy="38" r="2.5" fill={BRAND_FROM} />

        {/* Hero Banner */}
        <rect x="17" y="54" width="182" height="54" rx="12" fill="#18181B" />
        <rect x={isAr ? 182 : 27} y="65" width="4" height="32" rx="2" fill={BRAND_FROM} />
        <text
          x={isAr ? 174 : 38}
          y="78.5"
          textAnchor="start"
          direction={dirAttr}
          fill="#FFFFFF"
          fontSize="11"
          fontWeight="700"
          fontFamily="inherit"
        >
          {visual.bannerTitle}
        </text>
        <text
          x={isAr ? 174 : 38}
          y="94.5"
          textAnchor="start"
          direction={dirAttr}
          fill="#D4D4D8"
          fontSize="8.8"
          fontFamily="inherit"
        >
          {visual.bannerSub}
        </text>

        {/* 2x2 Product Grid */}
        {visual.products.map((product, idx) => {
          const col = idx % 2;
          const row = Math.floor(idx / 2);
          const cardX = isAr ? 17 + (1 - col) * 93 : 17 + col * 93;
          const cardY = 117 + row * 93;
          return (
            <g key={product.kind} transform={`translate(${cardX} ${cardY})`}>
              <rect x="0" y="0" width="88" height="85" rx="10" fill="#FAFAFA" stroke="#E4E4E7" strokeWidth="1" />
              <rect x="6" y="6" width="76" height="42" rx="7" fill="#FFFFFF" />
              <g transform="translate(44 27)">
                <ProductShape kind={product.kind} />
              </g>
              <text
                x={isAr ? 80 : 8}
                y="61"
                textAnchor="start"
                direction={dirAttr}
                fill="#18181B"
                fontSize="8.6"
                fontWeight="600"
                fontFamily="inherit"
              >
                {product.name}
              </text>
              <text
                x={isAr ? 80 : 8}
                y="75"
                textAnchor="start"
                direction={dirAttr}
                fill={BRAND_INK}
                fontSize="8.6"
                fontWeight="700"
                fontFamily="inherit"
              >
                {product.price}
              </text>
            </g>
          );
        })}

        {/* Add to Cart / COD Primary CTA Button in Brand Accent */}
        <rect x="17" y="309" width="182" height="32" rx="10" fill={BRAND_FROM} />
        <text
          x="108"
          y="328.5"
          textAnchor="middle"
          direction={dirAttr}
          fill="#FFFFFF"
          fontSize="9.8"
          fontWeight="700"
          fontFamily="inherit"
        >
          {visual.ctaButton}
        </text>
      </g>
    </g>
  );
}

function WhatsAppBubble({ visual, isAr, x, y }: { visual: HeroVisualCopy; isAr: boolean; x: number; y: number }) {
  const dirAttr = isAr ? "rtl" : "ltr";

  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="hero-device-bubble hero-visual-parallax hero-visual-parallax-bubble">
        {/* Stacked soft drop shadows */}
        <rect x="4" y="8" width="186" height="48" rx="15" fill="#000000" fillOpacity="0.22" />
        <rect x="2" y="4" width="186" height="48" rx="15" fill="#000000" fillOpacity="0.28" />

        {/* Confirmation Bubble: WhatsApp green ONLY on this checkmark circle */}
        <rect x="0" y="0" width="186" height="48" rx="15" fill="#FFFFFF" stroke="#E4E4E7" strokeWidth="1" />
        <circle cx={isAr ? 160 : 26} cy="24" r="13" fill={WA_GREEN} />
        <path
          d={isAr ? "M154.5 24.5 L158.8 28.5 L166.5 20.5" : "M20.5 24.5 L24.8 28.5 L32.5 20.5"}
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text
          x={isAr ? 140 : 47}
          y="21"
          textAnchor="start"
          direction={dirAttr}
          fill="#18181B"
          fontSize="10"
          fontWeight="700"
          fontFamily="inherit"
        >
          {visual.waTitle}
        </text>
        <text
          x={isAr ? 140 : 47}
          y="35"
          textAnchor="start"
          direction={dirAttr}
          fill="#52525B"
          fontSize="8.8"
          fontWeight="500"
          fontFamily="inherit"
        >
          {visual.waSub}
        </text>
      </g>
    </g>
  );
}

export function HeroVisual({ visual, isAr }: HeroVisualProps) {
  const tabletX = isAr ? 28 : 168;
  const tabletAngle = isAr ? -3 : 3;
  const phoneX = isAr ? 414 : 30;
  const phoneAngle = isAr ? 8 : -8;
  const bubbleX = isAr ? 276 : 196;

  return (
    <div
      aria-hidden="true"
      className="hero-visual-stage relative w-full max-w-[640px] mx-auto select-none"
    >
      {/* Desktop & Tablet: Both devices fully visible on dark animated backdrop */}
      <svg
        viewBox="0 0 660 470"
        className="hidden sm:block w-full h-auto overflow-visible"
        aria-hidden="true"
      >
        <TabletDevice visual={visual} isAr={isAr} x={tabletX} y={70} angle={tabletAngle} />
        <PhoneDevice visual={visual} isAr={isAr} x={phoneX} y={66} angle={phoneAngle} />
        <WhatsAppBubble visual={visual} isAr={isAr} x={bubbleX} y={14} />
      </svg>

      {/* Mobile (< 640px): Phone only + Confirmation Bubble at top-end corner */}
      <svg
        viewBox="0 0 280 436"
        className="block sm:hidden w-full max-w-[300px] mx-auto h-auto overflow-visible"
        aria-hidden="true"
      >
        <PhoneDevice visual={visual} isAr={isAr} x={32} y={58} angle={0} />
        <WhatsAppBubble visual={visual} isAr={isAr} x={isAr ? 8 : 86} y={6} />
      </svg>
    </div>
  );
}
