import ShopPhoto from "@/components/ShopPhoto";
import HomeFaq from "@/components/HomeFaq";
import { finderPartsHref, type FinderData } from "@/data/finder";
import Photo from "@/components/Photo";
import { BUSINESS_CONFIG } from "@/config/business";
import Link from "next/link";

export default function HomeMobile({ finder, featuredHtml }: { finder: FinderData; featuredHtml: string }) {
  return (
    <>
<header className="sticky top-0 z-30 bg-light-surface border-b border-light-outline-variant px-md h-[64px] flex items-center justify-between gap-sm">
<a href="#top" className="flex items-center gap-sm">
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
</a>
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
<a href="https://wa.me/918910400530" className="inline-flex items-center justify-center min-h-[44px] rounded-sm bg-light-primary text-light-on-primary font-label text-label-lg">
Chat on WhatsApp
</a>
</div>
</div>
<main id="top" className="flex-1 flex flex-col">
<section className="bg-light-surface-container-low border-b border-light-outline-variant p-md flex flex-col gap-md">
<span className="inline-flex self-start px-sm py-xs rounded-xs bg-light-primary-container text-light-on-primary-container font-label text-label-md">
In-shop &amp; doorstep in Kolkata
</span>
<h1 className="font-display text-display-lg-mobile text-light-on-surface text-balance">
Phone repair and spare parts in Kolkata.
</h1>
<p className="font-body text-body-md text-light-on-surface-variant">
Walk into our workshop or book a doorstep technician on WhatsApp. Browse replacement parts with upfront pricing.
</p>
<div className="grid grid-cols-2 gap-sm">
<a href="https://wa.me/918910400530" className="inline-flex items-center justify-center min-h-[44px] rounded-sm bg-light-primary text-light-on-primary font-label text-label-lg">
WhatsApp
</a>
<a href="tel:+918910400530" className="inline-flex items-center justify-center min-h-[44px] rounded-sm bg-light-surface text-light-primary border border-light-outline-variant font-label text-label-lg">
Call shop
</a>
</div>
<Photo id="hero" priority ratio="aspect-[3/2]" sizes="(max-width:767px) 100vw, 640px" />
<div className="bg-light-surface border border-light-outline-variant rounded p-md flex flex-col gap-sm">
<div className="flex items-center justify-between gap-sm">
<h2 className="font-title text-title-md text-light-on-surface">
Quick part finder
</h2>
</div>
<select id="m-finder-brand" aria-label="Select brand" className="w-full min-h-[44px] px-md py-sm rounded-sm bg-light-surface text-light-on-surface border border-light-outline-variant text-body-md">
{finder.brands.map((b) => (
<option key={b} value={b}>{b}</option>
))}
</select>
<select id="m-finder-model" aria-label="Select model" className="w-full min-h-[44px] px-md py-sm rounded-sm bg-light-surface text-light-on-surface border border-light-outline-variant text-body-md">
<option value="">Not sure / any model</option>
{(finder.models[finder.brands[0]] ?? []).map((m) => (
<option key={m} value={m}>{m}</option>
))}
</select>
<select id="m-finder-part" aria-label="Select part or repair needed" className="w-full min-h-[44px] px-md py-sm rounded-sm bg-light-surface text-light-on-surface border border-light-outline-variant text-body-md">
{finder.categories.map((c) => (
<option key={c} value={c}>{c}</option>
))}
</select>
<div className="grid grid-cols-2 gap-sm">
<a id="m-finder-parts" href={finderPartsHref(finder.brands[0] ?? "", finder.categories[0] ?? "")} className="inline-flex items-center justify-center min-h-[44px] rounded-sm bg-light-surface text-light-primary border border-light-outline-variant font-label text-label-lg">
View parts
</a>
<a id="m-finder-wa" href="https://wa.me/918910400530" className="inline-flex items-center justify-center min-h-[44px] rounded-sm bg-light-primary text-light-on-primary font-label text-label-lg">
Ask on WhatsApp
</a>
</div>
</div>
</section>
<section className="p-md flex flex-col gap-md border-b border-light-outline-variant">
<div className="flex items-center justify-between">
<h2 className="font-headline text-headline-lg-mobile text-light-on-surface">
Featured parts
</h2>
<Link href="/spare-parts" className="font-label text-label-lg text-light-primary">
See all
</Link>
</div>
{featuredHtml ? (
<div className="flex flex-col gap-md" dangerouslySetInnerHTML={{ __html: featuredHtml }} />
) : (
<p className="font-body text-body-md text-light-on-surface-variant">Parts will be listed here soon. Message us on WhatsApp to ask for a part.</p>
)}
</section>
<section className="p-md bg-light-surface-container-low flex flex-col gap-sm">
<h2 className="font-title text-title-lg text-light-on-surface">
Workshop address
</h2>
<p className="font-body text-body-md text-light-on-surface-variant">
B Care Service, Pancheshwar Nath Shiv Mandir, East, Ghosh Para Rd, Singur, West Bengal 743125 (Jagatdal Purani Bazaar)
</p>
<p className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
Hours: {BUSINESS_CONFIG.hours}
</p>
</section>
<ShopPhoto />
<HomeFaq />
</main>
<div className="fixed bottom-0 inset-x-0 z-40 bg-light-surface border-t border-light-outline-variant px-md py-sm grid grid-cols-2 gap-sm">
<a href="tel:+918910400530" className="inline-flex items-center justify-center min-h-[44px] rounded-sm bg-light-surface text-light-primary border border-light-outline-variant font-label text-label-lg">
Call
</a>
<a href="https://wa.me/918910400530" className="inline-flex items-center justify-center min-h-[44px] rounded-sm bg-light-primary text-light-on-primary font-label text-label-lg">
WhatsApp
</a>
</div>
    </>
  );
}
