export type DiscoveryEntityType = "movie" | "series";

export interface DiscoveryPick {
  type: DiscoveryEntityType;
  slug: string;
  reason: string;
  meta?: string;
}

export interface DiscoveryCollection {
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  picks: DiscoveryPick[];
}

export interface NextWatchChain {
  slug: string;
  sourceType: DiscoveryEntityType;
  sourceSlug: string;
  title: string;
  description: string;
  picks: DiscoveryPick[];
}

export const tonightCollections: DiscoveryCollection[] = [
  {
    slug: "intense-not-depressing",
    title: "Intense but not emotionally crushing",
    eyebrow: "High energy",
    description: "Propulsive picks for nights when you want momentum and craft without a bleak emotional hangover.",
    picks: [
      { type: "movie", slug: "mad-max-fury-road", reason: "Relentless action with unusually clear visual storytelling and very little wasted time.", meta: "2h · very high intensity" },
      { type: "movie", slug: "top-gun-maverick", reason: "A legible, crowd-pleasing blockbuster that delivers momentum without demanding homework.", meta: "2h 10m · accessible" },
      { type: "movie", slug: "spider-man-across-the-spider-verse", reason: "Visually exhilarating animation with real emotional stakes underneath the spectacle.", meta: "2h 20m · kinetic" },
    ],
  },
  {
    slug: "quiet-sunday",
    title: "A quiet but substantial Sunday night",
    eyebrow: "Reflective",
    description: "Films and series that reward attention without turning the evening into pure noise.",
    picks: [
      { type: "movie", slug: "interstellar", reason: "Big science-fiction emotion, patient scale, and a strong audiovisual experience.", meta: "2h 49m · emotional sci-fi" },
      { type: "movie", slug: "the-shawshank-redemption", reason: "A humane, absorbing classic that remains easy to enter even on a low-energy night.", meta: "2h 22m · comforting classic" },
      { type: "series", slug: "dark", reason: "A careful puzzle-box drama for viewers who want concentration rather than background noise.", meta: "3 seasons · dense mystery" },
    ],
  },
  {
    slug: "one-more-episode",
    title: "The one-more-episode trap",
    eyebrow: "Serialized momentum",
    description: "Shows with strong episode-to-episode pull. Start early unless you are comfortable losing the night.",
    picks: [
      { type: "series", slug: "breaking-bad", reason: "Cause-and-effect escalation makes stopping mid-run genuinely difficult.", meta: "5 seasons · complete" },
      { type: "series", slug: "the-pitt", reason: "Real-time medical pressure gives episodes immediate urgency.", meta: "2 seasons · intense" },
      { type: "series", slug: "industry", reason: "Fast, abrasive workplace drama with strong momentum and shifting alliances.", meta: "4 seasons · sharp" },
    ],
  },
  {
    slug: "crowd-pleasers",
    title: "Crowd-pleasers almost nobody hates",
    eyebrow: "Mixed company",
    description: "Useful picks when tastes differ and nobody wants a risky experiment.",
    picks: [
      { type: "movie", slug: "jurassic-park", reason: "Adventure, wonder, suspense, and craft remain broadly legible across generations.", meta: "2h 7m · classic adventure" },
      { type: "movie", slug: "top-gun-maverick", reason: "Simple stakes, sincere emotion, and exceptionally clean action.", meta: "2h 10m · blockbuster" },
      { type: "series", slug: "the-office-us", reason: "Episodic, familiar, and easy to watch in small or large doses.", meta: "9 seasons · comfort comedy" },
    ],
  },
  {
    slug: "spectacle-no-superhero",
    title: "Spectacle without superhero fatigue",
    eyebrow: "Big screen energy",
    description: "Large-scale films for viewers who want scale, sound, and visual ambition outside the superhero formula.",
    picks: [
      { type: "movie", slug: "dune-part-two", reason: "Monumental science-fiction craft with moral weight and immersive sound.", meta: "2h 46m · epic" },
      { type: "movie", slug: "mad-max-fury-road", reason: "A masterclass in action geography, practical momentum, and visual economy.", meta: "2h · action craft" },
      { type: "movie", slug: "avatar", reason: "A theatrical-scale immersive experience built around world design and movement.", meta: "2h 42m · immersive" },
    ],
  },
  {
    slug: "smart-but-entertaining",
    title: "Smart but still entertaining",
    eyebrow: "No homework feeling",
    description: "Substantial picks that do not confuse seriousness with boredom.",
    picks: [
      { type: "movie", slug: "everything-everywhere-all-at-once", reason: "Inventive, funny, moving, and thematically rich without becoming inert.", meta: "2h 19m · maximalist" },
      { type: "movie", slug: "the-dark-knight", reason: "A crime thriller engine inside a superhero framework.", meta: "2h 32m · crime spectacle" },
      { type: "series", slug: "dark", reason: "A rigorous genre puzzle with emotional consequences rather than empty twists.", meta: "3 seasons · complete" },
    ],
  },
  {
    slug: "comfort-rewatch",
    title: "Comfort rewatches",
    eyebrow: "Low risk",
    description: "Titles that hold up when you want familiarity, warmth, or dependable craft.",
    picks: [
      { type: "series", slug: "the-office-us", reason: "Short episodes and character familiarity make it the easiest comfort option.", meta: "9 seasons · episodic" },
      { type: "movie", slug: "the-shawshank-redemption", reason: "A patient, humane classic whose emotional payoff remains durable.", meta: "2h 22m · restorative" },
      { type: "movie", slug: "spider-man-across-the-spider-verse", reason: "Dense enough to reward repeat viewing but immediate enough to enjoy casually.", meta: "2h 20m · animated" },
    ],
  },
];

