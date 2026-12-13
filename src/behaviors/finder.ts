import { finderData, finderPartsHref } from "@/data/finder";
import { readParts } from "@/data/parts-client";

interface FinderIds {
  brand: string;
  model: string;
  part: string;
  view: string;
  wa: string;
}

function fill(sel: HTMLSelectElement, items: { value: string; label: string }[], keep?: string) {
  sel.innerHTML = "";
  items.forEach((i) => {
    const o = document.createElement("option");
    o.value = i.value;
    o.textContent = i.label;
    sel.appendChild(o);
  });
  if (keep && items.some((i) => i.value === keep)) sel.value = keep;
}

// Quick part finder, driven by the real catalogue: brand changes the model list, both buttons follow the choices.
export function wireFinder(root: HTMLElement, ids: FinderIds, phone: string): void {
  const brand = root.querySelector<HTMLSelectElement>("#" + ids.brand);
  const model = root.querySelector<HTMLSelectElement>("#" + ids.model);
  const part = root.querySelector<HTMLSelectElement>("#" + ids.part);
  const view = root.querySelector<HTMLAnchorElement>("#" + ids.view);
  const wa = root.querySelector<HTMLAnchorElement>("#" + ids.wa);
  if (!brand || !model || !part || !view || !wa) return;

  const data = finderData(readParts());
  const modelItems = (b: string) => [
    { value: "", label: "Not sure / any model" },
    ...(data.models[b] || []).map((m) => ({ value: m, label: m })),
  ];

  // Rebuild from the catalogue so the lists always match (also fixes values a browser restored after reload).
  fill(brand, data.brands.map((b) => ({ value: b, label: b })), brand.value);
  fill(part, data.categories.map((c) => ({ value: c, label: c })), part.value);
  fill(model, modelItems(brand.value), model.value);

  const update = () => {
    view.setAttribute("href", finderPartsHref(brand.value, part.value));
    const msg =
      "Hi, I am looking for: " + part.value + " for " + brand.value + (model.value ? " " + model.value : "") +
      ". Page: " + window.location.href;
    wa.setAttribute("href", "https://wa.me/" + phone + "?text=" + encodeURIComponent(msg));
  };

  brand.addEventListener("change", () => {
    fill(model, modelItems(brand.value));
    update();
  });
  model.addEventListener("change", update);
  part.addEventListener("change", update);
  update();
}
