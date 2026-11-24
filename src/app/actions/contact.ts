"use server";

export type ContactActionResult =
  | { ok: true }
  | { ok: false; error: "validation" | "config" | "send"; field?: string };

export async function submitContactForm(formData: FormData): Promise<ContactActionResult> {
  // Honeypot field for spam prevention (silent success)
  const honeypot = formData.get("website_url_hp");
  if (honeypot) {
    return { ok: true };
  }

  const rawName = (formData.get("name") as string) || "";
  const name = rawName.trim().replace(/[\r\n]+/g, " ");

  const rawWhatsapp = ((formData.get("whatsapp") || formData.get("phone")) as string) || "";
  const rawCleanPhone = rawWhatsapp.trim().replace(/[\r\n]+/g, " ");

  const rawProjectType = (formData.get("projectType") as string) || "General";
  const projectType = rawProjectType.trim().replace(/[\r\n]+/g, " ").slice(0, 80);

  const rawBudget = (formData.get("budget") as string) || "Unspecified";
  const budget = rawBudget.trim().replace(/[\r\n]+/g, " ").slice(0, 100);

  const rawMessage = (formData.get("message") as string) || "";
  const message = rawMessage.trim();

  // Server-side validation: name required, 2-80 chars
  if (!name || name.length < 2 || name.length > 80) {
    return { ok: false, error: "validation", field: "name" };
  }

  // Whatsapp validation: strip spaces, +, -, parentheses
  const cleanPhone = rawCleanPhone.replace(/[\s\-\+\(\)]/g, "");
  // Accept Egyptian mobiles: ^(?:\+?20|0)?1[0125]\d{8}$
  const egyptianPhoneRegex = /^(?:20|0)?1[0125]\d{8}$/;
  if (!cleanPhone || !egyptianPhoneRegex.test(cleanPhone)) {
    return { ok: false, error: "validation", field: "whatsapp" };
  }

  // Message validation: <= 2000 chars
  if (message.length > 2000) {
    return { ok: false, error: "validation", field: "message" };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    if (process.env.NODE_ENV === "production") {
      return { ok: false, error: "config" };
    }
    // In development: log message containing NO personal data and return ok: true
    console.log("[contact] RESEND_API_KEY is unset in development (mock send ok)");
    return { ok: true };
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
        subject: `New Project Inquiry: ${name} - ${projectType}`,
        text: `Name: ${name}\nWhatsApp: ${cleanPhone}\nProject Type: ${projectType}\nBudget Range: ${budget}\nMessage: ${message}`,
      }),
    });

    if (!res.ok) {
      console.error(`[contact] Resend error status: ${res.status}`);
      return { ok: false, error: "send" };
    }

    return { ok: true };
  } catch (err) {
    console.error("[contact] Submission error (fetch failed)");
    return { ok: false, error: "send" };
  }
}
