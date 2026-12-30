import { NextResponse } from "next/server";
import { cookieName, createSession, lifetime } from "../../session";

export async function POST(request: Request) {
  const form = await request.formData();
  const email = form.get("email");
  if (!process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD ||
      typeof email !== "string" || email.trim().toLowerCase() !== process.env.ADMIN_EMAIL ||
      form.get("password") !== process.env.ADMIN_PASSWORD) {
    return NextResponse.redirect(new URL("/login?error=1", request.url), 303);
  }

  const response = NextResponse.redirect(new URL("/products", request.url), 303);
  response.cookies.set(cookieName, createSession(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: lifetime,
  });
  return response;
}
