/**
 * [À COMPLÉTER] Numéro WhatsApp officiel : à définir dans NEXT_PUBLIC_WHATSAPP_NUMBER.
 * En attendant, le premier numéro de téléphone connu sert de repli.
 */
const FALLBACK_NUMBER = "237698764072";

export const WHATSAPP_NUMBER = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || FALLBACK_NUMBER).replace(
  /\D/g,
  "",
);

export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** "+237 698 76 40 72" → "tel:+237698764072" */
export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}
