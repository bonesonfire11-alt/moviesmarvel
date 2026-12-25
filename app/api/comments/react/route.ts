import { NextRequest, NextResponse } from "next/server";
import { getDb, fingerprint } from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const { commentId } = await req.json();
    if (typeof commentId !== "number" || !Number.isInteger(commentId) || commentId <= 0) {
      return NextResponse.json({ error: "invalid comment id" }, { status: 400 });
    }
    const sql = getDb();
    const fp = fingerprint(req);

    const exists = await sql`SELECT id FROM comment_reactions WHERE comment_id = ${commentId} AND fingerprint = ${fp}`;
    if (exists.length > 0) {
      await sql`DELETE FROM comment_reactions WHERE comment_id = ${commentId} AND fingerprint = ${fp}`;
      const count = await sql`SELECT COUNT(*)::int AS count FROM comment_reactions WHERE comment_id = ${commentId}`;
      return NextResponse.json({ ok: true, reacted: false, count: count[0]?.count ?? 0 });
    }

    // only allow reacting to approved comments
    const comment = await sql`SELECT id FROM comments WHERE id = ${commentId} AND status = 'approved'`;
    if (comment.length === 0) return NextResponse.json({ error: "comment not found" }, { status: 404 });

    await sql`INSERT INTO comment_reactions (comment_id, fingerprint) VALUES (${commentId}, ${fp}) ON CONFLICT DO NOTHING`;
    const count = await sql`SELECT COUNT(*)::int AS count FROM comment_reactions WHERE comment_id = ${commentId}`;
    return NextResponse.json({ ok: true, reacted: true, count: count[0]?.count ?? 0 });
  } catch {
    return NextResponse.json({ error: "unavailable" }, { status: 503 });
  }
}
