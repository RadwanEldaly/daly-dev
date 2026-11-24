"use client";

import { useEffect } from "react";
import Link from "next/link";
import "@/app/globals.css";
import { ibmPlexArabic, inter } from "@/app/fonts";

export default function RootError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") {
      console.error("[root-error]", error);
    }
  }, [error]);

  return (
    <html lang="ar" dir="rtl" className="dark">
      <body className={`${ibmPlexArabic.variable} ${inter.variable} bg-bg text-main antialiased min-h-screen flex items-center justify-center p-6 text-center`}>
        <div className="max-w-md mx-auto space-y-6">
          <span className="font-mono text-5xl font-bold text-red-500/60 block">500</span>
          <h1 className="text-2xl font-bold">خطأ غير متوقع · Unexpected Error</h1>
          <p className="text-secondary text-sm">
            نعتذر عن هذا الخطأ المؤقت · We apologize for this temporary issue.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => reset()}
              className="btn-primary w-full sm:w-auto"
            >
              إعادة المحاولة · Try Again
            </button>
            <Link href="/" className="btn-secondary w-full sm:w-auto">
              الرئيسية · Home
            </Link>
          </div>
        </div>
      </body>
    </html>
  );
}
