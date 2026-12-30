import { NextResponse } from "next/server";
import { cookieName } from "../../session";

export function POST(request: Request) {
  const response = NextResponse.redirect(new URL("/login", request.url), 303);
  response.cookies.delete(cookieName);
  return response;
}
