import { NextResponse, type NextRequest } from "next/server";
import { cookieName, validSession } from "./app/session";
import type { AuthState } from "./app/types";

export function proxy(request: NextRequest) {
  const auth: AuthState = {
    isAuthenticated: validSession(request.cookies.get(cookieName)?.value),
  };
  const login = request.nextUrl.pathname === "/login";
  if (!auth.isAuthenticated && !login) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  if (auth.isAuthenticated && login) {
    return NextResponse.redirect(new URL("/products", request.url));
  }
  return NextResponse.next();
}

export const config = { matcher: ["/products/:path*", "/login"] };
