"use client";

import { useLanguage } from "@/context/LanguageContext";

// TODO(owner): review draft privacy policy text with your legal/business details before final sign-off
export function PrivacyView() {
  const { locale } = useLanguage();
  const isAr = locale === "ar";

  return (
    <div className="py-4 bg-bg text-main">
      <div className="max-w-3xl space-y-8 text-sm sm:text-base text-secondary leading-relaxed">
        <section className="space-y-2.5">
          <h2 className="text-lg sm:text-xl font-bold text-main">
            {isAr ? "١. البيانات التي نجمعها" : "1. Data We Collect"}
          </h2>
          <p>
            {isAr
              ? "عند استخدام نموذج التواصل على الموقع، نجمع الاسم ورقم الهاتف أو واتساب، والبريد الإلكتروني إذا قمت بإدخاله اختيارياً، بالإضافة إلى تفاصيل المشروع التي تكتبها. نستخدم هذه البيانات للرد على استفسارك فقط."
              : "When you submit the contact form, we collect your name, phone/WhatsApp number, optional email address (if provided), and the project notes you submit. We use this information solely to respond to your inquiry."}
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg sm:text-xl font-bold text-main">
            {isAr ? "٢. أدوات القياس والتتبع" : "2. Analytics & Tracking Tools"}
          </h2>
          <p>
            {isAr
              ? "قد يستخدم الموقع أدوات قياس وتحليل مثل Meta Pixel وGoogle Tag Manager لقياس أداء الحملات الإعلانية وفهم كيفية تفاعل الزوار مع الصفحات. لا نبيع بياناتك لأي طرف ثالث."
              : "This website may use measurement tools such as Meta Pixel and Google Tag Manager to measure ad campaign performance and understand how visitors use the site. We do not sell your personal data to third parties."}
          </p>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-lg sm:text-xl font-bold text-main">
            {isAr ? "٣. الاحتفاظ بالبيانات وحذفها" : "3. Data Retention & Deletion"}
          </h2>
          <p>
            {isAr
              ? "نحتفظ ببيانات التواصل للمدة اللازمة لمتابعة طلبك أو تقديم الخدمة. يمكنك طلب تعديل بياناتك أو حذفها في أي وقت عبر التواصل معنا مباشرة على واتساب أو من خلال صفحة التواصل."
              : "We retain inquiry details only as long as needed to follow up on your request or deliver services. You may request access to or deletion of your data at any time via WhatsApp or our contact page."}
          </p>
        </section>
      </div>
    </div>
  );
}