export const startHerePaths: DiscoveryCollection[] = [
  {
    slug: "crime-television",
    title: "Start here: crime television",
    eyebrow: "Beginner pathway",
    description: "A sensible route into crime drama that escalates from accessible momentum into denser institutional and psychological work.",
    picks: [
      { type: "series", slug: "breaking-bad", reason: "Start here for the clearest combination of accessibility, escalation, and payoff.", meta: "First step" },
      { type: "series", slug: "better-call-saul", reason: "Move here once you appreciate patient character tragedy rather than needing constant crime plot velocity.", meta: "Second step" },
      { type: "series", slug: "the-wire", reason: "Save this for when you are ready for institutional density and a deliberately challenging first movement.", meta: "Advanced step" },
      { type: "series", slug: "the-sopranos", reason: "Essential, but most rewarding when you are comfortable with ambiguity and psychological slow burn.", meta: "Advanced step" },
    ],
  },
  {
    slug: "science-fiction-cinema",
    title: "Start here: science-fiction cinema",
    eyebrow: "Beginner pathway",
    description: "A pathway from accessible spectacle into denser, stranger, and more emotionally demanding science fiction.",
    picks: [
      { type: "movie", slug: "jurassic-park", reason: "Begin with adventure-scale science fiction that remains immediately readable.", meta: "Accessible entry" },
      { type: "movie", slug: "interstellar", reason: "Move into emotional space spectacle with big ideas and clear human stakes.", meta: "Mainstream bridge" },
      { type: "movie", slug: "dune", reason: "Continue here when ready for denser politics, mythology, and patient world-building.", meta: "Deeper commitment" },
      { type: "movie", slug: "everything-everywhere-all-at-once", reason: "Finish with maximalist science fiction that rewards viewers comfortable with tonal chaos.", meta: "Advanced crowd-pleaser" },
    ],
  },
  {
    slug: "christopher-nolan",
    title: "Start here: Christopher Nolan",
    eyebrow: "Director pathway",
    description: "A practical Nolan path that moves from accessible genre craft toward denser structural experimentation.",
    picks: [
      { type: "movie", slug: "the-dark-knight", reason: "The easiest entry: a crime thriller with blockbuster scale and immediate momentum.", meta: "Start" },
      { type: "movie", slug: "interstellar", reason: "The emotional large-scale bridge into Nolan's more conceptual work.", meta: "Next" },
      { type: "movie", slug: "oppenheimer", reason: "Best after you are comfortable with dense dialogue, fractured time, and morally unresolved history.", meta: "Advanced" },
    ],
  },
  {
    slug: "prestige-drama",
    title: "Start here: prestige drama without homework",
    eyebrow: "Beginner pathway",
    description: "A route into serious television that does not begin with the most demanding canonical text.",
    picks: [
      { type: "series", slug: "chernobyl", reason: "A complete, focused limited series that demonstrates prestige craft without a huge time cost.", meta: "Low commitment" },
      { type: "series", slug: "breaking-bad", reason: "The clearest long-form next step: accessible, rigorous, and complete.", meta: "Medium commitment" },
      { type: "series", slug: "the-sopranos", reason: "The foundational psychological drama once you are ready for ambiguity and slower movement.", meta: "High commitment" },
    ],
  },
  {
    slug: "slow-burn-for-impatient-viewers",
    title: "Start here: slow burn for impatient viewers",
    eyebrow: "Beginner pathway",
    description: "A gentler way into patient storytelling: begin with works that are controlled but still propulsive.",
    picks: [
      { type: "movie", slug: "the-dark-knight", reason: "A controlled crime narrative that never feels like a patience test.", meta: "Gateway" },
      { type: "series", slug: "breaking-bad", reason: "Slow escalation, but with frequent payoff and strong forward pull.", meta: "Next step" },
      { type: "series", slug: "dark", reason: "Dense and patient, but structured enough to reward viewers who like active puzzle-solving.", meta: "Deeper step" },
      { type: "series", slug: "the-wire", reason: "The reward is enormous, but only start when you can accept a deliberately slow institutional opening.", meta: "Final step" },
    ],
  },
  {
    slug: "limited-series-beginners",
    title: "Start here: limited and short-run series",
    eyebrow: "Beginner pathway",
    description: "For viewers who want complete stories without committing to a long-running show.",
    picks: [
      { type: "series", slug: "chernobyl", reason: "The clearest complete limited-series recommendation in the database.", meta: "One season" },
      { type: "series", slug: "widows-bay", reason: "A compact contemporary mystery for viewers who want atmosphere without a years-long commitment.", meta: "One season" },
      { type: "series", slug: "dune-prophecy", reason: "Short, but best suited to viewers already curious about Dune mythology.", meta: "One season" },
    ],
  },
];

