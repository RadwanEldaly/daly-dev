"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RotateCcw } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export default function ErrorAr({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log error code or status, avoid PII
    if (process.env.NODE_ENV !== "production") {
      console.error("[error-boundary]", error);
    }
  }, [error]);

  const whatsAppUrl = buildWhatsAppUrl("السلام عليكم، واجهت مشكلة تقنية غير متوقعة في تصفح موقع Daly Dev.");

  return (
    <div className="min-h-[70vh] flex items-center justify-center py-20 px-4 bg-bg text-main text-center">
      <div className="max-w-md mx-auto space-y-6">
        <span className="font-mono text-5xl sm:text-6xl font-bold tracking-tighter text-red-500/60 block">
          500
        </span>

        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-bold text-main">
            حدث خطأ غير متوقع
          </h1>
          <p className="text-sm sm:text-base text-secondary leading-relaxed">
            نعتذر عن هذا الخطأ المؤقت. يمكنك محاولة إعادة تحميل الصفحة أو مراسلتنا مباشرة عبر واتساب للمساعدة.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => reset()}
            className="btn-primary w-full sm:w-auto"
          >
            <RotateCcw className="w-4 h-4 shrink-0" />
            <span>إعادة المحاولة</span>
          </button>

          <WhatsAppLink
            href={whatsAppUrl}
            source="error_ar"
            className="btn-whatsapp-outline w-full sm:w-auto"
          >
            <WhatsAppIcon className="w-4 h-4 fill-current shrink-0" />
            <span>تواصل عبر واتساب</span>
          </WhatsAppLink>
        </div>
      </div>
    </div>
  );
}
