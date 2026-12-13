import { NextResponse, type NextRequest } from "next/server";

// Private admin address. The admin screen is served ONLY at /<ADMIN_PATH> (secret, server-side env).
// Direct visits to /admin answer 404, and if ADMIN_PATH is not set the admin is switched off.
// The address is only a hiding place; real protection is the login + database Row Level Security.
export function proxy(request: NextRequest) {
  const secret = (process.env.ADMIN_PATH ?? "").replace(/^\/+|\/+$/g, "");
  const path = request.nextUrl.pathname.replace(/\/+$/, "") || "/";

  if (secret.length >= 12 && path === `/${secret}`) {
    const headers = new Headers(request.headers);
    headers.set("x-admin-gate", secret);
    const url = request.nextUrl.clone();
    url.pathname = "/admin";
    const res = NextResponse.rewrite(url, { request: { headers } });
    res.headers.set("X-Robots-Tag", "noindex, nofollow");
    res.headers.set("Cache-Control", "no-store");
    return res;
  }

  if (path === "/admin" || path.startsWith("/admin/")) {
    if (secret.length >= 12 && request.headers.get("x-admin-gate") === secret) return NextResponse.next();
    return new NextResponse("Not found", { status: 404 });
  }

  return NextResponse.next();
}

export const config = { matcher: ["/((?!_next/static|_next/image|images|fonts|favicon.ico|icon.svg).*)"] };
