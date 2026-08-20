/**
 * WhatsApp deep-link helper (per research/08 §6).
 * Mobile opens the app; desktop opens web.whatsapp.com.
 */
export function whatsappUrl(
  phone: string,
  message: string
): string {
  const cleanPhone = phone.replace(/[^0-9]/g, "");
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${cleanPhone}?text=${encoded}`;
}

export const DEFAULT_WHATSAPP_PHONE = "+919663251106";

export const SALES_EMAIL = "sales@oatmagic.example";

export function salesMailto(subject = "OatMagic enquiry"): string {
  return `mailto:${SALES_EMAIL}?subject=${encodeURIComponent(subject)}`;
}
