// Turns a <select> into a dropdown with a search box. The select stays the source of truth.
export function searchSelect(select: HTMLSelectElement, name: string): void {
  const box = document.createElement("div");
  box.className = "relative min-w-0";
  box.innerHTML =
    '<button type="button" aria-expanded="false" class="w-full min-h-[44px] px-md rounded-sm bg-light-surface text-light-on-surface border border-light-outline-variant text-left text-body-md truncate"></button>' +
    '<div class="hidden absolute left-0 right-0 z-20 mt-xs p-xs bg-light-surface border border-light-outline-variant rounded">' +
    '<input type="search" class="w-full min-h-[40px] px-sm rounded-sm border border-light-outline-variant text-body-md" />' +
    '<div class="max-h-[240px] overflow-y-auto"></div></div>';
  const button = box.querySelector("button")!;
  const panel = button.nextElementSibling as HTMLElement;
  const input = panel.querySelector("input")!;
  const list = input.nextElementSibling as HTMLElement;
  input.placeholder = "Search " + name;
  input.setAttribute("aria-label", "Search " + name);
  select.classList.add("hidden");
  select.insertAdjacentElement("afterend", box);

  const label = () => { button.textContent = (select.selectedOptions[0]?.textContent || "") + " ▾"; };
  const close = () => { panel.classList.add("hidden"); button.setAttribute("aria-expanded", "false"); };
  const draw = () => {
    const flat = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, ""); // "i phone" = "iPhone"
    const q = flat(input.value);
    list.innerHTML = "";
    Array.from(select.options).filter((o) => flat(o.textContent || "").includes(q)).forEach((o) => {
      const item = document.createElement("button");
      item.type = "button";
      item.className = "block w-full text-left px-sm min-h-[40px] rounded-sm text-body-md hover:bg-light-surface-container-low";
      item.textContent = o.textContent;
      item.addEventListener("click", () => { close(); select.value = o.value; select.dispatchEvent(new Event("change")); button.focus(); });
      list.appendChild(item);
    });
    if (!list.children.length) list.textContent = "No match";
  };
  button.addEventListener("click", () => {
    if (!panel.classList.contains("hidden")) return close();
    input.value = ""; draw();
    panel.classList.remove("hidden");
    button.setAttribute("aria-expanded", "true");
    input.focus();
  });
  input.addEventListener("input", (e) => { e.stopPropagation(); draw(); });
  box.addEventListener("keydown", (e) => { if (e.key === "Escape") { close(); button.focus(); } });
  box.addEventListener("click", (e) => e.preventDefault()); // keep the surrounding <label> out of it
  document.addEventListener("click", (e) => { if (!e.composedPath().includes(box)) close(); });
  // Options are rebuilt when another filter changes
  new MutationObserver(label).observe(select, { childList: true });
  select.addEventListener("change", label);
  label();
}
