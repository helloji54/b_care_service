import { BRAND_LOGO, type SparePart } from "@/data/parts";
import { readParts, orderCategories } from "@/data/parts-client";

let PARTS: SparePart[] = [];
import { PAGE_SIZE, mountPager, renderPager } from "./pager";
import { wireDrawer } from "./drawer";
import { mobileCardHtml as card } from "@/lib/part-cards";


let CATEGORIES: string[] = [];
const STOCKS = ["In stock", "Low stock", "Out of stock"];

function fill(sel: HTMLSelectElement, allLabel: string, values: string[], list: SparePart[], key: keyof SparePart, keep: string): void {
  sel.innerHTML = "";
  const first = document.createElement("option");
  first.value = "all";
  first.textContent = allLabel;
  sel.appendChild(first);
  values.forEach((v) => {
    const o = document.createElement("option");
    o.value = v;
    o.textContent = v + " (" + list.filter((p) => p[key] === v).length + ")";
    sel.appendChild(o);
  });
  sel.value = values.indexOf(keep) !== -1 ? keep : "all";
}

export function initSparePartsMobile(root: HTMLElement): void {
  if (root.dataset.inited) return;
  root.dataset.inited = "1";
  PARTS = readParts();
  CATEGORIES = orderCategories(PARTS);
  wireDrawer(root);
  const search = root.querySelector<HTMLInputElement>("#m-search");
  const brand = root.querySelector<HTMLSelectElement>("#m-brand");
  const category = root.querySelector<HTMLSelectElement>("#m-category");
  const stock = root.querySelector<HTMLSelectElement>("#m-stock");
  const count = root.querySelector<HTMLElement>("#m-count");
  const list = count?.nextElementSibling as HTMLElement | null;
  if (!search || !brand || !category || !stock || !count || !list) return;

  // Faceted lists: categories follow the brand, brands follow the category, stock follows both.
  function refreshOptions() {
    let b = brand!.value, c = category!.value;
    const s = stock!.value;
    const byBrand = PARTS.filter((p) => b === "all" || p.brand === b);
    fill(category!, "All categories", CATEGORIES.filter((x) => byBrand.some((p) => p.category === x)), byBrand, "category", c);
    c = category!.value;
    const byCat = PARTS.filter((p) => c === "all" || p.category === c);
    const brands = Array.from(new Set(PARTS.map((p) => p.brand))); // all brands stay selectable; the count follows the category
    fill(brand!, "All brands", brands, byCat, "brand", b);
    b = brand!.value;
    const both = byCat.filter((p) => b === "all" || p.brand === b);
    fill(stock!, "All stock", STOCKS.filter((x) => both.some((p) => p.stock === x)), both, "stock", s);
  }

  refreshOptions();
  const params = new URLSearchParams(window.location.search);
  if (params.get("brand")) brand.value = params.get("brand")!;
  if (params.get("category")) category.value = params.get("category")!;

  let page = 1;
  const pagerEl = mountPager(list!, (n) => { page = n; draw(); list!.scrollIntoView({ block: "start" }); });
  function render() { page = 1; draw(); }
  function draw() {
    refreshOptions();
    const q = search!.value.trim().toLowerCase();
    const rows = PARTS.filter((p) => {
      if (brand!.value !== "all" && p.brand !== brand!.value) return false;
      if (category!.value !== "all" && p.category !== category!.value) return false;
      if (stock!.value !== "all" && p.stock !== stock!.value) return false;
      if (q && (p.title + " " + p.brand + " " + p.model + " " + p.fits + " " + p.sku).toLowerCase().indexOf(q) === -1) return false;
      return true;
    });
    const pages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
    if (page > pages) page = pages;
    const from = (page - 1) * PAGE_SIZE;
    const shown = rows.slice(from, from + PAGE_SIZE);
    count!.textContent = rows.length ? "Showing " + (from + 1) + "-" + (from + shown.length) + " of " + rows.length + " spare parts" : "Showing 0 of " + PARTS.length + " spare parts";
    renderPager(pagerEl, page, pages);
    list!.innerHTML = rows.length
      ? shown.map(card).join("")
      : '<p class="font-body text-body-md text-light-on-surface-variant p-md bg-light-surface border border-light-outline-variant rounded">No matching spare parts found. Change the filters or search again.</p>';
    renderBrowse();
  }

  // Brand first, then the categories inside that brand
  // The empty box is rendered by the server (reserves space, no layout shift); fall back to creating it.
  const browse: HTMLElement = (() => {
    const found = root.querySelector<HTMLElement>("#brand-browse");
    if (found) return found;
    const made = document.createElement("div");
    made.id = "brand-browse";
    brand.parentElement!.parentElement!.insertBefore(made, brand.parentElement);
    return made;
  })();
  // Drop the reserved height once the visitor starts filtering (their action may legitimately change it).
  ["click", "input", "change"].forEach((ev) => root.addEventListener(ev, () => { browse.style.minHeight = ""; }, { once: true }));
  const CARD = "bg-light-surface border border-light-outline-variant rounded p-md flex flex-col gap-sm";
  function renderBrowse() {
    const b = brand!.value, c = category!.value;
    if (b === "all") {
      const brands = Array.from(new Set(PARTS.map((p) => p.brand)));
      browse.innerHTML =
        '<div class="' + CARD + '"><h2 class="font-title text-title-md text-light-on-surface">Shop by brand</h2><div class="grid grid-cols-2 gap-sm">' +
        brands.map((x) =>
          '<button type="button" data-browse-brand="' + x + '" class="flex items-center gap-sm p-sm min-h-[56px] rounded-sm border border-light-outline-variant bg-light-surface text-left">' +
          (BRAND_LOGO[x] ? '<img src="' + (BRAND_LOGO[x] || "") + '" alt="" width="24" height="24" class="w-6 h-6 shrink-0" />' : "") +
          '<span><span class="block font-title text-title-md text-light-on-surface">' + x + '</span>' +
          '<span class="block font-label text-label-sm text-light-on-surface-variant">' + PARTS.filter((p) => p.brand === x).length + " parts</span></span></button>"
        ).join("") + "</div></div>";
      return;
    }
    const inBrand = PARTS.filter((p) => p.brand === b);
    const chip = (value: string, label: string, n: number) => {
      const on = c === value;
      return '<button type="button" data-browse-cat="' + value + '" aria-pressed="' + on + '" class="px-md py-sm min-h-[40px] rounded-sm border font-label text-label-lg ' +
        (on ? "bg-light-primary text-light-on-primary border-light-primary" : "bg-light-surface text-light-on-surface border-light-outline-variant") + '">' + label + " (" + n + ")</button>";
    };
    browse.innerHTML =
      '<div class="' + CARD + '"><div class="flex items-center gap-sm">' +
      '<button type="button" data-browse-reset class="px-sm py-xs min-h-[40px] rounded-sm border border-light-outline-variant font-label text-label-lg text-light-primary">&larr; All brands</button>' +
      (BRAND_LOGO[b] ? '<img src="' + (BRAND_LOGO[b] || "") + '" alt="" width="24" height="24" class="w-6 h-6" />' : "") +
      '<h2 class="font-title text-title-md text-light-on-surface">' + b + "</h2></div>" +
      '<p class="font-label text-label-md text-light-on-surface-variant">Choose a category</p><div class="flex flex-wrap gap-sm">' +
      chip("all", "All", inBrand.length) +
      CATEGORIES.filter((x) => inBrand.some((p) => p.category === x)).map((x) => chip(x, x, inBrand.filter((p) => p.category === x).length)).join("") +
      "</div></div>";
  }
  browse.addEventListener("click", (e) => {
    const t = (e.target as HTMLElement).closest("[data-browse-brand],[data-browse-cat],[data-browse-reset]");
    if (!t) return;
    if (t.hasAttribute("data-browse-reset")) { brand!.value = "all"; category!.value = "all"; brand!.dispatchEvent(new Event("change")); }
    else if (t.hasAttribute("data-browse-brand")) { brand!.value = t.getAttribute("data-browse-brand")!; brand!.dispatchEvent(new Event("change")); }
    else { category!.value = t.getAttribute("data-browse-cat")!; category!.dispatchEvent(new Event("change")); }
  });
  search.addEventListener("input", render);
  [brand, category, stock].forEach((el) => el.addEventListener("change", render));
  render();
}
