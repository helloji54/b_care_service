import type { Metadata } from "next";
import Variant from "@/components/Variant";
import NotFoundDesktop from "@/screens/not-found-desktop";
import NotFoundMobile from "@/screens/not-found-mobile";

export const metadata: Metadata = {
  title: "Page Not Found (404) | B Care Service",
};

export default function NotFound() {
  return (
    <>
      <Variant name="not-found-desktop" className="bg-light-surface text-light-on-surface font-body min-h-screen flex flex-col max-md:hidden">
        <NotFoundDesktop />
      </Variant>
      <Variant name="not-found-mobile" className="bg-light-surface text-light-on-surface font-body min-h-screen flex flex-col md:hidden">
        <NotFoundMobile />
      </Variant>
    </>
  );
}
