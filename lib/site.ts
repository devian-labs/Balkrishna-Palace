/**
 * Central hotel / site configuration — single source of truth for contact
 * details, URLs and SEO. Consumed by metadata, JSON-LD, sitemap and UI.
 */

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://balkrishnapalace.com"
).replace(/\/$/, "");

export const site = {
  name: "The Balkrishna Palace",
  shortName: "Balkrishna Palace",
  tagline: "Where Royalty Meets Timeless Luxury",
  url: SITE_URL,
  description:
    "Experience royal luxury at The Balkrishna Palace — Jeypore's finest hotel at Parabeda Chowk, NH 26. Spacious rooms, world-class dining, and unmatched hospitality.",
  phone: "+918093261999",
  phoneDisplay: "+91 80932 61999",
  email: "reservation@balkrishnapalace.com",
  whatsapp: "918093261999",
  startingPrice: 2699,
  currency: "INR",
  checkinTime: "08:00",
  checkoutTime: "11:00",
  address: {
    street: "Parabeda Chowk, NH 26",
    locality: "Jeypore",
    region: "Odisha",
    postalCode: "764001",
    country: "IN",
  },
  geo: { lat: 18.8538, lng: 82.5733 },
  rating: { value: 4.5, count: 2000 },
  social: {
    instagram: "https://www.instagram.com/balkrishna_palace/",
    facebook:
      "https://www.facebook.com/p/The-Balkrishna-Palace-100092117221704/",
  },
  maps: "https://maps.google.com/?q=The+Balkrishna+Palace+Jeypore+Odisha",
} as const;

/** Pre-built WhatsApp deep link with a message. */
export function whatsappLink(message: string): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const telLink = `tel:${site.phone}`;
