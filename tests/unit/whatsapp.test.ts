import { describe, it, expect } from "vitest";
import { buildWhatsAppUrl, WHATSAPP_PHONE_RAW, WHATSAPP_PHONE_FORMATTED } from "@/lib/whatsapp";

describe("WhatsApp Utilities", () => {
  it("exports correct canonical phone constants", () => {
    expect(WHATSAPP_PHONE_RAW).toBe("201123170163");
    expect(WHATSAPP_PHONE_FORMATTED).toBe("+20 112 317 0163");
  });

  it("builds correct URL with encoded trimmed message", () => {
    const url = buildWhatsAppUrl("  Hello World!  ");
    expect(url).toBe("https://wa.me/201123170163?text=Hello%20World!");
  });

  it("handles Arabic messages with correct percent-encoding", () => {
    const url = buildWhatsAppUrl("السلام عليكم");
    expect(url).toContain("https://wa.me/201123170163?text=");
    expect(decodeURIComponent(url.split("text=")[1])).toBe("السلام عليكم");
  });
});
