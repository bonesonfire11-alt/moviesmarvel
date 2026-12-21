import Image from "next/image";
import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";

function alpha(hex: string, suffix: string) {
  return /^#[0-9a-f]{6}$/i.test(hex) ? `${hex}${suffix}` : hex;
}

export function EditorialArt({
  title,
  eyebrow,
  palette = ["#f59e0b", "#111827", "#67e8f9"],
  className,
  compact = false,
  bare = false,
  image,
  priority = false,
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 420px",
}: {
  title: string;
  eyebrow?: string;
  palette?: [string, string, string] | string[];
  className?: string;
  compact?: boolean;
  bare?: boolean;
  image?: string;
  priority?: boolean;
  sizes?: string;
}) {
  const [a, b, c] = palette;
  const seed = Math.abs([...title].reduce((total, char) => total + char.charCodeAt(0), 0));
  const x = 12 + (seed % 22);
  const y = 8 + (seed % 18);
  const tilt = (seed % 9) - 4;
  const initial = (title.match(/[A-Za-z0-9]/)?.[0] ?? "M").toUpperCase();
  const style = { "--art-a": a, "--art-b": b, "--art-c": c } as CSSProperties;
  return (
    <div className={cn("relative isolate h-full w-full overflow-hidden bg-zinc-950", className)} style={style}>
      {image ? (
        <>
          <Image src={image} alt="" fill sizes={sizes} priority={priority} className="object-cover" />
          <div className="absolute inset-0" style={{ background: `linear-gradient(${132 + tilt}deg, ${alpha(b, "55")}, transparent 48%), radial-gradient(circle at ${x}% ${y}%, ${alpha(a, "42")}, transparent 38%)` }} />
        </>
      ) : (
        <div
          className="absolute inset-0 opacity-95"
          style={{
            background: `radial-gradient(circle at ${x}% ${y}%, ${alpha(a, "d9")}, transparent 28%), radial-gradient(circle at ${88 - (seed % 14)}% ${18 + (seed % 18)}%, ${alpha(c, "c8")}, transparent 27%), linear-gradient(${132 + tilt}deg, ${b}, #020617 72%)`,
          }}
        />
      )}
      <div
        className={image ? "absolute inset-0 opacity-[0.07]" : "absolute inset-0 opacity-[0.16]"}
        style={{
          background: `linear-gradient(${112 + tilt}deg, transparent 0 38%, ${alpha(a, "66")} 38.2% 39%, transparent 39.2% 56%, ${alpha(c, "55")} 56.2% 57%, transparent 57.2%), repeating-linear-gradient(0deg, rgb(255 255 255 / 0.09) 0 1px, transparent 1px 7px)`,
        }}
      />
      <div className="absolute inset-y-0 left-0 w-2.5 border-r border-white/10 bg-black/30" />
      <div className="absolute inset-y-3 left-[5px] w-px bg-white/25 opacity-60 [mask-image:repeating-linear-gradient(to_bottom,black_0,black_7px,transparent_7px,transparent_16px)]" />
      {!image ? (
        <>
          <div className="absolute right-[8%] top-[12%] aspect-square w-[54%] rounded-full border border-white/15" style={{ transform: `rotate(${tilt}deg)` }} />
          <div className="absolute right-[17%] top-[21%] aspect-square w-[36%] rounded-full border border-white/10" />
          <div className="absolute bottom-[18%] right-[6%] aspect-square w-[34%] rounded-full opacity-50 blur-[1px]" style={{ background: `radial-gradient(circle, ${alpha(c, "70")}, transparent 64%)` }} />
          <span className="absolute -bottom-[12%] right-[3%] select-none font-display text-[11rem] font-black leading-none tracking-[-0.12em] text-white/[0.055] sm:text-[13rem]" aria-hidden>
            {initial}
          </span>
        </>
      ) : null}
      <div className="absolute right-5 top-5 hidden font-display text-xs font-black uppercase tracking-[0.28em] text-white/30 sm:block">MoviesMarvel</div>
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-zinc-950 via-zinc-950/62 to-transparent" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/55 to-transparent" />
      {!bare ? (
        <div className="absolute bottom-0 left-0 right-0 p-4 pl-6 sm:p-5 sm:pl-7">
          {eyebrow ? <p className="mb-2 text-[10px] font-black uppercase tracking-[0.24em] text-amber-200">{eyebrow}</p> : null}
          <p className={cn("max-w-[92%] font-display font-black uppercase leading-[0.94] tracking-tight text-white drop-shadow-[0_2px_14px_rgb(0_0_0/0.55)]", compact ? "text-xl" : "text-2xl sm:text-3xl")}>{title}</p>
        </div>
      ) : null}
    </div>
  );
}
