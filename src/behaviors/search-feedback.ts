import { BUSINESS_CONFIG } from "@/config/business";

// "Searching…" loader and scroll to the results after a search or a filter change.
export function searchFeedback(
  input: HTMLInputElement,
  selects: HTMLSelectElement[],
  count: HTMLElement,
  results: HTMLElement,
  render: () => void
): void {
  const status = document.createElement("div");
  status.setAttribute("aria-live", "polite");
  status.style.scrollMarginTop = "80px"; // stays clear of the sticky header
  count.insertAdjacentElement("beforebegin", status);
  let timer = 0;

  // Below the list: ask for a part on WhatsApp, with what was searched or selected already typed
  const ask = document.createElement("a");
  ask.textContent = "Can’t find your part? Ask on WhatsApp";
  ask.className = "flex items-center justify-center min-h-[48px] mt-md px-md rounded-sm border border-light-primary text-light-primary font-label text-label-lg text-center";
  ask.target = "_blank";
  ask.rel = "noopener noreferrer";
  const setLink = () => {
    const wanted = [...selects.slice(0, 3).map((s) => (s.value === "all" ? "" : s.value)), input.value.trim()].filter(Boolean).join(" ");
    ask.href = "https://wa.me/" + BUSINESS_CONFIG.phoneE164 + "?text=" + encodeURIComponent("Hi, I need a spare part: " + wanted);
  };
  setLink();
  ask.addEventListener("click", setLink); // picks up the latest search and filters
  results.parentElement?.appendChild(ask);

  function run(delay: number, work?: () => void) {
    clearTimeout(timer);
    status.innerHTML =
      '<p class="flex items-center justify-center gap-sm py-sm text-body-md text-light-primary">' +
      '<span aria-hidden="true" class="inline-block w-5 h-5 rounded-full border-2 border-light-primary animate-spin motion-reduce:animate-none" style="border-top-color:transparent"></span>Searching…</p>';
    results.style.opacity = "0.35";
    timer = window.setTimeout(() => {
      work?.();
      status.innerHTML = "";
      results.style.opacity = "";
      status.scrollIntoView({ behavior: "smooth", block: "start" });
    }, delay);
  }

  input.addEventListener("input", () => {
    if (input.value.trim()) return run(900, render); // waits until typing stops
    clearTimeout(timer);
    status.innerHTML = "";
    results.style.opacity = "";
    render();
  });
  input.addEventListener("keydown", (e) => {
    if (e.key !== "Enter") return;
    e.preventDefault();
    input.blur(); // closes the phone keyboard
    run(400, render);
  });
  selects.forEach((s) => s.addEventListener("change", () => run(400)));
}
