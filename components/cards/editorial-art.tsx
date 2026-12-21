import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";

export function EditorialArt({
  title,
  eyebrow,
  palette = ["#f59e0b", "#111827", "#67e8f9"],
  className,
  compact = false,
}: {
  title: string;
  eyebrow?: string;
  palette?: [string, string, string] | string[];
  className?: string;
  compact?: boolean;
}) {
  const [a, b, c] = palette;
  const style = { "--art-a": a, "--art-b": b, "--art-c": c } as CSSProperties;
  return (
    <div className={cn("relative isolate h-full w-full overflow-hidden bg-zinc-950", className)} style={style}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,var(--art-a),transparent_32%),radial-gradient(circle_at_82%_20%,var(--art-c),transparent_30%),linear-gradient(135deg,var(--art-b),#020617_70%)] opacity-95" />
      <div className="absolute -right-[18%] top-[-35%] size-[78%] rounded-full border border-white/15" />
      <div className="absolute -right-[8%] top-[-25%] size-[58%] rounded-full border border-white/10" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-zinc-950 via-zinc-950/55 to-transparent" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
        {eyebrow ? <p className="mb-2 text-[10px] font-black uppercase tracking-[0.24em] text-amber-200">{eyebrow}</p> : null}
        <p className={cn("max-w-[92%] font-display font-black uppercase leading-[0.95] tracking-tight text-white", compact ? "text-xl" : "text-2xl sm:text-3xl")}>{title}</p>
      </div>
    </div>
  );
}
