import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { BookOpenCheck, Film, Tv } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = {
  title: "MoviesMarvel Essentials — 25 Films and 25 Series",
  description: "A tightly limited MoviesMarvel canon: 25 essential films and 25 essential series, each selected for lasting craft, influence, rewatch value, or decision-making usefulness.",
  alternates: { canonical: "/essentials" },
};

type CanonEntry = { title: string; year: string; note: string; href?: string };

const films: CanonEntry[] = [
  { title: "The Godfather", year: "1972", href: "/movies/the-godfather", note: "The definitive American crime-family tragedy: patient, exact, and still central to how power and inheritance are dramatized." },
  { title: "The Shawshank Redemption", year: "1994", href: "/movies/the-shawshank-redemption", note: "A humane prison drama whose endurance comes from emotional clarity, friendship, and carefully earned hope." },
  { title: "Pulp Fiction", year: "1994", href: "/movies/pulp-fiction", note: "A structural landmark that turned nonlinear crime storytelling, dialogue rhythm, and tonal collision into mainstream pleasures." },
  { title: "The Dark Knight", year: "2008", href: "/movies/the-dark-knight", note: "The clearest example of superhero cinema operating as a large-scale crime thriller without losing pop momentum." },
  { title: "Mad Max: Fury Road", year: "2015", href: "/movies/mad-max-fury-road", note: "A modern action benchmark in which geography, movement, editing, and production design carry the storytelling." },
  { title: "Dune: Part Two", year: "2024", href: "/movies/dune-part-two", note: "Monumental science fiction that treats spectacle as a language for empire, prophecy, and the danger of charismatic power." },
  { title: "Oppenheimer", year: "2023", href: "/movies/oppenheimer", note: "A dense historical drama that turns biography, science, institutions, and guilt into thriller-like momentum." },
  { title: "Interstellar", year: "2014", href: "/movies/interstellar", note: "Imperfect but singular large-scale science fiction about time, parental love, and the emotional cost of survival." },
  { title: "Everything Everywhere All at Once", year: "2022", href: "/movies/everything-everywhere-all-at-once", note: "Maximalist invention used in service of family regret, kindness, and attention rather than empty chaos." },
  { title: "Spider-Man: Across the Spider-Verse", year: "2023", href: "/movies/spider-man-across-the-spider-verse", note: "A landmark in studio animation where visual form changes with character, emotion, and the politics of authorship." },
  { title: "Jurassic Park", year: "1993", href: "/movies/jurassic-park", note: "Still a model for wonder, suspense, effects integration, and clear blockbuster escalation." },
  { title: "Titanic", year: "1997", href: "/movies/titanic", note: "A technically imposing romantic disaster epic whose sincerity and scale explain its lasting popular power." },
  { title: "Avatar", year: "2009", href: "/movies/avatar", note: "A theatrical world-building milestone whose environmental design and motion-driven immersion changed blockbuster expectations." },
  { title: "The Batman", year: "2022", href: "/movies/the-batman", note: "A noir-forward superhero film that prioritizes urban rot, investigation, and atmosphere over quippy franchise mechanics." },
  { title: "2001: A Space Odyssey", year: "1968", note: "The essential cinematic argument for science fiction as image, music, mystery, and evolutionary scale rather than plot explanation." },
  { title: "Alien", year: "1979", note: "A perfect fusion of science-fiction world-building and horror mechanics, powered by design, restraint, and working-class texture." },
  { title: "Blade Runner", year: "1982", note: "A foundational vision of urban futurism whose questions about memory, labor, and personhood remain unresolved in the best way." },
  { title: "Seven Samurai", year: "1954", note: "The template for team assembly, tactical action, communal stakes, and kinetic clarity across much of modern cinema." },
  { title: "Citizen Kane", year: "1941", note: "Still formally alive: a fractured study of power, self-invention, and the impossibility of reducing a person to one explanation." },
  { title: "Casablanca", year: "1942", note: "A model of economy, romance, political urgency, and star performance that remains legible across generations." },
  { title: "Psycho", year: "1960", note: "Hitchcock's control of identification, misdirection, editing, and shock still shapes thrillers and horror filmmaking." },
  { title: "Jaws", year: "1975", note: "The modern blockbuster engine in early form: character, suspense, problem-solving, and restraint working together." },
  { title: "The Silence of the Lambs", year: "1991", note: "A psychological crime film built around performance, procedure, power, and one of cinema's most controlled monster-presences." },
  { title: "Parasite", year: "2019", note: "A precise class thriller whose tonal shifts work because design, architecture, and social insecurity are always connected." },
  { title: "The Lord of the Rings: The Fellowship of the Ring", year: "2001", note: "The strongest single entry point into modern large-scale fantasy because wonder, fellowship, and threat are still perfectly balanced." },
];

