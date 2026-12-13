// Pure helper: builds a wa.me click-to-chat link. The customer reviews and sends the message themselves.
export function buildWhatsAppUrl(phoneE164: string, message: string): string {
  const digits = phoneE164.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
