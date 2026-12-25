import { getDb } from "./db";

export type Aggregate = { count: number; average: number };

/** Server-side rating aggregate for schema/SEO use. Never throws — returns null if the DB is unavailable. */
export async function getRatingAggregate(type: "movie" | "series", slug: string): Promise<Aggregate | null> {
  try {
    const sql = getDb();
    const rows = await sql`SELECT COUNT(*)::int AS count, AVG(rating)::float AS average FROM ratings WHERE content_type = ${type} AND content_slug = ${slug}`;
    if (!rows[0] || rows[0].count === 0) return null;
    return { count: rows[0].count as number, average: Math.round((rows[0].average as number) * 100) / 100 };
  } catch {
    return null;
  }
}