export const timeCollections: DiscoveryCollection[] = [
  {
    slug: "under-two-hours",
    title: "Great movies under roughly two hours",
    eyebrow: "Low time cost",
    description: "Shorter films for nights when two and a half hours is simply too much.",
    picks: [
      { type: "movie", slug: "fatherland", reason: "A compact conspiracy thriller with no room for sprawl.", meta: "82 minutes" },
      { type: "movie", slug: "mad-max-fury-road", reason: "Exactly the right length for its relentless action design.", meta: "120 minutes" },
      { type: "movie", slug: "jurassic-park", reason: "Efficient classic adventure storytelling with wonder and suspense intact.", meta: "127 minutes" },
      { type: "movie", slug: "top-gun-maverick", reason: "A tight modern blockbuster that understands momentum.", meta: "130 minutes" },
    ],
  },
  {
    slug: "weekend-series",
    title: "Series you can meaningfully start in a weekend",
    eyebrow: "Short commitment",
    description: "Short-run and limited-series options when you want completion or rapid progress.",
    picks: [
      { type: "series", slug: "chernobyl", reason: "Complete, focused, and easy to finish across a weekend.", meta: "1 season" },
      { type: "series", slug: "widows-bay", reason: "A short atmospheric mystery with a limited initial commitment.", meta: "1 season" },
      { type: "series", slug: "dune-prophecy", reason: "Compact enough to sample quickly, especially for Dune viewers.", meta: "1 season" },
      { type: "series", slug: "the-last-of-us", reason: "Two strong seasons to date rather than an open-ended decade-long commitment.", meta: "2 seasons" },
    ],
  },
  {
    slug: "proper-endings",
    title: "Longer shows with proper endings",
    eyebrow: "Commit carefully",
    description: "Multi-season series where the ending is part of the recommendation rather than a warning.",
    picks: [
      { type: "series", slug: "breaking-bad", reason: "A complete escalation structure with a finale that answers the central moral question.", meta: "5 seasons · ended" },
      { type: "series", slug: "better-call-saul", reason: "A patient tragedy that concludes with unusual clarity and emotional discipline.", meta: "6 seasons · ended" },
      { type: "series", slug: "dark", reason: "A puzzle series that actually closes its causal loop.", meta: "3 seasons · ended" },
      { type: "series", slug: "the-wire", reason: "The ending completes the institutional argument rather than chasing easy closure.", meta: "5 seasons · ended" },
    ],
  },
  {
    slug: "long-movies-worth-it",
    title: "Long movies that justify the runtime",
    eyebrow: "High time cost",
    description: "Long films where scale, accumulation, or historical weight makes the length meaningful.",
    picks: [
      { type: "movie", slug: "oppenheimer", reason: "Uses three hours to turn biography into institutional and moral pressure.", meta: "180 minutes" },
      { type: "movie", slug: "interstellar", reason: "The length lets intimate grief expand into cosmic scale.", meta: "169 minutes" },
      { type: "movie", slug: "the-godfather", reason: "A patient transformation story that needs room to make power feel inherited and inevitable.", meta: "175 minutes" },
      { type: "movie", slug: "avengers-endgame", reason: "A culmination film whose length depends on accumulated franchise attachment.", meta: "181 minutes" },
    ],
  },
];

