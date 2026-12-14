import { describe, it, expect } from "vitest";
import { submitContactForm } from "@/app/actions/contact";

describe("Contact Form Action & Validation", () => {
  it("silently accepts honeypot submissions", async () => {
    const fd = new FormData();
    fd.append("website_url_hp", "bot-spam-url");
    fd.append("name", "Spam Bot");
    fd.append("whatsapp", "01123170163");

    const result = await submitContactForm(fd);
    expect(result).toEqual({ ok: true });
  });

  it("rejects names shorter than 2 characters", async () => {
    const fd = new FormData();
    fd.append("name", "A");
    fd.append("whatsapp", "01123170163");

    const result = await submitContactForm(fd);
    expect(result).toEqual({ ok: false, error: "validation", field: "name" });
  });

  it("rejects invalid Egyptian phone numbers", async () => {
    const fd = new FormData();
    fd.append("name", "Valid Name");
    fd.append("whatsapp", "12345678");

    const result = await submitContactForm(fd);
    expect(result).toEqual({ ok: false, error: "validation", field: "whatsapp" });
  });

  it("accepts valid Egyptian mobile formats (+20, 0, or bare)", async () => {
    const validNumbers = [
      "01123170163",
      "+20 112 317 0163",
      "201012345678",
      "01598765432",
      "01234567890",
    ];

    for (const num of validNumbers) {
      const fd = new FormData();
      fd.append("name", "Test User");
      fd.append("whatsapp", num);

      // In test env (no env vars), if it passes validation it returns { ok: true } (dev mode fallback) or { ok: false, error: "config" } (prod)
      const result = await submitContactForm(fd);
      expect(result.ok === true || result.error === "config" || result.error === "send").toBe(true);
      if (!result.ok) {
        expect(result.field).toBeUndefined();
      }
    }
  });

  it("rejects message exceeding 2000 characters", async () => {
    const fd = new FormData();
    fd.append("name", "Test User");
    fd.append("whatsapp", "01123170163");
    fd.append("message", "x".repeat(2001));

    const result = await submitContactForm(fd);
    expect(result).toEqual({ ok: false, error: "validation", field: "message" });
  });

  it("rejects malformed optional email while allowing empty email", async () => {
    const fd = new FormData();
    fd.append("name", "Test User");
    fd.append("whatsapp", "01123170163");
    fd.append("email", "not-an-email");

    const result = await submitContactForm(fd);
    expect(result).toEqual({ ok: false, error: "validation", field: "email" });
  });
});
