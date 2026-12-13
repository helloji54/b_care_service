// @ts-nocheck
import { wireDrawer } from "./drawer";
// Behaviour ported 1:1 from the Stitch HTML screen (legal, desktop). Scoped to one variant root.
export function initLegalDesktop(root: HTMLElement, PHONE: string) {
  if (root.dataset.inited) return;
  root.dataset.inited = "1";
  const $ = (id: string) => root.querySelector("#" + id);
  wireDrawer(root);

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
              t.className = "legal-tab px-md py-sm min-h-[40px] rounded-sm bg-light-primary text-light-on-primary font-label text-label-lg";
            } else {
              t.setAttribute("aria-selected", "false");
              t.className = "legal-tab px-md py-sm min-h-[40px] rounded-sm bg-light-surface text-light-on-surface border border-light-outline-variant font-label text-label-lg";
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
    
}
