import { NextRequest, NextResponse } from "next/server";
import { getDb, fingerprint } from "@/lib/db";

export async function GET(req: NextRequest) {
  try {
    const slug = req.nextUrl.searchParams.get("slug");
    const sql = getDb();
    const fp = fingerprint(req);
    if (slug) {
      const polls = await sql`SELECT slug, question, options, active FROM polls WHERE slug = ${slug} AND active = true`;
      if (!polls[0]) return NextResponse.json({ error: "not found" }, { status: 404 });
      const votes = await sql`SELECT option_index, COUNT(*)::int AS count FROM poll_votes WHERE poll_slug = ${slug} GROUP BY option_index`;
      const mine = await sql`SELECT option_index FROM poll_votes WHERE poll_slug = ${slug} AND fingerprint = ${fp}`;
      const total = votes.reduce((s, v) => s + (v.count as number), 0);
      return NextResponse.json({
        poll: polls[0],
        results: votes,
        total,
        mine: mine[0]?.option_index ?? null,
      });
    }
    const polls = await sql`SELECT slug, question, options, active FROM polls WHERE active = true ORDER BY created_at DESC LIMIT 5`;
    return NextResponse.json({ polls });
  } catch (e) {
    return NextResponse.json({ error: "unavailable" }, { status: 503 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const { slug, optionIndex } = await req.json();
    if (!slug || typeof optionIndex !== "number" || optionIndex < 0) {
      return NextResponse.json({ error: "invalid payload" }, { status: 400 });
    }
    const sql = getDb();
    const fp = fingerprint(req);
    const poll = await sql`SELECT options, active FROM polls WHERE slug = ${slug}`;
    if (!poll[0] || !poll[0].active) return NextResponse.json({ error: "poll not found" }, { status: 404 });
    const opts = poll[0].options as unknown[];
    if (optionIndex >= opts.length) return NextResponse.json({ error: "invalid option" }, { status: 400 });
    await sql`
      INSERT INTO poll_votes (poll_slug, option_index, fingerprint)
      VALUES (${slug}, ${optionIndex}, ${fp})
      ON CONFLICT (poll_slug, fingerprint) DO UPDATE SET option_index = ${optionIndex}, created_at = now()
    `;
    const votes = await sql`SELECT option_index, COUNT(*)::int AS count FROM poll_votes WHERE poll_slug = ${slug} GROUP BY option_index`;
    const total = votes.reduce((s, v) => s + (v.count as number), 0);
    return NextResponse.json({ ok: true, results: votes, total, mine: optionIndex });
  } catch (e) {
    return NextResponse.json({ error: "unavailable" }, { status: 503 });
  }
}
