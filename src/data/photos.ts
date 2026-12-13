// Site photos (public/images/photos). Each has resized webp files: <id>-<width>.webp
// These are illustrative photos, not pictures of the shop. Replace with real shop photos when available
// (keep the same file names, or change them here). Alt text describes what is visible.
export type PhotoId = "hero" | "workshop" | "screen-repair" | "battery-repair" | "charging-port-repair" | "doorstep-repair";

export const PHOTOS: Record<PhotoId, { widths: number[]; width: number; height: number; focus: string; alt: string }> = {
  hero: { widths: [640, 1000, 1600], width: 1600, height: 1067, focus: "center 30%", alt: "Technician opening an iPhone to replace the battery at a repair bench" },
  workshop: { widths: [640, 1000], width: 1000, height: 668, focus: "center", alt: "Repair technicians working at benches in a phone repair workshop" },
  "screen-repair": { widths: [640, 1000], width: 1000, height: 666, focus: "center", alt: "Gloved technician lifting a new display out with tweezers next to a cracked phone screen" },
  "battery-repair": { widths: [640, 1000], width: 1000, height: 750, focus: "center", alt: "Gloved hands lifting a phone battery out of an opened phone" },
  "charging-port-repair": { widths: [640, 1000], width: 1000, height: 1000, focus: "center 70%", alt: "Technician repairing a phone charging port under a microscope" },
  "doorstep-repair": { widths: [640, 1000], width: 1000, height: 667, focus: "center 35%", alt: "Technician repairing a phone at the customer's home while the customer watches" },
};
