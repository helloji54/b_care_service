// @ts-nocheck
// Behaviour ported 1:1 from the Stitch HTML screen (spare-parts, desktop). Scoped to one variant root.
import { BRAND_LOGO as BRAND_LOGO_DATA } from "@/data/parts";
import { readParts, orderCategories } from "@/data/parts-client";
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
          if (q) {
            var hay = (p.title + " " + p.brand + " " + p.model + " " + p.fits + " " + p.sku).toLowerCase();
            if (hay.indexOf(q) === -1) return false;
          }
          return true;
        });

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
          : "Showing " + (from + 1) + "-" + (from + shown.length) + " of " + filtered.length + " spare parts";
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
        var byBrand = PARTS.filter(function (p) { return brand === "all" || p.brand === brand; });
        var cats = ORDER_CATS.filter(function (c) { return byBrand.some(function (p) { return p.category === c; }); });
        fill(categorySelect, "All categories", cats, byBrand, "category", category);
        category = categorySelect.value;
        var byCat = PARTS.filter(function (p) { return category === "all" || p.category === category; });
        var brands = uniq(PARTS.map(function (p) { return p.brand; })); // all brands stay selectable; the count follows the category
        fill(brandSelect, "All brands", brands, byCat, "brand", brand);
        brand = brandSelect.value;
        var byBoth = byCat.filter(function (p) { return brand === "all" || p.brand === brand; });
        fill(modelSelect, "All models", uniq(byBoth.map(function (p) { return p.model; })), byBoth, "model", model);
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
      searchInput.addEventListener("input", renderParts);
      clearBtn.addEventListener("click", resetAllFilters);
      emptyResetBtn.addEventListener("click", resetAllFilters);

      var qs = new URLSearchParams(window.location.search);
      if (qs.get("brand")) { brandSelect.value = qs.get("brand"); updateModelOptions(); }
      if (qs.get("category")) { categorySelect.value = qs.get("category"); }
      updateModelOptions();
      renderParts();

      // Brand first, then the categories inside that brand
      var browseEl = root.querySelector("#brand-browse");
      if (!browseEl) {
        browseEl = document.createElement("div");
        browseEl.id = "brand-browse";
        gridEl.parentElement.insertBefore(browseEl, gridEl.parentElement.firstChild);
      }
      var BROWSE_CATS = orderCategories(PARTS_DATA);
      var CARD = "bg-light-surface border border-light-outline-variant rounded p-md flex flex-col gap-sm";
      function renderBrowse() {
        var brand = brandSelect.value, category = categorySelect.value, html;
        if (brand === "all") {
          var brands = [];
          PARTS.forEach(function (p) { if (brands.indexOf(p.brand) === -1) brands.push(p.brand); });
          html = '<div class="' + CARD + '"><h2 class="font-title text-title-md text-light-on-surface">Shop by brand</h2>' +
            '<div class="grid grid-cols-2 lg:grid-cols-4 gap-sm">' + brands.map(function (b) {
              var n = PARTS.filter(function (p) { return p.brand === b; }).length;
              return '<button type="button" data-browse-brand="' + b + '" class="flex items-center gap-sm p-sm min-h-[56px] rounded-sm border border-light-outline-variant bg-light-surface hover:border-light-primary text-left">' +
                (BRAND_LOGO[b] ? '<img src="/images/brands/' + BRAND_LOGO[b] + '.svg" alt="" width="24" height="24" class="w-6 h-6 shrink-0" />' : "") +
                '<span><span class="block font-title text-title-md text-light-on-surface">' + b + '</span>' +
                '<span class="block font-label text-label-sm text-light-on-surface-variant">' + n + ' parts</span></span></button>';
            }).join("") + '</div></div>';
        } else {
          var inBrand = PARTS.filter(function (p) { return p.brand === brand; });
          var chip = function (value, label, n) {
            var on = category === value;
            return '<button type="button" data-browse-cat="' + value + '" aria-pressed="' + on + '" class="px-md py-sm min-h-[40px] rounded-sm border font-label text-label-lg ' +
              (on ? 'bg-light-primary text-light-on-primary border-light-primary' : 'bg-light-surface text-light-on-surface border-light-outline-variant hover:border-light-primary') + '">' + label + ' (' + n + ')</button>';
          };
          html = '<div class="' + CARD + '"><div class="flex items-center gap-sm">' +
            '<button type="button" data-browse-reset class="px-sm py-xs min-h-[40px] rounded-sm border border-light-outline-variant font-label text-label-lg text-light-primary hover:bg-light-surface-container-low">&larr; All brands</button>' +
            (BRAND_LOGO[brand] ? '<img src="/images/brands/' + BRAND_LOGO[brand] + '.svg" alt="" width="24" height="24" class="w-6 h-6" />' : "") +
            '<h2 class="font-title text-title-md text-light-on-surface">' + brand + '</h2></div>' +
            '<p class="font-label text-label-md text-light-on-surface-variant">Choose a category</p>' +
            '<div class="flex flex-wrap gap-sm">' + chip("all", "All", inBrand.length) +
            BROWSE_CATS.filter(function (c) { return inBrand.some(function (p) { return p.category === c; }); }).map(function (c) {
              return chip(c, c, inBrand.filter(function (p) { return p.category === c; }).length);
            }).join("") + '</div></div>';
        }
        browseEl.innerHTML = html;
      }
      ["click", "input", "change"].forEach(function (ev) { root.addEventListener(ev, function () { browseEl.style.minHeight = ""; }, { once: true }); });
      browseEl.addEventListener("click", function (e) {
        var t = e.target.closest("[data-browse-brand],[data-browse-cat],[data-browse-reset]");
        if (!t) return;
        if (t.hasAttribute("data-browse-reset")) {
          brandSelect.value = "all"; categorySelect.value = "all";
          brandSelect.dispatchEvent(new Event("change"));
        } else if (t.hasAttribute("data-browse-brand")) {
          brandSelect.value = t.getAttribute("data-browse-brand");
          brandSelect.dispatchEvent(new Event("change"));
        } else {
          categorySelect.value = t.getAttribute("data-browse-cat");
          categorySelect.dispatchEvent(new Event("change"));
        }
      });
      [brandSelect, categorySelect].forEach(function (el) { el.addEventListener("change", renderBrowse); });
      [clearBtn, emptyResetBtn].forEach(function (el) { el.addEventListener("click", function () { setTimeout(renderBrowse, 0); }); });
      renderBrowse();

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
