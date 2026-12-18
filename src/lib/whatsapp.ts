import { site } from '../data/site';

export function whatsappUrl(message: string = site.defaultWhatsAppMessage): string {
  return `https://wa.me/${site.phone}?text=${encodeURIComponent(message)}`;
}
