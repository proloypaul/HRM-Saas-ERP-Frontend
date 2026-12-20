import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const TENANT_ACCESS_COOKIE = "hrm_access_token";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasToken = Boolean(request.cookies.get(TENANT_ACCESS_COOKIE)?.value);

  // Protect /dashboard routes
  if (pathname.startsWith("/dashboard") && !hasToken) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Redirect authenticated users away from /login or /register
  if ((pathname === "/login" || pathname === "/register" || pathname === "/accept-invitation") && hasToken) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/login", "/register", "/accept-invitation"],
};
