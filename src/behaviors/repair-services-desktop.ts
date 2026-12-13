// @ts-nocheck
// Behaviour ported 1:1 from the Stitch HTML screen (repair-services, desktop). Scoped to one variant root.
export function initRepairServicesDesktop(root: HTMLElement, PHONE: string) {
  if (root.dataset.inited) return;
  root.dataset.inited = "1";
  const $ = (id: string) => root.querySelector("#" + id);

      var PAGE_URL = window.location.href;

      function buildWhatsAppUrl(message) {
        return "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(message);
      }

      root.querySelectorAll("[data-wa-service]").forEach(function (el) {
        var msg = "Hi, I need a quote for " + el.getAttribute("data-wa-service") + ". Page: " + PAGE_URL;
        el.setAttribute("href", buildWhatsAppUrl(msg));
      });

      root.querySelectorAll("[data-wa-type]").forEach(function (el) {
        var msg = "Hi, I would like to enquire about a mobile repair service. Page: " + PAGE_URL;
        el.setAttribute("href", buildWhatsAppUrl(msg));
      });

      // Service availability filter
      var filterBtns = root.querySelectorAll(".service-filter-btn");
      var cards = root.querySelectorAll("#services-grid article");

      filterBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          var filter = btn.getAttribute("data-filter");
          filterBtns.forEach(function (b) {
            if (b === btn) {
              b.className = "service-filter-btn px-md py-sm min-h-[40px] rounded-sm bg-light-primary text-light-on-primary border border-light-primary font-label text-label-lg";
            } else {
              b.className = "service-filter-btn px-md py-sm min-h-[40px] rounded-sm bg-light-surface text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low font-label text-label-lg";
            }
          });
          cards.forEach(function (card) {
            var avail = card.getAttribute("data-availability");
            if (filter === "all" || avail === filter) {
              card.classList.remove("hidden");
            } else {
              card.classList.add("hidden");
            }
          });
        });
      });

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
