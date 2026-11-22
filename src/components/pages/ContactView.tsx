"use client";

import { useState, useTransition } from "react";
import { Phone, Clock, MapPin, Send, CheckCircle2, Calendar, ChevronDown, ChevronUp } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { FadeIn } from "@/components/ui/FadeIn";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { submitContactForm } from "@/app/actions/contact";
import { cn } from "@/lib/utils";

export function ContactView() {
  const { content, locale } = useLanguage();
  const { brand } = content;
  const isAr = locale === "ar";
  const [isPending, startTransition] = useTransition();
  const [submitted, setSubmitted] = useState(false);
  const [showBrief, setShowBrief] = useState(false);

  // Form State
  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [projectType, setProjectType] = useState(isAr ? "متجر إلكتروني" : "Online Store");
  const [budget, setBudget] = useState(isAr ? "من 10,000 إلى 25,000 ج.م" : "Standard Scope");
  const [message, setMessage] = useState("");
  const [details, setDetails] = useState("");

  const calUrl = process.env.NEXT_PUBLIC_CAL_URL;

  // Prefilled WhatsApp Fallback
  const generatedWhatsAppMsg = isAr
    ? `السلام عليكم يا بشمهندس رضوان، اسمي ${name || "..."} وحابب أستفسر عن ${projectType}، الميزانية المقترحة: ${budget}.${message ? `\nتفاصيل: ${message}` : ""}`
    : `Hello Radwan, my name is ${name || "..."} and I'm inquiring about a ${projectType}, proposed scope: ${budget}.${message ? `\nNotes: ${message}` : ""}`;

  const fallbackWhatsAppUrl = buildWhatsAppUrl(generatedWhatsAppMsg);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    startTransition(async () => {
      await submitContactForm(formData);
      setSubmitted(true);
    });
  };

  return (
    <div className="py-12 sm:py-16 md:py-20 bg-bg text-main">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Main Contact Form & Brief Builder (Col 7) */}
          <div className="lg:col-span-7">
            <FadeIn>
              <div className="rounded-2xl border border-subtle bg-surface p-6 sm:p-8 lg:p-10 card-glass">
                <div className="mb-8 pb-5 border-b border-subtle">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-brand-soft text-brand text-xs font-semibold mb-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#19E3C8]" />
                    <span>{isAr ? "طلب مشروع أو استشارة" : "Project Inquiry"}</span>
                  </span>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-main">
                    {isAr ? "ابدأ مشروعك معنا" : "Start Your Project"}
                  </h1>
                  <p className="text-xs sm:text-sm text-secondary mt-1">
                    {isAr
                      ? "املأ النموذج وسيتم التواصل معك مباشرة خلال ساعتين عمل."
                      : "Fill in the details and we will reach out within 2 business hours."}
                  </p>
                </div>

                {submitted ? (
                  <div className="p-8 rounded-xl bg-surface-2 border border-brand-border text-center space-y-4">
                    <div className="w-12 h-12 rounded-full bg-brand-soft text-brand flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-6 h-6 text-[#19E3C8]" />
                    </div>
                    <h3 className="text-xl font-bold text-main">
                      {isAr ? "تم إرسال طلبك بنجاح!" : "Inquiry Received!"}
                    </h3>
                    <p className="text-sm text-secondary max-w-md mx-auto">
                      {isAr
                        ? "شكراً لك. سنراجع متطلبات مشروعك ونتواصل معك عبر واتساب مباشرة."
                        : "Thank you. We will review your project requirements and message you on WhatsApp shortly."}
                    </p>
                    <div className="pt-2">
                      <a
                        href={fallbackWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-whatsapp w-full sm:w-auto"
                      >
                        <WhatsAppIcon className="w-4 h-4 fill-current shrink-0 text-white" />
                        <span>{isAr ? "أو تحدث معنا فوراً على واتساب" : "Or Chat Directly on WhatsApp"}</span>
                      </a>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Honeypot field (hidden from human visitors) */}
                    <div className="hidden" aria-hidden="true">
                      <input
                        type="text"
                        name="website_url_hp"
                        tabIndex={-1}
                        autoComplete="off"
                      />
                    </div>

                    {/* Name & WhatsApp Number */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-bold text-main block mb-1.5">
                          {isAr ? "الاسم الكريم *" : "Your Name *"}
                        </label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder={isAr ? "مثال: أحمد محمد" : "e.g. John Doe"}
                          className="w-full h-11 px-3.5 rounded-xl bg-surface-2 border border-subtle text-sm text-main placeholder:text-muted focus:outline-hidden focus:border-[#5B86FF] transition-colors"
                        />
                      </div>

                      <div>
                        <label className="text-xs font-bold text-main block mb-1.5">
                          {isAr ? "رقم الواتساب *" : "WhatsApp Number *"}
                        </label>
                        <input
                          type="tel"
                          name="whatsapp"
                          required
                          value={whatsapp}
                          onChange={(e) => setWhatsapp(e.target.value)}
                          placeholder={isAr ? "01XXXXXXXXX" : "+20 1X XXXX XXXX"}
                          className="w-full h-11 px-3.5 rounded-xl bg-surface-2 border border-subtle text-sm text-main placeholder:text-muted focus:outline-hidden focus:border-[#5B86FF] transition-colors font-mono"
                          dir="ltr"
                        />
                      </div>
                    </div>

                    {/* Project Type */}
                    <div>
                      <label className="text-xs font-bold text-main block mb-1.5">
                        {isAr ? "نوع المشروع المطلوب" : "Project Type"}
                      </label>
                      <select
                        name="projectType"
                        value={projectType}
                        onChange={(e) => setProjectType(e.target.value)}
                        className="w-full h-11 px-3.5 rounded-xl bg-surface-2 border border-subtle text-sm text-main focus:outline-hidden focus:border-[#5B86FF] transition-colors"
                      >
                        <option value={isAr ? "متجر إلكتروني" : "Online Store"}>
                          {isAr ? "متجر إلكتروني (Online Store)" : "Online Store"}
                        </option>
                        <option value={isAr ? "موقع شركة أو عيادة" : "Company Website"}>
                          {isAr ? "موقع شركة أو عيادة (Company Website)" : "Company Website"}
                        </option>
                        <option value={isAr ? "صفحة هبوط إعلانية" : "Landing Page"}>
                          {isAr ? "صفحة هبوط إعلانية (Landing Page)" : "Landing Page"}
                        </option>
                        <option value={isAr ? "منظومة أو لوحة تحكم" : "Custom System"}>
                          {isAr ? "منظومة أو لوحة تحكم (Custom System)" : "Custom Web System"}
                        </option>
                      </select>
                    </div>

                    {/* Budget Range */}
                    <div>
                      <label className="text-xs font-bold text-main block mb-1.5">
                        {isAr ? "الميزانية المتوقعة" : "Budget Range"}
                      </label>
                      <select
                        name="budget"
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        className="w-full h-11 px-3.5 rounded-xl bg-surface-2 border border-subtle text-sm text-main focus:outline-hidden focus:border-[#5B86FF] transition-colors"
                      >
                        <option value={isAr ? "باقة البداية (صفحة هبوط)" : "Starter (Landing)"}>
                          {isAr ? "باقة البداية (صفحة هبوط سريعة)" : "Starter (Landing Page)"}
                        </option>
                        <option value={isAr ? "باقة الأعمال (موقع متكامل)" : "Business Pro"}>
                          {isAr ? "باقة الأعمال (موقع احترافي متكامل)" : "Business Pro (Company Site)"}
                        </option>
                        <option value={isAr ? "باقة المتجر المتقدم" : "Ecommerce Pro"}>
                          {isAr ? "باقة المتجر المتقدم (سلة وإدارة مخزون)" : "Ecommerce Pro (Store)"}
                        </option>
                        <option value={isAr ? "مخصص / غير محدد" : "Custom / Not sure"}>
                          {isAr ? "مخصص / استشارة مسبقة" : "Custom / Consultation"}
                        </option>
                      </select>
                    </div>

                    {/* Message (Optional) */}
                    <div>
                      <label className="text-xs font-bold text-main block mb-1.5">
                        {isAr ? "رسالة أو نبذة سريعة (اختياري)" : "Message / Brief (Optional)"}
                      </label>
                      <textarea
                        name="message"
                        rows={2}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={isAr ? "أخبرنا بفكرة مشروعك باختصار..." : "Brief overview of your project..."}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-surface-2 border border-subtle text-sm text-main placeholder:text-muted focus:outline-hidden focus:border-[#5B86FF] transition-colors resize-none"
                      />
                    </div>

                    {/* Expandable More Details Brief */}
                    <div>
                      <button
                        type="button"
                        onClick={() => setShowBrief(!showBrief)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand hover:underline"
                      >
                        <span>{isAr ? "إضافة تفاصيل أكثر للمشروع" : "Add more project details"}</span>
                        {showBrief ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      </button>

                      {showBrief && (
                        <div className="mt-3 pt-3 border-t border-subtle">
                          <textarea
                            name="details"
                            rows={3}
                            value={details}
                            onChange={(e) => setDetails(e.target.value)}
                            placeholder={isAr ? "روابط مواقع تعجبك، ميزات خاصة، متطلبات الربط..." : "Reference sites, special features, integration requirements..."}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-surface-2 border border-subtle text-sm text-main placeholder:text-muted focus:outline-hidden focus:border-[#5B86FF] transition-colors resize-none"
                          />
                        </div>
                      )}
                    </div>

                    {/* Submit Actions: Primary Submit + WhatsApp Fallback */}
                    <div className="pt-3 space-y-3">
                      <button
                        type="submit"
                        disabled={isPending}
                        className="btn-primary w-full justify-center text-base"
                      >
                        <Send className="w-4 h-4 shrink-0 text-white" />
                        <span>{isPending ? (isAr ? "جاري الإرسال..." : "Sending...") : (isAr ? "إرسال طلب المشروع" : "Send Inquiry")}</span>
                      </button>

                      <div className="text-center">
                        <span className="text-xs text-muted block mb-2">{isAr ? "أو يمكنك المحادثة مباشرة:" : "Or connect immediately:"}</span>
                        <a
                          href={fallbackWhatsAppUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-secondary w-full justify-center"
                        >
                          <WhatsAppIcon className="w-4 h-4 fill-current shrink-0 text-brand" />
                          <span>{isAr ? "فتح محادثة واتساب مسبقة التعبئة" : "Open Prefilled WhatsApp Chat"}</span>
                        </a>
                      </div>
                    </div>
                  </form>
                )}
              </div>
            </FadeIn>
          </div>

          {/* Direct Studio Channels & Info (Col 5) */}
          <div className="lg:col-span-5 space-y-6">
            <FadeIn delay={0.1}>
              <div className="rounded-2xl border border-subtle bg-surface p-6 sm:p-8 card-glass space-y-6">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-main mb-1">
                    {isAr ? "تواصل مباشر وسريع" : "Direct Channels"}
                  </h3>
                  <p className="text-xs sm:text-sm text-secondary leading-relaxed">
                    {isAr
                      ? "نرد مباشرة وبدون وسطاء أو تسويف. نلتزم بالوضوح والشفافية التامة."
                      : "We respond promptly with zero fluff or middle-management delays."}
                  </p>
                </div>

                {/* 15-Minute Call Booking Button (shown ONLY if NEXT_PUBLIC_CAL_URL is set) */}
                {calUrl && (
                  <div className="p-4 rounded-xl bg-surface-2 border border-brand-border space-y-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-main">
                      <Calendar className="w-4 h-4 text-brand" />
                      <span>{isAr ? "جلسة استشارية مجانية" : "Free 15-Min Consultation"}</span>
                    </div>
                    <p className="text-xs text-secondary leading-relaxed">
                      {isAr ? "حدد موعداً مناسباً لمناقشة أهداف موقعك بالفيديو." : "Pick a 15-minute slot to discuss your project requirements."}
                    </p>
                    <a
                      href={calUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-accent w-full text-xs font-bold h-10 mt-1"
                    >
                      <Calendar className="w-3.5 h-3.5 shrink-0 text-white" />
                      <span>{isAr ? "احجز مكالمة 15 دقيقة" : "Book 15-Min Call"}</span>
                    </a>
                  </div>
                )}

                {/* Direct Action Cards */}
                <div className="space-y-3">
                  {/* WhatsApp */}
                  <a
                    href={fallbackWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-xl bg-surface-2 border border-subtle hover:border-brand-border flex items-center justify-between transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-brand-soft text-brand flex items-center justify-center shrink-0">
                        <WhatsAppIcon className="w-5 h-5 fill-current" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-main">
                          {isAr ? "محادثة فورية عبر واتساب" : "WhatsApp Chat"}
                        </div>
                        <div className="text-xs text-muted font-mono" dir="ltr">
                          {brand.phoneFormatted}
                        </div>
                      </div>
                    </div>
                    <span className="text-xs text-brand font-semibold group-hover:underline">
                      {isAr ? "ابدأ المحادثة" : "Start Chat"}
                    </span>
                  </a>

                  {/* Phone Call */}
                  <a
                    href={`tel:${brand.phoneRaw}`}
                    className="p-4 rounded-xl bg-surface-2 border border-subtle hover:border-brand-border flex items-center justify-between transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-brand-soft text-brand flex items-center justify-center shrink-0">
                        <Phone className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-main">
                          {isAr ? "اتصال هاتفي مباشر" : "Direct Phone Call"}
                        </div>
                        <div className="text-xs text-muted font-mono" dir="ltr">
                          {brand.phoneFormatted}
                        </div>
                      </div>
                    </div>
                    <span className="text-xs text-brand font-semibold group-hover:underline">
                      {isAr ? "اتصل الآن" : "Call Now"}
                    </span>
                  </a>
                </div>

                {/* Working hours & location */}
                <div className="pt-4 border-t border-subtle space-y-3 text-xs text-secondary">
                  <div className="flex items-start gap-2.5">
                    <Clock className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-main block">
                        {isAr ? "أوقات العمل والتواصل" : "Working Hours"}
                      </span>
                      <span>{isAr ? "يومياً من 9 صباحاً حتى 9 مساءً (بتوقيت القاهرة)" : "Daily 9 AM to 9 PM (Cairo Time)"}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-main block">
                        {isAr ? "الموقع" : "Location"}
                      </span>
                      <span>{isAr ? "القاهرة، جمهورية مصر العربية" : "Cairo, Egypt"}</span>
                    </div>
                  </div>
                </div>

                {/* Online Availability Indicator */}
                <div className="p-3 rounded-xl bg-brand-soft border border-brand-border flex items-center gap-2.5 text-xs text-main">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#19E3C8] animate-pulse shrink-0" />
                  <span>
                    {isAr
                      ? "نستقبل استفسارات ومشاريع جديدة حالياً"
                      : "Currently taking new client projects"}
                  </span>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </div>
  );
}
