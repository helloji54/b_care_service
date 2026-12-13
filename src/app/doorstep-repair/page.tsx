import type { Metadata } from "next";
import Variant from "@/components/Variant";
import DoorstepRepairDesktop from "@/screens/doorstep-repair-desktop";
import DoorstepRepairMobile from "@/screens/doorstep-repair-mobile";

export const metadata: Metadata = {
  title: "Doorstep Mobile Repair in Kolkata | B Care Service",
  description: "Doorstep mobile repair in Kolkata. Message your phone model and fault on WhatsApp for a quote and a time slot.",
};

export default function Page() {
  return (
    <>
      <Variant name="doorstep-repair-desktop" className="bg-light-surface text-light-on-surface font-body min-h-screen flex flex-col pb-2xl md:pb-0 max-md:hidden">
        <DoorstepRepairDesktop />
      </Variant>
      <Variant name="doorstep-repair-mobile" className="bg-light-surface text-light-on-surface font-body min-h-screen flex flex-col pb-2xl md:hidden">
        <DoorstepRepairMobile />
      </Variant>
    </>
  );
}
