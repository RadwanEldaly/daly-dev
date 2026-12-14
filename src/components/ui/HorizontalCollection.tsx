"use client";

import {
    Children,
    useCallback,
    useEffect,
    useRef,
    useState,
    type KeyboardEvent,
    type MouseEvent,
    type ReactNode,
} from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

type Breakpoint = "md" | "lg";
type DesktopLayout = "grid-3" | "grid-2" | "stack";
type ItemWidth = "default" | "compact" | "wide";

// Static strings so Tailwind compiles every responsive class reliably.
// Below the breakpoint: horizontal snap-scrolling row. At/above it: desktop grid or stack layout.
const BREAKPOINT_CLASSES: Record<
  Breakpoint,
  Record<DesktopLayout, { track: string; item: string; controls: string }>
> = {
  md: {
    "grid-3": {
      track:
        "md:grid md:grid-cols-3 md:overflow-visible md:snap-none md:mx-0 md:px-0 md:py-0 md:my-0",
      item: "md:w-auto md:max-w-none md:snap-align-none",
      controls: "md:hidden",
    },
    "grid-2": {
      track:
        "md:grid md:grid-cols-2 md:overflow-visible md:snap-none md:mx-0 md:px-0 md:py-0 md:my-0",
      item: "md:w-auto md:max-w-none md:snap-align-none",
      controls: "md:hidden",
    },
    stack: {
      track:
        "md:block md:overflow-visible md:snap-none md:mx-0 md:px-0 md:py-0 md:my-0 md:space-y-8",
      item: "md:block md:w-auto md:max-w-none md:snap-align-none",
      controls: "md:hidden",
    },
  },
  lg: {
    "grid-3": {
      track:
        "lg:grid lg:grid-cols-3 lg:overflow-visible lg:snap-none lg:mx-0 lg:px-0 lg:py-0 lg:my-0",
      item: "lg:w-auto lg:max-w-none lg:snap-align-none",
      controls: "lg:hidden",
    },
    "grid-2": {
      track:
        "lg:grid lg:grid-cols-2 lg:overflow-visible lg:snap-none lg:mx-0 lg:px-0 lg:py-0 lg:my-0",
      item: "lg:w-auto lg:max-w-none lg:snap-align-none",
      controls: "lg:hidden",
    },
    stack: {
      track:
        "lg:block lg:overflow-visible lg:snap-none lg:mx-0 lg:px-0 lg:py-0 lg:my-0 lg:space-y-8",
      item: "lg:block lg:w-auto lg:max-w-none lg:snap-align-none",
      controls: "lg:hidden",
    },
  },
};

const WIDTH_CLASSES: Record<ItemWidth, string> = {
  default: "w-[84%] max-w-[360px]",
  compact: "w-[76%] max-w-[300px]",
  wide: "w-[88%] max-w-[420px]",
};

interface HorizontalCollectionProps {
  children: ReactNode;
  /** Accessible name for the group, e.g. "Pricing packages". */
  label: string;
  /** Viewport width at which the desktop layout takes over. */
  breakpoint?: Breakpoint;
  /** Layout used at and above the desktop breakpoint. */
  desktopLayout?: DesktopLayout;
  /** Index of the card that should be centered first (e.g. the popular package). */
  initialIndex?: number;
  showControls?: boolean;
  itemWidth?: ItemWidth;
  /** Extra track classes, mainly the desktop gap, e.g. "lg:gap-7". */
  className?: string;
}

