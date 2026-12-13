import type { SparePart } from "@/data/parts";
import { BUSINESS_CONFIG } from "@/config/business";
import { initialDesktopCards, initialCountText } from "@/lib/part-cards";
import Link from "next/link";

export default function SparePartsDesktop({ parts }: { parts: SparePart[] }) {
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
<Link href="/#services" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change ease-state-change">
Repair Services
</Link>
<Link href="/#doorstep" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change ease-state-change">
Doorstep Repair
</Link>
<a href="#top" aria-current="page" className="font-label text-label-lg text-light-primary border-b-2 border-light-primary py-xs">
Spare Parts
</a>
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
<Link href="/#services" className="px-sm py-sm rounded-sm text-body-lg text-light-on-surface hover:bg-light-surface-container-low">
Repair Services
</Link>
<Link href="/#doorstep" className="px-sm py-sm rounded-sm text-body-lg text-light-on-surface hover:bg-light-surface-container-low">
Doorstep Repair
</Link>
<a href="#top" className="px-sm py-sm rounded-sm text-body-lg text-light-primary bg-light-surface-container-low font-label">
Spare Parts
</a>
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
<nav aria-label="Breadcrumb" className="flex items-center gap-xs text-label-md text-light-on-surface-variant">
<Link href="/" className="font-label text-label-md hover:text-light-primary">
Home
</Link>
<svg className="w-4 h-4 text-light-outline" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
<polyline points="9 18 15 12 9 6">
</polyline>
</svg>
<span className="font-label text-label-md text-light-on-surface" aria-current="page">
Spare Parts
</span>
</nav>
<div className="flex flex-col md:flex-row md:items-end justify-between gap-md">
<div className="flex flex-col gap-xs">
<div className="flex items-center gap-sm">
<h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
Spare Parts Catalogue
</h1>
</div>
<p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
Filter by brand, device model, category, quality grade, and stock availability. Prices exclude optional fitting labor.
</p>
</div>
<div className="w-full md:w-[340px]">
<label className="flex flex-col gap-xs">
<span className="sr-only">
Search parts by name, model code, or SKU
</span>
<div className="relative flex items-center">
<svg className="w-4 h-4 text-light-outline absolute left-md pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
<circle cx="11" cy="11" r="8">
</circle>
<line x1="21" y1="21" x2="16.65" y2="16.65">
</line>
</svg>
<input id="search-input" type="search" placeholder="Search model, A-number, or SKU..." className="w-full min-h-[44px] pl-xl pr-md py-sm rounded-sm bg-light-surface text-light-on-surface placeholder:text-light-outline border border-light-outline-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none text-body-md" />
</div>
</label>
</div>
</div>
</div>
</section>
<section className="py-xl">
<div className="max-w-[1200px] mx-auto px-md md:px-lg grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
<aside className="lg:col-span-3 bg-light-surface border border-light-outline-variant rounded p-lg flex flex-col gap-lg">
<div className="flex items-center justify-between pb-sm border-b border-light-surface-container">
<h2 className="font-title text-title-md text-light-on-surface">
Filters
</h2>
<button id="clear-filters-btn" type="button" className="inline-flex items-center justify-center px-sm py-xs rounded-sm bg-transparent text-light-primary hover:bg-light-surface-container-low font-label text-label-md transition-colors duration-state-change ease-state-change">
<span>
Reset all
</span>
</button>
</div>
<label className="flex flex-col gap-xs">
<span className="font-label text-label-md text-light-on-surface">
Brand
</span>
<select id="filter-brand" className="w-full min-h-[44px] px-md py-sm rounded-sm bg-light-surface text-light-on-surface border border-light-outline-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none text-body-md">
<option value="all">
All brands
</option>
<option value="Apple">
Apple
</option>
<option value="Samsung">
Samsung
</option>
<option value="Google Pixel">
Google Pixel
</option>
<option value="OnePlus">
OnePlus
</option>
</select>
</label>
<label className="flex flex-col gap-xs">
<span className="font-label text-label-md text-light-on-surface">
Device model
</span>
<select id="filter-model" className="w-full min-h-[44px] px-md py-sm rounded-sm bg-light-surface text-light-on-surface border border-light-outline-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none text-body-md">
<option value="all">
All models
</option>
<option value="iPhone 14 Pro">
iPhone 14 Pro
</option>
<option value="iPhone 13">
iPhone 13
</option>
<option value="iPhone 12">
iPhone 12
</option>
<option value="Galaxy S23 Ultra">
Galaxy S23 Ultra
</option>
<option value="Galaxy A54">
Galaxy A54
</option>
<option value="Pixel 7 Pro">
Pixel 7 Pro
</option>
<option value="OnePlus 11">
OnePlus 11
</option>
</select>
</label>
<label className="flex flex-col gap-xs">
<span className="font-label text-label-md text-light-on-surface">
Part category
</span>
<select id="filter-category" className="w-full min-h-[44px] px-md py-sm rounded-sm bg-light-surface text-light-on-surface border border-light-outline-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none text-body-md">
<option value="all">
All categories
</option>
<option value="Displays">
Displays
</option>
<option value="Batteries">
Batteries
</option>
<option value="Charging Ports">
Charging Ports
</option>
<option value="Cameras">
Cameras
</option>
</select>
</label>
<label className="flex flex-col gap-xs">
<span className="font-label text-label-md text-light-on-surface">
Quality grade
</span>
<select id="filter-quality" className="w-full min-h-[44px] px-md py-sm rounded-sm bg-light-surface text-light-on-surface border border-light-outline-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none text-body-md">
<option value="all">
All grades
</option>
<option value="Service Pack">
Service Pack
</option>
<option value="OEM Grade">
OEM Grade
</option>
<option value="Original Pull">
Original Pull
</option>
</select>
</label>
<label className="flex flex-col gap-xs">
<span className="font-label text-label-md text-light-on-surface">
Stock status
</span>
<select id="filter-stock" className="w-full min-h-[44px] px-md py-sm rounded-sm bg-light-surface text-light-on-surface border border-light-outline-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none text-body-md">
<option value="all">
All availability
</option>
<option value="In stock">
In stock
</option>
<option value="Low stock">
Low stock
</option>
<option value="Out of stock">
Out of stock
</option>
</select>
</label>
<label className="flex flex-col gap-xs">
<span className="font-label text-label-md text-light-on-surface">
Price range
</span>
<select id="filter-price" className="w-full min-h-[44px] px-md py-sm rounded-sm bg-light-surface text-light-on-surface border border-light-outline-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none text-body-md">
<option value="all">
Any price
</option>
<option value="under-40">
Under ₹3,400
</option>
<option value="40-100">
₹3,400 to ₹8,500
</option>
<option value="over-100">
₹8,500 and above
</option>
</select>
</label>
</aside>
<div className="lg:col-span-9 flex flex-col gap-lg">
<div id="brand-browse" style={{ minHeight: 124 }} />
<div className="bg-light-surface border border-light-outline-variant rounded px-md py-sm flex flex-wrap items-center justify-between gap-md">
<p id="results-count" className="font-body text-body-md text-light-on-surface tabular-nums">
{initialCountText(parts.length)}
</p>
<div className="flex items-center gap-sm">
<label htmlFor="sort-select" className="font-label text-label-md text-light-on-surface-variant">
Sort by
</label>
<select id="sort-select" className="min-h-[40px] px-md py-xs rounded-sm bg-light-surface text-light-on-surface border border-light-outline-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none text-body-md">
<option value="featured">
Featured
</option>
<option value="price-asc">
Price: Low to High
</option>
<option value="price-desc">
Price: High to Low
</option>
<option value="name-asc">
Name: A to Z
</option>
</select>
</div>
</div>
<div id="parts-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-lg items-stretch" dangerouslySetInnerHTML={{ __html: initialDesktopCards(parts) }} />
<div id="no-results-state" className="hidden bg-light-surface border border-light-outline-variant rounded p-2xl text-center flex flex-col items-center gap-md">
<svg className="w-8 h-8 text-light-outline" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
<circle cx="11" cy="11" r="8">
</circle>
<line x1="21" y1="21" x2="16.65" y2="16.65">
</line>
</svg>
<div className="flex flex-col gap-xs max-w-prose">
<h2 className="font-title text-title-lg text-light-on-surface">
No matching spare parts found
</h2>
<p className="font-body text-body-md text-light-on-surface-variant">
Try clearing your active filters, or message our workshop on WhatsApp to check special-order stock for your model.
</p>
</div>
<div className="flex flex-wrap items-center justify-center gap-sm pt-xs">
<button id="empty-reset-btn" type="button" className="inline-flex items-center justify-center px-md py-sm min-h-[44px] rounded-sm bg-light-surface text-light-primary border border-light-outline-variant hover:bg-light-surface-container-low font-label text-label-lg">
Reset filters
</button>
<a href="https://wa.me/918910400530" data-wa-type="general" className="inline-flex items-center justify-center px-md py-sm min-h-[44px] rounded-sm bg-light-primary text-light-on-primary hover:bg-light-secondary font-label text-label-lg">
Ask on WhatsApp
</a>
</div>
</div>
</div>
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
<Link href="/#services" className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary">
Screen Replacement
</Link>
<Link href="/#services" className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary">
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
<a href="#top" className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary">
Apple iPhone Parts
</a>
<a href="#top" className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary">
Samsung Galaxy Parts
</a>
<a href="#top" className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary">
Google Pixel Parts
</a>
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
