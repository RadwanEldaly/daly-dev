import React from "react";

/**
 * Ensures micro-typography for mixed Latin/Arabic text:
 * - Prevents reversed dot in ".online"
 * - Isolates bidirectional acronyms like "COD" and "InstaPay"
 * - Isolates numeric ranges like "3–7" or "3-7" so digits do not reorder in RTL
 */
export function renderBidiText(text: string): React.ReactNode {
  if (!text) return text;

  const parts = text.split(/(\.online|InstaPay|COD|\d+\s*[–-]\s*\d+)/g);
  if (parts.length === 1) return text;

  return (
    <>
      {parts.map((part, index) => {
        if (!part) return null;
        if (part === ".online") {
          return (
            <span key={index} dir="ltr" className="inline-block font-latin">
              .online
            </span>
          );
        }
        if (part === "InstaPay" || part === "COD") {
          return (
            <bdi key={index} dir="ltr" className="font-latin font-medium">
              {part}
            </bdi>
          );
        }
        if (/^\d+\s*[–-]\s*\d+$/.test(part)) {
          return (
            <bdi key={index} dir="ltr" className="font-latin tabular-nums">
              {part}
            </bdi>
          );
        }
        return part;
      })}
    </>
  );
}
