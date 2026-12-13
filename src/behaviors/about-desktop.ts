// @ts-nocheck
// Behaviour ported 1:1 from the Stitch HTML screen (about, desktop). Scoped to one variant root.
export function initAboutDesktop(root: HTMLElement, PHONE: string) {
  if (root.dataset.inited) return;
  root.dataset.inited = "1";
  const $ = (id: string) => root.querySelector("#" + id);

      var PAGE_URL = window.location.href;
      root.querySelectorAll("[data-wa-type]").forEach(function (el) {
        el.setAttribute("href", "https://wa.me/" + PHONE + "?text=" + encodeURIComponent("Hi, I would like to contact the shop. Page: " + PAGE_URL));
      });
      var drawer = $("mobile-drawer");
      var openBtn = $("mobile-menu-open");
      var closeBtn = $("mobile-menu-close");
      var backdrop = $("mobile-drawer-backdrop");
      openBtn.addEventListener("click", function () { drawer.classList.remove("hidden"); openBtn.setAttribute("aria-expanded", "true"); });
      function closeDrawer() { drawer.classList.add("hidden"); openBtn.setAttribute("aria-expanded", "false"); }
      closeBtn.addEventListener("click", closeDrawer);
      backdrop.addEventListener("click", closeDrawer);
    
}
