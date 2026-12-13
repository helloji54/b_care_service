import type { Metadata } from "next";
import Variant from "@/components/Variant";
import AboutDesktop from "@/screens/about-desktop";
import AboutMobile from "@/screens/about-mobile";

export const metadata: Metadata = {
  title: "About & Contact | B Care Service",
  description: "About B Care Service, a phone repair workshop and spare parts counter in Kolkata. Address, phone and WhatsApp.",
};

export default function Page() {
  return (
    <>
      <Variant name="about-desktop" className="bg-light-surface text-light-on-surface font-body min-h-screen flex flex-col pb-2xl md:pb-0 max-md:hidden">
        <AboutDesktop />
      </Variant>
      <Variant name="about-mobile" className="bg-light-surface text-light-on-surface font-body min-h-screen flex flex-col pb-2xl md:hidden">
        <AboutMobile />
      </Variant>
    </>
  );
}
