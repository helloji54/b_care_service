import type { SparePart } from "@/data/parts";
import Link from "next/link";
import MobileDrawer from "@/components/MobileDrawer";
import { initialMobileCards, initialCountText } from "@/lib/part-cards";

export default function SparePartsMobile({ parts }: { parts: SparePart[] }) {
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
<line x1="3" y1="6" x2="21" y2="6"></line>
<line x1="3" y1="12" x2="21" y2="12"></line>
<line x1="3" y1="18" x2="21" y2="18"></line>
</svg>
</button>
</header>
<MobileDrawer active="/spare-parts" />
<main className="flex-1 p-md flex flex-col gap-md">
<div className="flex flex-col gap-sm">
<div className="flex items-center justify-between gap-sm">
<h1 className="font-headline text-headline-lg-mobile text-light-on-surface">
Spare Parts
</h1>
</div>
<input id="m-search" aria-label="Search spare parts by model, A-number or SKU" type="search" placeholder="Search model, A-number, or SKU..." className="w-full min-h-[44px] px-md py-sm rounded-sm bg-light-surface text-light-on-surface placeholder:text-light-outline border border-light-outline-variant text-body-md" />
</div>
<div id="brand-browse" style={{ minHeight: 190 }} />
<div className="grid grid-cols-2 gap-sm">
<select id="m-brand" aria-label="Filter by brand" className="w-full min-h-[44px] px-sm py-xs rounded-sm bg-light-surface text-light-on-surface border border-light-outline-variant text-body-md">
<option value="all">All brands</option>
</select>
<select id="m-category" aria-label="Filter by category" className="w-full min-h-[44px] px-sm py-xs rounded-sm bg-light-surface text-light-on-surface border border-light-outline-variant text-body-md">
<option value="all">All categories</option>
</select>
<select id="m-stock" aria-label="Filter by stock" className="w-full min-h-[44px] px-sm py-xs rounded-sm bg-light-surface text-light-on-surface border border-light-outline-variant text-body-md col-span-2">
<option value="all">All stock</option>
</select>
</div>
<p id="m-count" className="font-label text-label-md text-light-on-surface-variant tabular-nums">
{initialCountText(parts.length)}
</p>
<div className="flex flex-col gap-md" dangerouslySetInnerHTML={{ __html: initialMobileCards(parts) }} />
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
