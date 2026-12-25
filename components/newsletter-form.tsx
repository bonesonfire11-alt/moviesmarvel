"use client";

import { useState } from "react";

export function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    setErrorMsg("");
    try {
      const r = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await r.json();
      if (!r.ok) {
        setErrorMsg(data.error ?? "Something went wrong");
        setState("error");
        return;
      }
      setState("done");
    } catch {
      setErrorMsg("Network error — try again");
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <div className="rounded-xl border border-amber-300/25 bg-amber-300/[0.07] p-4">
        <p className="text-sm font-bold text-amber-200">You&apos;re in. One sharp email, every week.</p>
        <p className="mt-1 text-xs leading-5 text-zinc-400">What to watch, what to skip, and what everyone will be arguing about — no spam, unsubscribe anytime.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className={compact ? "" : "rounded-xl border border-white/10 bg-white/[0.035] p-4"}>
      {!compact && (
        <>
          <p className="text-[11px] font-black uppercase tracking-[0.18em] text-amber-300">The Sunday Watchlist</p>
          <p className="mt-2 text-sm font-bold leading-6 text-zinc-200">What to watch this week — one email, zero filler.</p>
        </>
      )}
      <div className="mt-3 flex gap-2">
        <input
          type="email"
          aria-label="Email address for the Sunday Watchlist newsletter"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          required
          maxLength={160}
          className="min-w-0 flex-1 rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-sm text-white placeholder:text-zinc-600 focus:border-amber-300/50 focus:outline-none"
        />
        <button
          type="submit"
          disabled={state === "sending"}
          className="shrink-0 rounded-lg bg-amber-400 px-4 py-2 text-sm font-black text-zinc-950 transition hover:bg-amber-300 disabled:opacity-50"
        >
          {state === "sending" ? "…" : "Join"}
        </button>
      </div>
      {state === "error" && <p className="mt-2 text-xs text-red-400">{errorMsg}</p>}
      {!compact && <p className="mt-2 text-[11px] leading-4 text-zinc-400">Free. Unsubscribe anytime. We never share your address.</p>}
    </form>
  );
}
