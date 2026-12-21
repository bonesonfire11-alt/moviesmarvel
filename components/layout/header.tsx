import Link from "next/link";
import { Clapperboard, Search } from "lucide-react";
import { Container } from "@/components/ui/container";
import { MobileNav } from "./mobile-nav";

const navItems = [
  { href: "/movies", label: "Movies" },
  { href: "/series", label: "Series" },
  { href: "/latest", label: "Latest" },
  { href: "/reviews", label: "Reviews" },
  { href: "/best", label: "Best Of" },
  { href: "/explainers", label: "Explainers" },
  { href: "/guides", label: "Guides" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-zinc-950/86 backdrop-blur-xl">
      <Container className="relative flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5" aria-label="MoviesMarvel home">
          <span className="inline-flex size-9 items-center justify-center rounded-xl border border-amber-300/30 bg-amber-400 text-zinc-950 shadow-[0_10px_30px_-14px_rgb(251_191_36/0.9)]">
            <Clapperboard className="size-5" aria-hidden />
          </span>
          <span className="font-display text-xl font-black uppercase tracking-tight text-white">
            Movies<span className="text-amber-300">Marvel</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="rounded-full px-3 py-2 text-sm font-bold text-zinc-300 transition hover:bg-white/[0.06] hover:text-amber-200">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/search" className="hidden size-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-zinc-300 transition hover:border-amber-300/40 hover:text-amber-200 lg:inline-flex" aria-label="Search MoviesMarvel">
            <Search className="size-4" aria-hidden />
          </Link>
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
