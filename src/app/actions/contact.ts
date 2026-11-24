"use server";

export interface ContactActionResult {
  ok: boolean;
  error?: "SPAM_DETECTED" | "INVALID_NAME" | "INVALID_PHONE" | "CONFIG_ERROR" | "SEND_FAILED";
}

export async function submitContactForm(formData: FormData): Promise<ContactActionResult> {
  // Honeypot field for spam prevention
  const honeypot = formData.get("website_url_hp");
  if (honeypot) {
    // Spam bot detected, return silent rejection
    return { ok: false, error: "SPAM_DETECTED" };
  }

  const name = (formData.get("name") as string)?.trim().replace(/[\r\n]+/g, " ");
  // Support both whatsapp and phone field names for resilience
  const rawPhone = ((formData.get("whatsapp") || formData.get("phone")) as string)?.trim().replace(/[\r\n]+/g, " ") || "";
  const projectType = (formData.get("projectType") as string)?.trim().slice(0, 100) || "General";
  const budget = (formData.get("budget") as string)?.trim().slice(0, 100) || "Unspecified";
  const message = (formData.get("message") as string)?.trim().slice(0, 2000) || "";
  const details = (formData.get("details") as string)?.trim().slice(0, 2000) || "";

  // Validation
  if (!name || name.length < 2 || name.length > 100) {
    return { ok: false, error: "INVALID_NAME" };
  }

  // Normalize phone (strip spaces, dashes, parentheses)
  const cleanPhone = rawPhone.replace(/[\s\-\(\)\.]+/g, "");
  // Egyptian or international mobile: at least 8 digits, at most 16 digits
  const phoneRegex = /^(\+?20|0)?1[0125]\d{8}$/;
  const intlRegex = /^\+?[0-9]{8,16}$/;
  if (!phoneRegex.test(cleanPhone) && !intlRegex.test(cleanPhone)) {
    return { ok: false, error: "INVALID_PHONE" };
  }

  const submissionId = Math.random().toString(36).substring(2, 9);
  console.log(`[Contact Action] Lead received: id=${submissionId}, name_len=${name.length}, phone_len=${cleanPhone.length}`);

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn(`[Contact Action] RESEND_API_KEY is not configured on the server.`);
    return { ok: false, error: "CONFIG_ERROR" };
  }

  try {
    const toEmail = process.env.CONTACT_TO_EMAIL || "radwan@dalydev.online";
    const fromEmail = process.env.CONTACT_FROM_EMAIL || "Daly Dev <onboarding@resend.dev>";

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        subject: `New Project Inquiry #${submissionId}: ${name} - ${projectType}`,
        text: `Lead ID: ${submissionId}\nName: ${name}\nWhatsApp / Phone: ${cleanPhone}\nProject Type: ${projectType}\nBudget Range: ${budget}\nMessage: ${message}\nDetails: ${details}`,
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error(`[Contact Action] Resend API error (${res.status}):`, errText);
      return { ok: false, error: "SEND_FAILED" };
    }

    return { ok: true };
  } catch (err) {
    console.error("[Contact Action] Submission exception:", err);
    return { ok: false, error: "SEND_FAILED" };
  }
}
