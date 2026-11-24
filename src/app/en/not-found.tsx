import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export default function NotFoundEn() {
  const whatsAppUrl = buildWhatsAppUrl("Hello, I encountered a 404 (Not Found) page on Daly Dev and would like to consult.");

  return (
    <div className="min-h-[70vh] flex items-center justify-center py-20 px-4 bg-bg text-main text-center">
      <div className="max-w-md mx-auto space-y-6">
        <span className="font-mono text-7xl sm:text-8xl font-bold tracking-tighter text-muted/40 block tabular-nums">
          404
        </span>

        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-bold text-main">
            Page Not Found
          </h1>
          <p className="text-sm sm:text-base text-secondary leading-relaxed">
            The page you are looking for does not exist or has been moved. You can return to our homepage or message us directly.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link href="/en" className="btn-primary w-full sm:w-auto">
            <span>Return Home</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </Link>

          <WhatsAppLink
            href={whatsAppUrl}
            source="not_found_en"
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
