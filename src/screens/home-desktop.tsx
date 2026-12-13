import ShopPhoto from "@/components/ShopPhoto";
import HomeFaq from "@/components/HomeFaq";
import { ServiceMini, ServiceEmpty } from "@/components/ServiceCards";
import type { Service } from "@/data/services";
import ShopMap from "@/components/ShopMap";
import type { FinderData, CategoryCard } from "@/data/finder";
import { BRAND_LOGO } from "@/data/parts";
import type { BrandCard } from "@/data/parts";
import Photo from "@/components/Photo";
import { BUSINESS_CONFIG } from "@/config/business";
import Link from "next/link";

const ICON = "w-5 h-5 text-light-primary";
function CategoryIcon({ name }: { name: string }) {
  const common = { className: ICON, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.75, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  if (name === "Displays")
    return (<svg {...common}><rect x="5" y="2" width="14" height="20" rx="2" /><line x1="12" y1="18" x2="12.01" y2="18" /></svg>);
  if (name === "Batteries")
    return (<svg {...common}><rect x="2" y="7" width="16" height="10" rx="2" /><line x1="22" y1="11" x2="22" y2="13" /></svg>);
  if (name === "Charging Ports")
    return (<svg {...common}><path d="M12 2v6" /><path d="M9 8h6v4a3 3 0 0 1-6 0z" /><path d="M12 15v7" /></svg>);
  if (name === "Cameras")
    return (<svg {...common}><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" /><circle cx="12" cy="13" r="4" /></svg>);
  return (<svg {...common}><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18" /></svg>);
}

export default function HomeDesktop({ featuredHtml, finder, brands, categories, services }: { featuredHtml: string; finder: FinderData; brands: BrandCard[]; categories: CategoryCard[]; services: Service[] }) {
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
<a href="#top" className="flex items-center gap-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm">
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
</a>
<nav aria-label="Primary" className="hidden lg:flex items-center gap-lg">
<a href="#services" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change ease-state-change">
Repair Services
</a>
<a href="#doorstep" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change ease-state-change">
Doorstep Repair
</a>
<a href="#parts" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change ease-state-change">
Spare Parts
</a>
<a href="#faq" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change ease-state-change">
FAQ
</a>
<a href="#location" className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change ease-state-change">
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
<a href="#services" className="px-sm py-sm rounded-sm text-body-lg text-light-on-surface hover:bg-light-surface-container-low">
Repair Services
</a>
<a href="#doorstep" className="px-sm py-sm rounded-sm text-body-lg text-light-on-surface hover:bg-light-surface-container-low">
Doorstep Repair
</a>
<a href="#parts" className="px-sm py-sm rounded-sm text-body-lg text-light-on-surface hover:bg-light-surface-container-low">
Spare Parts
</a>
<a href="#faq" className="px-sm py-sm rounded-sm text-body-lg text-light-on-surface hover:bg-light-surface-container-low">
FAQ
</a>
<a href="#location" className="px-sm py-sm rounded-sm text-body-lg text-light-on-surface hover:bg-light-surface-container-low">
Contact &amp; Address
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
<main id="top" className="flex-1">
<section className="bg-light-surface-container-low border-b border-light-outline-variant py-xl md:py-2xl">
<div className="max-w-[1200px] mx-auto px-md md:px-lg grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
<div className="lg:col-span-7 flex flex-col gap-lg">
<div className="flex flex-col gap-md">
<span className="inline-flex self-start items-center px-sm py-xs rounded-xs bg-light-primary-container text-light-on-primary-container font-label text-label-md">
In-shop &amp; doorstep service in Kolkata
</span>
<h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
Phone repair and spare parts in Kolkata.
</h1>
<p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
Walk into our workshop for same-day screen, battery, and port repairs, or book a doorstep technician on WhatsApp. Browse replacement parts with upfront pricing before you enquire.
</p>
</div>
<div className="flex flex-wrap items-center gap-md">
<a href="https://wa.me/918910400530" data-wa-type="repair" className="inline-flex items-center justify-center gap-sm px-md py-sm min-h-[44px] rounded-sm bg-light-primary text-light-on-primary border border-light-primary hover:bg-light-secondary hover:border-light-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change">
<svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z">
</path>
</svg>
<span className="font-label text-label-lg">
Enquire on WhatsApp
</span>
</a>
<a href="tel:+918910400530" className="inline-flex items-center justify-center gap-sm px-md py-sm min-h-[44px] rounded-sm bg-light-surface text-light-primary border border-light-outline-variant hover:bg-light-surface-container-low hover:border-light-outline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change">
<svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z">
</path>
</svg>
<span className="font-label text-label-lg">
Call 8910400530
</span>
</a>
</div>
<div className="grid grid-cols-1 sm:grid-cols-3 gap-md pt-md border-t border-light-outline-variant">
<div className="flex items-start gap-sm">
<svg className="w-4 h-4 text-light-primary mt-xs shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z">
</path>
</svg>
<div>
<p className="font-label text-label-lg text-light-on-surface">
Doorstep repair
</p>
<p className="font-label text-label-sm text-light-on-surface-variant">
Within 30 km of our shop
</p>
</div>
</div>
<div className="flex items-start gap-sm">
<svg className="w-4 h-4 text-light-primary mt-xs shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
<circle cx="12" cy="12" r="10">
</circle>
<polyline points="12 6 12 12 16 14">
</polyline>
</svg>
<div>
<p className="font-label text-label-lg text-light-on-surface">
Same-day repair
</p>
<p className="font-label text-label-sm text-light-on-surface-variant">
In-stock parts
</p>
</div>
</div>
<div className="flex items-start gap-sm">
<svg className="w-4 h-4 text-light-primary mt-xs shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z">
</path>
<circle cx="12" cy="10" r="3">
</circle>
</svg>
<div>
<p className="font-label text-label-lg text-light-on-surface">
Shop or doorstep
</p>
<p className="font-label text-label-sm text-light-on-surface-variant">
Within 30 km of our shop
</p>
</div>
</div>
</div>
<Photo id="hero" ratio="aspect-[16/9]" sizes="(min-width:1024px) 700px, 100vw" />
</div>
<div className="lg:col-span-5 bg-light-surface border border-light-outline-variant rounded p-lg flex flex-col gap-md">
<div className="flex items-start justify-between gap-sm pb-sm border-b border-light-surface-container">
<div>
<h2 className="font-title text-title-md text-light-on-surface">
Quick part finder
</h2>
<p className="font-body text-body-md text-light-on-surface-variant">
Select your device to check parts or enquire.
</p>
</div>
</div>
<form id="quick-finder-form" className="flex flex-col gap-md">
<label className="flex flex-col gap-xs">
<span className="font-label text-label-md text-light-on-surface">
1. Brand
</span>
<select id="finder-brand" className="w-full min-h-[44px] px-md py-sm rounded-sm bg-light-surface text-light-on-surface border border-light-outline-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none text-body-md">
{finder.brands.map((b) => (
<option key={b} value={b}>{b}</option>
))}
</select>
</label>
<label className="flex flex-col gap-xs">
<span className="font-label text-label-md text-light-on-surface">
2. Model
</span>
<select id="finder-model" className="w-full min-h-[44px] px-md py-sm rounded-sm bg-light-surface text-light-on-surface border border-light-outline-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none text-body-md">
<option value="">Not sure / any model</option>
{(finder.models[finder.brands[0]] ?? []).map((m) => (
<option key={m} value={m}>{m}</option>
))}
</select>
</label>
<label className="flex flex-col gap-xs">
<span className="font-label text-label-md text-light-on-surface">
3. Part or repair needed
</span>
<select id="finder-part" className="w-full min-h-[44px] px-md py-sm rounded-sm bg-light-surface text-light-on-surface border border-light-outline-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none text-body-md">
{finder.categories.map((c) => (
<option key={c} value={c}>{c}</option>
))}
</select>
</label>
<div className="grid grid-cols-1 sm:grid-cols-2 gap-sm pt-xs">
<a id="finder-parts-link" href="#parts" className="inline-flex items-center justify-center gap-sm px-md py-sm min-h-[44px] rounded-sm bg-light-surface text-light-primary border border-light-outline-variant hover:bg-light-surface-container-low font-label text-label-lg text-center transition-colors duration-state-change ease-state-change">
<span>
View parts
</span>
</a>
<a id="finder-wa-link" href="https://wa.me/918910400530" className="inline-flex items-center justify-center gap-sm px-md py-sm min-h-[44px] rounded-sm bg-light-primary text-light-on-primary border border-light-primary hover:bg-light-secondary font-label text-label-lg text-center transition-colors duration-state-change ease-state-change">
<span>
Ask on WhatsApp
</span>
</a>
</div>
</form>
</div>
</div>
</section>
<section className="py-2xl border-b border-light-outline-variant">
<div className="max-w-[1200px] mx-auto px-md md:px-lg flex flex-col gap-lg">
<div className="flex flex-wrap items-end justify-between gap-md">
<div>
<h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
Shop spare parts by brand
</h2>
<p className="font-body text-body-md text-light-on-surface-variant">
Select a manufacturer to filter compatible models and replacement parts.
</p>
</div>
<Link href="/spare-parts" className="font-label text-label-lg text-light-primary hover:underline">
Browse all parts
</Link>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-md items-stretch">
{brands.length === 0 && (
<p className="font-body text-body-md text-light-on-surface-variant">Parts will be listed here soon. Message us on WhatsApp to ask for a part.</p>
)}
{brands.map((b) => (
<Link key={b.name} href={"/spare-parts?brand=" + encodeURIComponent(b.name)} className="flex items-center justify-between p-md rounded bg-light-surface border border-light-outline-variant hover:border-light-primary transition-colors duration-state-change ease-state-change">
<div className="flex items-center gap-md">
{BRAND_LOGO[b.name] && <img src={BRAND_LOGO[b.name]} alt="" width="28" height="28" className="w-7 h-7 shrink-0" />}
<div>
<h3 className="font-title text-title-md text-light-on-surface">{b.name}</h3>
<p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
{b.parts} {b.parts === 1 ? "part" : "parts"}{b.models > 0 ? " across " + b.models + (b.models === 1 ? " model" : " models") : ""}
</p>
</div>
</div>
<svg className="w-5 h-5 text-light-on-surface-variant shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
<polyline points="9 18 15 12 9 6"></polyline>
</svg>
</Link>
))}
</div>
</div>
</section>
<section className="bg-light-surface-container-low py-2xl border-b border-light-outline-variant">
<div className="max-w-[1200px] mx-auto px-md md:px-lg flex flex-col gap-lg">
<div>
<h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
Part categories
</h2>
<p className="font-body text-body-md text-light-on-surface-variant">
Replacement components stocked for walk-in fitting or direct part enquiry.
</p>
</div>
<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-md items-stretch">
{categories.length === 0 && (
<p className="font-body text-body-md text-light-on-surface-variant col-span-full">Categories will appear here once parts are listed.</p>
)}
{categories.map((c) => (
<Link key={c.name} href={"/spare-parts?category=" + encodeURIComponent(c.name)} className="flex flex-col gap-sm p-md rounded bg-light-surface border border-light-outline-variant hover:border-light-primary transition-colors duration-state-change ease-state-change">
<CategoryIcon name={c.name} />
<h3 className="font-title text-title-md text-light-on-surface">{c.name}</h3>
<p className="font-label text-label-md text-light-on-surface-variant tabular-nums">{c.parts} {c.parts === 1 ? "part" : "parts"}</p>
</Link>
))}
</div>
</div>
</section>
<section id="parts" className="py-2xl border-b border-light-outline-variant">
<div className="max-w-[1200px] mx-auto px-md md:px-lg flex flex-col gap-lg">
<div className="flex flex-wrap items-end justify-between gap-md">
<div>
<h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
Featured spare parts
</h2>
<p className="font-body text-body-md text-light-on-surface-variant">
Part prices shown below exclude optional fitting labor.
</p>
</div>
<a href="#parts" className="font-label text-label-lg text-light-primary hover:underline">
View full catalogue
</a>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg items-stretch" dangerouslySetInnerHTML={{ __html: featuredHtml }} />
</div>
</section>
<section id="services" className="bg-light-surface-container-low py-2xl border-b border-light-outline-variant">
<div className="max-w-[1200px] mx-auto px-md md:px-lg flex flex-col gap-lg">
<div className="flex flex-wrap items-end justify-between gap-md">
<div>
<h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
Repair services
</h2>
<p className="font-body text-body-md text-light-on-surface-variant">
Message us on WhatsApp with your device model for an exact quote.
</p>
</div>
<a href="https://wa.me/918910400530" data-wa-type="repair" className="font-label text-label-lg text-light-primary hover:underline">
Request repair quote
</a>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-md items-stretch">
{services.length === 0 && <ServiceEmpty />}
{services.slice(0, 3).map((s) => (
<ServiceMini key={s.id} s={s} />
))}
</div>
</div>
</section>
<section id="doorstep" className="py-2xl border-b border-light-outline-variant">
<div className="max-w-[1200px] mx-auto px-md md:px-lg flex flex-col gap-xl">
<div className="flex flex-col gap-sm max-w-prose">
<h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
How doorstep repair works
</h2>
<p className="font-body text-body-md text-light-on-surface-variant">
Available for screens, batteries, and charging ports within 30 km of our shop in Kolkata.
</p>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-lg items-stretch">
<div className="p-lg rounded bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-sm">
<span className="font-label text-label-md text-light-primary">
Step 1
</span>
<h3 className="font-title text-title-md text-light-on-surface">
Message your model &amp; issue
</h3>
<p className="font-body text-body-md text-light-on-surface-variant">
Send us your phone model and fault on WhatsApp or call the shop directly.
</p>
</div>
<div className="p-lg rounded bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-sm">
<span className="font-label text-label-md text-light-primary">
Step 2
</span>
<h3 className="font-title text-title-md text-light-on-surface">
Confirm price &amp; time slot
</h3>
<p className="font-body text-body-md text-light-on-surface-variant">
We confirm part stock, total cost including call-out fee, and a 2-hour arrival window.
</p>
</div>
<div className="p-lg rounded bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-sm">
<span className="font-label text-label-md text-light-primary">
Step 3
</span>
<h3 className="font-title text-title-md text-light-on-surface">
Repaired at your doorstep
</h3>
<p className="font-body text-body-md text-light-on-surface-variant">
A technician completes the repair in front of you and tests touch, charging, and audio before payment.
</p>
</div>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md pt-md">
<div className="p-md rounded border border-light-outline-variant bg-light-surface">
<p className="font-title text-title-md text-light-on-surface">
Upfront part pricing
</p>
<p className="font-body text-body-md text-light-on-surface-variant">
Catalogue prices listed before you message.
</p>
</div>
<div className="p-md rounded border border-light-outline-variant bg-light-surface">
<p className="font-title text-title-md text-light-on-surface">
Doorstep within 30 km
</p>
<p className="font-body text-body-md text-light-on-surface-variant">
We come to you from our Kolkata shop. Message your area to confirm.
</p>
</div>
<div className="p-md rounded border border-light-outline-variant bg-light-surface">
<p className="font-title text-title-md text-light-on-surface">
No data wipe required
</p>
<p className="font-body text-body-md text-light-on-surface-variant">
Hardware repairs keep your photos and apps intact.
</p>
</div>
<div className="p-md rounded border border-light-outline-variant bg-light-surface">
<p className="font-title text-title-md text-light-on-surface">
Physical workshop
</p>
<p className="font-body text-body-md text-light-on-surface-variant">
Real counter at Jagatdal Purani Bazaar.
</p>
</div>
</div>
</div>
</section>
<section id="faq" className="bg-light-surface-container-low py-2xl border-b border-light-outline-variant">
<div className="max-w-[1200px] mx-auto px-md md:px-lg grid grid-cols-1 lg:grid-cols-12 gap-xl">
<div className="lg:col-span-4 flex flex-col gap-sm">
<h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
Common questions
</h2>
<p className="font-body text-body-md text-light-on-surface-variant">
Common questions about part grades and doorstep limits.
</p>
</div>
<div className="lg:col-span-8 flex flex-col gap-sm">
<details className="group rounded bg-light-surface border border-light-outline-variant p-md" open>
<summary className="flex items-center justify-between gap-md cursor-pointer list-none font-title text-title-md text-light-on-surface">
<span>
What is the difference between OEM Grade, Service Pack, and Original Pull parts?
</span>
<svg className="w-5 h-5 text-light-on-surface-variant shrink-0 transition-transform duration-state-change group-open:rotate-180" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
<polyline points="6 9 12 15 18 9">
</polyline>
</svg>
</summary>
<p className="mt-sm pt-sm border-t border-light-surface-container font-body text-body-md text-light-on-surface-variant">
Service Pack parts are factory-sealed manufacturer replacements. OEM Grade parts are third-party components built to match original display or battery specifications. Original Pull parts are tested components salvaged from donor devices.
</p>
</details>
<details className="group rounded bg-light-surface border border-light-outline-variant p-md">
<summary className="flex items-center justify-between gap-md cursor-pointer list-none font-title text-title-md text-light-on-surface">
<span>
Which repairs can be done at my doorstep vs in-shop?
</span>
<svg className="w-5 h-5 text-light-on-surface-variant shrink-0 transition-transform duration-state-change group-open:rotate-180" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
<polyline points="6 9 12 15 18 9">
</polyline>
</svg>
</summary>
<p className="mt-sm pt-sm border-t border-light-surface-container font-body text-body-md text-light-on-surface-variant">
Screen replacements, battery swaps, and modular charging ports can be completed at your doorstep. Liquid damage cleaning, back glass laser removal, and motherboard micro-soldering require our workshop bench.
</p>
</details>
<details className="group rounded bg-light-surface border border-light-outline-variant p-md">
<summary className="flex items-center justify-between gap-md cursor-pointer list-none font-title text-title-md text-light-on-surface">
<span>
Do I need to back up or erase my phone before bringing it in?
</span>
<svg className="w-5 h-5 text-light-on-surface-variant shrink-0 transition-transform duration-state-change group-open:rotate-180" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
<polyline points="6 9 12 15 18 9">
</polyline>
</svg>
</summary>
<p className="mt-sm pt-sm border-t border-light-surface-container font-body text-body-md text-light-on-surface-variant">
We do not erase your device for hardware repairs, though keeping a recent backup is always good practice before any service.
</p>
</details>
<details className="group rounded bg-light-surface border border-light-outline-variant p-md">
<summary className="flex items-center justify-between gap-md cursor-pointer list-none font-title text-title-md text-light-on-surface">
<span>
Can I buy a spare part without booking a repair?
</span>
<svg className="w-5 h-5 text-light-on-surface-variant shrink-0 transition-transform duration-state-change group-open:rotate-180" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
<polyline points="6 9 12 15 18 9">
</polyline>
</svg>
</summary>
<p className="mt-sm pt-sm border-t border-light-surface-container font-body text-body-md text-light-on-surface-variant">
Yes. Message us on WhatsApp with the part SKU to confirm stock for counter pickup.
</p>
</details>
</div>
</div>
</section>
<section id="location" className="py-2xl border-b border-light-outline-variant">
<div className="max-w-[1200px] mx-auto px-md md:px-lg grid grid-cols-1 lg:grid-cols-12 gap-xl items-stretch">
<div className="lg:col-span-5 flex flex-col justify-between gap-lg p-lg rounded bg-light-surface border border-light-outline-variant">
<div className="flex flex-col gap-md">
<h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
Visit our workshop
</h2>
<dl className="flex flex-col gap-md">
<div>
<dt className="font-label text-label-md text-light-on-surface-variant">
Address
</dt>
<dd className="font-body text-body-lg text-light-on-surface">
B Care Service, Pancheshwar Nath Shiv Mandir, East, Ghosh Para Rd, Singur, West Bengal 743125 (Jagatdal Purani Bazaar)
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
<div>
<dt className="font-label text-label-md text-light-on-surface-variant">
Phone &amp; WhatsApp
</dt>
<dd className="font-body text-body-md text-light-on-surface tabular-nums">
8910400530
</dd>
</div>
</dl>
</div>
<div className="flex flex-wrap gap-sm">
<a href="tel:+918910400530" className="inline-flex items-center justify-center px-md py-sm min-h-[44px] rounded-sm bg-light-surface text-light-primary border border-light-outline-variant hover:bg-light-surface-container-low font-label text-label-lg">
Call shop
</a>
<a href="https://wa.me/918910400530" data-wa-type="general" className="inline-flex items-center justify-center px-md py-sm min-h-[44px] rounded-sm bg-light-primary text-light-on-primary hover:bg-light-secondary font-label text-label-lg">
WhatsApp directions
</a>
</div>
</div>
<ShopMap className="lg:col-span-7" heightClass="h-[320px] lg:h-full lg:min-h-[320px]" />
</div>
</section>
<section className="bg-light-primary text-light-on-primary py-2xl">
<div className="max-w-[1200px] mx-auto px-md md:px-lg flex flex-col md:flex-row md:items-center justify-between gap-lg">
<div className="flex flex-col gap-xs max-w-prose">
<h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-primary">
Need a repair quote or part check?
</h2>
<p className="font-body text-body-lg text-light-primary-container">
Message our bench technicians on WhatsApp with your phone model, or call during opening hours.
</p>
</div>
<div className="flex flex-wrap items-center gap-md shrink-0">
<a href="https://wa.me/918910400530" data-wa-type="general" className="inline-flex items-center justify-center gap-sm px-lg py-sm min-h-[48px] rounded-sm bg-light-surface text-light-primary hover:bg-light-surface-container font-label text-label-lg transition-colors duration-state-change ease-state-change">
Chat on WhatsApp
</a>
<a href="tel:+918910400530" className="inline-flex items-center justify-center gap-sm px-lg py-sm min-h-[48px] rounded-sm bg-light-primary text-light-on-primary border border-light-outline-variant hover:bg-light-secondary font-label text-label-lg transition-colors duration-state-change ease-state-change">
Call 8910400530
</a>
</div>
</div>
</section>
<ShopPhoto />
<HomeFaq />
</main>
<footer className="bg-light-surface-container-low border-t border-light-outline-variant py-xl">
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
<a href="#services" className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary">
Screen Replacement
</a>
<a href="#services" className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary">
Battery Replacement
</a>
<a href="#doorstep" className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary">
Doorstep Repair
</a>
</div>
<div className="flex flex-col gap-sm">
<p className="font-label text-label-lg text-light-on-surface">
Spare Parts
</p>
<Link href="/spare-parts?brand=Apple" className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary">
Apple iPhone Parts
</Link>
<Link href="/spare-parts?brand=Samsung" className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary">
Samsung Galaxy Parts
</Link>
<Link href="/spare-parts?brand=Google%20Pixel" className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary">
Google Pixel Parts
</Link>
</div>
<div className="flex flex-col gap-sm">
<p className="font-label text-label-lg text-light-on-surface">
Information
</p>
<a href="#location" className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary">
Contact &amp; Hours
</a>
<a href="#faq" className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary">
Privacy Policy
</a>
<a href="#faq" className="font-body text-body-md text-light-on-surface-variant hover:text-light-primary">
Terms &amp; Cookie Settings
</a>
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
