import Link from "next/link";

export default function LegalMobile() {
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
<main id="top" className="flex-1 bg-light-surface-container-low p-md flex flex-col gap-md">
<nav aria-label="Breadcrumb" className="flex items-center gap-xs text-label-md text-light-on-surface-variant">
<Link href="/" className="font-label text-label-md">
Home
</Link>
<svg className="w-4 h-4 text-light-outline" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
<polyline points="9 18 15 12 9 6">
</polyline>
</svg>
<span className="font-label text-label-md text-light-on-surface" aria-current="page">
Legal &amp; Cookies
</span>
</nav>
<div className="flex flex-col gap-xs">
<h1 className="font-headline text-headline-lg-mobile text-light-on-surface">
Privacy, Terms &amp; Cookies
</h1>
<p className="font-body text-body-md text-light-on-surface-variant">
Operated by Banty Khan, trading as Banty Care Service.
</p>
</div>
<div className="grid grid-cols-3 gap-xs" role="tablist" aria-label="Legal sections">
<button type="button" role="tab" aria-selected="true" data-tab="privacy" className="legal-tab px-sm py-sm min-h-[40px] rounded-sm bg-light-primary text-light-on-primary font-label text-label-md">
Privacy
</button>
<button type="button" role="tab" aria-selected="false" data-tab="terms" className="legal-tab px-sm py-sm min-h-[40px] rounded-sm bg-light-surface text-light-on-surface border border-light-outline-variant font-label text-label-md">
Terms
</button>
<button type="button" role="tab" aria-selected="false" data-tab="cookies" className="legal-tab px-sm py-sm min-h-[40px] rounded-sm bg-light-surface text-light-on-surface border border-light-outline-variant font-label text-label-md">
Cookies
</button>
</div>
<section id="panel-privacy" role="tabpanel" className="bg-light-surface border border-light-outline-variant rounded p-md flex flex-col gap-sm">
<h2 className="font-title text-title-md text-light-on-surface">
Privacy Policy
</h2>
<p className="font-body text-body-md text-light-on-surface-variant">
This website does not require customer accounts, online payments, or checkout forms. Clicking WhatsApp or Call initiates a direct conversation with B Care Service (Banty Care Service, owner Banty Khan).
</p>
<p className="font-body text-body-md text-light-on-surface-variant">
Device passcodes, if requested for post-repair testing, are used strictly at the workshop bench and never stored digitally.
</p>
</section>
<section id="panel-terms" role="tabpanel" className="hidden bg-light-surface border border-light-outline-variant rounded p-md flex flex-col gap-sm">
<h2 className="font-title text-title-md text-light-on-surface">
Terms of Service
</h2>
<p className="font-body text-body-md text-light-on-surface-variant">
1. Spare part prices listed on this site exclude fitting labor unless explicitly stated. Final quotes are confirmed before work begins.
</p>
<p className="font-body text-body-md text-light-on-surface-variant">
2. Warranty, where offered, is shown on that part&apos;s page. It covers manufacturing defects in the fitted part, not subsequent drops or liquid exposure.
</p>
</section>
<section id="panel-cookies" role="tabpanel" className="hidden bg-light-surface border border-light-outline-variant rounded p-md flex flex-col gap-sm">
<h2 className="font-title text-title-md text-light-on-surface">
Cookie Settings
</h2>
<div className="divide-y divide-light-surface-container">
<div className="py-sm flex items-center justify-between gap-sm">
<div>
<p className="font-label text-label-lg text-light-on-surface">
Essential cookies
</p>
<p className="font-body text-body-md text-light-on-surface-variant">
Required for basic navigation. Always active.
</p>
</div>
<span className="px-sm py-xs rounded-xs bg-light-surface-container text-light-on-secondary-container font-label text-label-sm shrink-0">
Always on
</span>
</div>
<div className="py-sm flex items-center justify-between gap-sm">
<div>
<p className="font-label text-label-lg text-light-on-surface">
Analytics
</p>
<p className="font-body text-body-md text-light-on-surface-variant">
Helps us see which phone models are searched most.
</p>
</div>
<input type="checkbox" aria-label="Enable analytics cookies" className="w-5 h-5 rounded-xs border-light-outline-variant text-light-primary focus:ring-light-primary shrink-0" />
</div>
</div>
<button id="save-cookies-btn" type="button" className="inline-flex items-center justify-center min-h-[44px] rounded-sm bg-light-primary text-light-on-primary font-label text-label-lg">
Save preferences
</button>
<span id="cookie-saved-msg" className="hidden font-label text-label-md text-light-in-stock">
Preferences saved.
</span>
</section>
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
