// @ts-nocheck
// Behaviour ported 1:1 from the Stitch HTML screen (doorstep-repair, desktop). Scoped to one variant root.
export function initDoorstepRepairDesktop(root: HTMLElement, PHONE: string) {
  if (root.dataset.inited) return;
  root.dataset.inited = "1";
  const $ = (id: string) => root.querySelector("#" + id);

      var PAGE_URL = window.location.href;

      function buildWhatsAppUrl(message) {
        return "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(message);
      }

      root.querySelectorAll("[data-wa-type]").forEach(function (el) {
        el.setAttribute("href", buildWhatsAppUrl("Hi, I would like to book a doorstep repair visit. Page: " + PAGE_URL));
      });

      var dsModel = $("ds-model");
      var dsService = $("ds-service");
      var dsArea = $("ds-area");
      var dsWaBtn = $("ds-wa-btn");

      function updateDsLink() {
        var model = dsModel.value.trim() || "[Model not specified]";
        var area = dsArea.value.trim() || "[Area not specified]";
        var msg = "Hi, I would like to request a doorstep repair:\nService: " + dsService.value + "\nDevice: " + model + "\nArea: " + area + "\nPage: " + PAGE_URL;
        dsWaBtn.setAttribute("href", buildWhatsAppUrl(msg));
      }

      dsModel.addEventListener("input", updateDsLink);
      dsService.addEventListener("change", updateDsLink);
      dsArea.addEventListener("input", updateDsLink);
      updateDsLink();

      // Mobile drawer
      var drawer = $("mobile-drawer");
      var openBtn = $("mobile-menu-open");
      var closeBtn = $("mobile-menu-close");
      var backdrop = $("mobile-drawer-backdrop");

      openBtn.addEventListener("click", function () {
        drawer.classList.remove("hidden");
        openBtn.setAttribute("aria-expanded", "true");
      });
      function closeDrawer() {
        drawer.classList.add("hidden");
        openBtn.setAttribute("aria-expanded", "false");
      }
      closeBtn.addEventListener("click", closeDrawer);
      backdrop.addEventListener("click", closeDrawer);
    
}
