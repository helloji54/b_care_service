// Shared pagination for the spare parts catalogue: 9 parts per page, numbered buttons below the list.
import { PAGE_SIZE } from "@/lib/part-cards";
export { PAGE_SIZE };

export function mountPager(anchor: HTMLElement, onGo: (page: number) => void): HTMLElement {
  const nav = document.createElement("nav");
  nav.id = "pagination";
  nav.setAttribute("aria-label", "Pagination");
  nav.className = "flex flex-wrap items-center justify-center gap-xs pt-md";
  anchor.insertAdjacentElement("afterend", nav);
  nav.addEventListener("click", (e) => {
    const t = (e.target as HTMLElement).closest<HTMLButtonElement>("button[data-page]");
    if (!t || t.disabled) return;
    onGo(Number(t.getAttribute("data-page")));
  });
  return nav;
}

// Only 3 page numbers at a time: 1-3, then 4-6, and so on.
export function pageList(page: number, pages: number): number[] {
  const start = Math.floor((page - 1) / 3) * 3 + 1;
  return Array.from({ length: Math.min(3, pages - start + 1) }, (_, i) => start + i);
}

export function renderPager(nav: HTMLElement, page: number, pages: number): void {
  if (pages <= 1) {
    nav.innerHTML = "";
    nav.classList.add("hidden");
    return;
  }
  nav.classList.remove("hidden");
  const base = "inline-flex items-center justify-center min-h-[40px] min-w-[40px] px-sm rounded-sm border font-label text-label-lg tabular-nums ";
  const idle = base + "bg-light-surface text-light-primary border-light-outline-variant hover:bg-light-surface-container-low";
  const active = base + "bg-light-primary text-light-on-primary border-light-primary";
  const off = base + "bg-light-surface text-light-on-surface-variant border-light-outline-variant opacity-50 cursor-not-allowed";
  let html = '<button type="button" data-page="' + (page - 1) + '" class="' + (page === 1 ? off : idle) + '"' + (page === 1 ? " disabled" : "") + ">Prev</button>";
  for (const i of pageList(page, pages)) {
    html += '<button type="button" data-page="' + i + '" class="' + (i === page ? active : idle) + '"' + (i === page ? ' aria-current="page"' : "") + ' aria-label="Page ' + i + '">' + i + "</button>";
  }
  html += '<button type="button" data-page="' + (page + 1) + '" class="' + (page === pages ? off : idle) + '"' + (page === pages ? " disabled" : "") + ">Next</button>";
  nav.innerHTML = html;
}
