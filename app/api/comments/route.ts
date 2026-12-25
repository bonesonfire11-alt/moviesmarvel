import { NextRequest, NextResponse } from "next/server";
import { getDb, fingerprint } from "@/lib/db";

const PROFANITY = ["nazi", "kys", "kill yourself"];
const MAX_BODY = 1200;
const MAX_NICK = 40;

function moderate(body: string, nickname: string): { status: "approved" | "rejected"; note?: string } {
  const text = `${nickname} ${body}`.toLowerCase();
  const linkCount = (text.match(/https?:\/\/|www\./g) ?? []).length;
  if (linkCount > 0) return { status: "rejected", note: "links not allowed" };
  if (PROFANITY.some((w) => text.includes(w))) return { status: "rejected", note: "violates community rules" };
  if (/(.)\1{9,}/.test(body)) return { status: "rejected", note: "spam pattern" };
  return { status: "approved" };
}

export async function GET(req: NextRequest) {
  try {
    const type = req.nextUrl.searchParams.get("type");
    const slug = req.nextUrl.searchParams.get("slug");
    if (!type || !slug) return NextResponse.json({ error: "type and slug required" }, { status: 400 });
    const sql = getDb();
    const fp = fingerprint(req);
    const rows = await sql`
      SELECT c.id, c.nickname, c.body, c.created_at,
        COALESCE(rc.count, 0)::int AS reactions,
        CASE WHEN mine.comment_id IS NOT NULL THEN true ELSE false END AS reacted
      FROM comments c
      LEFT JOIN (
        SELECT comment_id, COUNT(*) AS count FROM comment_reactions GROUP BY comment_id
      ) rc ON rc.comment_id = c.id
      LEFT JOIN (
        SELECT comment_id FROM comment_reactions WHERE fingerprint = ${fp}
      ) mine ON mine.comment_id = c.id
      WHERE c.page_type = ${type} AND c.page_slug = ${slug} AND c.status = 'approved'
      ORDER BY reactions DESC, c.created_at DESC LIMIT 50
    `;
    return NextResponse.json({ comments: rows, count: rows.length });
  } catch {
    return NextResponse.json({ error: "unavailable" }, { status: 503 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const { type, slug, nickname, body } = await req.json();
    if (!type || !slug || typeof nickname !== "string" || typeof body !== "string") {
      return NextResponse.json({ error: "invalid payload" }, { status: 400 });
    }
    const nick = nickname.trim().slice(0, MAX_NICK);
    const text = body.trim().slice(0, MAX_BODY);
    if (nick.length < 2) return NextResponse.json({ error: "nickname too short" }, { status: 400 });
    if (text.length < 3) return NextResponse.json({ error: "comment too short" }, { status: 400 });

    const sql = getDb();
    const fp = fingerprint(req);

    const recent = await sql`
      SELECT COUNT(*)::int AS count FROM comments
      WHERE fingerprint = ${fp} AND created_at > now() - interval '1 day'
    `;
    if ((recent[0]?.count ?? 0) >= 8) {
      return NextResponse.json({ error: "rate limit — please slow down" }, { status: 429 });
    }

    const verdict = moderate(text, nick);
    if (verdict.status === "rejected") {
      return NextResponse.json({ error: `comment not accepted: ${verdict.note}` }, { status: 422 });
    }

    const inserted = await sql`
      INSERT INTO comments (page_type, page_slug, nickname, body, status, fingerprint)
      VALUES (${type}, ${slug}, ${nick}, ${text}, 'approved', ${fp})
      RETURNING id, nickname, body, created_at
    `;
    return NextResponse.json({ ok: true, comment: inserted[0] });
  } catch {
    return NextResponse.json({ error: "unavailable" }, { status: 503 });
  }
}
