// @ts-nocheck
import { initHomeDesktop } from "./home-desktop";
import { initHomeMobile } from "./home-mobile";
import { initRepairServicesDesktop } from "./repair-services-desktop";
import { initRepairServicesMobile } from "./repair-services-mobile";
import { initRepairServiceDetailDesktop } from "./repair-service-detail-desktop";
import { initRepairServiceDetailMobile } from "./repair-service-detail-mobile";
import { initDoorstepRepairDesktop } from "./doorstep-repair-desktop";
import { initDoorstepRepairMobile } from "./doorstep-repair-mobile";
import { initSparePartsDesktop } from "./spare-parts-desktop";
import { initAboutDesktop } from "./about-desktop";
import { initAboutMobile } from "./about-mobile";
import { initLegalDesktop } from "./legal-desktop";
import { initLegalMobile } from "./legal-mobile";
import { initSparePartsMobile } from "./spare-parts-mobile";

export const behaviors: Record<string, (root: HTMLElement, phone: string) => void> = {
  "home-desktop": initHomeDesktop,
  "home-mobile": initHomeMobile,
  "repair-services-desktop": initRepairServicesDesktop,
  "repair-services-mobile": initRepairServicesMobile,
  "repair-service-detail-desktop": initRepairServiceDetailDesktop,
  "repair-service-detail-mobile": initRepairServiceDetailMobile,
  "doorstep-repair-desktop": initDoorstepRepairDesktop,
  "doorstep-repair-mobile": initDoorstepRepairMobile,
  "spare-parts-desktop": initSparePartsDesktop,
  "about-desktop": initAboutDesktop,
  "about-mobile": initAboutMobile,
  "legal-desktop": initLegalDesktop,
  "legal-mobile": initLegalMobile,
  "spare-parts-mobile": initSparePartsMobile,
};
