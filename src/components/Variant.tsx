"use client";

import { useEffect, useRef } from "react";
import { BUSINESS_CONFIG } from "@/config/business";
import { behaviors } from "@/behaviors";

// Each screen renders a desktop and a mobile layout (hidden/shown by breakpoint).
// This wrapper attaches the interactive behaviour (menu drawer, WhatsApp links,
// filters, tabs) to its own layout only, so duplicate ids never clash.
export default function Variant({
  name,
  className,
  children,
}: {
  name: string;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    const init = behaviors[name];
    if (el && init) init(el, BUSINESS_CONFIG.phoneE164);
    if (!el) return;

    // Navigation drawer: Escape closes it, focus moves into it on open and back to the menu button on close.
    const drawer = el.querySelector<HTMLElement>("#mobile-drawer");
    const openBtn = el.querySelector<HTMLElement>("#mobile-menu-open");
    const closeBtn = el.querySelector<HTMLElement>("#mobile-menu-close");
    if (!drawer || !openBtn || !closeBtn) return;
    const isOpen = () => !drawer.classList.contains("hidden");
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen()) closeBtn.click();
    };
    const onOpen = () => setTimeout(() => { if (isOpen()) closeBtn.focus(); }, 0);
    const onClose = () => setTimeout(() => { if (!isOpen()) openBtn.focus(); }, 0);
    document.addEventListener("keydown", onKey);
    openBtn.addEventListener("click", onOpen);
    closeBtn.addEventListener("click", onClose);
    return () => {
      document.removeEventListener("keydown", onKey);
      openBtn.removeEventListener("click", onOpen);
      closeBtn.removeEventListener("click", onClose);
    };
  }, [name]);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
