import { NextRequest, NextResponse } from "next/server";
import crypto from "node:crypto";
import { getDb, fingerprint } from "@/lib/db";

function validEntry(e: unknown): boolean {
  if (typeof e !== "object" || e === null) return false;
  const entry = e as Record<string, unknown>;
  return (
    (entry.type === "movie" || entry.type === "series") &&
    typeof entry.slug === "string" && entry.slug.length <= 80 &&
    typeof entry.title === "string" && entry.title.length <= 120 &&
    typeof entry.href === "string" && entry.href.startsWith("/") &&
    typeof entry.score === "number"
  );
}

export async function POST(req: NextRequest) {
  try {
    const { entries } = await req.json();
    if (!Array.isArray(entries) || entries.length === 0 || entries.length > 60 || !entries.every(validEntry)) {
      return NextResponse.json({ error: "invalid watchlist" }, { status: 400 });
    }
    const sql = getDb();
    const fp = fingerprint(req);
    const existing = await sql`SELECT COUNT(*)::int AS count FROM shared_watchlists WHERE fingerprint = ${fp}`;
    if ((existing[0]?.count ?? 0) >= 10) {
      return NextResponse.json({ error: "share limit reached" }, { status: 429 });
    }
    const id = crypto.randomBytes(5).toString("hex");
    // strip to the fields a public page needs — never trust the client with more
    const clean = entries.map((e) => ({
      type: e.type, slug: e.slug, title: e.title, href: e.href,
      image: typeof e.image === "string" && e.image.startsWith("/") ? e.image : undefined,
      palette: Array.isArray(e.palette) ? e.palette.slice(0, 3) : undefined,
      meta: typeof e.meta === "string" ? e.meta.slice(0, 80) : undefined,
      score: Math.min(10, Math.max(0, e.score)),
    }));
    await sql`INSERT INTO shared_watchlists (id, fingerprint, entries) VALUES (${id}, ${fp}, ${JSON.stringify(clean)}::jsonb)`;
    return NextResponse.json({ id, url: `/w/${id}` });
  } catch {
    return NextResponse.json({ error: "unavailable" }, { status: 503 });
  }
}

export async function GET(req: NextRequest) {
  try {
    const id = req.nextUrl.searchParams.get("id");
    if (!id || !/^[a-f0-9]{10}$/.test(id)) return NextResponse.json({ error: "not found" }, { status: 404 });
    const sql = getDb();
    const rows = await sql`SELECT entries, created_at FROM shared_watchlists WHERE id = ${id}`;
    if (!rows[0]) return NextResponse.json({ error: "not found" }, { status: 404 });
    return NextResponse.json({ entries: rows[0].entries, createdAt: rows[0].created_at });
  } catch {
    return NextResponse.json({ error: "unavailable" }, { status: 503 });
  }
}
