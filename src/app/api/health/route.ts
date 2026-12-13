import { NextResponse } from "next/server";

// Keep-alive check for uptime monitors and the daily Vercel cron.
// It reads one tiny row from the database, which counts as activity so the free Supabase project is not paused.
export const dynamic = "force-dynamic";

export async function GET() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "";
  const headers = { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" };
  if (!url || !key) return NextResponse.json({ ok: false }, { status: 503, headers });
  try {
    const res = await fetch(`${url}/rest/v1/categories?select=id&limit=1`, {
      headers: { apikey: key },
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    return NextResponse.json({ ok: res.ok }, { status: res.ok ? 200 : 503, headers });
  } catch {
    return NextResponse.json({ ok: false }, { status: 503, headers });
  }
}
