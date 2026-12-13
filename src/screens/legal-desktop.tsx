import { BUSINESS_CONFIG } from "@/config/business";
import Link from "next/link";
import MobileDrawer from "@/components/MobileDrawer";

export default function LegalDesktop() {
  return (
    <>
<div className="bg-light-surface-container-low border-b border-light-outline-variant">
<div className="max-w-[1200px] mx-auto px-md md:px-lg py-xs flex flex-wrap items-center justify-between gap-sm">
<p className="font-label text-label-sm text-light-on-surface-variant">
Walk-in &amp; doorstep repair in Kolkata
</p>
<p className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
Hours: {BUSINESS_CONFIG.hours} | {BUSINESS_CONFIG.phoneDisplay}
</p>
</div>
</div>
<header className="sticky top-0 z-30 bg-light-surface border-b border-light-outline-variant">
<div className="max-w-[1200px] mx-auto px-md md:px-lg h-[72px] flex items-center justify-between gap-md">
<Link href="/" className="flex items-center gap-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm">
<span className="w-9 h-9 rounded-sm bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
<svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
<rect x="5" y="2" width="14" height="20" rx="2" ry="2">
</rect>
<line x1="12" y1="18" x2="12.01" y2="18">
</line>
</svg>
</span>
<span className="flex flex-col">
<span className="font-title text-title-md text-light-on-surface">
B Care Service
</span>
<span className="font-label text-label-sm text-light-on-surface-variant">
Repair &amp; Spare Parts
</span>
</span>
</Link>
<nav aria-label="Primary" className="hidden lg:flex items-center gap-lg">
<Link href="/repair-services" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary">
Repair Services
</Link>
<Link href="/doorstep-repair" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary">
Doorstep Repair
</Link>
<Link href="/spare-parts" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary">
Spare Parts
</Link>
<Link href="/#faq" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary">
FAQ
</Link>
<Link href="/about" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary">
Contact
</Link>
</nav>
<div className="flex items-center gap-sm">
<a href="tel:+918910400530" className="hidden sm:inline-flex items-center justify-center gap-sm px-md py-sm min-h-[44px] rounded-sm bg-light-surface text-light-primary border border-light-outline-variant hover:bg-light-surface-container-low font-label text-label-lg">
<span>
Call shop
</span>
</a>
<a href="https://wa.me/918910400530" data-wa-type="general" className="hidden sm:inline-flex items-center justify-center gap-sm px-md py-sm min-h-[44px] rounded-sm bg-light-primary text-light-on-primary border border-light-primary hover:bg-light-secondary font-label text-label-lg">
<span>
WhatsApp
</span>
</a>
<button id="mobile-menu-open" type="button" aria-label="Open navigation menu" aria-expanded="false" aria-controls="mobile-drawer" className="lg:hidden inline-flex items-center justify-center w-[44px] h-[44px] rounded-sm bg-light-surface text-light-on-surface border border-light-outline-variant">
<svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
<line x1="3" y1="6" x2="21" y2="6">
</line>
<line x1="3" y1="12" x2="21" y2="12">
</line>
<line x1="3" y1="18" x2="21" y2="18">
</line>
</svg>
</button>
</div>
</div>
</header>
<MobileDrawer />
<main id="top" className="flex-1 bg-light-surface-container-low py-xl">
<div className="max-w-[900px] mx-auto px-md md:px-lg flex flex-col gap-lg">
<nav aria-label="Breadcrumb" className="flex items-center gap-xs text-label-md text-light-on-surface-variant">
<Link href="/" className="font-label text-label-md hover:text-light-primary">
Home
</Link>
<svg className="w-4 h-4 text-light-outline" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
<polyline points="9 18 15 12 9 6">
</polyline>
</svg>
<span className="font-label text-label-md text-light-on-surface" aria-current="page">
Legal &amp; Cookie Settings
</span>
</nav>
<div className="flex flex-col gap-xs">
<h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
Privacy, Terms &amp; Cookie Settings
</h1>
<p className="font-body text-body-md text-light-on-surface-variant">
Operated by Banty Khan, trading as Banty Care Service.
</p>
</div>
<div className="flex flex-wrap gap-xs border-b border-light-outline-variant pb-sm" role="tablist" aria-label="Legal sections">
<button type="button" role="tab" aria-selected="true" data-tab="privacy" className="legal-tab px-md py-sm min-h-[40px] rounded-sm bg-light-primary text-light-on-primary font-label text-label-lg">
Privacy Policy
</button>
<button type="button" role="tab" aria-selected="false" data-tab="terms" className="legal-tab px-md py-sm min-h-[40px] rounded-sm bg-light-surface text-light-on-surface border border-light-outline-variant font-label text-label-lg">
Terms of Service
</button>
<button type="button" role="tab" aria-selected="false" data-tab="cookies" className="legal-tab px-md py-sm min-h-[40px] rounded-sm bg-light-surface text-light-on-surface border border-light-outline-variant font-label text-label-lg">
Cookie Settings
</button>
</div>
<section id="panel-privacy" role="tabpanel" className="bg-light-surface border border-light-outline-variant rounded p-lg flex flex-col gap-md">
<h2 className="font-title text-title-lg text-light-on-surface">
Privacy Policy
</h2>
<p className="font-body text-body-md text-light-on-surface-variant">
This website does not require customer accounts, online payments, or checkout forms. When you click a WhatsApp or Call button, you initiate a direct conversation with B Care Service (Banty Care Service, owner Banty Khan).
</p>
<p className="font-body text-body-md text-light-on-surface-variant">
Device passcodes, if requested for post-repair testing, are used strictly at the workshop bench and never stored digitally.
</p>
</section>
<section id="panel-terms" role="tabpanel" className="hidden bg-light-surface border border-light-outline-variant rounded p-lg flex flex-col gap-md">
<h2 className="font-title text-title-lg text-light-on-surface">
Terms of Service
</h2>
<p className="font-body text-body-md text-light-on-surface-variant">
1. Spare part prices listed on this site exclude fitting labor unless explicitly stated. Final quotes are confirmed before work begins.
</p>
<p className="font-body text-body-md text-light-on-surface-variant">
2. Warranty, where offered, is shown on that part&apos;s page. It covers manufacturing defects in the fitted part, not subsequent drops, pressure cracks, or liquid exposure.
</p>
</section>
<section id="panel-cookies" role="tabpanel" className="hidden bg-light-surface border border-light-outline-variant rounded p-lg flex flex-col gap-md">
<h2 className="font-title text-title-lg text-light-on-surface">
Cookie Settings
</h2>
<div className="divide-y divide-light-surface-container">
<div className="py-sm flex items-center justify-between gap-md">
<div>
<p className="font-title text-title-md text-light-on-surface">
Essential cookies
</p>
<p className="font-body text-body-md text-light-on-surface-variant">
Required for basic page navigation and security. Always active.
</p>
</div>
<span className="px-sm py-xs rounded-xs bg-light-surface-container text-light-on-secondary-container font-label text-label-md">
Always on
</span>
</div>
<div className="py-sm flex items-center justify-between gap-md">
<div>
<p className="font-title text-title-md text-light-on-surface">
Analytics
</p>
<p className="font-body text-body-md text-light-on-surface-variant">
Helps us see which phone models are searched most often.
</p>
</div>
<input type="checkbox" aria-label="Enable analytics cookies" className="w-5 h-5 rounded-xs border-light-outline-variant text-light-primary focus:ring-light-primary" />
</div>
</div>
<div className="pt-sm">
<button id="save-cookies-btn" type="button" className="inline-flex items-center justify-center px-md py-sm min-h-[44px] rounded-sm bg-light-primary text-light-on-primary hover:bg-light-secondary font-label text-label-lg">
Save preferences
</button>
<span id="cookie-saved-msg" className="hidden ml-md font-label text-label-md text-light-in-stock">
Preferences saved.
</span>
</div>
</section>
</div>
</main>
<footer className="bg-light-surface border-t border-light-outline-variant py-xl">
<div className="max-w-[1200px] mx-auto px-md md:px-lg grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-xl">
<div className="flex flex-col gap-sm">
<p className="font-title text-title-md text-light-on-surface">
B Care Service
</p>
<p className="font-body text-body-md text-light-on-surface-variant">
Ghosh Para Rd, Jagatdal Purani Bazaar, West Bengal 743125
</p>
</div>
<div className="flex flex-col gap-sm">
<p className="font-label text-label-lg text-light-on-surface">
Services
</p>
<Link href="/repair-services" className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary">
Repair Services
</Link>
<Link href="/doorstep-repair" className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary">
Doorstep Repair
</Link>
</div>
<div className="flex flex-col gap-sm">
<p className="font-label text-label-lg text-light-on-surface">
Spare Parts
</p>
<Link href="/spare-parts" className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary">
Spare Parts Catalogue
</Link>
</div>
<div className="flex flex-col gap-sm">
<p className="font-label text-label-lg text-light-on-surface">
Information
</p>
<Link href="/about" className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary">
Contact &amp; Hours
</Link>
<a href="#top" className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary">
Privacy &amp; Terms
</a>
</div>
</div>
</footer>
    </>
  );
}