export const nextWatchChains: NextWatchChain[] = [
  {
    slug: "after-breaking-bad",
    sourceType: "series",
    sourceSlug: "breaking-bad",
    title: "If you liked Breaking Bad",
    description: "Choose the next crime drama according to what you actually valued: escalation, character tragedy, institutions, or psychological ambiguity.",
    picks: [
      { type: "series", slug: "better-call-saul", reason: "Best if you valued character consequence and moral gradualism more than constant plot speed.", meta: "Closest tonal heir" },
      { type: "series", slug: "the-wire", reason: "Best if you want crime storytelling expanded into institutions, labor, policing, and the city itself.", meta: "Densest option" },
      { type: "series", slug: "the-sopranos", reason: "Best if you are interested in criminal power as psychology, family inheritance, and self-deception.", meta: "Most psychologically rich" },
    ],
  },
  {
    slug: "after-interstellar",
    sourceType: "movie",
    sourceSlug: "interstellar",
    title: "If you liked Interstellar",
    description: "Different next steps depending on whether you connected with the scale, emotion, puzzle structure, or speculative ideas.",
    picks: [
      { type: "movie", slug: "dune", reason: "Choose this for large-scale world-building, political myth, and immersive sound-image design.", meta: "Scale and immersion" },
      { type: "movie", slug: "everything-everywhere-all-at-once", reason: "Choose this if the emotional multiverse idea mattered more than hard science-fiction realism.", meta: "Emotional speculation" },
      { type: "series", slug: "dark", reason: "Choose this if you want time, causality, family, and deterministic tragedy in long-form puzzle structure.", meta: "Time-puzzle commitment" },
    ],
  },
  {
    slug: "after-the-batman",
    sourceType: "movie",
    sourceSlug: "the-batman",
    title: "If you liked The Batman",
    description: "The right follow-up depends on whether you liked the noir procedure, the urban rot, or the superhero framework.",
    picks: [
      { type: "movie", slug: "the-dark-knight", reason: "Best if you want a faster crime-thriller engine with a more chaotic antagonist.", meta: "Superhero crime escalation" },
      { type: "movie", slug: "pulp-fiction", reason: "Best if the crime-world texture mattered more than the comic-book framework.", meta: "Crime craft" },
      { type: "series", slug: "the-wire", reason: "Best if you want urban systems, corruption, and investigation without superhero mythology.", meta: "Institutional noir" },
    ],
  },
  {
    slug: "after-the-office",
    sourceType: "series",
    sourceSlug: "the-office-us",
    title: "If you liked The Office",
    description: "The database is currently light on direct sitcom equivalents, so these picks follow adjacent needs: comfort, momentum, or character ensemble.",
    picks: [
      { type: "series", slug: "rivals", reason: "Choose this if you want ensemble behavior, status games, and entertainment-industry vanity rather than documentary-style comedy.", meta: "Ensemble appetite" },
      { type: "series", slug: "industry", reason: "Choose this if the workplace dynamics interested you but you are ready for a much harsher environment.", meta: "Workplace intensity" },
      { type: "series", slug: "the-pitt", reason: "Choose this if you want workplace rhythm and pressure with the comedy removed.", meta: "Workplace pressure" },
    ],
  },
  {
    slug: "after-dune",
    sourceType: "movie",
    sourceSlug: "dune-part-two",
    title: "If you liked Dune: Part Two",
    description: "Follow the spectacle, the political unease, or the desolate visual scale rather than settling for superficial science-fiction similarity.",
    picks: [
      { type: "movie", slug: "mad-max-fury-road", reason: "Choose this for desert scale, physical action design, and a world communicated through motion.", meta: "Visual momentum" },
      { type: "movie", slug: "interstellar", reason: "Choose this for cosmic scale filtered through intimate human stakes.", meta: "Large-scale emotion" },
      { type: "series", slug: "dark", reason: "Choose this if destiny, inherited systems, and deterministic tragedy were the hooks.", meta: "Fate and systems" },
    ],
  },
];

