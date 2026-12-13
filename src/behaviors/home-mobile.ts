// @ts-nocheck
import { wireFinder } from "./finder";
// Behaviour ported 1:1 from the Stitch HTML screen (home, mobile). Scoped to one variant root.
export function initHomeMobile(root: HTMLElement, PHONE: string) {
  if (root.dataset.inited) return;
  root.dataset.inited = "1";
  const $ = (id: string) => root.querySelector("#" + id);

      var drawer = $("mobile-drawer");
      var openBtn = $("mobile-menu-open");
      var closeBtn = $("mobile-menu-close");
      var backdrop = $("mobile-drawer-backdrop");
      openBtn.addEventListener("click", function () { drawer.classList.remove("hidden"); openBtn.setAttribute("aria-expanded", "true"); });
      function closeDrawer() { drawer.classList.add("hidden"); openBtn.setAttribute("aria-expanded", "false"); }
      closeBtn.addEventListener("click", closeDrawer);
      backdrop.addEventListener("click", closeDrawer);

  // Finder last and isolated, so a problem there can never stop the menu from working.
  try {
  wireFinder(root, { brand: "m-finder-brand", model: "m-finder-model", part: "m-finder-part", view: "m-finder-parts", wa: "m-finder-wa" }, PHONE);
  } catch (e) {
    console.error(e);
  }
    
}
