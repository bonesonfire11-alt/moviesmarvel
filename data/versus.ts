export interface VersusSection {
  heading: string;
  paragraphs: string[];
}

export interface VersusPair {
  /** display title */
  title: string;
  slug: string;
  aType: "movie" | "series";
  aSlug: string;
  bType: "movie" | "series";
  bSlug: string;
  lede: string;
  sections: VersusSection[];
  watchAIf: string[];
  watchBIf: string[];
  bottomLine: string;
  updatedAt: string;
}

export const versusPairs: VersusPair[] = [
  {
    slug: "breaking-bad-vs-better-call-saul",
  title: "Breaking Bad vs Better Call Saul",
    aType: "series",
    aSlug: "breaking-bad",
    bType: "series",
    bSlug: "better-call-saul",
    lede: "The franchise's eternal argument: the propulsive original or the patient prequel. Both are complete masterpieces — the question is which kind of masterpiece suits you.",
    sections: [
      {
        heading: "Pace versus patience",
        paragraphs: [
          "Breaking Bad is a machine built for momentum: every season accelerates, every finale detonates, and the tension rarely releases for five seasons straight. Better Call Saul is the opposite instrument — a slow-burn tragedy that trusts silence, procedure, and accumulation. Neither approach is superior; they are different pleasures. If you want television that grabs you by the throat, Breaking Bad has no equal in the franchise. If you want television that rewards attention with interest compounding season over season, the prequel is the connoisseur's instrument.",
        ],
      },
      {
        heading: "Character tragedy: explosion versus erosion",
        paragraphs: [
          "Walter White's transformation is a controlled demolition — spectacular, shocking, impossible to look away from. Jimmy McGill's is erosion — a good man worn down grain by grain until the shape that remains is Saul Goodman. Many critics now argue the prequel's is the deeper achievement precisely because it is quieter: Kim Wexler's arc has no equivalent in the original, and the finale lands as the more emotionally complete ending. What is not arguable: start with Breaking Bad. The prequel's deepest pleasures depend on it, and its cartel thread assumes the knowledge.",
        ],
      },
    ],
    watchAIf: [
      "You want relentless momentum and the most acclaimed final seasons in television history",
      "You prefer your tension operatic — explosions, standoffs, ticking clocks",
      "You are new to the franchise (start here, no exceptions)",
    ],
    watchBIf: [
      "You have finished Breaking Bad and want the deeper cut",
      "You value character study over plot velocity",
      "You want what many critics now consider the greater achievement",
    ],
    bottomLine: "Watch Breaking Bad first, always — then watch Better Call Saul and join the argument about which one is better, because there is no wrong answer and that is the point.",
    updatedAt: "2026-01-10T00:00:00.000Z",
  },
  {
    slug: "the-wire-vs-the-sopranos",
  title: "The Wire vs The Sopranos",
    aType: "series",
    aSlug: "the-wire",
    bType: "series",
    bSlug: "the-sopranos",
    lede: "The two legitimate candidates for the greatest television series ever made. Choosing between them is less about quality than about what you believe television is for.",
    sections: [
      {
        heading: "The person versus the system",
        paragraphs: [
          "The Sopranos is a character study of unprecedented depth — one man, his psyche, his family, examined across six seasons until Tony Soprano is the most completely known person in fiction. The Wire is the opposite wager: no single protagonist matters because the subject is the city itself — institutions, incentives, the machinery that produces the same outcomes no matter who inhabits it. If you believe drama lives in character, The Sopranos is the ceiling. If you believe it lives in systems and truth, The Wire is untouchable.",
        ],
      },
      {
        heading: "The experience of watching",
        paragraphs: [
          "The Sopranos is funnier, stranger, and more immediately pleasurable — dream sequences, mob comedy, Gandolfini's gravitational pull in every scene. The Wire demands more: four episodes of unexplained immersion before the world clicks into fluency, and a deliberate pace that trusts you completely. Its payoff is unique in television: the fourth season's schoolboys storyline is the most devastating achievement in the medium's history. Both rewards are permanent; they simply cost different amounts of patience.",
        ],
      },
    ],
    watchAIf: [
      "You want television as social X-ray — how institutions actually work",
      "You are willing to invest four episodes before the payoff begins",
      "You want the show critics most often name the greatest ever made",
    ],
    watchBIf: [
      "You want character depth above everything",
      "You want prestige drama that is also genuinely funny",
      "You want to start at the beginning of the modern television era — it all descends from here",
    ],
    bottomLine: "Watch both — this is the one versus where refusing to choose is the correct answer. If forced to order them: Sopranos first for accessibility, The Wire when you are ready for the deepest water.",
    updatedAt: "2026-01-10T00:00:00.000Z",
  },
  {
    slug: "fallout-vs-the-last-of-us",
  title: "Fallout vs The Last of Us",
    aType: "series",
    aSlug: "fallout",
    bType: "series",
    bSlug: "the-last-of-us",
    lede: "The two great video-game adaptations of the streaming era — and proof that the genre's curse is broken in two completely different ways.",
    sections: [
      {
        heading: "Two opposite solutions to the same problem",
        paragraphs: [
          "The Last of Us adapted closely: same story, same structure, expanded where television is stronger — a strategy of fidelity elevated by performances and patience. Fallout adapted the texture instead: original characters inside the game's world and tone — retro-Americana, violent slapstick, corporate satire — trusting the atmosphere over any specific plot. Both worked completely, which is why comparing them is so instructive: there is no single correct way to adapt a game, only the discipline to know what your source actually is.",
        ],
      },
      {
        heading: "Tone: grief versus gallows humor",
        paragraphs: [
          "The Last of Us is prestige tragedy — it will hurt you deliberately, and its best episode is a self-contained love story at the end of the world. Fallout is a satirical western with splatter comedy — violent, funny, and angry at the right targets. They share DNA (both are post-apocalyptic journeys) but opposite emotional registers. Choose by mood: devastation or delight — though both are smarter than their genres require, and both are essential viewing for anyone tracking how adaptations grew up.",
        ],
      },
    ],
    watchAIf: [
      "You want wit, invention, and practical craft at blockbuster scale",
      "You prefer satire and pulp energy to solemnity",
      "You have never played the games — Fallout teaches everything it needs",
    ],
    watchBIf: [
      "You want prestige drama that happens to be an adaptation",
      "You can handle emotionally brutal television",
      "You want the performances of the decade in Pascal and Ramsey",
    ],
    bottomLine: "Different moods, both essential. Fallout for the sheer pleasure of the craft; The Last of Us when you want to feel something enormous. Neither requires the games.",
    updatedAt: "2026-01-10T00:00:00.000Z",
  },
  {
    slug: "inception-vs-interstellar",
  title: "Inception vs Interstellar",
    aType: "movie",
    aSlug: "inception",
    bType: "movie",
    bSlug: "interstellar",
    lede: "Nolan's two biggest original canvases — the precision machine versus the emotional sprawl. The argument reveals what you actually want from his filmmaking.",
    sections: [
      {
        heading: "Clockwork versus cathedral",
        paragraphs: [
          "Inception is the tightest construction of Nolan's career: a heist engine where every rule matters and the machinery never stops. Interstellar is his loosest and largest: a space epic that reaches for the sublime and occasionally overreaches, powered by the most emotionally direct material he has ever filmed. Fans divide precisely along this line — those who prize construction rank Inception at the top; those who prize feeling choose Interstellar, and the messages-from-the-future scene alone settles it for them.",
        ],
      },
      {
        heading: "How they age",
        paragraphs: [
          "Both films have aged upward, but differently. Inception's reputation has settled into 'perfect machine' — admired more than loved, the spinning top still argued about. Interstellar's has grown warmer: its flaws (exposition, the tidy epilogue) are conceded even by defenders, but its emotional core and Zimmer's organ score have made it the generation-defining space film for millions. Rewatch value favors Inception's construction; rewatch impact favors Interstellar's heart.",
        ],
      },
    ],
    watchAIf: [
      "You want blockbuster construction at its most precise",
      "You love heist mechanics and structural puzzles",
      "You want spectacle that never loses its head",
    ],
    watchBIf: [
      "You want scale and sincerity — space as cathedral",
      "You can forgive rough edges for enormous feeling",
      "You are a parent, honestly — the film hits different",
    ],
    bottomLine: "Inception is the better-made film; Interstellar is the more beloved one, and both verdicts are correct. Watch Inception first for the craft, Interstellar when you are ready to be destroyed.",
    updatedAt: "2026-01-10T00:00:00.000Z",
  },
  {
    slug: "severance-vs-silo",
  title: "Severance vs Silo",
    aType: "series",
    aSlug: "severance",
    bType: "series",
    bSlug: "silo",
    lede: "Apple TV+'s two best series are both dystopian mysteries about controlled worlds — but they scratch very different itches.",
    sections: [
      {
        heading: "Atmosphere versus engine",
        paragraphs: [
          "Severance is the more formally daring show — direction, production design, and performance operating at the level of high art, with a premise that reframes your own working life in the mirror. Silo is the more conventional machine — a mystery-box done correctly, engineered for propulsion, where every answer opens a larger question and the satisfaction is structural rather than philosophical. Severance changes how you think; Silo makes you press next episode. Both are legitimate forms of greatness.",
        ],
      },
      {
        heading: "The commitment calculus",
        paragraphs: [
          "Severance rewards patience with transcendence but demands it first — the pacing is deliberate to the point of confrontation, and the emotional payoff is devastating in slow motion. Silo is generous earlier: the hook lands fast, the world teaches itself, and the mystery pays out on a reliable schedule. For viewers who struggle with slow burns, Silo is the correct Apple TV+ entry point. For viewers who want the best thing the platform has ever made — and one of the best series of the decade — it is Severance, and it is not close.",
        ],
      },
    ],
    watchAIf: [
      "You want the decade's most original series — formally, philosophically",
      "You can invest in a slow burn that pays out enormously",
      "You have ever felt like a different person at work",
    ],
    watchBIf: [
      "You want a mystery engine that respects your time",
      "You loved the silo-door-closing hooks of classic network sci-fi",
      "You want dystopia as adventure rather than meditation",
    ],
    bottomLine: "Silo for momentum, Severance for the canon. If you only ever watch one Apple TV+ series, it should be Severance — but Silo is the easier first date.",
    updatedAt: "2026-01-10T00:00:00.000Z",
  },
  {
    slug: "andor-vs-the-mandalorian",
  title: "Andor vs The Mandalorian",
    aType: "series",
    aSlug: "andor",
    bType: "series",
    bSlug: "the-mandalorian",
    lede: "The two faces of modern Star Wars — the prestige tragedy and the crowd-pleasing western. Choosing between them is really choosing what you want the franchise to be.",
    sections: [
      {
        heading: "Art versus pleasure — a false binary, mostly",
        paragraphs: [
          "Andor is the franchise's critical peak: Tony Gilroy's political tragedy about rebellion, built from speeches, silence, and sacrifice, complete in two seasons. The Mandalorian is the franchise's popular heart: a western serial that rebuilt Star Wars' mainstream goodwill through craft, restraint, and one small green miracle. The comparison is not entirely fair to either — they are attempting different things — but it is unavoidable, because they represent the two directions the franchise can take from here.",
        ],
      },
      {
        heading: "Who each is actually for",
        paragraphs: [
          "The honest divide is not quality but appetite. Andor requires patience for politics and tolerance for sorrow — its hope is real but expensive. The Mandalorian delivers episodic adventure at the highest craft level, family-accessible, immediately pleasurable. Andor is the answer for viewers who drifted away from Star Wars because it felt juvenile; The Mandalorian is the answer for viewers who want Star Wars to be fun. The franchise is healthiest when both exist — and for the viewer, the correct answer is genuinely both, in whichever order suits your mood.",
        ],
      },
    ],
    watchAIf: [
      "You want proof that franchise television can be art",
      "You love political drama, prison-break architecture, earned sacrifice",
      "You bounced off Star Wars for being shallow — this is the counter-argument",
    ],
    watchBIf: [
      "You want adventure television at peak craft",
      "You are watching with family or younger viewers",
      "You want the fun back — zero homework required",
    ],
    bottomLine: "Andor is the better series; The Mandalorian is the better time. Watch Andor when you want television at its ceiling, The Mandalorian when you want Star Wars at its most purely enjoyable.",
    updatedAt: "2026-01-10T00:00:00.000Z",
  },
];

export function getVersusPair(slug: string) {
  return versusPairs.find((pair) => pair.slug === slug);
}

export function getVersusForEntity(type: "movie" | "series", slug: string) {
  return versusPairs.filter(
    (pair) => (pair.aType === type && pair.aSlug === slug) || (pair.bType === type && pair.bSlug === slug),
  );
}
