import type { Metadata } from "next";
import Variant from "@/components/Variant";
import RepairServicesDesktop from "@/screens/repair-services-desktop";
import RepairServicesMobile from "@/screens/repair-services-mobile";
import { fetchServices } from "@/lib/services";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Repair Services | B Care Service",
  description: "Phone repair services in Kolkata: screen, battery, charging port and more. In-shop and doorstep. Enquire on WhatsApp.",
};

export default async function Page() {
  const services = await fetchServices();
  return (
    <>
      <Variant name="repair-services-desktop" className="bg-light-surface text-light-on-surface font-body min-h-screen flex flex-col pb-2xl md:pb-0 max-md:hidden">
        <RepairServicesDesktop services={services} />
      </Variant>
      <Variant name="repair-services-mobile" className="bg-light-surface text-light-on-surface font-body min-h-screen flex flex-col pb-2xl md:hidden">
        <RepairServicesMobile services={services} />
      </Variant>
    </>
  );
}
