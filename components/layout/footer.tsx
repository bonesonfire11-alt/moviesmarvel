import Link from "next/link";
import { Mail, Rss } from "lucide-react";
import { Container } from "@/components/ui/container";
import { NewsletterForm } from "@/components/newsletter-form";
import { siteConfig } from "@/lib/site";
import { BrandLockup } from "./logo";

const sections = [
  {
    title: "Coverage",
    links: [
      { href: "/reviews", label: "Reviews" },
      { href: "/latest", label: "Latest arrivals" },
      { href: "/best", label: "Best of" },
      { href: "/compare", label: "Comparisons" },
      { href: "/explainers", label: "Explainers" },
      { href: "/guides", label: "Viewing guides" },
      { href: "/articles", label: "Editorial archive" },
      { href: "/tonight", label: "Tonight" },
      { href: "/choose", label: "Choose for me" },
      { href: "/essentials", label: "Essentials canon" },
      { href: "/awards", label: "Editorial awards" },
    ],
  },
  {
    title: "Database",
    links: [
      { href: "/movies", label: "Movies" },
      { href: "/series", label: "Series" },
      { href: "/franchises", label: "Franchise guides" },
      { href: "/genres", label: "Genre hubs" },
      { href: "/genres/sci-fi", label: "Sci-fi" },
      { href: "/genres/action", label: "Action" },
      { href: "/genres/drama", label: "Drama" },
    ],
  },
  {
    title: "Newsroom",
    links: [
      { href: "/about", label: "About MoviesMarvel" },
      { href: "/authors", label: "Our authors" },
      { href: "/how-we-review", label: "How we review" },
      { href: "/editorial-policy", label: "Editorial policy" },
      { href: "/corrections", label: "Corrections" },
    ],
  },
  {
    title: "Reader services",
    links: [
      { href: "/contact", label: "Contact" },
      { href: "/watchlist", label: "Watchlist" },
      { href: "/my-taste", label: "My taste" },
      { href: "/polls", label: "Reader polls" },
      { href: "/search", label: "Search" },
      { href: "/roadmap", label: "Product roadmap" },
      { href: "/feed.xml", label: "RSS feed" },
      { href: "/privacy-policy", label: "Privacy policy" },
      { href: "/terms", label: "Terms of use" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#070910]">
      <div className="h-1 bg-gradient-to-r from-amber-400 via-amber-300/40 to-cyan-300/70" aria-hidden />
      <Container className="py-12 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_2fr]">
          <div>
            <BrandLockup compact />
            <p className="mt-5 font-display text-2xl font-black leading-tight tracking-tight text-white">
              The viewer&apos;s editorial for film and television.
            </p>
            <p className="mt-4 max-w-md text-sm leading-6 text-zinc-400">
              Independent criticism, original explainers, practical viewing guides, and curated discovery — written for readers who want context before they commit two hours or ten episodes.
            </p>
            <div className="mt-5">
              <NewsletterForm />
            </div>
            <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.035] p-4">
              <p className="text-[11px] font-black uppercase tracking-[0.18em] text-amber-300">Editorial office</p>
              <a href={`mailto:${siteConfig.email}`} className="mt-2 inline-flex items-center gap-2 text-sm font-bold text-zinc-200 transition hover:text-amber-200">
                <Mail className="size-4 text-amber-300" aria-hidden /> {siteConfig.email}
              </a>
              <p className="mt-2 text-xs leading-5 text-zinc-500">Corrections, review inquiries, partnership questions, and reader feedback.</p>
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/how-we-review" className="inline-flex items-center gap-2 rounded-full border border-amber-300/25 bg-amber-300/[0.06] px-3 py-2 text-xs font-bold text-amber-200 transition hover:border-amber-300/50">
                Review standards
              </Link>
              <Link href="/feed.xml" className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-xs font-bold text-zinc-300 hover:border-amber-300/40 hover:text-amber-200">
                <Rss className="size-3.5" aria-hidden /> RSS
              </Link>
            </div>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {sections.map((section) => (
              <div key={section.title}>
                <h2 className="border-b border-white/10 pb-3 text-xs font-black uppercase tracking-[0.18em] text-zinc-500">{section.title}</h2>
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
        <div className="mt-12 grid gap-6 border-t border-white/10 pt-6 text-xs leading-6 text-zinc-500 lg:grid-cols-[1fr_auto]">
          <div>
            <p>© {new Date().getFullYear()} MoviesMarvel. All rights reserved.</p>
            <p className="mt-2 max-w-4xl">
              MoviesMarvel is an independent editorial publication. It is not affiliated with, endorsed by, or sponsored by Marvel, Disney, or any film studio or streaming service. Titles, names, and trademarks belong to their respective owners and are used for editorial identification and criticism only. Original typographic artwork is used instead of copyrighted posters or film stills.
            </p>
          </div>
          <p className="max-w-xs lg:text-right">
            Reviews are scored on a 10-point editorial scale. Scores are never sold, sponsored, or approved by studios.
          </p>
        </div>
      </Container>
    </footer>
  );
}
