import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { KNOWN_EN_ROUTES } from "@/lib/en-routes";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const normalized =
    pathname.length > 1 && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;

  if (!KNOWN_EN_ROUTES.has(normalized)) {
    return NextResponse.rewrite(new URL("/en/not-found", request.url), { status: 404 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/en/:path+",
};
