import { siteConfig } from '../config/siteConfig';

/**
 * Builds a properly encoded wa.me WhatsApp inquiry link.
 * Falls back to the default pre-filled inquiry message from siteConfig.
 *
 * @param {string} [customMessage] - Optional custom message (e.g., from contact form).
 * @returns {string} Full WhatsApp URL.
 */
export function getWhatsAppUrl(customMessage) {
  const cleanNumber = String(siteConfig.contact.whatsappNumber).replace(/\D/g, '');
  const text = customMessage || siteConfig.whatsapp.defaultMessage;
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(text)}`;
}

