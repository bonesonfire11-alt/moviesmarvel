import { NextResponse } from "next/server";
import { getDb, fingerprint } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const sql = getDb();
    const fp = fingerprint(req);
    const mine = await sql`
      SELECT content_type, content_slug, rating, created_at
      FROM ratings WHERE fingerprint = ${fp}
      ORDER BY created_at DESC
    `;
    const global = await sql`
      SELECT COALESCE(AVG(rating), 0)::float AS avg, COUNT(*)::int AS count FROM ratings
    `;
    const consensus = await sql`
      SELECT content_type, content_slug, COUNT(*)::int AS count, AVG(rating)::float AS avg
      FROM ratings GROUP BY content_type, content_slug HAVING COUNT(*) >= 3
    `;
    return NextResponse.json({
      mine: mine.map((r) => ({ type: r.content_type, slug: r.content_slug, rating: r.rating as number })),
      globalAvg: Math.round((global[0]?.avg as number ?? 0) * 100) / 100,
      globalCount: (global[0]?.count as number) ?? 0,
      consensus: consensus.map((r) => ({ type: r.content_type, slug: r.content_slug, count: r.count as number, avg: Math.round((r.avg as number) * 100) / 100 })),
    });
  } catch {
    return NextResponse.json({ mine: [], globalAvg: 0, globalCount: 0, consensus: [] });
  }
}
