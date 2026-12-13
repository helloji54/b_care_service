import Photo from "@/components/Photo";
import Link from "next/link";

export default function DoorstepRepairMobile() {
  return (
    <>
<header className="sticky top-0 z-30 bg-light-surface border-b border-light-outline-variant px-md h-[64px] flex items-center justify-between gap-sm">
<Link href="/" className="flex items-center gap-sm">
<span className="w-8 h-8 rounded-sm bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
<svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
<rect x="5" y="2" width="14" height="20" rx="2" ry="2">
</rect>
<line x1="12" y1="18" x2="12.01" y2="18">
</line>
</svg>
</span>
<span className="font-title text-title-md text-light-on-surface">
B Care Service
</span>
</Link>
<button id="mobile-menu-open" type="button" aria-label="Open navigation menu" aria-expanded="false" aria-controls="mobile-drawer" className="inline-flex items-center justify-center w-[44px] h-[44px] rounded-sm bg-light-surface text-light-on-surface border border-light-outline-variant">
<svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
<line x1="3" y1="6" x2="21" y2="6">
</line>
<line x1="3" y1="12" x2="21" y2="12">
</line>
<line x1="3" y1="18" x2="21" y2="18">
</line>
</svg>
</button>
</header>
<div id="mobile-drawer" className="fixed inset-0 z-50 hidden" role="dialog" aria-modal="true" aria-label="Mobile navigation">
<div id="mobile-drawer-backdrop" className="fixed inset-0 bg-light-on-surface/40">
</div>
<div className="fixed inset-y-0 right-0 w-full max-w-[300px] bg-light-surface border-l border-light-outline-variant p-md flex flex-col justify-between">
<div className="flex flex-col gap-md">
<div className="flex items-center justify-between pb-sm border-b border-light-outline-variant">
<span className="font-title text-title-md text-light-on-surface">
B Care Service
</span>
<button id="mobile-menu-close" type="button" aria-label="Close navigation menu" className="inline-flex items-center justify-center w-[40px] h-[40px] rounded-sm border border-light-outline-variant text-light-on-surface">
<svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
<line x1="18" y1="6" x2="6" y2="18">
</line>
<line x1="6" y1="6" x2="18" y2="18">
</line>
</svg>
</button>
</div>
<nav className="flex flex-col gap-xs" aria-label="Mobile">
<Link href="/repair-services" className="px-sm py-sm rounded-sm text-body-lg text-light-on-surface hover:bg-light-surface-container-low">
Repair Services
</Link>
<a href="#top" className="px-sm py-sm rounded-sm text-body-lg text-light-primary bg-light-surface-container-low font-label">
Doorstep Repair
</a>
<Link href="/spare-parts" className="px-sm py-sm rounded-sm text-body-lg text-light-on-surface hover:bg-light-surface-container-low">
Spare Parts
</Link>
<Link href="/about" className="px-sm py-sm rounded-sm text-body-lg text-light-on-surface hover:bg-light-surface-container-low">
Contact &amp; Hours
</Link>
</nav>
</div>
<a href="https://wa.me/918910400530" data-wa-type="general" className="inline-flex items-center justify-center min-h-[44px] rounded-sm bg-light-primary text-light-on-primary font-label text-label-lg">
Chat on WhatsApp
</a>
</div>
</div>
<main id="top" className="flex-1 bg-light-surface-container-low flex flex-col">
<section className="bg-light-surface border-b border-light-outline-variant p-md flex flex-col gap-md">
<nav aria-label="Breadcrumb" className="flex items-center gap-xs text-label-md text-light-on-surface-variant">
<Link href="/" className="font-label text-label-md">
Home
</Link>
<svg className="w-4 h-4 text-light-outline" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
<polyline points="9 18 15 12 9 6">
</polyline>
</svg>
<span className="font-label text-label-md text-light-on-surface" aria-current="page">
Doorstep Repair
</span>
</nav>
<h1 className="font-display text-display-lg-mobile text-light-on-surface text-balance">
Doorstep repair in Kolkata.
</h1>
<p className="font-body text-body-md text-light-on-surface-variant">
A technician brings the confirmed part to your home or workplace and completes the repair on-site. Message us on WhatsApp to confirm stock and an arrival window.
</p>
<div className="bg-light-surface-container-low border border-light-outline-variant rounded p-md flex flex-col gap-sm">
<h2 className="font-title text-title-md text-light-on-surface">
Check availability
</h2>
<label className="flex flex-col gap-xs">
<span className="font-label text-label-md text-light-on-surface">
Phone model
</span>
<input id="ds-model" type="text" placeholder="e.g. iPhone 14 Pro" className="w-full min-h-[44px] px-md py-sm rounded-sm bg-light-surface text-light-on-surface placeholder:text-light-outline border border-light-outline-variant text-body-md" />
</label>
<label className="flex flex-col gap-xs">
<span className="font-label text-label-md text-light-on-surface">
Service needed
</span>
<select id="ds-service" className="w-full min-h-[44px] px-md py-sm rounded-sm bg-light-surface text-light-on-surface border border-light-outline-variant text-body-md">
<option value="Screen Replacement">
Screen Replacement
</option>
<option value="Battery Replacement">
Battery Replacement
</option>
<option value="Charging Port Repair">
Charging Port Repair
</option>
<option value="Camera Module Replacement">
Camera Module Replacement
</option>
</select>
</label>
<label className="flex flex-col gap-xs">
<span className="font-label text-label-md text-light-on-surface">
Area / Postcode
</span>
<input id="ds-area" type="text" placeholder="e.g. Central Kolkata" className="w-full min-h-[44px] px-md py-sm rounded-sm bg-light-surface text-light-on-surface placeholder:text-light-outline border border-light-outline-variant text-body-md" />
</label>
<a id="ds-wa-btn" href="https://wa.me/918910400530" className="inline-flex items-center justify-center min-h-[44px] rounded-sm bg-light-primary text-light-on-primary font-label text-label-lg">
Send WhatsApp enquiry
</a>
</div>
</section>
<div className="px-md pt-md">
<Photo id="doorstep-repair" ratio="aspect-[3/2]" sizes="(max-width:767px) 100vw, 640px" />
</div>
<div className="p-md flex flex-col gap-md">
<section className="flex flex-col gap-sm">
<h2 className="font-headline text-headline-lg-mobile text-light-on-surface">
3-step process
</h2>
<div className="p-md rounded bg-light-surface border border-light-outline-variant flex flex-col gap-xs">
<span className="font-label text-label-md text-light-primary">
Step 1
</span>
<h3 className="font-title text-title-md text-light-on-surface">
Share model &amp; location
</h3>
<p className="font-body text-body-md text-light-on-surface-variant">
Message us on WhatsApp with your phone model, issue, and neighbourhood or postcode.
</p>
</div>
<div className="p-md rounded bg-light-surface border border-light-outline-variant flex flex-col gap-xs">
<span className="font-label text-label-md text-light-primary">
Step 2
</span>
<h3 className="font-title text-title-md text-light-on-surface">
Confirm total quote &amp; slot
</h3>
<p className="font-body text-body-md text-light-on-surface-variant">
We confirm part stock, total cost including any call-out fee, and a 2-hour arrival window.
</p>
</div>
<div className="p-md rounded bg-light-surface border border-light-outline-variant flex flex-col gap-xs">
<span className="font-label text-label-md text-light-primary">
Step 3
</span>
<h3 className="font-title text-title-md text-light-on-surface">
On-site repair &amp; test
</h3>
<p className="font-body text-body-md text-light-on-surface-variant">
Technician fits the part on-site and runs touch, charging, and audio checks with you.
</p>
</div>
</section>
<section className="flex flex-col gap-sm">
<div className="flex items-center justify-between gap-sm">
<h2 className="font-headline text-headline-lg-mobile text-light-on-surface">
Service areas
</h2>
</div>
<div className="p-md rounded bg-light-surface border border-light-outline-variant flex flex-col gap-xs">
<p className="font-title text-title-md text-light-on-surface">
Within 30 km of our shop
</p>
<p className="font-body text-body-md text-light-on-surface-variant">
Jagatdal Purani Bazaar, West Bengal. Message your area on WhatsApp to confirm.
</p>
</div>
</section>
<section className="bg-light-surface border border-light-outline-variant rounded p-md flex flex-col gap-sm">
<h2 className="font-title text-title-md text-light-on-surface">
Doorstep service limits
</h2>
<div className="flex flex-col gap-xs">
<h3 className="font-label text-label-lg text-light-on-surface">
Completed at your doorstep
</h3>
<ul className="flex flex-col gap-xs">
<li className="font-body text-body-md text-light-on-surface-variant">
1. Screen and display assembly replacements
</li>
<li className="font-body text-body-md text-light-on-surface-variant">
2. Standard battery replacements
</li>
<li className="font-body text-body-md text-light-on-surface-variant">
3. Modular charging port and camera swaps
</li>
</ul>
</div>
<div className="flex flex-col gap-xs pt-sm border-t border-light-surface-container">
<h3 className="font-label text-label-lg text-light-on-surface">
Requires in-shop workshop
</h3>
<ul className="flex flex-col gap-xs">
<li className="font-body text-body-md text-light-on-surface-variant">
1. Liquid damage ultrasonic cleaning
</li>
<li className="font-body text-body-md text-light-on-surface-variant">
2. Laser rear back glass removal
</li>
<li className="font-body text-body-md text-light-on-surface-variant">
3. Motherboard micro-soldering
</li>
</ul>
</div>
</section>
</div>
</main>
<div className="fixed bottom-0 inset-x-0 z-40 bg-light-surface border-t border-light-outline-variant px-md py-sm grid grid-cols-2 gap-sm">
<a href="tel:+918910400530" className="inline-flex items-center justify-center min-h-[44px] rounded-sm bg-light-surface text-light-primary border border-light-outline-variant font-label text-label-lg">
Call
</a>
<a href="https://wa.me/918910400530" data-wa-type="general" className="inline-flex items-center justify-center min-h-[44px] rounded-sm bg-light-primary text-light-on-primary font-label text-label-lg">
WhatsApp
</a>
</div>
    </>
  );
}
