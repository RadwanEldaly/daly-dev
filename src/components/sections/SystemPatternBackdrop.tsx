import type { SystemAccentTone } from "@/content/site";

interface SystemPatternBackdropProps {
  tone: SystemAccentTone;
}

export function SystemPatternBackdrop({ tone }: SystemPatternBackdropProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden rtl:-scale-x-100 select-none"
    >
      {tone === "amber" && (
        <svg
          viewBox="0 0 800 420"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          className="h-full w-full text-white/[0.11]"
        >
          {/* Flowing organic wood-grain contours */}
          <path
            d="M-40 70 C 120 40, 220 115, 380 80 C 520 48, 660 110, 840 70"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="M-40 128 C 140 96, 260 170, 420 130 C 570 92, 690 150, 840 120"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M-40 205 C 110 185, 250 230, 410 198 C 560 168, 690 218, 840 190"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M-40 285 C 130 250, 270 310, 430 278 C 580 245, 700 295, 840 272"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          {/* Subtle stacked planks / pallet motif in bottom-start corner */}
          <g transform="translate(26 306)" stroke="currentColor" strokeWidth="1.4">
            <rect x="0" y="0" width="136" height="16" rx="2" />
            <rect x="14" y="22" width="144" height="16" rx="2" />
            <rect x="0" y="44" width="136" height="16" rx="2" />
            <line x1="42" y1="0" x2="42" y2="16" />
            <line x1="94" y1="22" x2="94" y2="38" />
            <line x1="56" y1="44" x2="56" y2="60" />
          </g>
        </svg>
      )}

      {tone === "blue" && (
        <svg
          viewBox="0 0 800 420"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          className="h-full w-full text-white/[0.12]"
        >
          <defs>
            <pattern
              id="sys-dispatch-dots"
              width="26"
              height="26"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="2" cy="2" r="1.2" fill="currentColor" />
            </pattern>
          </defs>
          <rect width="800" height="420" fill="url(#sys-dispatch-dots)" />
          {/* Curved dispatch routes */}
          <path
            d="M 55 340 C 170 255, 235 280, 345 190 C 440 112, 540 140, 680 70"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeDasharray="6 6"
          />
          <path
            d="M 110 380 C 210 330, 310 345, 395 250"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          {/* Location pin markers */}
          <g transform="translate(55 340)">
            <circle cx="0" cy="0" r="14" stroke="currentColor" strokeWidth="1.4" />
            <circle cx="0" cy="0" r="4.5" fill="currentColor" />
          </g>
          <g transform="translate(345 190)">
            <circle cx="0" cy="0" r="16" stroke="currentColor" strokeWidth="1.4" />
            <circle cx="0" cy="0" r="5" fill="currentColor" />
          </g>
        </svg>
      )}

      {tone === "green" && (
        <svg
          viewBox="0 0 800 420"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          className="h-full w-full text-white/[0.12]"
        >
          {/* Tilted regulation tennis court markings in corner */}
          <g transform="translate(24 220) rotate(-11)" stroke="currentColor" strokeWidth="1.5">
            {/* Doubles outer rectangle */}
            <rect x="0" y="0" width="260" height="170" rx="2" />
            {/* Singles sidelines */}
            <line x1="0" y1="22" x2="260" y2="22" />
            <line x1="0" y1="148" x2="260" y2="148" />
            {/* Service lines */}
            <line x1="60" y1="22" x2="60" y2="148" />
            <line x1="200" y1="22" x2="200" y2="148" />
            {/* Center service line */}
            <line x1="60" y1="85" x2="200" y2="85" />
            {/* Net line */}
            <line x1="130" y1="-8" x2="130" y2="178" strokeDasharray="4 4" />
            {/* Center baseline marks */}
            <line x1="0" y1="85" x2="8" y2="85" />
            <line x1="252" y1="85" x2="260" y2="85" />
          </g>
        </svg>
      )}
    </div>
  );
}
