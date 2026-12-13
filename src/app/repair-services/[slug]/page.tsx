import type { Metadata } from "next";
import Variant from "@/components/Variant";
import RepairServiceDetailDesktop from "@/screens/repair-service-detail-desktop";
import RepairServiceDetailMobile from "@/screens/repair-service-detail-mobile";

export const metadata: Metadata = {
  title: "Screen & Glass Replacement | B Care Service",
  description: "Screen and glass replacement for phones in Kolkata. Scope of repair, process and FAQs. Get a quote on WhatsApp.",
};

export const dynamicParams = false;
export function generateStaticParams() {
  return [{ slug: "screen-glass-replacement" }];
}

export default function Page() {
  return (
    <>
      <Variant name="repair-service-detail-desktop" className="bg-light-surface text-light-on-surface font-body min-h-screen flex flex-col pb-2xl md:pb-0 max-md:hidden">
        <RepairServiceDetailDesktop />
      </Variant>
      <Variant name="repair-service-detail-mobile" className="bg-light-surface text-light-on-surface font-body min-h-screen flex flex-col pb-2xl md:hidden">
        <RepairServiceDetailMobile />
      </Variant>
    </>
  );
}
