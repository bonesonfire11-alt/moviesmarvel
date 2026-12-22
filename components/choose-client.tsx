"use client";

import { useMemo, useState } from "react";
import { track } from "@vercel/analytics";
import { ArrowLeft, RotateCcw, Sparkles } from "lucide-react";
import type { DiscoveryPick } from "@/data/discovery";
import { movies } from "@/data/movies";
import { series } from "@/data/series";
import { getMovieGuidance, getSeriesGuidance } from "@/data/viewing-guidance";
import { DiscoveryPickCard } from "./cards/discovery-pick-card";

type AnswerState = {
  format?: "movie" | "series" | "either";
  time?: "short" | "medium" | "long";
  energy?: "comfort" | "intense" | "smart" | "escapist";
  commitment?: "low" | "high";
};

const questions = [
  {
    key: "format" as const,
    title: "Do you want a film or a series?",
    options: [
      { value: "movie", label: "A film", note: "Complete in one sitting" },
      { value: "series", label: "A series", note: "Episodic or serialized" },
      { value: "either", label: "Either", note: "Optimize for fit" },
    ],
  },
  {
    key: "time" as const,
    title: "How much time do you want to spend?",
    options: [
      { value: "short", label: "Keep it contained", note: "Shorter films or 1–2 seasons" },
      { value: "medium", label: "A substantial evening or weeks", note: "Standard films or 3–5 seasons" },
      { value: "long", label: "I can commit", note: "Long films or 6+ seasons" },
    ],
  },
  {
    key: "energy" as const,
    title: "What kind of energy fits right now?",
    options: [
      { value: "comfort", label: "Comfort", note: "Lower risk, familiar, humane" },
      { value: "intense", label: "Intensity", note: "Pressure, momentum, high stakes" },
      { value: "smart", label: "Smart but engaging", note: "Ideas without boredom" },
      { value: "escapist", label: "Escapism", note: "Scale, spectacle, pleasure" },
    ],
  },
  {
    key: "commitment" as const,
    title: "How much homework or commitment are you willing to accept?",
    options: [
      { value: "low", label: "Very little", note: "Standalone or easy entry" },
      { value: "high", label: "Some is fine", note: "I can handle continuity or slow build" },
    ],
  },
];

function timeMatch(item: ReturnType<typeof candidates>[number], answer?: AnswerState["time"]) {
  if (!answer) return 0;
  if (item.type === "movie") {
    if (answer === "short") return item.runtimeMinutes < 135 ? 5 : item.runtimeMinutes < 160 ? 1 : -4;
    if (answer === "medium") return item.runtimeMinutes >= 120 && item.runtimeMinutes <= 170 ? 4 : 0;
    return item.runtimeMinutes >= 160 ? 5 : 0;
  }
  if (answer === "short") return item.seasons <= 2 ? 5 : -3;
  if (answer === "medium") return item.seasons >= 3 && item.seasons <= 5 ? 4 : 0;
  return item.seasons >= 6 ? 5 : 0;
}

function moodScore(moods: string[], intensity: string, energy?: AnswerState["energy"]) {
  if (!energy) return 0;
  const has = (...values: string[]) => values.some((value) => moods.includes(value));
  if (energy === "comfort") {
    return (has("comforting", "nostalgic", "humane", "crowd-pleasing") ? 5 : 0) + (intensity === "low" || intensity === "moderate" ? 3 : -3);
  }
  if (energy === "intense") {
    return (has("intense", "urgent", "propulsive", "kinetic", "violent") ? 5 : 0) + (intensity === "high" || intensity === "very high" ? 3 : 0);
  }
  if (energy === "smart") {
    return has("political", "dense", "inventive", "serious", "haunted", "psychological", "institutional") ? 6 : 0;
  }
  return has("epic", "energetic", "crowd-pleasing", "glamorous", "nostalgic", "monumental", "comic-book") ? 6 : 0;
}

function candidates() {
  return [
    ...movies.map((movie) => ({ type: "movie" as const, slug: movie.slug, title: movie.title, score: movie.editorialScore, runtimeMinutes: movie.runtimeMinutes, seasons: 0, guidance: getMovieGuidance(movie.slug), franchise: movie.franchise })),
    ...series.map((item) => ({ type: "series" as const, slug: item.slug, title: item.title, score: item.editorialScore, runtimeMinutes: 0, seasons: item.seasons, guidance: getSeriesGuidance(item.slug), franchise: undefined as string | undefined })),
  ];
}

