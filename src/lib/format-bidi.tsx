import React from "react";

const BIDI_TOKEN_REGEX =
  /(\.online|Google Tag Manager|Performance Max|Tailwind CSS|Google Ads|Meta Pixel|TypeScript|InstaPay|WhatsApp|Supabase|Shopify|Daly Dev|Next\.js|React|Liquid|COD|SEO|\d+\s*[–-]\s*\d+)/g;

/**
 * Ensures micro-typography for mixed Latin/Arabic text:
 * - Cleans stray spaces before trailing punctuation after Latin tokens (e.g. "InstaPay .")
 * - Isolates ".online", brand names, acronyms, and numeric ranges inside <bdi dir="ltr">
 */
export function renderBidiText(text: string): React.ReactNode {
  if (!text) return text;

  const normalized = text.replace(/\s+\.(?![a-zA-Z0-9])/g, ".");
  const parts = normalized.split(BIDI_TOKEN_REGEX);
  if (parts.length === 1) return normalized;

  return (
    <>
      {parts.map((part, index) => {
        if (!part) return null;
        if (part === ".online") {
          return (
            <bdi key={index} dir="ltr" className="inline-block">
              .online
            </bdi>
          );
        }
        if (/^\d+\s*[–-]\s*\d+$/.test(part)) {
          return (
            <bdi key={index} dir="ltr" className="tabular-nums">
              {part}
            </bdi>
          );
        }
        if (/^[A-Za-z.]/.test(part)) {
          return (
            <bdi
              key={index}
              dir="ltr"
              className={part === "Daly Dev" ? "whitespace-nowrap" : undefined}
            >
              {part}
            </bdi>
          );
        }
        return part;
      })}
    </>
  );
}
