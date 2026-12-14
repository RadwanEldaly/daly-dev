"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/Button";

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
    <div className="min-h-[70vh] bg-bg text-main flex items-center justify-center p-6 text-center">
      <div className="max-w-md mx-auto space-y-6">
        <span className="text-5xl font-bold text-red-700 block">500</span>
        <h1 className="text-2xl font-bold">خطأ غير متوقع / Unexpected Error</h1>
        <p className="text-secondary text-sm">
          نعتذر عن هذا الخطأ المؤقت / We apologize for this temporary issue.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Button
            type="button"
            variant="primary"
            size="md"
            onClick={() => reset()}
            className="w-full sm:w-auto"
          >
            إعادة المحاولة / Try Again
          </Button>
          <Button
            variant="secondary"
            size="md"
            href="/"
            className="w-full sm:w-auto"
          >
            الرئيسية / Home
          </Button>
        </div>
      </div>
    </div>
  );
}
