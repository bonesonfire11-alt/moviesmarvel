import { neon } from "@neondatabase/serverless";
import crypto from "node:crypto";

export function getDb() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL not configured");
  return neon(url);
}

/** Privacy-preserving voter fingerprint: salted hash of IP + user agent. */
export function fingerprint(req: Request): string {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const ua = req.headers.get("user-agent") ?? "unknown";
  return crypto
    .createHash("sha256")
    .update(`${ip}|${ua}|mm-engage-v1`)
    .digest("hex")
    .slice(0, 32);
}
