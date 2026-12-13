// Structured data and FAQ text. Only real shop facts: no ratings, reviews or made-up numbers.
import { BUSINESS_CONFIG as B } from "@/config/business";
import { SITE_URL } from "@/lib/site";

export const FAQS = [
  { q: "Where is B Care Service?", a: `${B.streetAddress}, West Bengal ${B.postcode} (Jagatdal Purani Bazaar).` },
  { q: "What time does the shop open?", a: `The shop opens at 10:00 AM. Call ${B.phoneDisplay} to confirm before you visit.` },
  { q: "Do you offer doorstep mobile repair?", a: `Yes, within ${B.serviceRadiusKm} km of the shop. Send your area and phone model on WhatsApp to confirm.` },
  { q: "How do I get a repair price?", a: `Message your phone model and the fault on WhatsApp at ${B.phoneDisplay}.` },
  { q: "Can I pay for spare parts online?", a: "No. The website shows parts and prices. You enquire on WhatsApp, and there is no online checkout." },
  { q: "Is there a warranty on parts?", a: "Warranty depends on the product. Check the part page or ask on WhatsApp." },
];

export const jsonLd = (data: object) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });

export const businessSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#business`,
      name: B.shopName,
      description: "Mobile phone repair and spare parts shop with doorstep repair.",
      url: SITE_URL,
      image: `${SITE_URL}/images/photos/shop-1086.webp`,
      telephone: "+" + B.phoneE164,
      email: B.email,
      currenciesAccepted: B.currency,
      address: {
        "@type": "PostalAddress",
        streetAddress: B.streetAddress,
        addressLocality: "Jagatdal",
        addressRegion: "West Bengal",
        postalCode: B.postcode,
        addressCountry: "IN",
      },
      hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(B.mapQuery)}`,
      makesOffer: ["Mobile phone repair", "Screen replacement", "Doorstep mobile repair", "Mobile spare parts"].map(
        (name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } }),
      ),
    },
    { "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: B.shopName, url: SITE_URL, inLanguage: "en-IN", publisher: { "@id": `${SITE_URL}/#business` } },
  ],
};

export const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};
