import { Button } from "@/components/ui/Button";
import "@/app/globals.css";
import { readexPro } from "@/app/fonts";

export default function RootNotFound() {
  return (
    <html lang="ar" dir="rtl" className="locale-ar">
      <body className={`${readexPro.variable} bg-bg text-main antialiased min-h-screen flex items-center justify-center p-6 text-center`}>
        <div className="max-w-md mx-auto space-y-6">
          <span className="text-7xl font-bold tracking-tighter text-muted/40 block">404</span>
          <h1 className="text-2xl font-bold">الصفحة غير موجودة / Page Not Found</h1>
          <p className="text-secondary text-sm leading-relaxed">
            عذراً، الرابط المطلوب غير موجود أو تم نقله.
            <br />
            The requested page could not be found.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Button variant="primary" size="md" locale="ar" href="/" className="w-full sm:w-auto">
              الرئيسية (عربي)
            </Button>
            <Button variant="secondary" size="md" locale="en" href="/en" className="w-full sm:w-auto">
              Home (English)
            </Button>
          </div>
        </div>
      </body>
    </html>
  );
}
