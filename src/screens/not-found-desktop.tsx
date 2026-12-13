import Link from "next/link";

export default function NotFoundDesktop() {
  return (
    <>
<header className="bg-light-surface border-b border-light-outline-variant">
<div className="max-w-[1200px] mx-auto px-md md:px-lg h-[72px] flex items-center justify-between gap-md">
<Link href="/" className="flex items-center gap-sm rounded-sm">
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
<a href="tel:+918910400530" className="inline-flex items-center justify-center px-md py-sm min-h-[44px] rounded-sm bg-light-surface text-light-primary border border-light-outline-variant hover:bg-light-surface-container-low font-label text-label-lg">
Call shop
</a>
</div>
</header>
<main className="flex-1 bg-light-surface-container-low flex items-center justify-center p-md">
<div className="max-w-[520px] w-full bg-light-surface border border-light-outline-variant rounded p-xl text-center flex flex-col items-center gap-md">
<span className="px-sm py-xs rounded-xs bg-light-surface-container text-light-on-secondary-container font-label text-label-md tabular-nums">
404
</span>
<h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
Page not found
</h1>
<p className="font-body text-body-md text-light-on-surface-variant">
The spare part, repair service, or page you requested is not at this address.
</p>
<div className="flex flex-wrap items-center justify-center gap-sm pt-sm">
<Link href="/" className="inline-flex items-center justify-center px-md py-sm min-h-[44px] rounded-sm bg-light-primary text-light-on-primary hover:bg-light-secondary font-label text-label-lg">
Back to Home
</Link>
<Link href="/spare-parts" className="inline-flex items-center justify-center px-md py-sm min-h-[44px] rounded-sm bg-light-surface text-light-primary border border-light-outline-variant hover:bg-light-surface-container-low font-label text-label-lg">
Browse Spare Parts
</Link>
</div>
</div>
</main>
    </>
  );
}
