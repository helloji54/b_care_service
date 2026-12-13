"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const LINKS = [
  { href: "/repair-services", label: "Repair Services" },
  { href: "/doorstep-repair", label: "Doorstep Repair" },
  { href: "/spare-parts", label: "Spare Parts" },
  { href: "/about", label: "Contact & Hours" },
];

// Phone navigation for pages that are plain server components (no behaviour script).
// Escape or a tap outside closes it; focus returns to the button.
export default function SimpleMenu({ active }: { active?: string }) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btn.current?.focus();
      }
    };
    const onDown = (e: MouseEvent | TouchEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("touchstart", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("touchstart", onDown);
    };
  }, [open]);

  return (
    <div ref={wrap} className="md:hidden relative">
      <button
        ref={btn}
        type="button"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={open}
        aria-controls="simple-menu-panel"
        onClick={() => setOpen((o) => !o)}
        className="inline-flex items-center justify-center w-[44px] h-[44px] rounded-sm bg-light-surface text-light-on-surface border border-light-outline-variant"
      >
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {open ? (
            <>
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </>
          ) : (
            <>
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </>
          )}
        </svg>
      </button>
      {open && (
        <nav id="simple-menu-panel" aria-label="Mobile" className="absolute right-0 top-[52px] z-40 w-[240px] bg-light-surface border border-light-outline-variant rounded shadow-lg p-xs flex flex-col gap-xs">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={l.href === active ? "px-sm py-sm rounded-sm text-body-lg text-light-primary bg-light-surface-container-low font-label" : "px-sm py-sm rounded-sm text-body-lg text-light-on-surface hover:bg-light-surface-container-low"}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </div>
  );
}
