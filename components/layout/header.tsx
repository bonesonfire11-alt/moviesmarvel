import Link from "next/link";
import { Search } from "lucide-react";
import { Container } from "@/components/ui/container";
import { BrandLockup } from "./logo";
import { MobileNav } from "./mobile-nav";

const navItems = [
  { href: "/movies", label: "Movies" },
  { href: "/series", label: "Series" },
  { href: "/franchises", label: "Franchises" },
  { href: "/latest", label: "Latest" },
  { href: "/tonight", label: "Tonight" },
  { href: "/choose", label: "Choose" },
  { href: "/reviews", label: "Reviews" },
  { href: "/best", label: "Best Of" },
  { href: "/compare", label: "Compare" },
  { href: "/explainers", label: "Explainers" },
  { href: "/guides", label: "Guides" },
];

const mastheadLinks = [
  { href: "/about", label: "About" },
  { href: "/authors", label: "Authors" },
  { href: "/how-we-review", label: "How we review" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  return (
    <>
      <a href="#main" className="sr-only z-50 rounded-md bg-amber-400 px-4 py-2 font-bold text-zinc-950 focus:not-sr-only focus:absolute focus:left-4 focus:top-4">
        Skip to content
      </a>
      <section aria-label="Publication independence statement" className="hidden border-b border-white/10 bg-black/35 lg:block">
        <Container className="flex h-9 items-center justify-between gap-6">
          <p className="text-[11px] font-black uppercase tracking-[0.2em] text-zinc-500">
            Independent film &amp; television criticism <span className="mx-2 text-zinc-700">/</span> No studio sponsorship <span className="mx-2 text-zinc-700">/</span> Original editorial artwork
          </p>
          <nav className="flex items-center gap-4" aria-label="Publication links">
            {mastheadLinks.map((item) => (
              <Link key={item.href} href={item.href} className="text-[11px] font-bold uppercase tracking-[0.15em] text-zinc-400 transition hover:text-amber-200">
                {item.label}
              </Link>
            ))}
          </nav>
        </Container>
      </section>
      <header className="sticky top-0 z-40 border-b border-white/10 bg-zinc-950/88 backdrop-blur-xl">
        <Container className="relative flex h-[4.35rem] items-center justify-between gap-4">
          <BrandLockup />
          <nav className="hidden min-w-0 items-center gap-0.5 overflow-visible xl:flex" aria-label="Primary navigation">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="shrink-0 whitespace-nowrap rounded-full px-2 py-2 text-[13px] font-bold text-zinc-300 transition hover:bg-white/[0.06] hover:text-amber-200 xl:px-2.5 xl:text-sm">
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            <Link href="/search" className="inline-flex h-10 items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3 text-sm font-bold text-zinc-300 transition hover:border-amber-300/40 hover:text-amber-200 xl:px-4" aria-label="Search MoviesMarvel">
              <Search className="size-4" aria-hidden />
              <span className="hidden xl:inline">Search</span>
            </Link>
            <MobileNav />
          </div>
        </Container>
      </header>
    </>
  );
}