export function ChooseClient() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<AnswerState>({});
  const complete = step >= questions.length;

  const results = useMemo(() => {
    if (!complete) return [];
    return candidates()
      .map((item) => {
        if (!item.guidance) return { item, score: -100 };
        let score = item.score * 1.7;
        if (answers.format !== "either" && answers.format !== item.type) score -= 100;
        score += timeMatch(item, answers.time);
        score += moodScore(item.guidance.mood, item.guidance.intensity, answers.energy);
        if (answers.commitment === "low") {
          if (item.franchise) score -= 3;
          if (/homework|trilogy|seasons|long/i.test(item.guidance.timeCommitment)) score -= 4;
          if (item.guidance.recommendation === "fans-only") score -= 7;
        } else {
          if (item.guidance.recommendation === "essential") score += 3;
          if (/commitment|seasons|trilogy/i.test(item.guidance.timeCommitment)) score += 2;
        }
        if (item.guidance.recommendation === "skip") score -= 20;
        if (item.guidance.recommendation === "essential") score += 4;
        if (item.guidance.recommendation === "recommended") score += 2;
        return { item, score };
      })
      .filter(({ score }) => score > -50)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map(({ item }) => ({ type: item.type, slug: item.slug, reason: "Selected because it best matches your format, time, energy, and commitment answers using MoviesMarvel's editorial guidance metadata.", meta: item.guidance?.timeCommitment } satisfies DiscoveryPick));
  }, [answers, complete]);

  if (complete) {
    return (
      <div>
        <div className="rounded-2xl border border-cyan-300/20 bg-cyan-300/[0.05] p-6">
          <p className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-cyan-200"><Sparkles className="size-4" aria-hidden /> Your curated matches</p>
          <h2 className="mt-2 font-display text-3xl font-black text-white">Start with the first pick unless one constraint matters more</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-zinc-400">This is a deterministic editorial decision tree using curated metadata — not a fake AI personalization system, tracked profile, or engagement experiment.</p>
          <button type="button" onClick={() => { setAnswers({}); setStep(0); }} className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs font-black uppercase tracking-[0.14em] text-zinc-200 transition hover:border-cyan-300/40 hover:text-cyan-200"><RotateCcw className="size-4" aria-hidden /> Start over</button>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {results.map((pick) => <DiscoveryPickCard key={`${pick.type}-${pick.slug}`} pick={pick} />)}
        </div>
      </div>
    );
  }

  const question = questions[step]!;
  return (
    <div className="mx-auto max-w-4xl">
      <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">
        <div className="flex items-center justify-between gap-4">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-cyan-200">Question {step + 1} of {questions.length}</p>
          {step > 0 ? (
            <button type="button" onClick={() => setStep((value) => Math.max(0, value - 1))} className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-[0.14em] text-zinc-400 transition hover:text-amber-200"><ArrowLeft className="size-3.5" aria-hidden /> Back</button>
          ) : null}
        </div>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
          <div className="h-full bg-cyan-300 transition-all" style={{ width: `${(step / questions.length) * 100}%` }} />
        </div>
        <h2 className="mt-6 font-display text-3xl font-black tracking-tight text-white sm:text-4xl">{question.title}</h2>
        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {question.options.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => {
                const nextAnswers: AnswerState = { ...answers, [question.key]: option.value };
                setAnswers(nextAnswers);
                if (step + 1 === questions.length) {
                  track("choose_completed", {
                    format: nextAnswers.format ?? null,
                    time: nextAnswers.time ?? null,
                    energy: nextAnswers.energy ?? null,
                    commitment: nextAnswers.commitment ?? null,
                  });
                }
                setStep((value) => value + 1);
              }}
              className="rounded-xl border border-white/10 bg-zinc-950/55 p-5 text-left transition hover:-translate-y-1 hover:border-amber-300/40 hover:bg-white/[0.06]"
            >
              <span className="font-display text-xl font-black text-white">{option.label}</span>
              <span className="mt-2 block text-sm leading-6 text-zinc-400">{option.note}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
