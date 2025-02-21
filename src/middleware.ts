import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { decrypt } from "./lib/session";

export async function middleware(req: NextRequest) {
  const token = req.cookies.get("token")?.value;
  const pathname = req.nextUrl.pathname;
  if (pathname.startsWith("/account")) {
    if (!token) return NextResponse.redirect(new URL("/auth/login", req.url));

    try {
      const { valid } = await decrypt(token);
      if (!valid) return NextResponse.redirect(new URL("/auth/login", req.url));
    } catch (error) {
      return NextResponse.redirect(new URL("/auth/login", req.url));
    }
  }

  if (pathname.startsWith("/auth")) {
    if (token) {
      try {
        const { valid } = await decrypt(token);
        if (valid)
          return NextResponse.redirect(new URL("/account/dashboard", req.url));
      } catch {
        return NextResponse.redirect(new URL("/auth/login", req.url));
      }
    }
  }

  if (pathname.startsWith("/admin/dashboard")) {
    if (!token) return NextResponse.redirect(new URL("/admin/login", req.url));

    try {
      const { valid, decoded } = await decrypt(token);
      if (!valid || !decoded?.isAdmin) {
        return NextResponse.redirect(new URL("/admin/login", req.url));
      }
    } catch {
      return NextResponse.redirect(new URL("/admin/login", req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/account/:path*",
    "/auth/:path*",
    "/admin/dashboard/:path*",
  ],
};
