import Link from "next/link";
import { Clapperboard, Mail, Rss } from "lucide-react";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/lib/site";

const sections = [
  {
    title: "Coverage",
    links: [
      { href: "/reviews", label: "Reviews" },
      { href: "/latest", label: "Latest Arrivals" },
      { href: "/best", label: "Best Of" },
      { href: "/explainers", label: "Explainers" },
      { href: "/guides", label: "Viewing Guides" },
    ],
  },
  {
    title: "Explore",
    links: [
      { href: "/movies", label: "Movie Database" },
      { href: "/series", label: "Series Database" },
      { href: "/genres/sci-fi", label: "Sci-Fi" },
      { href: "/genres/action", label: "Action" },
      { href: "/genres/drama", label: "Drama" },
    ],
  },
  {
    title: "Publication",
    links: [
      { href: "/about", label: "About" },
      { href: "/editorial-policy", label: "Editorial Policy" },
      { href: "/contact", label: "Contact" },
      { href: "/feed.xml", label: "RSS Feed" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy-policy", label: "Privacy Policy" },
      { href: "/terms", label: "Terms of Use" },
      { href: "/editorial-policy#corrections", label: "Corrections" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/30">
      <Container className="py-12">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="inline-flex size-10 items-center justify-center rounded-xl bg-amber-400 text-zinc-950">
                <Clapperboard className="size-5" aria-hidden />
              </span>
              <span className="font-display text-2xl font-black uppercase tracking-tight text-white">
                Movies<span className="text-amber-300">Marvel</span>
              </span>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-6 text-zinc-400">
              Independent film criticism, original explainers, practical viewing guides, and curated movie discovery for a global audience.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={`mailto:${siteConfig.email}`} className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-xs font-bold text-zinc-300 hover:border-amber-300/40 hover:text-amber-200">
                <Mail className="size-3.5" aria-hidden /> Contact
              </a>
              <Link href="/feed.xml" className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-xs font-bold text-zinc-300 hover:border-amber-300/40 hover:text-amber-200">
                <Rss className="size-3.5" aria-hidden /> RSS
              </Link>
            </div>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {sections.map((section) => (
              <div key={section.title}>
                <h2 className="text-xs font-black uppercase tracking-[0.18em] text-zinc-500">{section.title}</h2>
                <ul className="mt-4 space-y-2.5">
                  {section.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="text-sm font-semibold text-zinc-400 transition hover:text-amber-200">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-10 border-t border-white/10 pt-6 text-xs leading-6 text-zinc-500">
          <p>© {new Date().getFullYear()} MoviesMarvel. All rights reserved.</p>
          <p className="mt-2 max-w-4xl">
            MoviesMarvel is an independent editorial publication. It is not affiliated with, endorsed by, or sponsored by Marvel, Disney, or any film studio. Movie titles, names, and trademarks belong to their respective owners and are used for editorial identification and criticism only. Original typographic artwork is used instead of copyrighted posters or film stills.
          </p>
        </div>
      </Container>
    </footer>
  );
}
