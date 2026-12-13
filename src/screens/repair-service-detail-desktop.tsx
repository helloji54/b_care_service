import Photo from "@/components/Photo";
import { BUSINESS_CONFIG } from "@/config/business";
import Link from "next/link";

export default function RepairServiceDetailDesktop() {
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
<Link href="/repair-services" aria-current="page" className="font-label text-label-lg text-light-primary border-b-2 border-light-primary py-xs">
Repair Services
</Link>
<Link href="/#doorstep" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change ease-state-change">
Doorstep Repair
</Link>
<Link href="/spare-parts" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change ease-state-change">
Spare Parts
</Link>
<Link href="/#faq" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change ease-state-change">
FAQ
</Link>
<Link href="/#location" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change ease-state-change">
Contact
</Link>
</nav>
<div className="flex items-center gap-sm">
<a href="tel:+918910400530" className="hidden sm:inline-flex items-center justify-center gap-sm px-md py-sm min-h-[44px] rounded-sm bg-light-surface text-light-primary border border-light-outline-variant hover:bg-light-surface-container-low hover:border-light-outline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change">
<svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z">
</path>
</svg>
<span className="font-label text-label-lg">
Call shop
</span>
</a>
<a href="https://wa.me/918910400530" data-wa-type="general" className="hidden sm:inline-flex items-center justify-center gap-sm px-md py-sm min-h-[44px] rounded-sm bg-light-primary text-light-on-primary border border-light-primary hover:bg-light-secondary hover:border-light-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change">
<svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z">
</path>
</svg>
<span className="font-label text-label-lg">
WhatsApp
</span>
</a>
<button id="mobile-menu-open" type="button" aria-label="Open navigation menu" aria-expanded="false" aria-controls="mobile-drawer" className="lg:hidden inline-flex items-center justify-center w-[44px] h-[44px] rounded-sm bg-light-surface text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change">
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
<div id="mobile-drawer" className="fixed inset-0 z-50 hidden" role="dialog" aria-modal="true" aria-label="Mobile navigation">
<div id="mobile-drawer-backdrop" className="fixed inset-0 bg-light-on-surface/40">
</div>
<div className="fixed inset-y-0 right-0 w-full max-w-[320px] bg-light-surface border-l border-light-outline-variant p-lg flex flex-col justify-between">
<div className="flex flex-col gap-lg">
<div className="flex items-center justify-between pb-md border-b border-light-outline-variant">
<span className="font-title text-title-md text-light-on-surface">
B Care Service
</span>
<button id="mobile-menu-close" type="button" aria-label="Close navigation menu" className="inline-flex items-center justify-center w-[40px] h-[40px] rounded-sm border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low">
<svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
<line x1="18" y1="6" x2="6" y2="18">
</line>
<line x1="6" y1="6" x2="18" y2="18">
</line>
</svg>
</button>
</div>
<nav className="flex flex-col gap-sm" aria-label="Mobile">
<Link href="/repair-services" className="px-sm py-sm rounded-sm text-body-lg text-light-primary bg-light-surface-container-low font-label">
Repair Services
</Link>
<Link href="/#doorstep" className="px-sm py-sm rounded-sm text-body-lg text-light-on-surface hover:bg-light-surface-container-low">
Doorstep Repair
</Link>
<Link href="/spare-parts" className="px-sm py-sm rounded-sm text-body-lg text-light-on-surface hover:bg-light-surface-container-low">
Spare Parts
</Link>
<Link href="/#faq" className="px-sm py-sm rounded-sm text-body-lg text-light-on-surface hover:bg-light-surface-container-low">
FAQ
</Link>
<Link href="/#location" className="px-sm py-sm rounded-sm text-body-lg text-light-on-surface hover:bg-light-surface-container-low">
Contact &amp; Address
</Link>
</nav>
</div>
<div className="flex flex-col gap-sm pt-md border-t border-light-outline-variant">
<a href="https://wa.me/918910400530" data-wa-type="general" className="inline-flex items-center justify-center gap-sm px-md py-sm min-h-[44px] rounded-sm bg-light-primary text-light-on-primary font-label text-label-lg">
Chat on WhatsApp
</a>
<a href="tel:+918910400530" className="inline-flex items-center justify-center gap-sm px-md py-sm min-h-[44px] rounded-sm bg-light-surface text-light-primary border border-light-outline-variant font-label text-label-lg">
Call 8910400530
</a>
</div>
</div>
</div>
<main id="top" className="flex-1 bg-light-surface-container-low">
<section className="bg-light-surface border-b border-light-outline-variant py-lg">
<div className="max-w-[1200px] mx-auto px-md md:px-lg flex flex-col gap-md">
<nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-xs text-label-md text-light-on-surface-variant">
<Link href="/" className="font-label text-label-md hover:text-light-primary">
Home
</Link>
<svg className="w-4 h-4 text-light-outline" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
<polyline points="9 18 15 12 9 6">
</polyline>
</svg>
<Link href="/repair-services" className="font-label text-label-md hover:text-light-primary">
Repair Services
</Link>
<svg className="w-4 h-4 text-light-outline" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
<polyline points="9 18 15 12 9 6">
</polyline>
</svg>
<span className="font-label text-label-md text-light-on-surface" aria-current="page">
Screen &amp; Glass Replacement
</span>
</nav>
<div className="flex flex-col gap-xs max-w-prose">
<div className="flex flex-wrap items-center gap-xs">
<span className="px-sm py-xs rounded-xs bg-light-surface-container text-light-on-secondary-container font-label text-label-md">
In-shop &amp; Doorstep
</span>
<span className="px-sm py-xs rounded-xs bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant font-label text-label-md tabular-nums">
Typical time: 45-60 min
</span>
</div>
<h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface">
Screen &amp; Glass Replacement
</h1>
<p className="font-body text-body-lg text-light-on-surface-variant">
Full display assembly replacement for cracked glass, unresponsive touch, dead pixels, or black screens across Apple, Samsung, Google Pixel, and OnePlus devices.
</p>
</div>
</div>
</section>
<section className="py-xl">
<div className="max-w-[1200px] mx-auto px-md md:px-lg grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
<div className="lg:col-span-8 flex flex-col gap-xl">
<Photo id="screen-repair" ratio="aspect-[16/9]" sizes="(min-width:1024px) 780px, 100vw" />
<section className="bg-light-surface border border-light-outline-variant rounded p-lg flex flex-col gap-md">
<h2 className="font-title text-title-lg text-light-on-surface">
Symptoms this service fixes
</h2>
<ul className="grid grid-cols-1 sm:grid-cols-2 gap-sm">
<li className="flex items-start gap-sm">
<svg className="w-4 h-4 text-light-primary mt-xs shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
<polyline points="20 6 9 17 4 12">
</polyline>
</svg>
<span className="font-body text-body-md text-light-on-surface">
Shattered or chipped front glass
</span>
</li>
<li className="flex items-start gap-sm">
<svg className="w-4 h-4 text-light-primary mt-xs shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
<polyline points="20 6 9 17 4 12">
</polyline>
</svg>
<span className="font-body text-body-md text-light-on-surface">
Unresponsive or ghost touch input
</span>
</li>
<li className="flex items-start gap-sm">
<svg className="w-4 h-4 text-light-primary mt-xs shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
<polyline points="20 6 9 17 4 12">
</polyline>
</svg>
<span className="font-body text-body-md text-light-on-surface">
Black screen while phone still rings
</span>
</li>
<li className="flex items-start gap-sm">
<svg className="w-4 h-4 text-light-primary mt-xs shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
<polyline points="20 6 9 17 4 12">
</polyline>
</svg>
<span className="font-body text-body-md text-light-on-surface">
Green, pink, or white vertical OLED lines
</span>
</li>
</ul>
</section>
<section className="bg-light-surface border border-light-outline-variant rounded p-lg flex flex-col gap-md">
<h2 className="font-title text-title-lg text-light-on-surface">
Scope of repair
</h2>
<div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
<div className="flex flex-col gap-sm">
<h3 className="font-title text-title-md text-light-on-surface">
Included
</h3>
<ul className="flex flex-col gap-xs">
<li className="font-body text-body-md text-light-on-surface-variant">
1. New display assembly (Service Pack or OEM Grade)
</li>
<li className="font-body text-body-md text-light-on-surface-variant">
2. Proximity sensor and earpiece flex transfer
</li>
<li className="font-body text-body-md text-light-on-surface-variant">
3. Fresh frame adhesive seal installation
</li>
<li className="font-body text-body-md text-light-on-surface-variant">
4. Post-repair touch, brightness, and Face ID/fingerprint check
</li>
</ul>
</div>
<div className="flex flex-col gap-sm">
<h3 className="font-title text-title-md text-light-on-surface">
Not included
</h3>
<ul className="flex flex-col gap-xs">
<li className="font-body text-body-md text-light-on-surface-variant">
1. Severely bent mid-frame straightening (quoted separately)
</li>
<li className="font-body text-body-md text-light-on-surface-variant">
2. Liquid corrosion cleaning or board micro-soldering
</li>
<li className="font-body text-body-md text-light-on-surface-variant">
3. Rear back glass replacement
</li>
</ul>
</div>
</div>
</section>
<section className="bg-light-surface border border-light-outline-variant rounded p-lg flex flex-col gap-md">
<h2 className="font-title text-title-lg text-light-on-surface">
In-shop vs Doorstep
</h2>
<div className="grid grid-cols-1 md:grid-cols-2 gap-md">
<div className="p-md rounded-sm bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-xs">
<h3 className="font-title text-title-md text-light-on-surface">
In-shop workshop
</h3>
<p className="font-body text-body-md text-light-on-surface-variant">
Walk in at Jagatdal Purani Bazaar. Best if the frame is dented or if you want us to check for hidden internal damage.
</p>
</div>
<div className="p-md rounded-sm bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-xs">
<h3 className="font-title text-title-md text-light-on-surface">
Doorstep visit
</h3>
<p className="font-body text-body-md text-light-on-surface-variant">
Available within 30 km of our shop in Kolkata. Technician arrives with the pre-confirmed screen part and completes the swap at your table or van.
</p>
</div>
</div>
</section>
<section className="bg-light-surface border border-light-outline-variant rounded p-lg flex flex-col gap-md">
<h2 className="font-title text-title-lg text-light-on-surface">
Repair process
</h2>
<div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
<div className="p-md rounded-sm border border-light-outline-variant flex flex-col gap-xs">
<span className="font-label text-label-md text-light-primary">
Step 1
</span>
<p className="font-title text-title-md text-light-on-surface">
Confirm model &amp; part grade
</p>
<p className="font-body text-body-md text-light-on-surface-variant">
Message your device model on WhatsApp to confirm part stock and total price.
</p>
</div>
<div className="p-md rounded-sm border border-light-outline-variant flex flex-col gap-xs">
<span className="font-label text-label-md text-light-primary">
Step 2
</span>
<p className="font-title text-title-md text-light-on-surface">
Pre-repair intake check
</p>
<p className="font-body text-body-md text-light-on-surface-variant">
Technician inspects frame alignment, cameras, and buttons before opening.
</p>
</div>
<div className="p-md rounded-sm border border-light-outline-variant flex flex-col gap-xs">
<span className="font-label text-label-md text-light-primary">
Step 3
</span>
<p className="font-title text-title-md text-light-on-surface">
Display swap &amp; reseal
</p>
<p className="font-body text-body-md text-light-on-surface-variant">
Damaged display is removed, sensors are transferred, and new adhesive is pressed.
</p>
</div>
<div className="p-md rounded-sm border border-light-outline-variant flex flex-col gap-xs">
<span className="font-label text-label-md text-light-primary">
Step 4
</span>
<p className="font-title text-title-md text-light-on-surface">
Multi-point handover test
</p>
<p className="font-body text-body-md text-light-on-surface-variant">
You test touch response, brightness, and biometrics before paying.
</p>
</div>
</div>
</section>
<section className="flex flex-col gap-sm">
<h2 className="font-title text-title-lg text-light-on-surface">
Service FAQ
</h2>
<details className="group rounded bg-light-surface border border-light-outline-variant p-md" open>
<summary className="flex items-center justify-between gap-md cursor-pointer list-none font-title text-title-md text-light-on-surface">
<span>
Will Face ID or fingerprint unlock still work after screen replacement?
</span>
<svg className="w-5 h-5 text-light-on-surface-variant shrink-0 transition-transform duration-state-change group-open:rotate-180" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
<polyline points="6 9 12 15 18 9">
</polyline>
</svg>
</summary>
<p className="mt-sm pt-sm border-t border-light-surface-container font-body text-body-md text-light-on-surface-variant">
Yes, provided the original front sensor flex or under-display reader was not damaged in the drop. We transfer the paired sensor carefully and test it at handover.
</p>
</details>
<details className="group rounded bg-light-surface border border-light-outline-variant p-md">
<summary className="flex items-center justify-between gap-md cursor-pointer list-none font-title text-title-md text-light-on-surface">
<span>
Is water resistance preserved?
</span>
<svg className="w-5 h-5 text-light-on-surface-variant shrink-0 transition-transform duration-state-change group-open:rotate-180" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
<polyline points="6 9 12 15 18 9">
</polyline>
</svg>
</summary>
<p className="mt-sm pt-sm border-t border-light-surface-container font-body text-body-md text-light-on-surface-variant">
We apply a fresh perimeter adhesive gasket on every screen repair, though factory IP68 certification cannot be guaranteed once a device has been opened.
</p>
</details>
</section>
</div>
<aside className="lg:col-span-4 lg:sticky lg:top-[96px] bg-light-surface border border-light-outline-variant rounded p-lg flex flex-col gap-md">
<div className="flex flex-col gap-xs pb-sm border-b border-light-surface-container">
<h2 className="font-title text-title-lg text-light-on-surface">
Get a quote for your phone
</h2>
<p className="font-body text-body-md text-light-on-surface-variant">
Enter your device model to prefill your WhatsApp message.
</p>
</div>
<label className="flex flex-col gap-xs">
<span className="font-label text-label-md text-light-on-surface">
Phone model
</span>
<input id="service-device-input" type="text" placeholder="e.g. iPhone 14 Pro or Galaxy S23" className="w-full min-h-[44px] px-md py-sm rounded-sm bg-light-surface text-light-on-surface placeholder:text-light-outline border border-light-outline-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none text-body-md" />
</label>
<label className="flex flex-col gap-xs">
<span className="font-label text-label-md text-light-on-surface">
Preferred option
</span>
<select id="service-mode-select" className="w-full min-h-[44px] px-md py-sm rounded-sm bg-light-surface text-light-on-surface border border-light-outline-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none text-body-md">
<option value="In-shop repair">
In-shop repair
</option>
<option value="Doorstep repair">
Doorstep repair
</option>
</select>
</label>
<div className="flex flex-col gap-sm pt-xs">
<a id="service-wa-cta" href="https://wa.me/918910400530" className="inline-flex items-center justify-center gap-sm px-md py-sm min-h-[44px] rounded-sm bg-light-primary text-light-on-primary border border-light-primary hover:bg-light-secondary font-label text-label-lg transition-colors duration-state-change ease-state-change">
<svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z">
</path>
</svg>
<span>
Chat on WhatsApp
</span>
</a>
<a href="tel:+918910400530" className="inline-flex items-center justify-center gap-sm px-md py-sm min-h-[44px] rounded-sm bg-light-surface text-light-primary border border-light-outline-variant hover:bg-light-surface-container-low font-label text-label-lg transition-colors duration-state-change ease-state-change">
<span>
Call 8910400530
</span>
</a>
</div>
</aside>
</div>
</section>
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
Screen Replacement
</Link>
<Link href="/repair-services" className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary">
Battery Replacement
</Link>
<Link href="/#doorstep" className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary">
Doorstep Repair
</Link>
</div>
<div className="flex flex-col gap-sm">
<p className="font-label text-label-lg text-light-on-surface">
Spare Parts
</p>
<Link href="/spare-parts" className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary">
Apple iPhone Parts
</Link>
<Link href="/spare-parts" className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary">
Samsung Galaxy Parts
</Link>
<Link href="/spare-parts" className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary">
Google Pixel Parts
</Link>
</div>
<div className="flex flex-col gap-sm">
<p className="font-label text-label-lg text-light-on-surface">
Information
</p>
<Link href="/#location" className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary">
Contact &amp; Hours
</Link>
<Link href="/#faq" className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary">
Privacy Policy
</Link>
<Link href="/#faq" className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary">
Terms &amp; Cookie Settings
</Link>
</div>
</div>
</footer>
<div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-light-surface border-t border-light-outline-variant px-md py-sm grid grid-cols-2 gap-sm">
<a href="tel:+918910400530" className="inline-flex items-center justify-center gap-sm min-h-[44px] rounded-sm bg-light-surface text-light-primary border border-light-outline-variant font-label text-label-lg">
Call
</a>
<a href="https://wa.me/918910400530" data-wa-type="general" className="inline-flex items-center justify-center gap-sm min-h-[44px] rounded-sm bg-light-primary text-light-on-primary font-label text-label-lg">
WhatsApp
</a>
</div>
    </>
  );
}
