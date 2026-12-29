// @ts-nocheck
// Behaviour ported 1:1 from the Stitch HTML screen (spare-parts, desktop). Scoped to one variant root.
import { BRAND_LOGO as BRAND_LOGO_DATA } from "@/data/parts";
import { readParts, orderCategories } from "@/data/parts-client";
import { searchParts } from "@/lib/search";
import { searchFeedback } from "./search-feedback";
import { searchSelect } from "./search-select";
import { PAGE_SIZE, mountPager, renderPager } from "./pager";
import { desktopCardHtml } from "@/lib/part-cards";

export function initSparePartsDesktop(root: HTMLElement, PHONE: string) {
  if (root.dataset.inited) return;
  root.dataset.inited = "1";
  const $ = (id: string) => root.querySelector("#" + id);

      var PAGE_URL = window.location.href;

      function buildWhatsAppUrl(message) {
        return "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(message);
      }

      root.querySelectorAll("[data-wa-type]").forEach(function (el) {
        el.setAttribute("href", buildWhatsAppUrl("Hi, I would like to enquire about a spare part. Page: " + PAGE_URL));
      });

      // Data comes from src/data/parts.ts (single source for pages, sitemap and this catalogue)
      var PARTS_DATA = readParts();
      var BRAND_LOGO = {};
      Object.keys(BRAND_LOGO_DATA).forEach(function (k) { BRAND_LOGO[k] = BRAND_LOGO_DATA[k].replace("/images/brands/", "").replace(".svg", ""); });
      var PARTS = PARTS_DATA.map(function (p) { return Object.assign({}, p); });
      var SLUGS = {};
      PARTS_DATA.forEach(function (p) { SLUGS[p.id] = p.slug; });

      var MODELS_BY_BRAND = {
        "all": ["iPhone 14 Pro", "iPhone 13", "iPhone 12", "Galaxy S23 Ultra", "Galaxy A54", "Pixel 7 Pro", "OnePlus 11"],
        "Apple": ["iPhone 14 Pro", "iPhone 13", "iPhone 12"],
        "Samsung": ["Galaxy S23 Ultra", "Galaxy A54"],
        "Google Pixel": ["Pixel 7 Pro"],
        "OnePlus": ["OnePlus 11"]
      };

      var searchInput = $("search-input");
      var brandSelect = $("filter-brand");
      var modelSelect = $("filter-model");
      var categorySelect = $("filter-category");
      var qualitySelect = $("filter-quality");
      var stockSelect = $("filter-stock");
      var priceSelect = $("filter-price");
      var sortSelect = $("sort-select");
      var clearBtn = $("clear-filters-btn");
      var emptyResetBtn = $("empty-reset-btn");
      var gridEl = $("parts-grid");
      var noResultsEl = $("no-results-state");
      var resultsCountEl = $("results-count");

      function stockBadgeClass(stock) {
        if (stock === "In stock") return "bg-light-in-stock-container text-light-on-in-stock-container";
        if (stock === "Low stock") return "bg-light-low-stock-container text-light-on-low-stock-container";
        return "bg-light-error-container text-light-on-error-container";
      }

      var page = 1;
      var pagerEl = mountPager(gridEl, function (n) { page = n; drawParts(); gridEl.scrollIntoView({ block: "start" }); });
      function renderParts() { page = 1; drawParts(); }

      function drawParts() {
        var q = searchInput.value.trim().toLowerCase();
        var brand = brandSelect.value;
        var model = modelSelect.value;
        var category = categorySelect.value;
        var quality = qualitySelect.value;
        var stock = stockSelect.value;
        var price = priceSelect.value;
        var sort = sortSelect.value;

        var filtered = PARTS.filter(function (p) {
          if (brand !== "all" && p.brand !== brand) return false;
          if (model !== "all" && p.model !== model) return false;
          if (category !== "all" && p.category !== category) return false;
          if (quality !== "all" && p.quality !== quality) return false;
          if (stock !== "all" && p.stock !== stock) return false;
          if (price === "under-40" && p.price >= 3400) return false;
          if (price === "40-100" && (p.price < 3400 || p.price > 8500)) return false;
          if (price === "over-100" && p.price <= 8500) return false;
          return true;
        });
        var found = searchParts(filtered, q);
        filtered = found.rows;

        filtered.sort(function (a, b) {
          if (sort === "price-asc") return a.price - b.price;
          if (sort === "price-desc") return b.price - a.price;
          if (sort === "name-asc") return a.title.localeCompare(b.title);
          return 0; // keep database order (ids are not numbers)
        });

        var pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
        if (page > pages) page = pages;
        var from = (page - 1) * PAGE_SIZE;
        var shown = filtered.slice(from, from + PAGE_SIZE);
        resultsCountEl.textContent = filtered.length === 0 ? "Showing 0 of " + PARTS.length + " spare parts"
          : "Showing " + (from + 1) + "-" + (from + shown.length) + " of " + filtered.length + (found.related ? " related spare parts" : " spare parts");
        renderPager(pagerEl, page, pages);

        if (filtered.length === 0) {
          gridEl.innerHTML = "";
          gridEl.classList.add("hidden");
          noResultsEl.classList.remove("hidden");
          return;
        }

        noResultsEl.classList.add("hidden");
        gridEl.classList.remove("hidden");

        gridEl.innerHTML = shown.map(function (p) { return desktopCardHtml(p, PHONE, PAGE_URL); }).join("");
      }

      // Faceted filters: the category list follows the chosen brand, the brand list follows the chosen
      // category, and the model list follows both. Counts show how many parts each option will return.
      function updateModelOptions() {
        var ORDER_CATS = orderCategories(PARTS_DATA);
        function uniq(list) { var out = []; list.forEach(function (x) { if (out.indexOf(x) === -1) out.push(x); }); return out; }
        function fill(sel, allLabel, values, list, key, keep) {
          sel.innerHTML = "";
          var first = document.createElement("option");
          first.value = "all"; first.textContent = allLabel; sel.appendChild(first);
          values.forEach(function (v) {
            var o = document.createElement("option");
            o.value = v;
            o.textContent = v + " (" + list.filter(function (p) { return p[key] === v; }).length + ")";
            sel.appendChild(o);
          });
          sel.value = values.indexOf(keep) !== -1 ? keep : "all";
        }
        var brand = brandSelect.value, category = categorySelect.value, model = modelSelect.value;
        // Brand, then model, then category
        fill(brandSelect, "All brands", uniq(PARTS.map(function (p) { return p.brand; })), PARTS, "brand", brand);
        brand = brandSelect.value;
        var byBrand = PARTS.filter(function (p) { return brand === "all" || p.brand === brand; });
        fill(modelSelect, "All models", uniq(byBrand.map(function (p) { return p.model; }).filter(Boolean)), byBrand, "model", model);
        model = modelSelect.value;
        var byModel = byBrand.filter(function (p) { return model === "all" || p.model === model; });
        fill(categorySelect, "All categories", ORDER_CATS.filter(function (c) { return byModel.some(function (p) { return p.category === c; }); }), byModel, "category", category);
      }

      function resetAllFilters() {
        searchInput.value = "";
        brandSelect.value = "all";
        categorySelect.value = "all";
        modelSelect.value = "all";
        updateModelOptions();
        qualitySelect.value = "all";
        stockSelect.value = "all";
        priceSelect.value = "all";
        sortSelect.value = "featured";
        renderParts();
      }

      brandSelect.addEventListener("change", function () {
        updateModelOptions();
        renderParts();
      });

      [modelSelect, categorySelect].forEach(function (el) {
        el.addEventListener("change", function () {
          updateModelOptions();
          renderParts();
        });
      });
      [qualitySelect, stockSelect, priceSelect, sortSelect].forEach(function (el) {
        el.addEventListener("change", renderParts);
      });
      searchFeedback(searchInput, [brandSelect, modelSelect, categorySelect], resultsCountEl, gridEl, renderParts);
      clearBtn.addEventListener("click", resetAllFilters);
      emptyResetBtn.addEventListener("click", resetAllFilters);

      var qs = new URLSearchParams(window.location.search);
      if (qs.get("brand")) { brandSelect.value = qs.get("brand"); updateModelOptions(); }
      if (qs.get("category")) { categorySelect.value = qs.get("category"); }
      updateModelOptions();
      renderParts();

      searchSelect(brandSelect, "brand");
      searchSelect(modelSelect, "model");
      searchSelect(categorySelect, "category");
      // Reset changes values without a change event
      [clearBtn, emptyResetBtn].forEach(function (el) { el.addEventListener("click", updateModelOptions); });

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
