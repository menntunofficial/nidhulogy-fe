import { site } from '@/data/site';

export const whatsappLink = (text = site.contact.whatsappGreeting) =>
  site.contact.whatsapp ? `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(text)}` : null;

export const mailLink = (subject = 'Collaboration enquiry') =>
  site.contact.email ? `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}` : null;
