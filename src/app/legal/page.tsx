import type { Metadata } from "next";
import Variant from "@/components/Variant";
import LegalDesktop from "@/screens/legal-desktop";
import LegalMobile from "@/screens/legal-mobile";

export const metadata: Metadata = {
  title: "Privacy, Terms & Cookie Settings | B Care Service",
  description: "Privacy policy, terms and cookie settings for B Care Service.",
};

export default function Page() {
  return (
    <>
      <Variant name="legal-desktop" className="bg-light-surface text-light-on-surface font-body min-h-screen flex flex-col pb-2xl md:pb-0 max-md:hidden">
        <LegalDesktop />
      </Variant>
      <Variant name="legal-mobile" className="bg-light-surface text-light-on-surface font-body min-h-screen flex flex-col pb-2xl md:hidden">
        <LegalMobile />
      </Variant>
    </>
  );
}
