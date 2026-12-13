// Shared look of the admin screens.
export const input =
  "w-full min-h-[44px] px-md py-sm rounded-sm bg-light-surface text-light-on-surface placeholder:text-light-outline border border-light-outline-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none text-body-md";
export const btnPrimary =
  "inline-flex items-center justify-center px-md py-sm min-h-[44px] rounded-sm bg-light-primary text-light-on-primary border border-light-primary hover:bg-light-secondary font-label text-label-lg disabled:opacity-50";
export const btnGhost =
  "inline-flex items-center justify-center px-md py-sm min-h-[44px] rounded-sm bg-light-surface text-light-on-surface border border-light-outline-variant hover:border-light-primary font-label text-label-lg disabled:opacity-50";
export const label = "font-label text-label-md text-light-on-surface";
export const slugify = (t: string) =>
  t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "part";
export function uniqueSlug(name: string): string {
  return `${slugify(name)}-${Math.random().toString(36).slice(2, 5)}`;
}
