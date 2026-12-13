// Open/close wiring for the phone navigation drawer on screens that had none.
// (Escape key and focus return are handled for every screen in components/Variant.tsx.)
export function wireDrawer(root: HTMLElement): void {
  const drawer = root.querySelector<HTMLElement>("#mobile-drawer");
  const openBtn = root.querySelector<HTMLElement>("#mobile-menu-open");
  const closeBtn = root.querySelector<HTMLElement>("#mobile-menu-close");
  const backdrop = root.querySelector<HTMLElement>("#mobile-drawer-backdrop");
  if (!drawer || !openBtn) return;
  const open = () => { drawer.classList.remove("hidden"); openBtn.setAttribute("aria-expanded", "true"); };
  const close = () => { drawer.classList.add("hidden"); openBtn.setAttribute("aria-expanded", "false"); };
  openBtn.addEventListener("click", open);
  closeBtn?.addEventListener("click", close);
  backdrop?.addEventListener("click", close);
  // tapping a link inside the drawer closes it (same page anchors, soft navigation)
  drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));
}
