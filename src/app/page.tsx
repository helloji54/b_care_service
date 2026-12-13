import type { Metadata } from "next";
import { BUSINESS_CONFIG } from "@/config/business";
import { SITE_URL } from "@/lib/site";
import Variant from "@/components/Variant";
import HomeDesktop from "@/screens/home-desktop";
import HomeMobile from "@/screens/home-mobile";
import { fetchParts } from "@/lib/catalog";
import { finderData, categoryCards } from "@/data/finder";
import { fetchServices } from "@/lib/services";
import { brandCards } from "@/data/parts";
import { desktopCardHtml, mobileCardHtml } from "@/lib/part-cards";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Phone Repair and Spare Parts in Kolkata | B Care Service",
  description: "Phone repair and spare parts in Kolkata. Walk in or book a doorstep visit on WhatsApp.",
};

const localBusiness = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: BUSINESS_CONFIG.shopName,
  url: SITE_URL,
  telephone: "+" + BUSINESS_CONFIG.phoneE164,
  email: BUSINESS_CONFIG.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS_CONFIG.streetAddress,
    addressLocality: BUSINESS_CONFIG.city,
    addressCountry: "IN",
  },
};

export default async function Page() {
  const [parts, services] = await Promise.all([fetchParts(), fetchServices()]);
  const featuredHtml = parts
    .slice(0, 4)
    .map((p) => desktopCardHtml(p, BUSINESS_CONFIG.phoneE164, SITE_URL))
    .join("");
  const featuredMobileHtml = parts.slice(0, 2).map(mobileCardHtml).join("");
  const finder = finderData(parts);
  const partsJson = JSON.stringify(parts).replace(/</g, "\\u003c");
  return (
    <>
      <script id="parts-data" type="application/json" dangerouslySetInnerHTML={{ __html: partsJson }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness).replace(/</g, "\\u003c") }}
      />
      <Variant name="home-desktop" className="bg-light-surface text-light-on-surface font-body min-h-screen flex flex-col pb-2xl md:pb-0 max-md:hidden">
        <HomeDesktop featuredHtml={featuredHtml} finder={finder} brands={brandCards(parts)} categories={categoryCards(parts)} services={services} />
      </Variant>
      <Variant name="home-mobile" className="bg-light-surface text-light-on-surface font-body min-h-screen flex flex-col pb-2xl md:hidden">
        <HomeMobile finder={finder} featuredHtml={featuredMobileHtml} />
      </Variant>
    </>
  );
}
