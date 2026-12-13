import type { Metadata } from "next";
import Variant from "@/components/Variant";
import SparePartsDesktop from "@/screens/spare-parts-desktop";
import SparePartsMobile from "@/screens/spare-parts-mobile";
import { fetchParts } from "@/lib/catalog";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Spare Parts Catalogue | B Care Service",
  description: "Phone spare parts catalogue. Filter by brand, model, category, quality grade and stock. Enquire on WhatsApp.",
};

export default async function Page() {
  const parts = await fetchParts();
  // "<" is escaped so catalogue text can never close the script tag
  const json = JSON.stringify(parts).replace(/</g, "\\u003c");
  return (
    <>
      <script id="parts-data" type="application/json" dangerouslySetInnerHTML={{ __html: json }} />
      <Variant name="spare-parts-desktop" className="bg-light-surface text-light-on-surface font-body min-h-screen flex flex-col pb-2xl md:pb-0 max-md:hidden">
        <SparePartsDesktop parts={parts} />
      </Variant>
      <Variant name="spare-parts-mobile" className="bg-light-surface-container-low text-light-on-surface font-body min-h-screen flex flex-col pb-2xl md:hidden">
        <SparePartsMobile parts={parts} />
      </Variant>
    </>
  );
}
