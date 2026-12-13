import { PHOTOS, type PhotoId } from "@/data/photos";

// Repair services as stored in the database (managed from the admin panel).
export type Availability = "in_shop" | "doorstep" | "both";

export interface Service {
  id: string;
  slug: string;
  name: string;
  summary: string;
  availability: Availability;
  time: string;
  // "local:<photo id>" (photo shipped with the site), a storage path, or "" for no photo
  image: string;
}

export const AVAILABILITY_LABEL: Record<Availability, string> = {
  both: "In-shop & Doorstep",
  doorstep: "Doorstep",
  in_shop: "In-shop only",
};

export type ServiceImage = { kind: "local"; id: PhotoId } | { kind: "remote"; path: string } | null;

export function serviceImage(image: string): ServiceImage {
  if (!image) return null;
  if (image.startsWith("local:")) {
    const id = image.slice(6) as PhotoId;
    return id in PHOTOS ? { kind: "local", id } : null;
  }
  return { kind: "remote", path: image };
}