export function HorizontalCollection({
  children,
  label,
  breakpoint = "lg",
  desktopLayout = "grid-3",
  initialIndex = 0,
  showControls = true,
  itemWidth = "default",
  className,
}: HorizontalCollectionProps) {
  const { locale } = useLanguage();
  const isAr = locale === "ar";
  const items = Children.toArray(children);
  const bp = BREAKPOINT_CLASSES[breakpoint][desktopLayout];

    const trackRef = useRef<HTMLDivElement>(null);
    const rafRef = useRef(0);
    const positionedRef = useRef(false);
    const [active, setActive] = useState(initialIndex);
    const [scrollable, setScrollable] = useState(false);

    const behavior = (): ScrollBehavior =>
        typeof window !== "undefined" &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "auto"
            : "smooth";

    // Centers an item using geometry, so it works the same in RTL and LTR.
    const centerItem = useCallback((index: number, mode: ScrollBehavior) => {
        const track = trackRef.current;
        const el = track?.children[index] as HTMLElement | undefined;
        if (!track || !el) return;
        const t = track.getBoundingClientRect();
        const r = el.getBoundingClientRect();
        const delta = r.left + r.width / 2 - (t.left + t.width / 2);
        track.scrollTo({ left: track.scrollLeft + delta, behavior: mode });
    }, []);

    // Detect whether the row is actually scrollable (false once the desktop grid applies).
    useEffect(() => {
        const track = trackRef.current;
        if (!track) return;
        const measure = () => setScrollable(track.scrollWidth > track.clientWidth + 1);
        measure();
        const ro = new ResizeObserver(measure);
        ro.observe(track);
        return () => ro.disconnect();
    }, []);

    // Start on the requested card (once), without moving the page vertically.
    useEffect(() => {
        if (scrollable && initialIndex > 0 && !positionedRef.current) {
            positionedRef.current = true;
            centerItem(initialIndex, "auto");
        }
    }, [scrollable, initialIndex, centerItem]);

    useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

    const onScroll = useCallback(() => {
        if (rafRef.current) return;
        rafRef.current = requestAnimationFrame(() => {
            rafRef.current = 0;
            const track = trackRef.current;
            if (!track) return;
            const t = track.getBoundingClientRect();
            const mid = t.left + t.width / 2;
            let best = 0;
            let bestDist = Infinity;
            Array.from(track.children).forEach((child, i) => {
                const r = child.getBoundingClientRect();
                const dist = Math.abs(r.left + r.width / 2 - mid);
                if (dist < bestDist) {
                    bestDist = dist;
                    best = i;
                }
            });
            setActive(best);
        });
    }, []);

    const go = (dir: 1 | -1) => {
        const next = Math.min(items.length - 1, Math.max(0, active + dir));
        setActive(next);
        centerItem(next, behavior());
    };

    // Tapping a card that is only peeking in brings it to the center (the tap itself still goes through).
    const onTrackClick = (e: MouseEvent<HTMLDivElement>) => {
        if (!scrollable) return;
        const track = trackRef.current;
        if (!track) return;
        const index = Array.from(track.children).findIndex((c) => c.contains(e.target as Node));
        if (index < 0) return;
        const t = track.getBoundingClientRect();
        const r = track.children[index].getBoundingClientRect();
        if (Math.abs(r.left + r.width / 2 - (t.left + t.width / 2)) > 8) {
            centerItem(index, behavior());
        }
    };

    // Arrow keys when the row itself is focused. Arrow keys are visual, so RTL flips them.
    const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
        if (!scrollable || e.target !== e.currentTarget) return;
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        e.preventDefault();
        const visualRight = e.key === "ArrowRight";
        go(visualRight === isAr ? -1 : 1);
    };

    const PrevIcon = isAr ? ChevronRight : ChevronLeft;
    const NextIcon = isAr ? ChevronLeft : ChevronRight;
    const controlClass =
        "inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-border-strong bg-surface text-main transition-colors duration-200 motion-reduce:transition-none hover:bg-surface-2 disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-main";

    return (
        <div>
            <div
                ref={trackRef}
                role="group"
                aria-label={label}
                tabIndex={scrollable ? 0 : undefined}
                onScroll={onScroll}
                onClick={onTrackClick}
                onKeyDown={onKeyDown}
                className={cn(
                    // Row: bleeds to the screen edges so the next card peeks in. Vertical padding gives
                    // reveal animations room, because overflow-x forces overflow-y to clip.
                    "flex items-stretch gap-4 sm:gap-5 overflow-x-auto overflow-y-hidden overscroll-x-contain snap-x snap-mandatory",
                    "-mx-4 px-4 sm:-mx-6 sm:px-6 -my-6 py-6",
                    "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
                    "focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-text-main",
                    bp.track,
                    className
                )}
            >
                {items.map((child, i) => (
                    <div
                        key={i}
                        role="group"
                        aria-label={isAr ? `${i + 1} من ${items.length}` : `${i + 1} of ${items.length}`}
                        className={cn(
                            "flex shrink-0 snap-center [&>*]:h-full [&>*]:w-full",
                            WIDTH_CLASSES[itemWidth],
                            bp.item
                        )}
                    >
                        {child}
                    </div>
                ))}
            </div>

            {showControls && items.length > 1 && (
                <div className={cn("mt-6 flex items-center justify-start gap-2", bp.controls)}>
                    <button
                        type="button"
                        onClick={() => go(-1)}
                        disabled={active <= 0}
                        aria-label={isAr ? "السابق" : "Previous"}
                        className={controlClass}
                    >
                        <PrevIcon className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                        type="button"
                        onClick={() => go(1)}
                        disabled={active >= items.length - 1}
                        aria-label={isAr ? "التالي" : "Next"}
                        className={controlClass}
                    >
                        <NextIcon className="h-5 w-5" aria-hidden="true" />
                    </button>
                </div>
            )}
        </div>
    );
}