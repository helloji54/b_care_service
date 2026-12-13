// @ts-nocheck
import { wireFinder } from "./finder";
// Behaviour ported 1:1 from the Stitch HTML screen (home, desktop). Scoped to one variant root.
export function initHomeDesktop(root: HTMLElement, PHONE: string) {
  if (root.dataset.inited) return;
  root.dataset.inited = "1";
  const $ = (id: string) => root.querySelector("#" + id);


      function buildWhatsAppUrl(message) {
        return "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(message);
      }

      var pageUrl = window.location.href;
      root.querySelectorAll("[data-wa-part]").forEach(function (el) {
        var msg = "Hi, I would like to enquire about this spare part:\nPart: " +
          el.getAttribute("data-wa-part") + "\nModel: " +
          el.getAttribute("data-wa-model") + "\nSKU: " +
          el.getAttribute("data-wa-sku") + "\nPage: " + pageUrl;
        el.setAttribute("href", buildWhatsAppUrl(msg));
      });

      root.querySelectorAll("[data-wa-service]").forEach(function (el) {
        var msg = "Hi, I need a quote for " + el.getAttribute("data-wa-service") + ". Page: " + pageUrl;
        el.setAttribute("href", buildWhatsAppUrl(msg));
      });

      root.querySelectorAll("[data-wa-type]").forEach(function (el) {
        var msg = "Hi, I would like to enquire about a phone repair or spare part. Page: " + pageUrl;
        el.setAttribute("href", buildWhatsAppUrl(msg));
      });

      wireFinder(root, { brand: "finder-brand", model: "finder-model", part: "finder-part", view: "finder-parts-link", wa: "finder-wa-link" }, PHONE);

      // Mobile drawer
      var drawer = $("mobile-drawer");
      var openBtn = $("mobile-menu-open");
      var closeBtn = $("mobile-menu-close");
      var backdrop = $("mobile-drawer-backdrop");

      function openDrawer() {
        drawer.classList.remove("hidden");
        openBtn.setAttribute("aria-expanded", "true");
      }
      function closeDrawer() {
        drawer.classList.add("hidden");
        openBtn.setAttribute("aria-expanded", "false");
      }

      openBtn.addEventListener("click", openDrawer);
      closeBtn.addEventListener("click", closeDrawer);
      backdrop.addEventListener("click", closeDrawer);
    
}