export const editorialFormats = [
  {
    slug: "tonight-guides",
    name: "Tonight Guides",
    description: "Mood-, energy-, and time-based collections built for immediate viewing decisions rather than abstract canon-making.",
    status: "active",
    href: "/tonight",
  },
  {
    slug: "start-here",
    name: "Start Here",
    description: "Beginner pathways into genres, directors, franchises, and dense canon television.",
    status: "active",
    href: "/start-here",
  },
  {
    slug: "before-you-commit",
    name: "Before You Commit",
    description: "Commitment, pacing, payoff, abandonment-risk, and audience-fit guidance before starting a long film or series.",
    status: "active",
    href: "/articles/before-you-commit-the-sopranos",
  },
  {
    slug: "skip-or-stream",
    name: "Skip or Stream?",
    description: "Release-radar guidance focused on immediate theatrical urgency, streaming patience, and audience fit.",
    status: "active",
    href: "/latest",
  },
  {
    slug: "next-watch",
    name: "If You Liked X",
    description: "Next-watch chains organized by the part of a title a reader actually enjoyed.",
    status: "active",
    href: "/next-watch",
  },
  {
    slug: "first-episode-test",
    name: "The First Episode Test",
    description: "Pilot-contract analysis: what the first episode promises, how slow the start is, and whether patience is justified.",
    status: "active",
    href: "/articles/first-episode-test-the-wire",
  },
  {
    slug: "finale-test",
    name: "The Finale Test",
    description: "Ending evaluation focused on payoff, character resolution, and whether long commitments are safe to start.",
    status: "active",
    href: "/articles/finale-test-breaking-bad",
  },
  {
    slug: "one-perfect-scene",
    name: "One Perfect Scene",
    description: "Close craft analysis of individual scenes and why they work structurally, visually, or emotionally.",
    status: "active",
    href: "/articles/one-perfect-scene-breaking-bad",
  },
  {
    slug: "second-look",
    name: "Second Look",
    description: "Re-evaluation of famous, divisive, or reputation-shifting films and series without treating consensus as fixed.",
    status: "active",
    href: "/articles/second-look-the-office-us",
  },
  {
    slug: "time-based-guides",
    name: "Time-Based Guides",
    description: "Recommendations organized around runtime, episode load, completion status, and weekend commitment.",
    status: "active",
    href: "/time",
  },
];
