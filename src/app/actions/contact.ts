"use server";

export async function submitContactForm(formData: FormData) {
  // Honeypot field for spam prevention
  const honeypot = formData.get("website_url_hp");
  if (honeypot) {
    // Spam bot detected, return success silently to fool bot
    return { success: true };
  }

  const name = (formData.get("name") as string)?.trim();
  const whatsapp = (formData.get("whatsapp") as string)?.trim();
  const projectType = formData.get("projectType") as string;
  const budget = formData.get("budget") as string;
  const message = (formData.get("message") as string)?.trim() || "";
  const details = (formData.get("details") as string)?.trim() || "";

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.log("[Contact Action] Submission received:", {
      name,
      whatsapp,
      projectType,
      budget,
      message,
      details,
    });
    return { success: true };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        from: "Daly Dev <onboarding@resend.dev>",
        to: ["radwan@dalydev.online"],
        subject: `New Project Inquiry: ${name} - ${projectType}`,
        text: `Name: ${name}\nWhatsApp: ${whatsapp}\nProject Type: ${projectType}\nBudget Range: ${budget}\nMessage: ${message}\nBrief Details: ${details}`,
      }),
    });

    if (!res.ok) {
      console.error("[Contact Action] Resend API error:", await res.text());
    }
    return { success: true };
  } catch (err) {
    console.error("[Contact Action] Submission error:", err);
    return { success: true };
  }
}
