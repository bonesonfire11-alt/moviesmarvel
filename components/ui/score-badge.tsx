import { cn } from "@/lib/cn";

export function ScoreBadge({ score, large = false }: { score: number; large?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-full border border-amber-300/40 bg-amber-400 font-black text-zinc-950 shadow-[0_10px_30px_-12px_rgb(251_191_36/0.8)]",
        large ? "size-16 text-2xl" : "h-8 min-w-12 px-2 text-sm",
      )}
      aria-label={`Editorial score ${score} out of 10`}
    >
      {score.toFixed(1)}
    </span>
  );
}
