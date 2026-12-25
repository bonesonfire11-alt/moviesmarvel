import { NextResponse } from "next/server";
import { getDb, fingerprint } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const sql = getDb();
    const fp = fingerprint(req);
    const polls = await sql`
      SELECT slug, question, options, active, created_at FROM polls ORDER BY created_at DESC LIMIT 50
    `;
    const counts = await sql`
      SELECT poll_slug, option_index, COUNT(*)::int AS count FROM poll_votes GROUP BY poll_slug, option_index
    `;
    const mine = await sql`SELECT poll_slug, option_index FROM poll_votes WHERE fingerprint = ${fp}`;
    const countMap = new Map<string, Map<number, number>>();
    for (const c of counts) {
      if (!countMap.has(c.poll_slug as string)) countMap.set(c.poll_slug as string, new Map());
      countMap.get(c.poll_slug as string)!.set(c.option_index as number, c.count as number);
    }
    const mineMap = new Map(mine.map((m) => [m.poll_slug as string, m.option_index as number]));
    return NextResponse.json({
      polls: polls.map((p) => {
        const per = countMap.get(p.slug as string) ?? new Map<number, number>();
        const total = [...per.values()].reduce((s, v) => s + v, 0);
        return {
          slug: p.slug,
          question: p.question,
          options: p.options,
          active: p.active,
          createdAt: p.created_at,
          results: [...per.entries()].map(([optionIndex, count]) => ({ optionIndex, count })),
          total,
          mine: mineMap.get(p.slug as string) ?? null,
        };
      }),
    });
  } catch {
    return NextResponse.json({ polls: [] });
  }
}
