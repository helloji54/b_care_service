// @ts-nocheck
// Behaviour ported 1:1 from the Stitch HTML screen (legal, mobile). Scoped to one variant root.
export function initLegalMobile(root: HTMLElement, PHONE: string) {
  if (root.dataset.inited) return;
  root.dataset.inited = "1";
  const $ = (id: string) => root.querySelector("#" + id);

      var tabs = root.querySelectorAll(".legal-tab");
      var panels = {
        privacy: $("panel-privacy"),
        terms: $("panel-terms"),
        cookies: $("panel-cookies")
      };
      tabs.forEach(function (tab) {
        tab.addEventListener("click", function () {
          var target = tab.getAttribute("data-tab");
          tabs.forEach(function (t) {
            if (t === tab) {
              t.setAttribute("aria-selected", "true");
              t.className = "legal-tab px-sm py-sm min-h-[40px] rounded-sm bg-light-primary text-light-on-primary font-label text-label-md";
            } else {
              t.setAttribute("aria-selected", "false");
              t.className = "legal-tab px-sm py-sm min-h-[40px] rounded-sm bg-light-surface text-light-on-surface border border-light-outline-variant font-label text-label-md";
            }
          });
          Object.keys(panels).forEach(function (k) {
            if (k === target) panels[k].classList.remove("hidden");
            else panels[k].classList.add("hidden");
          });
        });
      });
      $("save-cookies-btn").addEventListener("click", function () {
        $("cookie-saved-msg").classList.remove("hidden");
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
