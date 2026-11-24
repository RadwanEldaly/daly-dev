"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RotateCcw } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export default function ErrorEn({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") {
      console.error("[error-boundary]", error);
    }
  }, [error]);

  const whatsAppUrl = buildWhatsAppUrl("Hello, I encountered an unexpected technical issue while browsing Daly Dev.");

  return (
    <div className="min-h-[70vh] flex items-center justify-center py-20 px-4 bg-bg text-main text-center">
      <div className="max-w-md mx-auto space-y-6">
        <span className="font-mono text-5xl sm:text-6xl font-bold tracking-tighter text-red-500/60 block">
          500
        </span>

        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-bold text-main">
            An Unexpected Error Occurred
          </h1>
          <p className="text-sm sm:text-base text-secondary leading-relaxed">
            We apologize for this temporary issue. You can try reloading the page or contact our team directly via WhatsApp.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => reset()}
            className="btn-primary w-full sm:w-auto"
          >
            <RotateCcw className="w-4 h-4 shrink-0" />
            <span>Try Again</span>
          </button>

          <WhatsAppLink
            href={whatsAppUrl}
            source="error_en"
            className="btn-whatsapp-outline w-full sm:w-auto"
          >
            <WhatsAppIcon className="w-4 h-4 fill-current shrink-0" />
            <span>Chat on WhatsApp</span>
          </WhatsAppLink>
        </div>
      </div>
    </div>
  );
}
