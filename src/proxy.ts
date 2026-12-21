import { NextResponse, type NextRequest } from "next/server";

const ADMIN_COOKIE_NAME = "rrc_admin_session";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isAdminRoute = pathname.startsWith("/admin");
  const isAdminApi = pathname.startsWith("/api/admin");
  const isLoginRoute = pathname === "/admin/login";
  const isAuthApi = pathname.startsWith("/api/admin/auth/");

  // Optimistic session cookie gate for /admin/* pages (full HMAC + RBAC verified server-side)
  if (isAdminRoute && !isLoginRoute) {
    const token = request.cookies.get(ADMIN_COOKIE_NAME)?.value;
    if (!token) {
      const loginUrl = new URL("/admin/login", request.url);
      loginUrl.searchParams.set("next", pathname);
      const redirect = NextResponse.redirect(loginUrl);
      redirect.headers.set("X-Robots-Tag", "noindex, nofollow");
      redirect.headers.set("Cache-Control", "no-store");
      return redirect;
    }
  }

  const response = NextResponse.next();

  // Harden every admin page & API response against indexing & caching
  if (isAdminRoute || isAdminApi || isAuthApi) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
    response.headers.set("Cache-Control", "no-store, no-cache, must-revalidate, private");
    response.headers.set("Pragma", "no-cache");
  }

  return response;
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
