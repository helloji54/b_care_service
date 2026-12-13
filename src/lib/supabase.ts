import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Public values only (URL + publishable key). Security comes from Row Level Security in the database.
const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "";

let client: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient {
  if (!url || !key) throw new Error("Supabase is not configured (missing env values).");
  if (!client) client = createClient(url, key);
  return client;
}

// Admin signs in with a short user ID (database user "<id>@bcare-admin.com") or with a full email address.
export const toEmail = (id: string) => {
  const v = id.trim().toLowerCase();
  return v.includes("@") ? v : `${v}@bcare-admin.com`;
};

export const IMAGE_BUCKET = "product-images";
export const publicImageUrl = (path: string) => `${url}/storage/v1/object/public/${IMAGE_BUCKET}/${path}`;
