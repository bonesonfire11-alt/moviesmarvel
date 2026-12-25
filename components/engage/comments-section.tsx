"use client";

import { useCallback, useEffect, useState } from "react";
import { ThumbsUp } from "lucide-react";

type Comment = { id: number; nickname: string; body: string; created_at: string; reactions?: number; reacted?: boolean };

function timeAgo(iso: string): string {
  const s = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
  if (s < 3600) return `${Math.max(1, Math.floor(s / 60))}m ago`;
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
  return `${Math.floor(s / 86400)}d ago`;
}

export function CommentsSection({ type, slug, discussionPrompt }: { type: "article" | "movie" | "series"; slug: string; discussionPrompt?: string }) {
  const [comments, setComments] = useState<Comment[] | null>(null);
  const [nickname, setNickname] = useState("");
  const [body, setBody] = useState("");
  const [status, setStatus] = useState<"idle" | "posting" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const load = useCallback(async () => {
    try {
      const r = await fetch(`/api/comments?type=${type}&slug=${slug}`);
      if (!r.ok) throw new Error();
      const data = await r.json();
      setComments(data.comments);
    } catch {
      setComments([]);
    }
  }, [type, slug]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- legitimate async data fetching
    load();
  }, [load]);

  async function react(commentId: number) {
    // optimistic toggle
    setComments((cs) =>
      (cs ?? []).map((c) =>
        c.id === commentId
          ? { ...c, reacted: !c.reacted, reactions: (c.reactions ?? 0) + (c.reacted ? -1 : 1) }
          : c
      )
    );
    try {
      const r = await fetch("/api/comments/react", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ commentId }),
      });
      if (!r.ok) throw new Error();
      const data = await r.json();
      setComments((cs) =>
        (cs ?? []).map((c) => (c.id === commentId ? { ...c, reacted: data.reacted, reactions: data.count } : c))
      );
    } catch {
      load(); // resync on failure
    }
  }

  async function post(e: React.FormEvent) {
    e.preventDefault();
    setStatus("posting");
    setErrorMsg("");
    try {
      const r = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, slug, nickname, body }),
      });
      const data = await r.json();
      if (!r.ok) {
        setErrorMsg(data.error ?? "something went wrong");
        setStatus("error");
        return;
      }
      setComments((c) => [data.comment, ...(c ?? [])]);
      setBody("");
      setStatus("idle");
    } catch {
      setErrorMsg("network error — try again");
      setStatus("error");
    }
  }

  return (
    <section className="mt-12 border-t border-white/10 pt-8" aria-label="Reader discussion">
      <h2 className="font-display text-2xl font-black text-white">
        Discussion {comments && comments.length > 0 && <span className="text-zinc-500">({comments.length})</span>}
      </h2>
      <p className="mt-1 text-sm text-zinc-500">Share your take — no account needed. Be kind, no spoilers without warning.</p>
      {discussionPrompt && (
        <p className="mt-3 rounded-xl border border-amber-300/20 bg-amber-300/[0.06] px-4 py-3 text-sm font-medium leading-6 text-amber-100/90">
          {discussionPrompt}
        </p>
      )}

      <form onSubmit={post} className="mt-5 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
        <input
          type="text"
          aria-label="Nickname"
          value={nickname}
          onChange={(e) => setNickname(e.target.value)}
          placeholder="Nickname"
          maxLength={40}
          required
          className="w-full rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-sm text-white placeholder:text-zinc-600 focus:border-amber-300/50 focus:outline-none sm:max-w-xs"
        />
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          aria-label="Your comment"
          placeholder="What did you think?"
          rows={3}
          maxLength={1200}
          required
          className="mt-3 w-full rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-sm text-white placeholder:text-zinc-600 focus:border-amber-300/50 focus:outline-none"
        />
        <div className="mt-3 flex items-center justify-between gap-3">
          <p className="text-xs text-red-400">{status === "error" ? errorMsg : ""}</p>
          <button
            type="submit"
            disabled={status === "posting"}
            className="rounded-full bg-amber-400 px-5 py-2 text-sm font-black text-zinc-950 transition hover:bg-amber-300 disabled:opacity-50"
          >
            {status === "posting" ? "Posting…" : "Post comment"}
          </button>
        </div>
      </form>

      <div className="mt-6 space-y-4">
        {comments === null ? (
          <p className="text-sm text-zinc-600">Loading discussion…</p>
        ) : comments.length === 0 ? (
          <p className="text-sm text-zinc-600">No comments yet — be the first to share your take.</p>
        ) : (
          comments.map((c) => (
            <div key={c.id} className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-sm font-black text-amber-200">{c.nickname}</span>
                <span className="text-xs text-zinc-600">{timeAgo(c.created_at)}</span>
              </div>
              <p className="mt-1.5 whitespace-pre-wrap text-sm leading-relaxed text-zinc-300">{c.body}</p>
              <div className="mt-2.5 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => react(c.id)}
                  aria-label={c.reacted ? "Remove your upvote" : "Upvote this comment"}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-bold transition ${
                    c.reacted
                      ? "border-amber-300/50 bg-amber-300/15 text-amber-200"
                      : "border-white/10 bg-white/[0.03] text-zinc-400 hover:border-amber-300/30 hover:text-amber-200"
                  }`}
                >
                  <ThumbsUp className="size-3" aria-hidden />
                  {(c.reactions ?? 0) > 0 ? c.reactions : ""} {c.reacted ? "Agreed" : "Agree"}
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
