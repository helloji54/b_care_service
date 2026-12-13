import ShopPhoto from "@/components/ShopPhoto";
import ShopMap from "@/components/ShopMap";
import Photo from "@/components/Photo";
import { BUSINESS_CONFIG } from "@/config/business";
import Link from "next/link";

export default function AboutDesktop() {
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
<Link href="/repair-services" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change ease-state-change">
Repair Services
</Link>
<Link href="/doorstep-repair" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change ease-state-change">
Doorstep Repair
</Link>
<Link href="/spare-parts" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change ease-state-change">
Spare Parts
</Link>
<Link href="/#faq" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change ease-state-change">
FAQ
</Link>
<a href="#top" aria-current="page" className="font-label text-label-lg text-light-primary border-b-2 border-light-primary py-xs">
Contact
</a>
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
<Link href="/repair-services" className="px-sm py-sm rounded-sm text-body-lg text-light-on-surface hover:bg-light-surface-container-low">
Repair Services
</Link>
<Link href="/doorstep-repair" className="px-sm py-sm rounded-sm text-body-lg text-light-on-surface hover:bg-light-surface-container-low">
Doorstep Repair
</Link>
<Link href="/spare-parts" className="px-sm py-sm rounded-sm text-body-lg text-light-on-surface hover:bg-light-surface-container-low">
Spare Parts
</Link>
<Link href="/#faq" className="px-sm py-sm rounded-sm text-body-lg text-light-on-surface hover:bg-light-surface-container-low">
FAQ
</Link>
<a href="#top" className="px-sm py-sm rounded-sm text-body-lg text-light-primary bg-light-surface-container-low font-label">
Contact &amp; About
</a>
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
<section className="bg-light-surface border-b border-light-outline-variant py-xl">
<div className="max-w-[1200px] mx-auto px-md md:px-lg flex flex-col gap-md">
<nav aria-label="Breadcrumb" className="flex items-center gap-xs text-label-md text-light-on-surface-variant">
<Link href="/" className="font-label text-label-md hover:text-light-primary">
Home
</Link>
<svg className="w-4 h-4 text-light-outline" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
<polyline points="9 18 15 12 9 6">
</polyline>
</svg>
<span className="font-label text-label-md text-light-on-surface" aria-current="page">
About &amp; Contact
</span>
</nav>
<div className="max-w-prose flex flex-col gap-xs">
<h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface">
About B Care Service
</h1>
<p className="font-body text-body-lg text-light-on-surface-variant">
A local phone repair workshop and spare parts counter serving Kolkata.
</p>
</div>
</div>
</section>
<section className="py-xl border-b border-light-outline-variant">
<div className="max-w-[1200px] mx-auto px-md md:px-lg">
<Photo id="workshop" ratio="aspect-[21/9]" sizes="(min-width:1200px) 1100px, 100vw" />
</div>
</section>
<section className="py-2xl border-b border-light-outline-variant">
<div className="max-w-[1200px] mx-auto px-md md:px-lg grid grid-cols-1 lg:grid-cols-12 gap-xl">
<div className="lg:col-span-7 bg-light-surface border border-light-outline-variant rounded p-lg flex flex-col gap-md">
<h2 className="font-title text-title-lg text-light-on-surface">
How we work
</h2>
<p className="font-body text-body-md text-light-on-surface-variant">
B Care Service operates a physical repair counter in Kolkata alongside scheduled doorstep technician visits. Every spare part in our catalogue lists its quality grade (Service Pack, OEM Grade, or Original Pull) and exact compatible model numbers so you know what is going into your device.
</p>
<p className="font-body text-body-md text-light-on-surface-variant">
We quote parts and fitting upfront on WhatsApp or by phone before opening your device. Hardware repairs do not require wiping your personal data.
</p>
</div>
<div className="lg:col-span-5 flex flex-col gap-md">
<div className="bg-light-surface border border-light-outline-variant rounded p-lg flex flex-col gap-xs">
<h3 className="font-title text-title-md text-light-on-surface">
Transparent part grades
</h3>
<p className="font-body text-body-md text-light-on-surface-variant">
We label Service Pack, OEM Grade, and Original Pull parts clearly instead of using vague &quot;original&quot; claims.
</p>
</div>
<div className="bg-light-surface border border-light-outline-variant rounded p-lg flex flex-col gap-xs">
<h3 className="font-title text-title-md text-light-on-surface">
Direct technician contact
</h3>
<p className="font-body text-body-md text-light-on-surface-variant">
Enquiries go directly to our shop WhatsApp or phone line without automated ticket queues.
</p>
</div>
</div>
</div>
</section>
<section className="py-2xl">
<div className="max-w-[1200px] mx-auto px-md md:px-lg grid grid-cols-1 lg:grid-cols-12 gap-xl items-stretch">
<div className="lg:col-span-5 bg-light-surface border border-light-outline-variant rounded p-lg flex flex-col justify-between gap-lg">
<div className="flex flex-col gap-md">
<h2 className="font-headline text-headline-lg-mobile text-light-on-surface">
Contact &amp; Workshop
</h2>
<dl className="flex flex-col gap-md">
<div>
<dt className="font-label text-label-md text-light-on-surface-variant">
Shop address
</dt>
<dd className="font-body text-body-md text-light-on-surface">
B Care Service, Pancheshwar Nath Shiv Mandir, East, Ghosh Para Rd, Singur, West Bengal 743125 (Jagatdal Purani Bazaar)
</dd>
</div>
<div>
<dt className="font-label text-label-md text-light-on-surface-variant">
Phone &amp; WhatsApp
</dt>
<dd className="font-body text-body-md text-light-on-surface tabular-nums">
8910400530
</dd>
</div>
<div>
<dt className="font-label text-label-md text-light-on-surface-variant">
Email
</dt>
<dd className="font-body text-body-md text-light-on-surface">
jafaraliansari54@gmail.com
</dd>
</div>
<div>
<dt className="font-label text-label-md text-light-on-surface-variant">
Opening hours
</dt>
<dd className="font-body text-body-md text-light-on-surface tabular-nums">
{BUSINESS_CONFIG.hours}
</dd>
</div>
</dl>
</div>
<div className="flex flex-wrap gap-sm">
<a href="https://wa.me/918910400530" data-wa-type="general" className="inline-flex items-center justify-center px-md py-sm min-h-[44px] rounded-sm bg-light-primary text-light-on-primary hover:bg-light-secondary font-label text-label-lg">
Message on WhatsApp
</a>
<a href="tel:+918910400530" className="inline-flex items-center justify-center px-md py-sm min-h-[44px] rounded-sm bg-light-surface text-light-primary border border-light-outline-variant hover:bg-light-surface-container-low font-label text-label-lg">
Call shop
</a>
</div>
</div>
<ShopMap className="lg:col-span-7" heightClass="h-[320px] lg:h-full lg:min-h-[320px]" />
</div>
</section>
<ShopPhoto />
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
<Link href="/repair-services/screen-glass-replacement" className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary">
Screen Replacement
</Link>
<Link href="/repair-services" className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary">
Battery Replacement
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
<a href="#top" className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary">
Contact &amp; Hours
</a>
<Link href="/legal" className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary">
Privacy Policy
</Link>
<Link href="/legal" className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary">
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
