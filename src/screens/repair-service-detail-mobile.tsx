import Photo from "@/components/Photo";
import Link from "next/link";

export default function RepairServiceDetailMobile() {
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
<Link href="/repair-services" className="px-sm py-sm rounded-sm text-body-lg text-light-primary bg-light-surface-container-low font-label">
Repair Services
</Link>
<Link href="/doorstep-repair" className="px-sm py-sm rounded-sm text-body-lg text-light-on-surface hover:bg-light-surface-container-low">
Doorstep Repair
</Link>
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
<section className="bg-light-surface border-b border-light-outline-variant p-md flex flex-col gap-sm">
<nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-xs text-label-md text-light-on-surface-variant">
<Link href="/" className="font-label text-label-md">
Home
</Link>
<svg className="w-4 h-4 text-light-outline" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
<polyline points="9 18 15 12 9 6">
</polyline>
</svg>
<Link href="/repair-services" className="font-label text-label-md">
Services
</Link>
<svg className="w-4 h-4 text-light-outline" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
<polyline points="9 18 15 12 9 6">
</polyline>
</svg>
<span className="font-label text-label-md text-light-on-surface" aria-current="page">
Screen Repair
</span>
</nav>
<div className="flex flex-wrap items-center gap-xs pt-xs">
<span className="px-sm py-xs rounded-xs bg-light-surface-container text-light-on-secondary-container font-label text-label-sm">
In-shop &amp; Doorstep
</span>
<span className="px-sm py-xs rounded-xs bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant font-label text-label-sm tabular-nums">
45-60 min
</span>
</div>
<h1 className="font-display text-display-lg-mobile text-light-on-surface text-balance">
Screen &amp; Glass Replacement
</h1>
<p className="font-body text-body-md text-light-on-surface-variant">
Full display assembly replacement for cracked glass, dead touch, or black screens across Apple, Samsung, and Google Pixel.
</p>
</section>
<div className="p-md flex flex-col gap-md">
<Photo id="screen-repair" ratio="aspect-[3/2]" sizes="(max-width:767px) 100vw, 640px" />
<section className="bg-light-surface border border-light-outline-variant rounded p-md flex flex-col gap-sm">
<h2 className="font-title text-title-md text-light-on-surface">
Get a quote for your phone
</h2>
<p className="font-body text-body-md text-light-on-surface-variant">
Enter your device model to prefill WhatsApp.
</p>
<label className="flex flex-col gap-xs">
<span className="font-label text-label-md text-light-on-surface">
Phone model
</span>
<input id="service-device-input" type="text" placeholder="e.g. iPhone 14 Pro or Galaxy S23" className="w-full min-h-[44px] px-md py-sm rounded-sm bg-light-surface text-light-on-surface placeholder:text-light-outline border border-light-outline-variant text-body-md" />
</label>
<label className="flex flex-col gap-xs">
<span className="font-label text-label-md text-light-on-surface">
Preferred option
</span>
<select id="service-mode-select" className="w-full min-h-[44px] px-md py-sm rounded-sm bg-light-surface text-light-on-surface border border-light-outline-variant text-body-md">
<option value="In-shop repair">
In-shop repair
</option>
<option value="Doorstep repair">
Doorstep repair
</option>
</select>
</label>
<a id="service-wa-cta" href="https://wa.me/918910400530" className="inline-flex items-center justify-center min-h-[44px] rounded-sm bg-light-primary text-light-on-primary font-label text-label-lg">
Chat on WhatsApp
</a>
<a href="tel:+918910400530" className="inline-flex items-center justify-center min-h-[44px] rounded-sm bg-light-surface text-light-primary border border-light-outline-variant font-label text-label-lg">
Call 8910400530
</a>
</section>
<section className="bg-light-surface border border-light-outline-variant rounded p-md flex flex-col gap-sm">
<h2 className="font-title text-title-md text-light-on-surface">
Symptoms fixed
</h2>
<ul className="flex flex-col gap-xs">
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
Green or pink vertical OLED lines
</span>
</li>
</ul>
</section>
<section className="bg-light-surface border border-light-outline-variant rounded p-md flex flex-col gap-md">
<h2 className="font-title text-title-md text-light-on-surface">
Scope of repair
</h2>
<div className="flex flex-col gap-xs">
<h3 className="font-label text-label-lg text-light-on-surface">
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
</ul>
</div>
<div className="flex flex-col gap-xs pt-sm border-t border-light-surface-container">
<h3 className="font-label text-label-lg text-light-on-surface">
Not included
</h3>
<ul className="flex flex-col gap-xs">
<li className="font-body text-body-md text-light-on-surface-variant">
1. Severely bent mid-frame straightening
</li>
<li className="font-body text-body-md text-light-on-surface-variant">
2. Liquid corrosion cleaning or micro-soldering
</li>
</ul>
</div>
</section>
<section className="bg-light-surface border border-light-outline-variant rounded p-md flex flex-col gap-sm">
<h2 className="font-title text-title-md text-light-on-surface">
Repair process
</h2>
<div className="flex flex-col gap-sm">
<div className="p-sm rounded-sm bg-light-surface-container-low border border-light-outline-variant">
<span className="font-label text-label-sm text-light-primary">
Step 1
</span>
<p className="font-label text-label-lg text-light-on-surface">
Confirm model &amp; part grade
</p>
</div>
<div className="p-sm rounded-sm bg-light-surface-container-low border border-light-outline-variant">
<span className="font-label text-label-sm text-light-primary">
Step 2
</span>
<p className="font-label text-label-lg text-light-on-surface">
Pre-repair intake check
</p>
</div>
<div className="p-sm rounded-sm bg-light-surface-container-low border border-light-outline-variant">
<span className="font-label text-label-sm text-light-primary">
Step 3
</span>
<p className="font-label text-label-lg text-light-on-surface">
Display swap &amp; reseal
</p>
</div>
<div className="p-sm rounded-sm bg-light-surface-container-low border border-light-outline-variant">
<span className="font-label text-label-sm text-light-primary">
Step 4
</span>
<p className="font-label text-label-lg text-light-on-surface">
Multi-point handover test
</p>
</div>
</div>
</section>
<section className="flex flex-col gap-sm">
<h2 className="font-title text-title-md text-light-on-surface">
Service FAQ
</h2>
<details className="group rounded bg-light-surface border border-light-outline-variant p-md" open>
<summary className="flex items-center justify-between gap-sm cursor-pointer list-none font-label text-label-lg text-light-on-surface">
<span>
Will Face ID or fingerprint still work?
</span>
<svg className="w-4 h-4 text-light-on-surface-variant shrink-0 transition-transform group-open:rotate-180" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
<polyline points="6 9 12 15 18 9">
</polyline>
</svg>
</summary>
<p className="mt-sm pt-sm border-t border-light-surface-container font-body text-body-md text-light-on-surface-variant">
Yes, provided the original front sensor flex or under-display reader was not damaged in the drop.
</p>
</details>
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
