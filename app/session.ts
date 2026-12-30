import { createHmac, timingSafeEqual } from "node:crypto";

export const cookieName = "admin_session";
export const lifetime = 8 * 60 * 60;

function sign(expiry: string) {
  const secret = process.env.SESSION_SECRET;
  if (!secret) throw new Error("Missing SESSION_SECRET");
  return createHmac("sha256", secret).update(expiry).digest("hex");
}

export function createSession() {
  const expiry = String(Date.now() + lifetime * 1000);
  return expiry + "." + sign(expiry);
}

export function validSession(token?: string) {
  if (!token || !/^\d{13}\.[a-f0-9]{64}$/.test(token)) return false;
  const [expiry, signature] = token.split(".");
  return Number(expiry) > Date.now() &&
    timingSafeEqual(Buffer.from(signature), Buffer.from(sign(expiry)));
}