const seriesCanon: CanonEntry[] = [
  { title: "Breaking Bad", year: "2008–2013", href: "/series/breaking-bad", note: "The essential moral-escalation drama: accessible, controlled, complete, and unusually strong in its ending." },
  { title: "The Sopranos", year: "1999–2007", href: "/series/the-sopranos", note: "The foundational psychological antihero series, unmatched in its treatment of self-deception, appetite, family, and therapy." },
  { title: "The Wire", year: "2002–2008", href: "/series/the-wire", note: "The great institutional crime drama, where the city itself becomes the central character." },
  { title: "Better Call Saul", year: "2015–2022", href: "/series/better-call-saul", note: "A patient tragedy that turned a prequel obligation into one of television's most disciplined character studies." },
  { title: "Chernobyl", year: "2019", href: "/series/chernobyl", note: "A complete limited-series model: concentrated, terrifying, morally serious, and free of open-ended franchise drag." },
  { title: "Dark", year: "2017–2020", href: "/series/dark", note: "A rare puzzle-box series that closes its causal loop and connects science-fiction structure to family tragedy." },
  { title: "The Office US", year: "2005–2013", href: "/series/the-office-us", note: "Uneven across nine seasons, but essential as a character-driven workplace comedy and modern comfort-watch template." },
  { title: "Game of Thrones", year: "2011–2019", href: "/series/game-of-thrones", note: "A landmark of scale and serialized ambition whose final-season problems are real but do not erase its influence." },
  { title: "Stranger Things", year: "2016–", href: "/series/stranger-things", note: "A defining streaming-era synthesis of friendship, horror, nostalgia, and accessible genre momentum." },
  { title: "The Last of Us", year: "2023–", href: "/series/the-last-of-us", note: "One of the strongest arguments that game adaptation can preserve emotional structure while becoming real television." },
  { title: "Mad Men", year: "2007–2015", note: "A meticulous study of identity, advertising, gender, class, and self-invention in postwar American capitalism." },
  { title: "Succession", year: "2018–2023", note: "A savage dynasty drama whose verbal precision, pathetic comedy, and power psychology made wealth feel genuinely diseased." },
  { title: "The Americans", year: "2013–2018", note: "Espionage as marriage, ideology, parenthood, and slow moral corrosion; one of the great controlled endings in television." },
  { title: "Fleabag", year: "2016–2019", note: "A compact masterclass in voice, grief, performance, direct address, and knowing exactly when a series should end." },
  { title: "The Twilight Zone", year: "1959–1964", note: "The foundational anthology model for speculative morality, twist construction, and compact social allegory." },
  { title: "Twin Peaks", year: "1990–1991", note: "A permanently strange expansion of what television atmosphere, mystery, dream logic, and tonal rupture could be." },
  { title: "The Simpsons", year: "1989–", note: "At its peak, a dense satirical machine that changed television comedy, animation, and American pop-cultural literacy." },
  { title: "Seinfeld", year: "1989–1998", note: "A precision sitcom about social rules, selfishness, and narrative interlocking that still shapes comedy structure." },
  { title: "The West Wing", year: "1999–2006", note: "Idealized but influential political television built around rhetoric, institutional labor, and civic aspiration." },
  { title: "Six Feet Under", year: "2001–2005", note: "A death-haunted family drama whose ending remains one of the medium's strongest statements about finite life." },
  { title: "Deadwood", year: "2004–2006", note: "Shakespearean frontier capitalism: profane, dense, morally tangled, and essential to understanding HBO's expansion." },
  { title: "Battlestar Galactica", year: "2004–2009", note: "A genre landmark that used science fiction for occupation, faith, war, identity, and post-9/11 political anxiety." },
  { title: "The Leftovers", year: "2014–2017", note: "A profound drama of grief, belief, and uncertainty that grew more daring as it escaped conventional adaptation logic." },
  { title: "The Shield", year: "2002–2008", note: "A brutal police-corruption drama whose consequences-driven storytelling and finale remain crucial to antihero television." },
  { title: "Friday Night Lights", year: "2006–2011", note: "An emotionally direct portrait of community, class, sport, marriage, and aspiration with unusual warmth." },
];

