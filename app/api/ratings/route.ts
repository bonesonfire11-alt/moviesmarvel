import { NextRequest, NextResponse } from "next/server";
import { getDb, fingerprint } from "@/lib/db";

export async function GET(req: NextRequest) {
  try {
    const type = req.nextUrl.searchParams.get("type");
    const slug = req.nextUrl.searchParams.get("slug");
    if (!type || !slug) return NextResponse.json({ error: "type and slug required" }, { status: 400 });
    const sql = getDb();
    const rows = await sql`
      SELECT COUNT(*)::int AS count, COALESCE(AVG(rating), 0)::float AS avg
      FROM ratings WHERE content_type = ${type} AND content_slug = ${slug}
    `;
    const mine = await sql`
      SELECT rating FROM ratings
      WHERE content_type = ${type} AND content_slug = ${slug} AND fingerprint = ${fingerprint(req)}
    `;
    return NextResponse.json({
      count: rows[0]?.count ?? 0,
      average: Math.round((rows[0]?.avg ?? 0) * 10) / 10,
      mine: mine[0]?.rating ?? null,
    });
  } catch (e) {
    return NextResponse.json({ error: "unavailable" }, { status: 503 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const { type, slug, rating } = await req.json();
    if (!type || !slug || typeof rating !== "number" || rating < 1 || rating > 5) {
      return NextResponse.json({ error: "invalid payload" }, { status: 400 });
    }
    const sql = getDb();
    const fp = fingerprint(req);
    await sql`
      INSERT INTO ratings (content_type, content_slug, rating, fingerprint)
      VALUES (${type}, ${slug}, ${Math.round(rating)}, ${fp})
      ON CONFLICT (content_type, content_slug, fingerprint)
      DO UPDATE SET rating = ${Math.round(rating)}, created_at = now()
    `;
    const rows = await sql`
      SELECT COUNT(*)::int AS count, COALESCE(AVG(rating), 0)::float AS avg
      FROM ratings WHERE content_type = ${type} AND content_slug = ${slug}
    `;
    return NextResponse.json({
      ok: true,
      count: rows[0]?.count ?? 0,
      average: Math.round((rows[0]?.avg ?? 0) * 10) / 10,
      mine: Math.round(rating),
    });
  } catch (e) {
    return NextResponse.json({ error: "unavailable" }, { status: 503 });
  }
}
