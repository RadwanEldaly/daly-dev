export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const missing: string[] = [];
    if (!process.env.RESEND_API_KEY) missing.push("RESEND_API_KEY");
    if (!process.env.CONTACT_TO_EMAIL) missing.push("CONTACT_TO_EMAIL");
    if (!process.env.CONTACT_FROM_EMAIL) missing.push("CONTACT_FROM_EMAIL");

    if (missing.length > 0) {
      console.warn(
        `[startup][env-check] Missing contact email environment variables: ${missing.join(", ")}. Contact form submissions will return a graceful fallback in production.`
      );
    }
  }
}
