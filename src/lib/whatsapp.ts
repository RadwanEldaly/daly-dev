export const WHATSAPP_PHONE_RAW = "201123170163";
export const WHATSAPP_PHONE_FORMATTED = "+20 112 317 0163";

export function buildWhatsAppUrl(message: string): string {
  const trimmed = message.trim();
  const encoded = encodeURIComponent(trimmed);
  return `https://wa.me/${WHATSAPP_PHONE_RAW}?text=${encoded}`;
}
