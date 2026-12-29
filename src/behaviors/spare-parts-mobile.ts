import { type SparePart } from "@/data/parts";
import { readParts, orderCategories } from "@/data/parts-client";

let PARTS: SparePart[] = [];
import { searchParts } from "@/lib/search";
import { searchFeedback } from "./search-feedback";
import { searchSelect } from "./search-select";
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

  const model = document.createElement("select");
  model.setAttribute("aria-label", "Filter by model");
  brand.insertAdjacentElement("afterend", model);

  // Brand, then model, then category, then stock
  function refreshOptions() {
    fill(brand!, "All brands", Array.from(new Set(PARTS.map((p) => p.brand))), PARTS, "brand", brand!.value);
    const byBrand = PARTS.filter((p) => brand!.value === "all" || p.brand === brand!.value);
    fill(model, "All models", Array.from(new Set(byBrand.map((p) => p.model).filter(Boolean))), byBrand, "model", model.value);
    const byModel = byBrand.filter((p) => model.value === "all" || p.model === model.value);
    fill(category!, "All categories", CATEGORIES.filter((x) => byModel.some((p) => p.category === x)), byModel, "category", category!.value);
    const byCat = byModel.filter((p) => category!.value === "all" || p.category === category!.value);
    fill(stock!, "All stock", STOCKS.filter((x) => byCat.some((p) => p.stock === x)), byCat, "stock", stock!.value);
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
    const q = search!.value.trim();
    const picked = PARTS.filter((p) => {
      if (brand!.value !== "all" && p.brand !== brand!.value) return false;
      if (model.value !== "all" && p.model !== model.value) return false;
      if (category!.value !== "all" && p.category !== category!.value) return false;
      if (stock!.value !== "all" && p.stock !== stock!.value) return false;
      return true;
    });
    const { rows, related } = searchParts(picked, q);
    const pages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
    if (page > pages) page = pages;
    const from = (page - 1) * PAGE_SIZE;
    const shown = rows.slice(from, from + PAGE_SIZE);
    count!.textContent = rows.length ? "Showing " + (from + 1) + "-" + (from + shown.length) + " of " + rows.length + (related ? " related spare parts" : " spare parts") : "Showing 0 of " + PARTS.length + " spare parts";
    renderPager(pagerEl, page, pages);
    list!.innerHTML = rows.length
      ? shown.map(card).join("")
      : '<p class="font-body text-body-md text-light-on-surface-variant p-md bg-light-surface border border-light-outline-variant rounded">No matching spare parts found. Change the filters or search again.</p>';
  }

  searchFeedback(search, [brand, model, category, stock], count, list, render);
  [brand, model, category, stock].forEach((el) => el.addEventListener("change", render));
  render();
  searchSelect(brand, "brand");
  searchSelect(model, "model");
  searchSelect(category, "category");
}
