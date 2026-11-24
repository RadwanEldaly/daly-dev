import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export default function NotFoundAr() {
  const whatsAppUrl = buildWhatsAppUrl("السلام عليكم، واجهت صفحة غير موجودة (404) على موقع Daly Dev وحابب أستفسر.");

  return (
    <div className="min-h-[70vh] flex items-center justify-center py-20 px-4 bg-bg text-main text-center">
      <div className="max-w-md mx-auto space-y-6">
        <span className="font-mono text-7xl sm:text-8xl font-bold tracking-tighter text-muted/40 block tabular-nums">
          404
        </span>

        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-bold text-main">
            الصفحة غير موجودة
          </h1>
          <p className="text-sm sm:text-base text-secondary leading-relaxed">
            عذراً، الرابط الذي تحاول الوصول إليه غير موجود أو تم نقله. يمكنك العودة للصفحة الرئيسية أو التحدث معنا مباشرة.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link href="/" className="btn-primary w-full sm:w-auto">
            <span>العودة للرئيسية</span>
            <ArrowLeft className="w-4 h-4 shrink-0" />
          </Link>

          <WhatsAppLink
            href={whatsAppUrl}
            source="not_found_ar"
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
