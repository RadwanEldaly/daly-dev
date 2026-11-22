import React from "react";

/**
 * Ensures micro-typography for mixed Latin/Arabic text:
 * - Prevents reversed dot in ".online"
 * - Isolates bidirectional acronyms like "COD" and "InstaPay"
 */
export function renderBidiText(text: string): React.ReactNode {
  if (!text) return text;

  const parts = text.split(/(\.online|InstaPay|COD)/g);
  if (parts.length === 1) return text;

  return (
    <>
      {parts.map((part, index) => {
        if (part === ".online") {
          return (
            <span key={index} dir="ltr" className="inline-block font-mono">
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
        return part;
      })}
    </>
  );
}
