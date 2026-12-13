import Link from "next/link";
import { BUSINESS_CONFIG } from "@/config/business";

const LINKS = [
  { href: "/repair-services", label: "Repair Services" },
  { href: "/doorstep-repair", label: "Doorstep Repair" },
  { href: "/spare-parts", label: "Spare Parts" },
  { href: "/about", label: "Contact & Hours" },
];

// Same ids as the other screens (mobile-drawer, mobile-menu-close, mobile-drawer-backdrop),
// wired by behaviors/drawer.ts. Used on screens that had no menu.
export default function MobileDrawer({ active }: { active?: string }) {
  const base = "px-sm py-sm rounded-sm text-body-lg text-light-on-surface hover:bg-light-surface-container-low";
  const on = "px-sm py-sm rounded-sm text-body-lg text-light-primary bg-light-surface-container-low font-label";
  return (
    <div id="mobile-drawer" className="fixed inset-0 z-50 hidden" role="dialog" aria-modal="true" aria-label="Mobile navigation">
      <div id="mobile-drawer-backdrop" className="fixed inset-0 bg-light-on-surface/40"></div>
      <div className="fixed inset-y-0 right-0 w-full max-w-[300px] bg-light-surface border-l border-light-outline-variant p-md flex flex-col justify-between">
        <div className="flex flex-col gap-md">
          <div className="flex items-center justify-between pb-sm border-b border-light-outline-variant">
            <span className="font-title text-title-md text-light-on-surface">B Care Service</span>
            <button id="mobile-menu-close" type="button" aria-label="Close navigation menu" className="inline-flex items-center justify-center w-[40px] h-[40px] rounded-sm border border-light-outline-variant text-light-on-surface">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>
          <nav className="flex flex-col gap-xs" aria-label="Mobile">
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} className={l.href === active ? on : base}>
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
        <a href={"https://wa.me/" + BUSINESS_CONFIG.phoneE164} data-wa-type="general" className="inline-flex items-center justify-center min-h-[44px] rounded-sm bg-light-primary text-light-on-primary font-label text-label-lg">
          Chat on WhatsApp
        </a>
      </div>
    </div>
  );
}
