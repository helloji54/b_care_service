import type { Metadata } from "next";
import { BUSINESS_CONFIG } from "@/config/business";
import { SITE_URL } from "@/lib/site";
import { faqSchema, jsonLd } from "@/lib/seo";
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
  title: "Mobile Repair in Jagatdal, Kolkata | B Care Service",
  description: "Mobile phone repair and spare parts shop at Jagatdal Purani Bazaar, West Bengal. Walk in or book doorstep repair on WhatsApp: 8910400530.",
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
        dangerouslySetInnerHTML={jsonLd(faqSchema)}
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
