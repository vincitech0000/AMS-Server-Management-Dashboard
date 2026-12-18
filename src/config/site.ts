// Central place for contact details and site-wide constants.
export const SITE = {
  name: 'AMS Portal',
  url: 'https://amsserver.com',
  phone: '+1-763-327-2191',
  whatsappNumber: '17633272191',
  telegramUrl: 'https://t.me/AMSserver',
} as const;

export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${SITE.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
