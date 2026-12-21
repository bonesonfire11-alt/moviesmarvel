import Link from "next/link";
import { cn } from "@/lib/cn";

export function BrandMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "relative inline-flex h-9 w-11 items-center justify-center overflow-hidden rounded-md border border-amber-300/50 bg-zinc-950 shadow-[0_12px_32px_-16px_rgb(251_191_36/0.7)]",
        className,
      )}
      aria-hidden
    >
      <span className="absolute inset-y-0 left-0 w-1 bg-amber-400" />
      <span className="absolute inset-y-0 right-0 w-1 bg-cyan-300/80" />
      <span className="font-display text-lg font-black leading-none tracking-[-0.08em] text-white">MM</span>
    </span>
  );
}

export function BrandLockup({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label="MoviesMarvel home">
      <BrandMark />
      <span className="min-w-0">
        <span className={cn("block font-display font-black uppercase leading-none tracking-tight text-white", compact ? "text-xl" : "text-[1.35rem]")}>
          Movies<span className="text-amber-300">Marvel</span>
        </span>
        {!compact ? (
          <span className="mt-1 hidden text-[10px] font-black uppercase tracking-[0.22em] text-zinc-500 transition group-hover:text-zinc-400 sm:block">
            The viewer&apos;s editorial
          </span>
        ) : null}
      </span>
    </Link>
  );
}
