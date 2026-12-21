import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "./container";

export interface Crumb {
  label: string;
  href?: string;
}

export function PageHeader({ eyebrow, title, description, crumbs }: { eyebrow?: string; title: string; description?: string; crumbs?: Crumb[] }) {
  return (
    <div className="border-b border-white/10 bg-zinc-950/60">
      <Container className="py-10 sm:py-14">
        {crumbs?.length ? (
          <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500">
            {crumbs.map((crumb, index) => (
              <span key={`${crumb.label}-${index}`} className="inline-flex items-center gap-1.5">
                {index > 0 && <ChevronRight className="size-3" aria-hidden />}
                {crumb.href ? <Link href={crumb.href} className="transition hover:text-amber-300">{crumb.label}</Link> : <span className="text-zinc-300">{crumb.label}</span>}
              </span>
            ))}
          </nav>
        ) : null}
        {eyebrow ? <p className="mb-3 text-xs font-black uppercase tracking-[0.22em] text-amber-300">{eyebrow}</p> : null}
        <h1 className="max-w-4xl font-display text-[2.2rem] font-black leading-[1.05] tracking-tight text-white sm:text-5xl">{title}</h1>
        {description ? <p className="mt-4 max-w-3xl text-base leading-7 text-zinc-400 sm:text-lg">{description}</p> : null}
      </Container>
    </div>
  );
}
