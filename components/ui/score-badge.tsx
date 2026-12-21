import { cn } from "@/lib/cn";

export function ScoreBadge({ score, large = false }: { score: number; large?: boolean }) {
  return (
    <span
      role="img"
      className={cn(
        "inline-flex items-center justify-center border border-amber-200/70 bg-amber-400 font-display font-black tracking-tight text-zinc-950 shadow-[0_12px_34px_-14px_rgb(251_191_36/0.85)]",
        large ? "size-16 rounded-xl text-[1.65rem]" : "h-8 min-w-12 rounded-md px-2 text-sm",
      )}
      aria-label={`Editorial score ${score} out of 10`}
    >
      {score.toFixed(1)}
    </span>
  );
}
