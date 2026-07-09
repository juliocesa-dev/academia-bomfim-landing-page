import { CONTACT_CONFIG } from '../../config/contact.config';

export function buildWhatsappUrl(message: string = CONTACT_CONFIG.whatsappDefaultMessage): string {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${CONTACT_CONFIG.whatsappNumber}?text=${encodedMessage}`;
}
