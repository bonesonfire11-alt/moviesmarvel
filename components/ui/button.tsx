import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost";

const variants: Record<Variant, string> = {
  primary: "bg-amber-400 text-zinc-950 hover:bg-amber-300 shadow-[0_12px_34px_-16px_rgb(251_191_36/0.75)]",
  secondary: "border border-white/12 bg-white/[0.06] text-zinc-100 hover:border-white/20 hover:bg-white/[0.1]",
  ghost: "text-zinc-400 hover:bg-white/[0.06] hover:text-white",
};

export function buttonClasses(variant: Variant = "primary", className?: string) {
  return cn("inline-flex h-10 items-center justify-center gap-2 rounded-full px-4 text-sm font-bold transition", variants[variant], className);
}

export function ButtonLink({ variant, className, ...props }: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link className={buttonClasses(variant, className)} {...props} />;
}
