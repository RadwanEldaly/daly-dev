"use server";

export type ContactActionResult =
  | { ok: true }
  | { ok: false; error: "validation" | "config" | "send"; field?: string };

function getFormString(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

export async function submitContactForm(formData: FormData): Promise<ContactActionResult> {
  // Honeypot field for spam prevention (silent success)
  const honeypot = getFormString(formData, "website_url_hp").trim();
  if (honeypot) {
    return { ok: true };
  }

  const rawName = getFormString(formData, "name");
  const name = rawName.trim().replace(/[\r\n]+/g, " ");

  const rawWhatsapp =
    getFormString(formData, "whatsapp") || getFormString(formData, "phone");
  const rawCleanPhone = rawWhatsapp.trim().replace(/[\r\n]+/g, " ");

  const rawEmail = getFormString(formData, "email");
  const email = rawEmail.trim().replace(/[\r\n]+/g, "");

  const rawProjectType = getFormString(formData, "projectType") || "General";
  const projectType = rawProjectType.trim().replace(/[\r\n]+/g, " ").slice(0, 80);

  const rawBudget = getFormString(formData, "budget") || "Unspecified";
  const budget = rawBudget.trim().replace(/[\r\n]+/g, " ").slice(0, 100);

  const rawMessage = getFormString(formData, "message");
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

  // Optional email validation (only when provided)
  if (email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email.length > 160 || !emailRegex.test(email)) {
      return { ok: false, error: "validation", field: "email" };
    }
  }

  // Message validation: <= 2000 chars
  if (message.length > 2000) {
    return { ok: false, error: "validation", field: "message" };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !toEmail || !fromEmail) {
    const missing = [
      !apiKey && "RESEND_API_KEY",
      !toEmail && "CONTACT_TO_EMAIL",
      !fromEmail && "CONTACT_FROM_EMAIL",
    ]
      .filter(Boolean)
      .join(", ");

    if (process.env.NODE_ENV === "production") {
      console.error(`[contact] Missing required env vars in production: ${missing}`);
      return { ok: false, error: "config" };
    }
    console.log(`[contact] Missing env vars in development (${missing}) — mock send ok`);
    return { ok: true };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      signal: AbortSignal.timeout(10_000),
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        ...(email ? { reply_to: email } : {}),
        subject: `New Project Inquiry: ${name} - ${projectType}`,
        text: [
          `Name: ${name}`,
          `WhatsApp: ${cleanPhone}`,
          `Email: ${email || "Not provided"}`,
          `Project Type: ${projectType}`,
          `Budget Range: ${budget}`,
          `Message: ${message}`,
        ].join("\n"),
      }),
    });

    if (!res.ok) {
      console.error(`[contact] Resend error status: ${res.status}`);
      return { ok: false, error: "send" };
    }

    return { ok: true };
  } catch {
    console.error("[contact] Submission error (fetch failed)");
    return { ok: false, error: "send" };
  }
}
