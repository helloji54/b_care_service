// @ts-nocheck
// Behaviour ported 1:1 from the Stitch HTML screen (repair-service-detail, desktop). Scoped to one variant root.
export function initRepairServiceDetailDesktop(root: HTMLElement, PHONE: string) {
  if (root.dataset.inited) return;
  root.dataset.inited = "1";
  const $ = (id: string) => root.querySelector("#" + id);

      var PAGE_URL = window.location.href;

      function buildWhatsAppUrl(message) {
        return "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(message);
      }

      root.querySelectorAll("[data-wa-type]").forEach(function (el) {
        el.setAttribute("href", buildWhatsAppUrl("Hi, I need a quote for Screen & Glass Replacement. Page: " + PAGE_URL));
      });

      var deviceInput = $("service-device-input");
      var modeSelect = $("service-mode-select");
      var serviceWaCta = $("service-wa-cta");

      function updateServiceWaCta() {
        var device = deviceInput.value.trim() || "[Model not specified]";
        var msg = "Hi, I need a quote for Screen & Glass Replacement (" + modeSelect.value + ").\nDevice: " + device + "\nPage: " + PAGE_URL;
        serviceWaCta.setAttribute("href", buildWhatsAppUrl(msg));
      }

      deviceInput.addEventListener("input", updateServiceWaCta);
      modeSelect.addEventListener("change", updateServiceWaCta);
      updateServiceWaCta();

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
