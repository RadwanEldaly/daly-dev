
import { cn } from "@/lib/utils";

interface ArrowCircleProps {
    direction: "ltr" | "rtl";
    variant?: "filled" | "outlined";
    size?: "default" | "small";
}

export function ArrowCircle({
    direction,
    variant = "filled",
    size = "default",
}: ArrowCircleProps) {
    return (
        <span
            aria-hidden="true"
            className={cn(
                "arrow-circle",
                variant === "outlined" && "arrow-circle-outlined",
                size === "small" && "arrow-circle-small"
            )}
        >
            <span className="arrow-circle-glyph" dir="ltr">
                {direction === "rtl" ? "←" : "→"}
            </span>
        </span>
    );
}
