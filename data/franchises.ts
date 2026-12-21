export interface FranchiseWatchOrderItem {
  order: number;
  title: string;
  format: "film" | "series";
  year?: string;
  href?: string;
  importance: "essential" | "recommended" | "optional";
  note: string;
}

export interface FranchiseSection {
  heading: string;
  paragraphs: string[];
  list?: string[];
}

export interface Franchise {
  slug: string;
  name: string;
  eyebrow: string;
  description: string;
  updatedAt: string;
  palette: [string, string, string];
  image?: string;
  movieSlugs: string[];
  seriesSlugs: string[];
  articleSlugs: string[];
  watchOrder: FranchiseWatchOrderItem[];
  sections: FranchiseSection[];
  faq: { q: string; a: string }[];
}

export const franchises: Franchise[] = [
  {
    slug: "dune",
    name: "Dune",
    eyebrow: "Franchise guide",
    description: "A practical, spoiler-conscious guide to Denis Villeneuve's Dune films, the Bene Gesserit prequel series, and the political ideas that connect them.",
    updatedAt: "2026-12-25T18:00:00.000Z",
    palette: ["#d97706", "#1c1917", "#67e8f9"],
    image: "/img/titles/dune-part-two.jpg",
    movieSlugs: ["dune", "dune-part-two", "dune-part-three"],
    seriesSlugs: ["dune-prophecy"],
    articleSlugs: ["dune-part-two-review", "dune-part-two-ending-explained", "december-2026-release-guide", "best-sci-fi-movies-21st-century"],
    watchOrder: [
      {
        order: 1,
        title: "Dune",
        format: "film",
        year: "2021",
        href: "/movies/dune",
        importance: "essential",
        note: "Start here. The first film establishes Arrakis, House Atreides, the Fremen, the spice economy, and the political trap that drives everything after it.",
      },
      {
        order: 2,
        title: "Dune: Part Two",
        format: "film",
        year: "2024",
        href: "/movies/dune-part-two",
        importance: "essential",
        note: "Continue directly into the second film. It completes the first major arc of Paul's rise while making the dangers of prophecy and charismatic power much clearer.",
      },
      {
        order: 3,
        title: "Dune: Prophecy",
        format: "series",
        year: "2024",
        href: "/series/dune-prophecy",
        importance: "optional",
        note: "Watch after the first two films even though it is chronologically a prequel. It assumes interest in Bene Gesserit mythology rather than serving as an entry point.",
      },
      {
        order: 4,
        title: "Dune: Part Three",
        format: "film",
        year: "2026",
        href: "/movies/dune-part-three",
        importance: "essential",
        note: "The concluding chapter of Villeneuve's current trilogy. It depends heavily on the first two films and turns Paul's victory into a crisis of government, faith, and consequence.",
      },
    ],
    sections: [
      {
        heading: "What makes Dune different from a normal franchise",
        paragraphs: [
          "Dune is often marketed as a large science-fiction adventure, but its real subject is power. The desert planet Arrakis matters because control over spice shapes interstellar travel, economic dependence, military leverage, and imperial legitimacy. Every beautiful image is attached to extraction: somebody owns the resource, somebody else performs the labor, and entire populations are asked to interpret domination as destiny.",
          "That is why the series does not function like a simple heroic saga. Paul Atreides is compelling because his rise is both liberating and frightening. The audience can understand why oppressed people believe in him while also seeing how prophecy, myth, and violence can be engineered. Dune's central tension is not whether Paul is powerful. It is whether power built through messianic belief can avoid becoming another form of empire.",
        ],
      },
      {
        heading: "The correct order is release order, not strict chronology",
        paragraphs: [
          "New viewers should begin with the 2021 film, continue directly into Dune: Part Two, and only then explore Dune: Prophecy or the concluding film. Although Prophecy is set thousands of years earlier, it is designed for viewers who already understand why the Bene Gesserit matter. Starting with the prequel can make the mythology feel like exposition detached from Paul's story.",
          "Release order preserves the intended discovery process. The films first teach you Arrakis, the Fremen, the spice economy, and the Atreides tragedy. Once those foundations exist, the prequel series becomes more interesting because it shows how older institutions manufacture the religious and political machinery Paul later inherits.",
        ],
        list: [
          "Essential path: Dune, Dune: Part Two, then Dune: Part Three.",
          "Optional expansion: Dune: Prophecy after Part Two or before Part Three.",
          "Avoid starting with Prophecy unless you are already familiar with the novels or films.",
        ],
      },
      {
        heading: "Why the first film feels slow if you treat it as a standalone",
        paragraphs: [
          "The 2021 film is sometimes criticized for being incomplete, and structurally that is understandable. It is the first movement of a larger adaptation rather than a closed heroic arc. Much of its running time is spent establishing political relationships, ecological rules, family loyalty, and the ominous gap between Paul's inner visions and the public mythology forming around him.",
          "That patience becomes more valuable after Part Two. The first film's court rituals, dreams, desert imagery, and careful introductions are not delays; they are the ground on which the later tragedy stands. Viewers who understand this going in are less likely to expect constant plot resolution and more likely to notice how deliberately the world is being assembled.",
        ],
      },
      {
        heading: "Where Dune: Prophecy fits",
        paragraphs: [
          "Dune: Prophecy moves roughly ten thousand years before Paul Atreides and follows the Harkonnen sisters Valya and Tula during the early formation of the Sisterhood that becomes the Bene Gesserit. Its importance is institutional rather than chronological. It shows how training, breeding programs, influence networks, and religious manipulation become long-term political technologies.",
          "The series is not required to understand the films, but it deepens one of their central questions: who writes the prophecies people die for? If the films show prophecy being weaponized around Paul, Prophecy examines the earlier labor of building systems capable of producing such a weapon. It is best treated as a mythology supplement, not the main doorway into the franchise.",
        ],
      },
      {
        heading: "What to remember before Dune: Part Three",
        paragraphs: [
          "Before the concluding film, the most important thing to remember is that Paul's victory is not morally clean. He has become a symbol larger than his private intentions. The Fremen are not simply followers in an adventure story; they are people whose faith, grievance, and hope have been organized into political force. Chani's skepticism matters because she sees the cost of that transformation without being seduced by the myth.",
          "It also helps to remember the broader power structure. The Emperor, the great houses, the Harkonnens, the Bene Gesserit, and the spacing economy all depend on systems that predate Paul. Overthrowing one ruler does not automatically dissolve the machine. Part Three is compelling precisely because winning power creates a different kind of trap: now the revolutionary symbol must govern the forces he unleashed.",
        ],
      },
      {
        heading: "The themes worth tracking",
        paragraphs: [
          "Dune rewards attention to systems rather than only plot twists. Ecology matters because Arrakis is not empty scenery; water scarcity shapes culture, labor, religion, and military power. Religion matters because sincere belief and manufactured prophecy can coexist. Colonial extraction matters because spice is never just a commodity. Even costume, architecture, and sound communicate how institutions make domination feel sacred or inevitable.",
          "The most useful question is not whether Paul is a hero or villain. It is how heroic language becomes politically useful. Watch who benefits from prophecy, who interprets it, who is asked to sacrifice for it, and who is denied the ability to define their own future. Those questions carry across the films and into Prophecy.",
        ],
        list: [
          "Prophecy as both belief and political technology",
          "Ecology as culture, labor, and military power",
          "Colonial extraction disguised as governance",
          "Charisma as a force that can liberate and consume",
          "Institutions outliving the individuals who control them",
        ],
      },
      {
        heading: "How to watch for the best experience",
        paragraphs: [
          "The Villeneuve films benefit enormously from a large screen and strong sound. Scale, bass, silence, and environmental detail are part of the storytelling. If watching at home, use the best available display and audio rather than treating the films as background viewing. Subtitles can help with names, factions, and dense dialogue, especially during a first viewing.",
          "The content is generally intense rather than constantly graphic, but the violence, persecution, political execution, and emotional cruelty can be heavy. The first two films carry PG-13-scale theatrical intensity, while Prophecy is television-MA in tone. Families should consider runtime, density, and violence rather than relying only on the science-fiction label.",
        ],
      },
    ],
    faq: [
      { q: "What order should I watch Dune in?", a: "Watch Dune from 2021 first, then Dune: Part Two, then Dune: Part Three. Dune: Prophecy is optional and works best after the first two films." },
      { q: "Is Dune: Prophecy required before Dune: Part Three?", a: "No. It expands Bene Gesserit mythology, but the films form the essential story path." },
      { q: "Can I skip the first Dune film?", a: "It is not recommended. Part Two assumes emotional and political context established by the first film, and Part Three depends on both earlier chapters." },
      { q: "Is Dune a hero's journey?", a: "It uses elements of one, but the story is more uneasy than a simple heroic fantasy. Paul's rise is intentionally connected to manipulation, prophecy, violence, and imperial consequence." },
    ],
  },
  {
    slug: "batman",
    name: "Batman",
    eyebrow: "Franchise guide",
    description: "A continuity-aware guide to Batman's major film eras, the essential Nolan trilogy, Matt Reeves's noir restart, and the best order for new viewers.",
    updatedAt: "2026-12-21T20:20:00.000Z",
    palette: ["#dc2626", "#111827", "#f59e0b"],
    image: "/img/titles/the-batman.jpg",
    movieSlugs: ["the-batman", "the-dark-knight"],
    seriesSlugs: [],
    articleSlugs: ["the-batman-review", "batman-movies-in-order", "the-batman-vs-the-dark-knight"],
    watchOrder: [
      {
        order: 1,
        title: "Batman Begins",
        format: "film",
        year: "2005",
        importance: "essential",
        note: "The correct foundation for Christopher Nolan's trilogy. It explains Bruce Wayne's training, fear symbolism, and the decision to turn trauma into a theatrical public weapon.",
      },
      {
        order: 2,
        title: "The Dark Knight",
        format: "film",
        year: "2008",
        href: "/movies/the-dark-knight",
        importance: "essential",
        note: "The strongest modern Batman film and the clearest example of superhero spectacle working as urban crime drama. The Joker attacks systems by turning morality into a series of traps.",
      },
      {
        order: 3,
        title: "The Dark Knight Rises",
        format: "film",
        year: "2012",
        importance: "recommended",
        note: "The trilogy's divisive but important conclusion. It expands the story into civic collapse, class anger, myth, retirement, and the question of whether Batman can outlive Bruce Wayne.",
      },
      {
        order: 4,
        title: "The Batman",
        format: "film",
        year: "2022",
        href: "/movies/the-batman",
        importance: "recommended",
        note: "A separate noir continuity rather than a Nolan sequel. Watch it when you want detective procedure, rain-soaked atmosphere, and a younger Bruce Wayne still misunderstanding what Batman should mean.",
      },
    ],
    sections: [
      {
        heading: "Why Batman does not have one simple watch order",
        paragraphs: [
          "Batman has been reinvented so often that treating every film as one continuous sequence creates confusion. The Burton and Schumacher films belong to earlier studio eras, Christopher Nolan's trilogy is a closed continuity, the shared-universe version is embedded in crossover storytelling, and Matt Reeves's The Batman begins yet another separate line.",
          "That fragmentation is not necessarily a weakness. Batman is durable precisely because he can carry different tones: Gothic fantasy, camp spectacle, crime realism, mythic opera, or noir procedural. The correct viewing path depends on which interpretation you want rather than on a single canonical chronology."
        ],
      },
      {
        heading: "The essential modern path",
        paragraphs: [
          "For most viewers, the essential path is Christopher Nolan's trilogy. Batman Begins gives Bruce Wayne's project a coherent psychological and symbolic foundation. The Dark Knight tests that project through escalation and moral coercion. The Dark Knight Rises asks what happens when the symbol becomes larger than the damaged man who created it.",
          "The trilogy is not flawless, but it is unusually coherent for mainstream superhero cinema. Each film changes the scale of the question: fear in the first, chaos in the second, and civic collapse in the third. Watching them together makes the recurring ideas of theatricality, sacrifice, class, and public myth much clearer."
        ],
      },
      {
        heading: "Where Matt Reeves's The Batman fits",
        paragraphs: [
          "The Batman is separate from Nolan. It does not require Batman Begins or The Dark Knight, and it should not be treated as a prequel to them. Matt Reeves drops into Bruce Wayne's second year as a vigilante and builds the film around detective work, serial crimes, inherited corruption, and a version of Batman who initially believes fear itself is enough.",
          "This is the best entry point for viewers who prefer noir atmosphere to conventional superhero momentum. It is long and severe, but Gotham feels socially textured. The city's wealth, clubs, police institutions, drug trade, and political performance all belong to the same rotten environment."
        ],
      },
      {
        heading: "What the older films are useful for",
        paragraphs: [
          "Tim Burton's films are valuable because they established Batman as Gothic pop cinema. Their Gotham is expressionistic rather than realistic, closer to a nightmare city built from production design than a recognizable modern metropolis. The Schumacher films then demonstrate the opposite pressure: color, camp, merchandising energy, and theatrical excess.",
          "Neither era is required before Nolan or Reeves, but both are useful if you want to understand Batman as a changing commercial symbol. The character survives because each era reveals what the culture and studio system wanted Batman to mean at that moment."
        ],
      },
      {
        heading: "How to choose your first Batman lane",
        paragraphs: [
          "Choose the Nolan trilogy if you want the strongest complete arc and crime-drama structure. Choose The Batman if you want a standalone noir interpretation with detective texture. Choose Burton if you want Gothic fantasy, and choose the shared-universe appearances only if you are already invested in that broader DC experiment.",
          "The most important thing is to avoid continuity anxiety. Batman is not one single cinematic biography. He is a flexible myth built from trauma, wealth, fear, vigilantism, detective work, and the unstable desire to save a city by standing outside its rules."
        ],
        list: [
          "Best complete arc: Nolan trilogy",
          "Best noir entry: The Batman",
          "Best Gothic visual lane: Burton films",
          "Optional completionist material: Schumacher and shared-universe appearances",
        ],
      },
      {
        heading: "What not to expect from the franchise",
        paragraphs: [
          "Do not expect a single consistent Gotham. The city changes because each filmmaker uses it for a different purpose: Gothic stage, crime epic, futuristic spectacle, or noir ecosystem. That inconsistency can be frustrating if you want one continuous mythology, but it is also the reason Batman remains adaptable across generations.",
          "Do not expect every strong Batman story to solve the same problem. Nolan is interested in symbols and systems, Reeves in investigation and inherited corruption, and Burton in outsider theatricality. The most rewarding viewing comes from asking what each version believes the mask is for rather than demanding that one interpretation defeat all the others.",
          "For a first pass, completeness matters less than coherence. Choose one lane, finish it, and then compare it with another rather than sampling disconnected scenes from every era. That discipline keeps each interpretation legible and prevents the franchise from becoming a blur of masks."
        ],
      },
    ],
    faq: [
      { q: "What order should I watch Batman movies in?", a: "Start with Batman Begins, The Dark Knight, and The Dark Knight Rises. Then watch The Batman as a separate noir continuity. Older films are optional historical lanes." },
      { q: "Is The Batman connected to The Dark Knight?", a: "No. The Batman is a separate continuity starring Robert Pattinson and directed by Matt Reeves." },
      { q: "Do I need to watch every Batman movie?", a: "No. The Nolan trilogy and The Batman provide the strongest modern path. Burton's films are useful for franchise history, but the rest is optional." },
      { q: "Which Batman film is best for beginners?", a: "Batman Begins is the best complete starting point. The Batman is the best standalone modern alternative if you prefer noir atmosphere." },
    ],
  },
  {
    slug: "spider-man",
    name: "Spider-Man",
    eyebrow: "Franchise guide",
    description: "A lane-by-lane guide to Spider-Man cinema, separating the Maguire, Garfield, Holland, and Spider-Verse paths so new viewers know what actually matters.",
    updatedAt: "2026-12-21T20:40:00.000Z",
    palette: ["#dc2626", "#111827", "#38bdf8"],
    image: "/img/titles/spider-man-across-the-spider-verse.jpg",
    movieSlugs: ["spider-man-across-the-spider-verse", "spider-man-brand-new-day"],
    seriesSlugs: [],
    articleSlugs: ["spider-man-across-the-spider-verse-review", "spider-man-movies-in-order"],
    watchOrder: [
      {
        order: 1,
        title: "Spider-Man: Homecoming",
        format: "film",
        year: "2017",
        importance: "essential",
        note: "The first essential Tom Holland MCU chapter. It establishes Peter as a young hero seeking validation while learning that power and maturity are not the same thing.",
      },
      {
        order: 2,
        title: "Spider-Man: Far From Home",
        format: "film",
        year: "2019",
        importance: "recommended",
        note: "Continues Peter's struggle with public expectation, grief, deception, and the pressure of inheriting a heroic role he did not fully choose.",
      },
      {
        order: 3,
        title: "Spider-Man: No Way Home",
        format: "film",
        year: "2021",
        importance: "essential",
        note: "The crucial direct lead-in to Brand New Day. Its ending resets Peter's personal world and reframes the cost of being Spider-Man in unusually consequential terms.",
      },
      {
        order: 4,
        title: "Spider-Man: Brand New Day",
        format: "film",
        year: "2026",
        href: "/movies/spider-man-brand-new-day",
        importance: "recommended",
        note: "The current continuation of the Holland lane. It matters because it follows a genuine personal reset rather than simply escalating the previous status quo.",
      },
      {
        order: 5,
        title: "Into and Across the Spider-Verse",
        format: "film",
        year: "2018–2023",
        href: "/movies/spider-man-across-the-spider-verse",
        importance: "essential",
        note: "A separate animated path centered on Miles Morales. These films are not optional trivia; they are among the strongest Spider-Man stories in any medium.",
      },
    ],
    sections: [
      {
        heading: "The most important rule: Spider-Man has lanes",
        paragraphs: [
          "Spider-Man cinema is not one uninterrupted sequence. The Tobey Maguire films, Andrew Garfield films, Tom Holland Marvel films, and animated Spider-Verse entries each establish different continuities, tones, and versions of the hero. Trying to flatten them into one timeline makes the franchise feel more complicated than it needs to be.",
          "A better approach is to choose a lane based on your goal. Follow Holland for current theatrical continuity, the Spider-Verse for animation and Miles Morales, Maguire for the early blockbuster foundation, and Garfield for the reboot-era alternate interpretation."
        ],
      },
      {
        heading: "Why the Holland lane matters now",
        paragraphs: [
          "The Tom Holland films are the most relevant path for viewers interested in Brand New Day. They begin with Peter as an enthusiastic teenager embedded in a larger superhero world, then gradually remove the protections that made heroism feel exciting. Public identity, secrecy, grief, and sacrifice become increasingly central.",
          "No Way Home is especially important because it does not merely escalate the plot. It changes Peter's personal conditions. Brand New Day inherits that reset, which makes it more meaningful than a standard next chapter even though the film still uses familiar franchise pleasures."
        ],
      },
      {
        heading: "Why the Spider-Verse films are essential",
        paragraphs: [
          "The Spider-Verse films should not be treated as spin-off decoration. Into the Spider-Verse uses Miles Morales to ask what it means to inhabit a role that already carries expectations. Across the Spider-Verse goes further by turning canon itself into a conflict: must a hero accept tragedy because older stories say it is necessary?",
          "The visual experimentation is not superficial. Changing line work, color, texture, frame rhythm, and dimensional collage express character conflict. These films understand animation as a language rather than as a cheaper substitute for live action."
        ],
      },
      {
        heading: "How the older live-action lanes fit",
        paragraphs: [
          "The Maguire films remain important because they established much of the emotional vocabulary of modern superhero cinema: sincerity, responsibility, sacrifice, awkward romance, and villains personally entangled with the hero. The first two entries are the essential part of that lane.",
          "The Garfield films are more uneven but still useful as a different interpretation. They emphasize chemistry, parental absence, and a more restless Peter. Neither older lane is mandatory for current continuity, but both become more interesting when treated as separate readings of the same responsibility myth."
        ],
      },
      {
        heading: "The best order for different viewers",
        paragraphs: [
          "If you want current relevance, follow the Holland lane. If you want the strongest self-contained modern storytelling, watch the Spider-Verse films. If you want franchise history, add the first two Maguire films. If you are a completionist, then fill in the Garfield lane and crossover context.",
          "The shared core is responsibility, but each interpretation asks the question differently. Maguire emphasizes sacrifice, Garfield emphasizes loss and longing, Holland emphasizes growth inside a larger franchise system, and Miles Morales asks whether a hero can refuse the script written for him."
        ],
        list: [
          "Current continuity: Holland lane",
          "Best animated path: Spider-Verse",
          "Classic foundation: first two Maguire films",
          "Optional alternate reading: Garfield lane",
        ],
      },
      {
        heading: "What not to expect from the different lanes",
        paragraphs: [
          "Do not expect the same Peter Parker in every interpretation. Maguire's sincerity, Garfield's restlessness, Holland's youth inside a shared universe, and Miles Morales's animated self-definition are distinct answers to the same responsibility myth. Comparing them directly is useful only after recognizing that they were built for different eras and storytelling systems.",
          "The multiverse can make the brand look infinitely expandable, but the strongest entries use multiplicity to intensify identity rather than dilute it. That is why the Spider-Verse films matter so much. They do not simply offer more Spider-People; they ask who controls the story of a hero's life.",
          "That question keeps the franchise useful even when its corporate scale becomes exhausting. Spider-Man works best when responsibility is personal before it is cosmic. New viewers should therefore choose the emotional question that interests them most: what power costs, what secrecy destroys, what family expects, or whether a person can refuse the tragic pattern assigned to them. That is a better entry point than trying to memorize every continuity branch before pressing play. Once a lane is chosen, follow it fully enough to understand its emotional logic before comparing it with another interpretation later with clearer expectations and less confusion."
        ],
      },
    ],
    faq: [
      { q: "What order should I watch Spider-Man movies in?", a: "Choose a lane rather than one universal order. For current continuity, watch the Holland films. For the animated path, watch Into the Spider-Verse and then Across the Spider-Verse." },
      { q: "Are the Spider-Verse films required for Brand New Day?", a: "No. They are creatively essential but belong to a separate continuity centered on Miles Morales." },
      { q: "Do I need the Maguire and Garfield films before the Holland movies?", a: "Not for basic understanding. They add context to multiverse crossovers and franchise history, but the Holland lane can be followed directly." },
      { q: "Which Spider-Man path is best for a newcomer?", a: "The Holland lane is best if you want current continuity. Into the Spider-Verse is best if you want the strongest self-contained modern interpretation." },
    ],
  },
  {
    slug: "breaking-bad-universe",
    name: "Breaking Bad Universe",
    eyebrow: "Universe guide",
    description: "A practical guide to watching Breaking Bad, Better Call Saul, and El Camino in the order that preserves escalation, tragedy, and emotional context.",
    updatedAt: "2026-12-21T21:00:00.000Z",
    palette: ["#16a34a", "#052e16", "#facc15"],
    image: "/img/titles/breaking-bad.jpg",
    movieSlugs: [],
    seriesSlugs: ["breaking-bad", "better-call-saul"],
    articleSlugs: ["breaking-bad-series-review", "breaking-bad-vs-better-call-saul", "is-breaking-bad-worth-watching-2026", "best-shows-after-breaking-bad"],
    watchOrder: [
      {
        order: 1,
        title: "Breaking Bad",
        format: "series",
        year: "2008–2013",
        href: "/series/breaking-bad",
        importance: "essential",
        note: "Always start here. Walter White's transformation establishes the moral vocabulary, character outcomes, and escalating crime world that make the prequel's quieter details meaningful.",
      },
      {
        order: 2,
        title: "El Camino: A Breaking Bad Movie",
        format: "film",
        year: "2019",
        importance: "optional",
        note: "A direct Jesse Pinkman sequel rather than required universe homework. Watch it after Breaking Bad if Jesse's ending matters deeply to you; otherwise it can be treated as an epilogue.",
      },
      {
        order: 3,
        title: "Better Call Saul",
        format: "series",
        year: "2015–2022",
        href: "/series/better-call-saul",
        importance: "essential",
        note: "Watch after Breaking Bad even though it is largely a prequel. Jimmy McGill and Kim Wexler's tragedy gains force because the audience understands the criminal world they are approaching.",
      },
    ],
    sections: [
      {
        heading: "Why release order is better than timeline order",
        paragraphs: [
          "The Breaking Bad universe is unusual because its most important prequel depends on knowledge of the original series. Better Call Saul may be earlier in the fictional timeline, but it was written with dramatic irony in mind. Viewers are meant to know where Jimmy McGill, Mike Ehrmantraut, Gus Fring, and the cartel machinery are heading.",
          "Starting chronologically can make Saul's patient opening feel thinner. The emotional power comes from watching characters move toward roles the audience already understands. That is why release order remains the correct first-time path even though parts of the story jump backward and forward in time."
        ],
      },
      {
        heading: "What Breaking Bad contributes",
        paragraphs: [
          "Breaking Bad is the engine of the universe. Walter White's transformation from humiliated teacher to criminal authority creates the stakes, geography, tone, and moral logic. It also establishes the crucial idea that rationalization is not a side effect of wrongdoing; it is part of the machinery that makes wrongdoing possible.",
          "The series is more propulsive than Better Call Saul. It teaches viewers how this world rewards competence, punishes improvisation, and turns pride into violence. Without Walter's arc, Saul Goodman is an entertaining supporting figure rather than the endpoint of a tragic self-invention."
        ],
      },
      {
        heading: "Why Better Call Saul should come second",
        paragraphs: [
          "Better Call Saul deepens rather than simply repeats the original series. Jimmy McGill's story is about class resentment, performance, love, humiliation, and the pleasure of becoming someone else. Kim Wexler makes that story more complex because she is neither a passive moral compass nor a simple victim of Jimmy's collapse.",
          "The prequel is quieter and more formal. It trusts office rituals, legal positioning, silence, and visual composition. Watching it after Breaking Bad allows its patience to feel purposeful because every small compromise exists in the shadow of the future."
        ],
      },
      {
        heading: "Where El Camino belongs",
        paragraphs: [
          "El Camino is best understood as a Jesse Pinkman epilogue. It does not reframe the main series or provide necessary information for Better Call Saul. Instead, it gives Jesse's escape a more direct procedural and emotional continuation after the ending of Breaking Bad.",
          "Because of that, it is optional but still meaningful. Viewers strongly invested in Jesse should watch it soon after finishing Breaking Bad. Viewers more interested in Jimmy, Kim, Mike, and Gus can move directly into Better Call Saul without losing the thread."
        ],
      },
      {
        heading: "How much time the universe requires",
        paragraphs: [
          "The full commitment is substantial: five seasons of Breaking Bad, six seasons of Better Call Saul, and an optional feature-length epilogue. Fortunately, the storytelling is focused enough that the time rarely feels padded. Both series understand where they are going, even when they take patient routes to arrive there.",
          "Do not rush through them as franchise homework. Breaking Bad benefits from attention to escalation, while Better Call Saul benefits from attention to hesitation, performance, and small moral adjustments. The universe is most rewarding when viewed as two complementary tragedies rather than one oversized crime playlist."
        ],
        list: [
          "Essential first step: Breaking Bad",
          "Optional Jesse epilogue: El Camino",
          "Essential second series: Better Call Saul",
          "Do not start with Better Call Saul unless you already know the original story",
        ],
      },
      {
        heading: "What connects the two series beyond plot",
        paragraphs: [
          "The deepest connection is not shared cartel mythology or the pleasure of recognizing familiar faces. It is the belief that people often understand the moral cost of a choice only after they have built a life around refusing to name it. Walter calls destruction family responsibility; Jimmy calls reinvention survival; both stories test those explanations until they collapse.",
          "The universe also rewards attention to craft. Color, architecture, silence, landscape, and procedural detail are never merely decorative. The desert, offices, courtrooms, restaurants, and homes all record what characters are becoming. Watching attentively makes the shared world feel coherent even when the pacing and emotional temperature change.",
          "The result is a rare expanded television world that mostly justifies its expansion. Each major work changes the meaning of the others instead of existing only to extend the brand. That is why the universe remains useful as a model for long-form storytelling: expansion is justified because it deepens consequence rather than simply multiplying content. Few television expansions sustain that standard for long or with this much control."
        ],
      },
    ],
    faq: [
      { q: "Should I watch Breaking Bad or Better Call Saul first?", a: "Watch Breaking Bad first. Better Call Saul is a prequel, but its emotional design depends on knowledge of the original series." },
      { q: "Is El Camino necessary?", a: "No. It is an optional Jesse Pinkman epilogue. Watch it if Jesse's ending is important to you, but it is not required for Better Call Saul." },
      { q: "Is Better Call Saul slower than Breaking Bad?", a: "Yes. It is generally quieter, more procedural, and more dependent on gradual character erosion, but many viewers find it equally rewarding." },
      { q: "Can the universe be watched in chronological order?", a: "It can, but release order is better for first-time viewers because dramatic irony and character knowledge are central to the prequel's effect." },
    ],
  },

];

export function getFranchise(slug: string) {
  return franchises.find((franchise) => franchise.slug === slug);
}
