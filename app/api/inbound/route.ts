import { NextRequest, NextResponse } from "next/server";
import { Webhook } from "svix";

// Resend Inbound webhook receiver: verifies the signature, retrieves the
// received email, and forwards it to the site owner's Gmail with reply-to
// set to the original sender so replies work naturally.

const RESEND_API = "https://api.resend.com";
const MAX_ATTACHMENT_BYTES = 5 * 1024 * 1024;

type ReceivedEmail = {
  from?: string;
  to?: string[];
  subject?: string;
  html?: string | null;
  text?: string | null;
  created_at?: string;
  attachments?: Array<{
    filename?: string;
    content_type?: string;
    size?: number;
    download_url?: string;
  }>;
};

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function POST(req: NextRequest) {
  const secret = process.env.RESEND_WEBHOOK_SECRET;
  const apiKey = process.env.RESEND_API_KEY;
  const forwardTo = process.env.FORWARD_TO || "vijay0262@gmail.com";
  if (!secret || !apiKey) {
    return NextResponse.json({ error: "inbound not configured" }, { status: 500 });
  }

  const body = await req.text();
  let event: { type?: string; data?: { email_id?: string } };
  try {
    new Webhook(secret).verify(body, {
      "svix-id": req.headers.get("svix-id") ?? "",
      "svix-timestamp": req.headers.get("svix-timestamp") ?? "",
      "svix-signature": req.headers.get("svix-signature") ?? "",
    });
    event = JSON.parse(body) as typeof event;
  } catch {
    return NextResponse.json({ error: "invalid signature" }, { status: 401 });
  }

  if (event?.type !== "email.received") {
    return NextResponse.json({ ok: true, ignored: event?.type ?? "unknown" });
  }
  const emailId = event.data?.email_id;
  if (!emailId) {
    return NextResponse.json({ error: "missing email_id" }, { status: 400 });
  }

  const getRes = await fetch(`${RESEND_API}/emails/receiving/${emailId}`, {
    headers: { Authorization: `Bearer ${apiKey}` },
  });
  if (!getRes.ok) {
    return NextResponse.json({ error: "retrieve failed" }, { status: 502 });
  }
  const email = (await getRes.json()) as ReceivedEmail;

  const from = email.from ?? "unknown sender";
  const subject = email.subject ?? "(no subject)";
  const toList = (email.to ?? []).join(", ");
  const when = email.created_at ?? new Date().toISOString();

  const bannerText = `--- Forwarded from contact@moviesmarvel.com ---\nFrom: ${from}\nTo: ${toList}\nDate: ${when}\n\n`;
  const bannerHtml = `<div style="font-family:sans-serif;font-size:13px;color:#555;border-bottom:1px solid #ddd;margin-bottom:16px;padding-bottom:8px">` +
    `<strong>Forwarded from contact@moviesmarvel.com</strong><br>` +
    `From: ${escapeHtml(from)}<br>To: ${escapeHtml(toList)}<br>Date: ${escapeHtml(when)}` +
    `</div>`;

  const fwdText = bannerText + (email.text ?? "(no text body)");
  const fwdHtml = bannerHtml + (email.html ?? `<pre style="white-space:pre-wrap">${escapeHtml(email.text ?? "")}</pre>`);

  const attachments: Array<{ filename: string; content: string }> = [];
  for (const att of email.attachments ?? []) {
    try {
      if (!att.download_url || (att.size ?? 0) > MAX_ATTACHMENT_BYTES) continue;
      const ar = await fetch(att.download_url);
      if (!ar.ok) continue;
      const buf = Buffer.from(await ar.arrayBuffer());
      attachments.push({
        filename: att.filename ?? "attachment",
        content: buf.toString("base64"),
      });
    } catch {
      // best-effort: skip failed attachments
    }
  }

  const sendRes = await fetch(`${RESEND_API}/emails`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "MoviesMarvel Contact <contact@moviesmarvel.com>",
      to: [forwardTo],
      reply_to: from,
      subject: `Fwd: ${subject}`,
      html: fwdHtml,
      text: fwdText,
      attachments,
    }),
  });

  if (!sendRes.ok) {
    const detail = await sendRes.text();
    return NextResponse.json({ error: "forward failed", detail: detail.slice(0, 300) }, { status: 502 });
  }
  return NextResponse.json({ ok: true, forwarded: true, attachments: attachments.length });
}

export async function GET() {
  return NextResponse.json({ ok: true, endpoint: "resend-inbound", method: "POST" });
}
