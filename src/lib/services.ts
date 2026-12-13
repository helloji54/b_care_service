// Server-side loader for repair services (public read, protected by RLS).
import type { Availability, Service } from "@/data/services";

const URL_ = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "";

type Row = {
  id: string;
  slug: string;
  name: string;
  summary: string | null;
  availability: Availability;
  typical_time: string | null;
  image_path: string | null;
};

export async function fetchServices(): Promise<Service[]> {
  if (!URL_ || !KEY) return [];
  const select = "id,slug,name,summary,availability,typical_time,image_path";
  try {
    const res = await fetch(
      `${URL_}/rest/v1/services?select=${select}&is_published=eq.true&order=sort_order.asc,created_at.asc`,
      { headers: { apikey: KEY }, next: { revalidate: 60 }, signal: AbortSignal.timeout(4000) }
    );
    if (!res.ok) return [];
    return ((await res.json()) as Row[]).map((r) => ({
      id: r.id,
      slug: r.slug,
      name: r.name,
      summary: r.summary ?? "",
      availability: r.availability,
      time: r.typical_time ?? "",
      image: r.image_path ?? "",
    }));
  } catch {
    return [];
  }
}