function CanonList({ title, icon, entries }: { title: string; icon: ReactNode; entries: CanonEntry[] }) {
  return (
    <section>
      <div className="flex items-center gap-3">
        <span className="flex size-10 items-center justify-center rounded-xl border border-amber-300/20 bg-amber-300/10 text-amber-200">{icon}</span>
        <h2 className="font-display text-3xl font-black text-white">{title}</h2>
      </div>
      <div className="mt-6 space-y-4">
        {entries.map((entry, index) => {
          const body = (
            <>
              <div className="flex items-start gap-4">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-amber-300/20 bg-amber-300/10 font-display text-sm font-black text-amber-200">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-display text-xl font-black text-white transition group-hover:text-amber-200">{entry.title}</h3>
                  <p className="mt-0.5 text-xs font-black uppercase tracking-[0.15em] text-zinc-500">{entry.year}</p>
                  <p className="mt-3 text-sm leading-7 text-zinc-400">{entry.note}</p>
                </div>
              </div>
            </>
          );
          return entry.href ? (
            <Link key={entry.title} href={entry.href} className="group block rounded-xl border border-white/10 bg-white/[0.04] p-5 transition hover:border-amber-300/35 hover:bg-white/[0.055]">{body}</Link>
          ) : (
            <article key={entry.title} className="group rounded-xl border border-white/10 bg-white/[0.025] p-5">{body}</article>
          );
        })}
      </div>
    </section>
  );
}

export default function EssentialsPage() {
  return (
    <>
      <PageHeader
        eyebrow="The canon"
        title="MoviesMarvel Essentials: 25 films and 25 series"
        description="A tightly limited editorial canon rather than an endless database ranking. Entries are chosen for lasting craft, influence, rewatch value, and usefulness in helping readers understand film and television."
        crumbs={[{ label: "Home", href: "/" }, { label: "Essentials" }]}
      />
      <Container className="py-10 sm:py-14">
        <div className="mb-10 grid gap-5 lg:grid-cols-[1fr_0.85fr]">
          <div className="rounded-2xl border border-amber-300/20 bg-amber-300/[0.06] p-6">
            <p className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-amber-200"><BookOpenCheck className="size-4" aria-hidden /> How to use the canon</p>
            <p className="mt-3 text-sm leading-7 text-zinc-300">
              This is not a claim that these are the only worthwhile works ever made. It is a deliberately small foundation: titles that teach something durable about craft, genre, television structure, cultural influence, or audience expectation. Linked entries already have deeper MoviesMarvel coverage; unlinked entries are part of the canon roadmap and will receive fuller treatment as coverage expands.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-zinc-400">Selection rules</p>
            <ul className="mt-3 space-y-2 text-sm leading-6 text-zinc-400">
              <li>• No title enters only because it is popular.</li>
              <li>• Franchise position does not replace standalone value.</li>
              <li>• Recent titles must justify inclusion through craft, not novelty.</li>
              <li>• The list stays intentionally limited instead of becoming a shallow top 500.</li>
            </ul>
          </div>
        </div>
        <div className="grid gap-12 xl:grid-cols-2">
          <CanonList title="25 essential films" icon={<Film className="size-5" aria-hidden />} entries={films} />
          <CanonList title="25 essential series" icon={<Tv className="size-5" aria-hidden />} entries={seriesCanon} />
        </div>
      </Container>
    </>
  );
}
