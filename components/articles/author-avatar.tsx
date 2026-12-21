import type { Author } from "@/data/authors";
import { cn } from "@/lib/cn";

const palettes: Array<[string, string]> = [
  ["#f59e0b", "#7c2d12"],
  ["#67e8f9", "#164e63"],
  ["#c4b5fd", "#4c1d95"],
  ["#fda4af", "#881337"],
  ["#86efac", "#14532d"],
];

export function AuthorAvatar({ author, size = 48, className }: { author: Author; size?: number; className?: string }) {
  const index = Math.abs([...author.slug].reduce((total, char) => total + char.charCodeAt(0), 0)) % palettes.length;
  const [start, end] = palettes[index]!;
  return (
    <span
      className={cn("inline-flex shrink-0 items-center justify-center rounded-full border border-white/15 font-display font-black text-white shadow-lg shadow-black/25", className)}
      style={{
        width: size,
        height: size,
        fontSize: Math.max(13, size * 0.34),
        background: `linear-gradient(135deg, ${start}, ${end})`,
      }}
      aria-hidden
    >
      {author.initials}
    </span>
  );
}
