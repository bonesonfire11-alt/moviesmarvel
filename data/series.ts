export type SeriesStatus = "ended" | "ongoing" | "limited";

export interface EditorialSection {
  heading: string;
  paragraphs: string[];
}

export interface Series {
  slug: string;
  title: string;
  startYear: number;
  endYear?: number;
  status: SeriesStatus;
  creator: string;
  network: string;
  seasons: number;
  episodes?: number;
  certificate: string;
  genres: string[];
  cast: string[];
  logline: string;
  synopsis: string;
  whyWatch: string;
  editorialScore: number;
  verdict: string;
  keywords: string[];
  palette: [string, string, string];
  /** Optional long-form editorial analysis rendered as prose sections on the entity page. */
  deepDive?: EditorialSection[];
  /** Optional locally stored original/licensed editorial image. */
  image?: string;
}

export const series: Series[] = [
  {
    slug: "dune-prophecy",
    image: "/img/titles/dune-prophecy.jpg",
    title: "Dune: Prophecy",
    startYear: 2024,
    status: "ongoing",
    creator: "Diane Ademu-John and Alison Schapker",
    network: "HBO",
    seasons: 1,
    episodes: 6,
    certificate: "TV-MA",
    genres: ["sci-fi", "drama", "fantasy"],
    cast: ["Emily Watson", "Olivia Williams", "Travis Fimmel", "Jodhi May"],
    logline: "Thousands of years before Paul Atreides, two Harkonnen sisters help shape the sisterhood that will become the Bene Gesserit.",
    synopsis: "Set roughly ten thousand years before the events of Denis Villeneuve's films, Dune: Prophecy shifts attention from Arrakis to the institutions that train, manipulate, and preserve power across generations. Valya and Tula Harkonnen's work inside the Sisterhood connects family grievance, political survival, religious influence, and the long construction of the Bene Gesserit.",
    whyWatch: "It is most valuable for viewers already invested in Dune's political mythology: the series expands the Bene Gesserit's origins while showing how prophecy, breeding, education, and statecraft become instruments of institutional control.",
    editorialScore: 7.4,
    verdict: "An uneven but useful expansion of Dune mythology, strongest when focused on the Sisterhood's long game rather than franchise exposition.",
    keywords: ["Dune Prophecy", "Dune prequel series", "Bene Gesserit origins", "Dune watch order"],
    palette: ["#a16207", "#111827", "#c4b5fd"],
  },
  {
    slug: "breaking-bad",
    image: "/img/titles/breaking-bad.jpg",
    title: "Breaking Bad",
    startYear: 2008,
    endYear: 2013,
    status: "ended",
    creator: "Vince Gilligan",
    network: "AMC",
    seasons: 5,
    episodes: 62,
    certificate: "TV-MA",
    genres: ["crime", "drama", "thriller"],
    cast: ["Bryan Cranston", "Aaron Paul", "Anna Gunn", "Bob Odenkirk"],
    logline: "A chemistry teacher's turn to meth production becomes a meticulously escalating study of pride, rationalization, and moral corrosion.",
    synopsis: "Walter White begins cooking meth after a cancer diagnosis, but the series quickly moves beyond desperation into a darker study of ego. Each compromise creates new pressure, allowing Vince Gilligan's crime drama to turn incremental choices into irreversible identity change.",
    whyWatch: "Few series control escalation this precisely. The writing, performances, visual symbolism, and cause-and-effect plotting make the descent feel both shocking and inevitable.",
    editorialScore: 9.6,
    verdict: "One of the essential television dramas — a crime story that understands evil as a process of self-justification.",
    keywords: ["Breaking Bad", "best web series of all time", "popular TV shows", "crime drama series"],
    palette: ["#16a34a", "#052e16", "#facc15"],
  },
  {
    slug: "the-sopranos",
    image: "/img/titles/the-sopranos.jpg",
    title: "The Sopranos",
    startYear: 1999,
    endYear: 2007,
    status: "ended",
    creator: "David Chase",
    network: "HBO",
    seasons: 6,
    episodes: 86,
    certificate: "TV-MA",
    genres: ["crime", "drama"],
    cast: ["James Gandolfini", "Edie Falco", "Michael Imperioli", "Lorraine Bracco"],
    logline: "A New Jersey mob boss enters therapy while trying to manage a criminal organization, a family, and his own collapsing inner life.",
    synopsis: "David Chase's series uses Tony Soprano's psychotherapy as a way into power, masculinity, depression, family inheritance, and American appetite. It moves between crime drama, domestic satire, dream logic, and psychological tragedy without reducing Tony to either monster or victim.",
    whyWatch: "Its influence on modern television is enormous, but the craft remains compelling on its own: layered performances, moral discomfort, dark humor, and an unusually honest interest in contradiction.",
    editorialScore: 9.5,
    verdict: "A foundational television masterpiece that made psychological ambiguity central to the crime drama.",
    keywords: ["The Sopranos", "best TV shows ever", "HBO crime drama", "popular series of all time"],
    palette: ["#7f1d1d", "#111827", "#d6d3d1"],
  },
  {
    slug: "the-wire",
    image: "/img/titles/the-wire.jpg",
    title: "The Wire",
    startYear: 2002,
    endYear: 2008,
    status: "ended",
    creator: "David Simon",
    network: "HBO",
    seasons: 5,
    episodes: 60,
    certificate: "TV-MA",
    genres: ["crime", "drama", "thriller"],
    cast: ["Dominic West", "Idris Elba", "Michael K. Williams", "Sonja Sohn"],
    logline: "Baltimore police, drug organizations, workers, politicians, schools, and media reveal how institutions shape individual lives.",
    synopsis: "Rather than centering a single hero, The Wire builds a systemic portrait of Baltimore. Each season adds another institutional lens, showing how enforcement, labor, politics, education, and journalism can reward performance over genuine repair.",
    whyWatch: "It rewards patience with rare sociological depth. The series is less interested in solving crime than in understanding why the system producing it remains intact.",
    editorialScore: 9.4,
    verdict: "A demanding but essential institutional drama whose scope still feels singular.",
    keywords: ["The Wire", "best crime series", "HBO classics", "popular shows of all time"],
    palette: ["#475569", "#0f172a", "#38bdf8"],
  },
  {
    slug: "game-of-thrones",
    image: "/img/titles/game-of-thrones.jpg",
    title: "Game of Thrones",
    startYear: 2011,
    endYear: 2019,
    status: "ended",
    creator: "David Benioff and D. B. Weiss",
    network: "HBO",
    seasons: 8,
    episodes: 73,
    certificate: "TV-MA",
    genres: ["fantasy", "drama", "action", "adventure"],
    cast: ["Peter Dinklage", "Emilia Clarke", "Kit Harington", "Lena Headey"],
    logline: "Noble families struggle for power in Westeros while an existential threat grows beyond the political game.",
    synopsis: "Adapting George R. R. Martin's fantasy world, the series turns succession, war, prophecy, and family rivalry into a vast ensemble drama. Its strongest seasons derive tension from consequences: political choices survive longer than the people who make them.",
    whyWatch: "Even with a divisive final stretch, its scale, production craft, performances, and cultural impact make it one of the defining popular series of the modern era.",
    editorialScore: 8.5,
    verdict: "A landmark fantasy epic whose peaks are extraordinary even though the ending compresses too much.",
    keywords: ["Game of Thrones", "popular web series", "fantasy TV shows", "HBO series"],
    palette: ["#94a3b8", "#0f172a", "#fbbf24"],
  },
  {
    slug: "better-call-saul",
    image: "/img/titles/better-call-saul.jpg",
    title: "Better Call Saul",
    startYear: 2015,
    endYear: 2022,
    status: "ended",
    creator: "Vince Gilligan and Peter Gould",
    network: "AMC",
    seasons: 6,
    episodes: 63,
    certificate: "TV-MA",
    genres: ["crime", "drama", "thriller"],
    cast: ["Bob Odenkirk", "Rhea Seehorn", "Jonathan Banks", "Giancarlo Esposito"],
    logline: "Jimmy McGill's transformation into Saul Goodman becomes a patient tragedy about reinvention, resentment, love, and self-deception.",
    synopsis: "A prequel that becomes much more than backstory, Better Call Saul follows Jimmy McGill and Kim Wexler through legal maneuvering, cartel violence, and intimate moral compromise. Its power comes from watching small choices accumulate while characters insist they can control the result.",
    whyWatch: "It is quieter and more formally controlled than Breaking Bad, with a central relationship that gives the crime plotting unusual emotional complexity.",
    editorialScore: 9.3,
    verdict: "A rare prequel that deepens the original while standing as a major tragedy in its own right.",
    keywords: ["Better Call Saul", "best crime series", "Bob Odenkirk", "popular shows of all time"],
    palette: ["#f59e0b", "#78350f", "#67e8f9"],
  },
  {
    slug: "chernobyl",
    image: "/img/titles/chernobyl.jpg",
    title: "Chernobyl",
    startYear: 2019,
    endYear: 2019,
    status: "limited",
    creator: "Craig Mazin",
    network: "HBO",
    seasons: 1,
    episodes: 5,
    certificate: "TV-MA",
    genres: ["drama", "thriller"],
    cast: ["Jared Harris", "Stellan Skarsgård", "Emily Watson", "Paul Ritter"],
    logline: "The Chernobyl nuclear disaster becomes a harrowing study of scientific truth, institutional denial, and human sacrifice.",
    synopsis: "Craig Mazin's limited series reconstructs the explosion, aftermath, and investigation with a focus on how bureaucratic systems turn denial into additional danger. Its horror comes not only from radiation but from the cost of making truth politically inconvenient.",
    whyWatch: "It is concise, terrifying, rigorously acted, and emotionally forceful without needing to invent spectacle beyond the disaster itself.",
    editorialScore: 9.4,
    verdict: "One of the strongest limited series ever made — precise, humane, and quietly terrifying.",
    keywords: ["Chernobyl HBO", "best limited series", "popular web series", "historical drama"],
    palette: ["#84cc16", "#1c1917", "#f97316"],
  },
  {
    slug: "the-office-us",
    image: "/img/titles/the-office-us.jpg",
    title: "The Office",
    startYear: 2005,
    endYear: 2013,
    status: "ended",
    creator: "Greg Daniels",
    network: "NBC",
    seasons: 9,
    episodes: 201,
    certificate: "TV-14",
    genres: ["comedy"],
    cast: ["Steve Carell", "Rainn Wilson", "John Krasinski", "Jenna Fischer"],
    logline: "A documentary crew records the awkward, tender, and absurd working lives inside a Pennsylvania paper company.",
    synopsis: "The American Office uses mockumentary form to turn ordinary workplace behavior into comedy. Michael Scott's neediness drives much of the early series, but its longevity comes from the ensemble: small rituals, romantic tension, status anxiety, and unexpected affection.",
    whyWatch: "It remains highly rewatchable because its jokes are rooted in recognizable behavior rather than references alone, even though not every season maintains the same consistency.",
    editorialScore: 8.6,
    verdict: "An enduring workplace comedy whose best episodes combine embarrassment, warmth, and precise ensemble timing.",
    keywords: ["The Office US", "popular comedy series", "best sitcoms", "workplace comedy"],
    palette: ["#38bdf8", "#0f172a", "#fde047"],
  },
  {
    slug: "dark",
    image: "/img/titles/dark.jpg",
    title: "Dark",
    startYear: 2017,
    endYear: 2020,
    status: "ended",
    creator: "Baran bo Odar and Jantje Friese",
    network: "Netflix",
    seasons: 3,
    episodes: 26,
    certificate: "TV-MA",
    genres: ["sci-fi", "thriller", "drama"],
    cast: ["Louis Hofmann", "Lisa Vicari", "Maja Schöne", "Oliver Masucci"],
    logline: "Missing children in a German town expose a time-spanning conflict across families, worlds, and deterministic loops.",
    synopsis: "Dark begins as a missing-child mystery and expands into an intricately plotted science-fiction tragedy. Families, causality, grief, and the desire to undo loss become inseparable as the series moves across time and eventually realities.",
    whyWatch: "It is one of streaming television's most controlled puzzle narratives, sustaining emotional stakes while asking viewers to track a genuinely complex structure.",
    editorialScore: 8.9,
    verdict: "A rigorous, atmospheric sci-fi puzzle that treats time travel as tragedy rather than novelty.",
    keywords: ["Dark Netflix", "best sci-fi series", "time travel web series", "German Netflix show"],
    palette: ["#0ea5e9", "#020617", "#facc15"],
  },
  {
    slug: "stranger-things",
    image: "/img/titles/stranger-things.jpg",
    title: "Stranger Things",
    startYear: 2016,
    endYear: 2025,
    status: "ended",
    creator: "Matt Duffer and Ross Duffer",
    network: "Netflix",
    seasons: 5,
    episodes: 42,
    certificate: "TV-14",
    genres: ["sci-fi", "fantasy", "thriller", "adventure"],
    cast: ["Millie Bobby Brown", "Finn Wolfhard", "David Harbour", "Winona Ryder"],
    logline: "A small town's children, families, and outsiders confront parallel-world horrors connected to secret experiments and psychic power.",
    synopsis: "Stranger Things combines Amblin-style childhood adventure, horror imagery, government conspiracy, and ensemble friendship. Its strongest appeal is emotional rather than nostalgic alone: groups of vulnerable characters keep choosing loyalty under increasingly supernatural pressure.",
    whyWatch: "It became a global streaming phenomenon by making genre spectacle accessible, character-driven, and easy to share across age groups.",
    editorialScore: 8.3,
    verdict: "A culturally enormous adventure-horror series with uneven stretches but enduring ensemble appeal and unusually broad cross-generational reach.",
    keywords: ["Stranger Things", "popular Netflix series", "sci-fi web series", "best streaming shows"],
    deepDive: [
            {
                  "heading": "The show that defined streaming's first decade",
                  "paragraphs": [
                        "Stranger Things began as an act of curation — Spielberg's wonder, Carpenter's dread, Stephen King's small-town cruelty, filtered through the Duffer Brothers' genuine affection rather than irony — and became something no one manufactured before: a generation's shared television memory. The synthesis worked because it was never pastiche. The kids were written as actual kids, profane and loyal and terrified, and the Upside Down was simple enough to be mythic: the dark reflection of everything familiar, always one wrong door away.",
                        "Watching the ensemble grow up on screen became part of the text. Millie Bobby Brown's Eleven remains the anchor — a weapon learning to be a person — but the show's deepest bench is the older generation: David Harbour's Hopper, a broken man rebuilt by fatherhood, and Winona Ryder's Joyce, whose refusal to be reasonable is the series' moral engine. When people describe this show with love, they are usually describing these people."
                  ]
            },
            {
                  "heading": "Scale earned and occasionally fumbled",
                  "paragraphs": [
                        "The series' evolution from intimate horror to apocalyptic war is both its ambition and its tension. Season one is a perfect miniature. The fourth season — with its Vecna origin and the running-up-that-hill sequence that briefly became the world's emotional common ground — proved the show could operate at blockbuster scale without losing the characters inside the spectacle. The stretching of episodes to feature length is indulgent, occasionally visibly so, but the payoffs are engineered with unusual care: this is a show that plants in season one and harvests in the finale era.",
                        "The final season closes the loop on television's defining streaming original, and it knows what the audience is owed: not subversion, not cleverness, but the completion of a promise made in 2016 to a group of kids on bikes."
                  ]
            },
            {
                  "heading": "The viewing calculus",
                  "paragraphs": [
                        "The honest caveats: middle seasons sag under their own sprawl, the teen drama is real teen drama, and anyone allergic to nostalgia-as-content should stay away because nostalgia is the load-bearing material. The horror is intense for younger viewers — the monsters are genuinely scary and the deaths genuinely hurt.",
                        "For everyone else: this is a cornerstone. Five seasons of increasingly gigantic, increasingly sincere adventure that never stopped being about the small things — friendship, loyalty, the terror and necessity of growing up. Start at the beginning, obviously. There is no other correct answer."
                  ]
            }
      ],
    palette: ["#dc2626", "#111827", "#22d3ee"],
  },
  {
    slug: "the-last-of-us",
    image: "/img/titles/the-last-of-us.jpg",
    title: "The Last of Us",
    startYear: 2023,
    status: "ongoing",
    creator: "Craig Mazin and Neil Druckmann",
    network: "HBO",
    seasons: 2,
    episodes: 16,
    certificate: "TV-MA",
    genres: ["drama", "thriller", "action", "adventure"],
    cast: ["Pedro Pascal", "Bella Ramsey", "Anna Torv", "Gabriel Luna"],
    logline: "A hardened survivor escorts a possibly immune teenager across a collapsed America where human violence is as dangerous as infection.",
    synopsis: "Adapting the game with both fidelity and expansion, The Last of Us uses a post-apocalyptic journey to examine grief, caretaking, violence, and the stories people tell to justify protection. Its episodic structure allows intimate tragedies to exist inside the larger survival narrative.",
    whyWatch: "It is one of the clearest examples of game adaptation working as television because the performances and episodic writing make survival emotionally specific.",
    editorialScore: 8.7,
    verdict: "A strong prestige survival drama whose best episodes are intimate, brutal, and emotionally durable.",
    keywords: ["The Last of Us", "popular HBO series", "best web series", "post-apocalyptic show"],
    deepDive: [
            {
                  "heading": "The adaptation that ended an argument",
                  "paragraphs": [
                        "For thirty years the video-game adaptation was a punchline; The Last of Us closed the question permanently. Craig Mazin and Neil Druckmann understood that the game's power was never the infected — it was the long, patient accumulation of love between two broken people moving through a ruined world. The series reproduces the game's architecture where it matters and expands where television is stronger: entire episodes given to stories the game could only imply, most famously the third episode's self-contained love story at the end of the world — sixty minutes that stand among the finest hours television has produced.",
                        "Pedro Pascal's Joel is a study in armored grief, and Bella Ramsey's Ellie is the miracle the casting required: abrasive, funny, feral, and slowly revealed as the show's entire moral weight. Their chemistry carries the series the way the game carried its players — you would follow them anywhere, which is precisely what the story then weaponizes."
                  ]
            },
            {
                  "heading": "The nerve of the second season",
                  "paragraphs": [
                        "Season two adapts the most divisive material in modern gaming — and does not flinch. Without spoiling what a new viewer deserves to meet unprepared: the season is about what violence does to the people who survive it, structured as a mirror that forces the audience to inhabit the other end of the first season's most controversial choice. It is confrontational storytelling executed with total conviction, and the arguments it produces are the point, not a flaw.",
                        "The infected remain the genre's most frightening not because of the clickers' design — though the practical-effects work is extraordinary — but because the show never forgets they were people. Every horror beat is also a small tragedy. That is the whole show in miniature: the apocalypse as a series of endings that all used to be somebody's ordinary life."
                  ]
            },
            {
                  "heading": "Before you begin",
                  "paragraphs": [
                        "The violence is severe and the emotional damage worse — this is a show that will hurt you on purpose and you will thank it. Game knowledge is unnecessary; the adaptation is fully self-sufficient. The first episode is feature-length and demands commitment, but the reward arrives almost immediately.",
                        "This is essential viewing: the definitive video-game adaptation and one of the best dramas of the decade, full stop. Season three cannot arrive fast enough."
                  ]
            }
      ],
    palette: ["#65a30d", "#1a2e05", "#f97316"],
  },
  {
    slug: "widows-bay",
    image: "/img/titles/widows-bay.jpg",
    title: "Widow's Bay",
    startYear: 2026,
    status: "ongoing",
    creator: "Katie Dippold",
    network: "Apple TV",
    seasons: 1,
    episodes: 10,
    certificate: "TV-14",
    genres: ["comedy", "thriller", "fantasy"],
    cast: ["Matthew Rhys", "Kate O'Flynn", "Stephen Root", "Dale Dickey"],
    logline: "The mayor of a cursed New England island tries to turn it into a tourist destination just as the old local legends begin returning.",
    synopsis: "Tom Loftis wants respect, economic revival, and a future for his teenage son. Instead, his effort to rebrand Widow's Bay exposes the truth inside the superstitions he dismissed. Katie Dippold's series treats civic boosterism as both comedy and horror premise: the town needs visitors, but the island may not want them.",
    whyWatch: "The series blends character-driven comedy with genuine supernatural unease, helped by Matthew Rhys's finely calibrated weakness, Hiro Murai's atmospheric direction, and an ensemble that makes local denial feel communal rather than cartoonish.",
    editorialScore: 9.0,
    verdict: "The standout new series of 2026 — funny, eerie, emotionally precise, and confident in its own strange rhythm.",
    keywords: ["Widow's Bay", "best web series 2026", "Apple TV series", "horror comedy show"],
    palette: ["#14b8a6", "#082f2f", "#facc15"],
  },
  {
    slug: "the-pitt",
    image: "/img/titles/the-pitt.jpg",
    title: "The Pitt",
    startYear: 2025,
    status: "ongoing",
    creator: "R. Scott Gemmill",
    network: "HBO Max",
    seasons: 2,
    episodes: 30,
    certificate: "TV-MA",
    genres: ["drama", "thriller"],
    cast: ["Noah Wyle", "Katherine LaNasa", "Patrick Ball", "Sepideh Moafi"],
    logline: "Emergency department staff at a Pittsburgh hospital endure single-shift crises in real time while burnout, shortages, and personal damage accumulate.",
    synopsis: "Each season of The Pitt follows the staff of Pittsburgh Trauma Medical Center through one extended emergency-department shift, with episodes approximating hours in real time. Season two moves the pressure to Fourth of July weekend as Dr. Robby's burnout and planned sabbatical create another layer of instability.",
    whyWatch: "Its real-time structure is not a gimmick: it creates momentum while making the labor of care feel continuous, procedural, and emotionally costly. Noah Wyle and Katherine LaNasa anchor a rare workplace drama that respects competence without romanticizing exhaustion.",
    editorialScore: 9.1,
    verdict: "One of the strongest contemporary workplace dramas — urgent, humane, and formally disciplined.",
    keywords: ["The Pitt season 2", "best web series 2026", "HBO Max medical drama", "Noah Wyle"],
    palette: ["#38bdf8", "#0f172a", "#f8fafc"],
  },
  {
    slug: "industry",
    image: "/img/titles/industry.jpg",
    title: "Industry",
    startYear: 2020,
    status: "ongoing",
    creator: "Mickey Down and Konrad Kay",
    network: "HBO / BBC",
    seasons: 4,
    episodes: 32,
    certificate: "TV-MA",
    genres: ["drama", "thriller"],
    cast: ["Myha'la", "Marisa Abela", "Kit Harington", "Max Minghella"],
    logline: "Young finance professionals turn ambition, intimacy, status, and self-destruction into weapons inside a system built to monetize all four.",
    synopsis: "Industry began inside Pierpoint's graduate machinery, but season four widens the canvas after the bank's collapse. Harper and Yasmin circle a high-stakes fintech deal involving the flashy company Tender, pulling media, politics, and friendship into the same feedback loop of leverage.",
    whyWatch: "The series understands capitalism as behavior rather than exposition. Its dialogue is fast and cruel, but the enduring subject is how ambition warps identity when every relationship can become a transaction.",
    editorialScore: 8.9,
    verdict: "A ferociously controlled finance drama whose fourth season converts momentum into a broader critique of money, power, and mythmaking.",
    keywords: ["Industry season 4", "best HBO series 2026", "finance drama", "best web series"],
    palette: ["#22c55e", "#052e16", "#e5e7eb"],
  },
  {
    slug: "rivals",
    image: "/img/titles/rivals.jpg",
    title: "Rivals",
    startYear: 2024,
    status: "ongoing",
    creator: "Dominic Treadwell-Collins and Laura Wade",
    network: "Hulu / Disney+",
    seasons: 2,
    episodes: 20,
    certificate: "TV-MA",
    genres: ["drama", "romance", "comedy"],
    cast: ["Alex Hassell", "David Tennant", "Aidan Turner", "Bella Maclean"],
    logline: "A battle for a television franchise detonates sex, class, loyalty, and ambition across the glamorous Rutshire media world.",
    synopsis: "Adapted from Jilly Cooper's Rutshire Chronicles, Rivals follows the escalating conflict between Rupert Campbell-Black, Tony Baddingham, Declan O'Hara, and the overlapping families caught in their orbits. Season two deepens the franchise war through scandal, betrayal, romance, and consequences that can no longer be hidden by privilege.",
    whyWatch: "It is glossy without being weightless: the pleasure comes from performance, tempo, romantic chaos, and a willingness to let charming people behave badly until the bill arrives.",
    editorialScore: 8.6,
    verdict: "A lavish, addictive soap with enough craft and emotional bite to justify the excess.",
    keywords: ["Rivals season 2", "best web series 2026", "Hulu drama", "popular streaming series"],
    palette: ["#f43f5e", "#111827", "#fbbf24"],
  },
  {
    slug: "wednesday",
    image: "/img/titles/wednesday.jpg",
    title: "Wednesday",
    startYear: 2022,
    status: "ongoing",
    creator: "Alfred Gough and Miles Millar",
    network: "Netflix",
    seasons: 2,
    certificate: "TV-14",
    genres: ["comedy", "fantasy", "thriller"],
    cast: ["Jenna Ortega", "Emma Myers", "Hunter Doohan", "Catherine Zeta-Jones"],
    logline: "Wednesday Addams investigates a monster mystery at Nevermore Academy while mastering her emerging psychic ability.",
    synopsis: "Wednesday transplants the Addams Family's deadpan daughter into a gothic boarding-school mystery, with Tim Burton directing the signature episodes. Jenna Ortega's precision-comic performance anchors a series that balances supernatural procedural plotting against genuinely sharp coming-of-age friction.",
    whyWatch: "It became Netflix's most-watched English-language series for a reason: the mystery construction is real, the production design is lavish, and Ortega commits to total emotional deadpan without losing the audience's sympathy.",
    editorialScore: 8.1,
    verdict: "A gothic crowd-pleaser executed with far more craft than franchise spinoffs usually bother with.",
    keywords: ["Wednesday Netflix", "Wednesday season 2", "Jenna Ortega series", "best Netflix series"],
    deepDive: [
            {
                  "heading": "A spinoff that outgrew its franchise",
                  "paragraphs": [
                        "Wednesday arrived carrying the burden of a beloved property and solved it in the least expected way: by treating the Addams daughter not as a gimmick but as a person. Jenna Ortega's performance is the entire gambit — she plays Wednesday's emotional flatline as a discipline rather than an absence, so that the microscopic cracks (a twitch before a lie, a half-second of hesitation when Enid is hurt) register as seismic events. It is precision comic acting of a kind television rarely attempts, and it made the character bigger than the franchise that spawned her.",
                        "Tim Burton directed the opening movement and his fingerprints are the series' foundation: Nevermore Academy rendered as living gothic storybook, all spires and fog and wrought iron, with production design doing more world-building than the exposition. The show understands that Wednesday Addams is an aesthetic before she is a character, and it protects that aesthetic at feature-film cost."
                  ]
            },
            {
                  "heading": "More heart than it admits",
                  "paragraphs": [
                        "Beneath the murder mystery and the monster plot, the series runs a sneaky-sincere coming-of-age story about a person learning that invulnerability is a kind of poverty. Enid Sinclair — the rainbow to Wednesday's shadow — is written as comic relief and quietly becomes the emotional center: the friendship arc across both seasons is the show's most engineered payoff, and it lands because the show never lets Wednesday name it. The romance threads are weaker, and the show knows it — they exist to be endured, dissected, and occasionally weaponized, which is at least true to the character.",
                        "Season two sharpens the formula: the mystery is better constructed, the family material deepens (Catherine Zeta-Jones and Luis Guzman commit fully), and the show grows more confident about letting its heroine be wrong — genuinely, consequentially wrong — about people."
                  ]
            },
            {
                  "heading": "The honest picture",
                  "paragraphs": [
                        "The plotting is the weak link: mysteries rely on convenient visions and late-reveal villains rather than fair-play deduction, and anyone expecting tightly fair-whodunit construction will be frustrated. The tone also walks a line — much of the audience is young teenagers while the material drifts toward genuine darkness — and occasionally the show cannot decide how scary it wants to be.",
                        "None of it matters much in practice. This is a performance, an aesthetic, and a friendship carrying a perfectly competent genre plot, and the result is one of the most watchable things Netflix has ever manufactured. Watch with the family; the teens have already seen it twice."
                  ]
            }
      ],
    palette: ["#a855f7", "#0f0a14", "#e9d5ff"],
  },
  {
    slug: "squid-game",
    image: "/img/titles/squid-game.jpg",
    title: "Squid Game",
    startYear: 2021,
    endYear: 2025,
    status: "ended",
    creator: "Hwang Dong-hyuk",
    network: "Netflix",
    seasons: 3,
    certificate: "TV-MA",
    genres: ["thriller", "drama", "action"],
    cast: ["Lee Jung-jae", "Park Hae-soo", "Jung Ho-yeon", "Wi Ha-joon"],
    logline: "Desperate contestants accept an invitation to children's games where elimination is lethal and the prize is a fortune.",
    synopsis: "Squid Game follows indebted players through a secret competition whose pastel-colored arenas conceal a machine of exploitation. Across three seasons the series expands from survival thriller to an argument about systems, spectacle, and complicity, closing the story of Seong Gi-hun in 2025.",
    whyWatch: "The premise is executed with total visual control and genuine moral weight beneath the spectacle. It remains the proof that non-English storytelling can dominate global culture outright.",
    editorialScore: 8.7,
    verdict: "A brutal, precisely engineered phenomenon that earned every record it broke.",
    keywords: ["Squid Game Netflix", "Squid Game season 3", "Korean thriller series", "best Netflix series"],
    deepDive: [
            {
                  "heading": "The machinery of spectacle",
                  "paragraphs": [
                        "Squid Game's central insight is architectural: violence is most disturbing when it is beautiful. Hwang Dong-hyuk built the games inside pastel dream-logic — the Escher staircases, the oversized doll, the playground color grading — so that the brutality lands as violation of innocence rather than action-movie noise. Every game is a childhood memory weaponized, which is the entire thesis compressed into production design: the systems that betray us arrive dressed as the things that once delighted us.",
                        "The structure is equally deliberate. The players are not contestants; they are the indebted, the invisible, the people capitalism has already processed into numbers — the games merely formalize what was already true. That is why the violence never feels like entertainment even when it is spectacular: every death has a ledger behind it, a debt, a daughter, a reason the person was desperate enough to return after learning the rules."
                  ]
            },
            {
                  "heading": "Gi-hun as a moral experiment",
                  "paragraphs": [
                        "Lee Jung-jae's Seong Gi-hun is the rare protagonist whose arc runs backward through the audience's expectations. He begins as a charming disaster — a gambler, a liar, a terrible father — and the games strip him down to the one thing the system did not price: the refusal to stop caring about strangers. Season one's ending, with its shock-dyed hair and boarded plane reversed at the gate, is the pivot: the survivor choosing to re-enter the machine not as a player but as a saboteur.",
                        "The later seasons complete the experiment honestly. Season two's rebellion fails; season three forces Gi-hun into positions where his goodness itself becomes the instrument the game uses against others. The finale is divisive precisely because it refuses the heroic exit — but it is honest about what one man's decency can and cannot do against a machine with infinite customers. The final scene's implication, that the game outlives every protagonist, is the only truthful ending the premise ever had."
                  ]
            },
            {
                  "heading": "Before you press play",
                  "paragraphs": [
                        "The violence is graphic and frequent, but it is never weightless — the show's whole point is that you feel every one. Season one is close to perfect television; seasons two and three are very good with visible seams, slower where the first was relentless, and occasionally repetitive in their arguments. The dub exists but the subtitled original is the correct choice: the performances carry half the meaning.",
                        "Watch it if you want the defining blockbuster of the streaming era handled by someone with something to say. Skip it if screen violence is a hard line — this is one of those shows where the warning is not ceremonial."
                  ]
            }
      ],
    palette: ["#ec4899", "#140510", "#67e8f9"],
  },
  {
    slug: "the-crown",
    image: "/img/titles/the-crown.jpg",
    title: "The Crown",
    startYear: 2016,
    endYear: 2023,
    status: "ended",
    creator: "Peter Morgan",
    network: "Netflix",
    seasons: 6,
    certificate: "TV-MA",
    genres: ["drama"],
    cast: ["Claire Foy", "Olivia Colman", "Imelda Staunton", "Matt Smith"],
    logline: "Six decades of the British monarchy, dramatized through the private costs of public duty.",
    synopsis: "The Crown charts Elizabeth II's reign from 1947 into the 21st century, recasting its ensemble every two seasons as the characters age. Peter Morgan uses state occasions as backdrop for intimate psychological drama: marriages, abdications, grief, and the slow erosion of an institution.",
    whyWatch: "It is prestige television at its most polished — performance-led, impeccably produced, and willing to treat monarchy as a human trap rather than a pageant.",
    editorialScore: 8.8,
    verdict: "The definitive streaming prestige drama of the monarchy era, uneven only when history itself outpaces it.",
    keywords: ["The Crown Netflix", "best drama series", "royal family series", "prestige television"],
    palette: ["#b45309", "#120c03", "#fcd34d"],
  },
  {
    slug: "the-boys",
    image: "/img/titles/the-boys.jpg",
    title: "The Boys",
    startYear: 2019,
    status: "ongoing",
    creator: "Eric Kripke",
    network: "Prime Video",
    seasons: 4,
    certificate: "TV-MA",
    genres: ["action", "comedy", "sci-fi"],
    cast: ["Karl Urban", "Jack Quaid", "Antony Starr", "Erin Moriarty"],
    logline: "A vigilante crew wages war on corporate superheroes whose public heroism masks corruption and depravity.",
    synopsis: "The Boys imagines superheroes as celebrity assets of a ruthless corporation, policing them through the eyes of the powerless. Antony Starr's Homelander — a Superman inverted into narcissistic nightmare — anchors a series that uses extreme violence as satire rather than spectacle for its own sake.",
    whyWatch: "It is the sharpest deconstruction of superhero culture on screen, and it has only grown more pointed as the real world catches up with its cynicism.",
    editorialScore: 8.6,
    verdict: "Savage, funny, and uncomfortably relevant — the anti-superhero series that outlasted the trend it mocks.",
    keywords: ["The Boys Prime Video", "The Boys final season", "Homelander", "best Prime Video series"],
    deepDive: [
            {
                  "heading": "The satire that keeps being right",
                  "paragraphs": [
                        "The Boys began in 2019 as a provocation: what if superheroes were exactly as corrupt as the celebrity-industrial complex that would inevitably own them? Five years of culture later, the premise reads less like cynicism than like documentation. Vought International is a vertically integrated machine of content, politics, and violence — a studio, a news operation, and a private army sharing one balance sheet. The show understood early that power in this century is narrative power, and Homelander is its perfect instrument: a man whose strength is absolute and whose inner life is a frightened child's, performing certainty for a crowd that cannot afford to doubt him.",
                        "Antony Starr's performance is the engine everything else orbits. Homelander is written as a monster and played as a wound — the smile that holds one second too long, the warmth that curdles visibly when worship falters. It is one of the defining television performances of the era precisely because it never lets spectacle simplify him."
                  ]
            },
            {
                  "heading": "Beneath the blood, a show about the powerless",
                  "paragraphs": [
                        "The violence is famous, and deliberately intolerable — the show wants you flinching, because its subject is what power does to bodies. But the emotional architecture belongs to the victims and the compromised: Hughie's grief curdling into vengefulness and back; Starlight's slow, expensive education in what the institution actually is; Butcher's war consuming the man supposedly waging it. The series keeps asking the same question in different costumes — what does resistance cost when the machine owns the story?",
                        "That question is why the comedy lands. The Boys is frequently hilarious in the bleakest possible register, because laughter is the only posture left to people without power. The satire of superhero culture is the surface; underneath is a show about the comedy and horror of being small inside systems that never blink."
                  ]
            },
            {
                  "heading": "Honest caveats",
                  "paragraphs": [
                        "The show's appetite for shock sometimes outruns its discipline. There are sequences — you will know them when you reach them — engineered more for the reaction video than the story, and middle seasons occasionally spin in place waiting for the endgame. The violence is genuinely extreme: gore, sexual violence as theme, bodies as props in someone else's narrative. This is not a warning label formality; it is a real filter. Viewers who cannot sit with that material should trust the instinct and watch something else.",
                        "For those who can: the final-season-era episodes are the tightest the show has been, because the ending is finally in sight and every character's bill is coming due at once."
                  ]
            }
      ],
    palette: ["#dc2626", "#120404", "#fca5a5"],
  },
  {
    slug: "the-rings-of-power",
    image: "/img/titles/the-rings-of-power.jpg",
    title: "The Lord of the Rings: The Rings of Power",
    startYear: 2022,
    status: "ongoing",
    creator: "J.D. Payne and Patrick McKay",
    network: "Prime Video",
    seasons: 2,
    certificate: "TV-14",
    genres: ["fantasy", "adventure", "drama"],
    cast: ["Morfydd Clark", "Robert Aramayo", "Charles Edwards", "Ismael Cruz Cordova"],
    logline: "Middle-earth's Second Age: the forging of the rings, the rise of Sauron, and the last alliance of elves and men.",
    synopsis: "The Rings of Power adapts the appendices of Tolkien's legendarium into a sprawling account of the Second Age — Numenor's pride, Eregion's craft, and Sauron's long deception. The production scale is unprecedented for television, with practical craft matching digital spectacle.",
    whyWatch: "Whatever the canon debates, no fantasy production has ever looked like this, and the Sauron-in-plain-sight arc of season two is genuinely compelling storytelling.",
    editorialScore: 7.9,
    verdict: "The most expensive series ever made plays like it — flawed in pacing, unmatched in scale.",
    keywords: ["Rings of Power Prime Video", "Lord of the Rings series", "best fantasy series", "Sauron explained"],
    palette: ["#d97706", "#120a02", "#93c5fd"],
  },
  {
    slug: "reacher",
    image: "/img/titles/reacher.jpg",
    title: "Reacher",
    startYear: 2022,
    status: "ongoing",
    creator: "Nick Santora",
    network: "Prime Video",
    seasons: 3,
    certificate: "TV-MA",
    genres: ["action", "crime", "thriller"],
    cast: ["Alan Ritchson", "Maria Sten", "Malcolm Goodwin", "Willa Fitzgerald"],
    logline: "A giant ex-military drifter wanders into conspiracies and settles them with fists, logic, and total lack of sentiment.",
    synopsis: "Reacher adapts Lee Child's novels one per season, casting Alan Ritchson as the physically definitive version of the character. Each season is a self-contained procedural: a town, a conspiracy, a methodical dismantling.",
    whyWatch: "It is comfort food for action fans executed with unusual discipline — no filler arcs, no bloat, just deduction and impact delivered at scale.",
    editorialScore: 8.0,
    verdict: "The most reliable action procedural in streaming — simple, brutal, and impossible to stop watching.",
    keywords: ["Reacher Prime Video", "Reacher season 3", "Alan Ritchson", "best action series"],
    palette: ["#78716c", "#0f0c0a", "#fcd34d"],
  },
  {
    slug: "fallout",
    image: "/img/titles/fallout.jpg",
    title: "Fallout",
    startYear: 2024,
    status: "ongoing",
    creator: "Geneva Robertson-Dworet and Graham Wagner",
    network: "Prime Video",
    seasons: 2,
    certificate: "TV-MA",
    genres: ["sci-fi", "action", "drama"],
    cast: ["Ella Purnell", "Aaron Moten", "Walton Goggins", "Kyle MacLachlan"],
    logline: "Two centuries after nuclear war, a vault dweller, a bounty-hunting ghoul, and a squire collide across the retro-future wasteland.",
    synopsis: "Fallout adapts the game universe through three converging perspectives: Lucy's sheltered idealism, Maximus's compromised ambition, and the Ghoul's centuries of cynicism. The series honors the source material's satirical Americana while building a standalone mystery about what the vaults actually were.",
    whyWatch: "It broke the game-adaptation curse by understanding what made the games work — tone, texture, and moral rot beneath the chrome — rather than merely borrowing iconography.",
    editorialScore: 8.5,
    verdict: "The rare adaptation that satisfies devotees and newcomers simultaneously — witty, violent, and unexpectedly moving.",
    keywords: ["Fallout Prime Video", "Fallout season 2", "video game adaptation", "best sci-fi series"],
    deepDive: [
            {
                  "heading": "How you actually adapt a game",
                  "paragraphs": [
                        "Every failed game adaptation makes the same mistake: it adapts the plot and loses the texture. Fallout did the opposite. The series adapts the feeling of wandering the wasteland — the tonal whiplash between ultraviolence and corporate cheer, the retro-futurist Americana rotting in the sun, the sense that every ruined building contains a story written in objects — and builds an original story inside it. The result satisfies players, who recognize the world in their bones, and newcomers, who simply get one of the strangest, funniest, most confident sci-fi westerns in years.",
                        "The three-protagonist structure is the engine. Lucy is the vault's idealism given legs — her decency continuously stress-tested against a world with no use for it. Maximus embodies the Brotherhood's machinery of borrowed glory. And the Ghoul, Walton Goggins' two-hundred-year-old gunslinger, is both the show's coolest surface and its broken heart: every flashback to Cooper Howard, the actor who sold the apocalypse with a smile, deepens the tragedy underneath the swagger."
                  ]
            },
            {
                  "heading": "Craft worth the subscription alone",
                  "paragraphs": [
                        "The production design is arguably the best in streaming. Sets are practical wherever possible — real power-armor suits, real pip-boys, real vault cafeterias aged two centuries — and the effects serve the world rather than replacing it. The violence is cartoon-excessive in the precise register of the games: slapstick and horrific in the same frame, a tone almost impossible to hold that the show holds effortlessly. And beneath the splatter, the writing is doing something genuinely sly: the Vault-Tec corporate material is the best satire of tech-feudalism on television, hiding inside a cowboy show.",
                        "Season two widens the map to New Vegas — fan-service territory handled with unusual discipline — and deepens the question the first season planted: the bombs were not just a tragedy, they were a business model. It is rare for a franchise this size to be this angry at the right targets."
                  ]
            },
            {
                  "heading": "Viewing notes",
                  "paragraphs": [
                        "The gore is real — heads explode like the games intend — but the tone keeps it comic rather than cruel. No game knowledge is required; everything necessary is taught. The first episode is the weakest (pilot compression), so judgment should be reserved until the second, when the three leads' stories begin to rhyme.",
                        "Watch it if you want proof that franchise television can have personality, politics, and practical craft at once. It is the easiest recommendation on this list."
                  ]
            }
      ],
    palette: ["#facc15", "#131003", "#60a5fa"],
  },
  {
    slug: "blade-runner-2099",
    image: "/img/titles/blade-runner-2099.jpg",
    title: "Blade Runner 2099",
    startYear: 2026,
    status: "limited",
    creator: "Silka Luisa",
    network: "Prime Video",
    seasons: 1,
    certificate: "TV-MA",
    genres: ["sci-fi", "thriller", "crime"],
    cast: ["Michelle Yeoh", "Hunter Schafer", "Sheila Atim", "Dimitri Abold"],
    logline: "Fifty years after 2049, a replicant huntress and a fugitive converge on a conspiracy that reopens the question of what the future owes its creations.",
    synopsis: "Blade Runner 2099 extends the franchise's lineage into television, with Michelle Yeoh as Olwen and Hunter Schafer as Cora in a Los Angeles further decayed into vertical stratification. The limited series inherits the Villeneuve films' visual grammar while asking its own questions about memory, obsolescence, and engineered life.",
    whyWatch: "It is the year's most ambitious science-fiction production, and the first extension of this universe built by people who understand that Blade Runner is noir first and spectacle second.",
    editorialScore: 8.4,
    verdict: "A worthy heir to the franchise — patient, gorgeous, and philosophically serious.",
    keywords: ["Blade Runner 2099", "Blade Runner series", "Prime Video sci-fi", "Michelle Yeoh series"],
    deepDive: [
            {
                  "heading": "The franchise learns to breathe again",
                  "paragraphs": [
                        "Extending Blade Runner is a uniquely dangerous assignment. The original is atmosphere canonized as scripture; 2049 succeeded by reverence executed at genius level. Blade Runner 2099 takes the third path: it inherits the world's grammar — the rain, the vertical poverty, the question of what counts as a soul — and tells a smaller, stranger, more intimate story inside it. Michelle Yeoh's Olwen is a blade runner of a very different era, one in which the job has curdled into something closer to garbage collection of the unwanted, and the series is wise enough to make her complicity the subject rather than the setting.",
                        "Hunter Schafer's Cora is the necessary counterweight: fugitive, mirror, question mark. Their cat-and-mouse is less about pursuit than recognition — two people on opposite sides of an artificial line discovering the line was never real. That is the oldest Blade Runner move, but it is executed here with patience the films never had time for."
                  ]
            },
            {
                  "heading": "Noir first, spectacle second",
                  "paragraphs": [
                        "The series' best decision is scale. Rather than competing with 2049's monumental imagery, 2099 goes inward: cramped interiors, faces in close-up, the city as weather system pressing against the windows. The noir structure is honored with discipline — an investigation that is actually an excavation of self, a femme-fatale-shaped absence at the center, and revelations priced in what they cost rather than what they explain.",
                        "It is not flawless. Middle episodes occasionally confuse slowness with depth, and viewers expecting Villeneuve-scale spectacle will find the intimacy unfamiliar. But the ambition is real: this is the first extension of the universe that understands the original was never about the future — it was about memory, mortality, and who gets counted as a person. Those questions have not aged at all."
                  ]
            },
            {
                  "heading": "Entry requirements",
                  "paragraphs": [
                        "Watching the two films first meaningfully deepens the experience — the series assumes the world is known, even though its story is self-contained. The pace is meditative even by prestige-TV standards; this is a show for viewers who consider atmosphere a form of content. Violence is present but restrained compared to the genre's norms.",
                        "Watch it if the films meant something to you, or if you want the year's most serious piece of science-fiction television. It is the rare franchise extension made by people who loved the original correctly — which is to say, they refused to merely repeat it."
                  ]
            }
      ],
    palette: ["#f97316", "#0d0803", "#67e8f9"],
  },
  {
    slug: "invincible",
    image: "/img/titles/invincible.jpg",
    title: "Invincible",
    startYear: 2021,
    status: "ongoing",
    creator: "Robert Kirkman",
    network: "Prime Video",
    seasons: 4,
    certificate: "TV-MA",
    genres: ["animation", "action", "sci-fi"],
    cast: ["Steven Yeun", "J.K. Simmons", "Sandra Oh", "Gillian Jacobs"],
    logline: "The son of Earth's greatest hero inherits his powers — then learns what his father's mission actually is.",
    synopsis: "Invincible adapts Kirkman's comic as adult animation that treats superhero violence with genuine consequence. Mark Grayson's coming of age unfolds against an interstellar empire's patient invasion, with the Omni-Man twist of season one recontextualizing everything the genre trained viewers to assume.",
    whyWatch: "Animation frees the series to be as brutal and as cosmic as the comics demand, and the writing refuses easy resets — choices cost characters permanent things.",
    editorialScore: 8.8,
    verdict: "The best superhero series running, full stop — animated brutality with a beating heart.",
    keywords: ["Invincible Prime Video", "Invincible season 5", "Omni-Man", "best animated series"],
    palette: ["#2563eb", "#050a14", "#fbbf24"],
  },
  {
    slug: "tulsa-king",
    image: "/img/titles/tulsa-king.jpg",
    title: "Tulsa King",
    startYear: 2022,
    status: "ongoing",
    creator: "Taylor Sheridan",
    network: "Paramount+",
    seasons: 3,
    certificate: "TV-MA",
    genres: ["crime", "drama", "comedy"],
    cast: ["Sylvester Stallone", "Andrea Savage", "Martin Starr", "Garrett Hedlund"],
    logline: "A New York mafia capo fresh out of prison is exiled to Tulsa, Oklahoma — and builds a criminal empire from nothing.",
    synopsis: "Tulsa King casts Sylvester Stallone in his first lead television role as Dwight Manfredi, a loyalist who served twenty-five years without talking and is rewarded with exile. Taylor Sheridan's series treats the premise as comedy of adaptation layered over genuine crime machinery: a man out of time rebuilding power in a city the mob forgot existed.",
    whyWatch: "Stallone is doing some of the most relaxed, funny work of his career, and the show understands that watching competence reassemble itself is inherently pleasurable.",
    editorialScore: 8.0,
    verdict: "Sheridan's most watchable crime series — leaner, funnier, and more charming than its premise suggests.",
    keywords: ["Tulsa King Paramount Plus", "Tulsa King season 3", "Sylvester Stallone series", "Taylor Sheridan shows"],
    deepDive: [
            {
                  "heading": "Stallone's second act is the show",
                  "paragraphs": [
                        "Tulsa King works for one reason above everything: Sylvester Stallone, in his seventies, doing the loosest and most self-aware work of his career. Dwight Manfredi is a gangster out of time — twenty-five years in prison, released into a world of apps and legal weed — and Stallone plays the displacement as comedy of dignity. The man will not be embarrassed; he simply re-imposes reality on whatever room he enters. There is meta-pleasure in watching an icon of one era navigate another, and the show is smart enough to make that the text rather than the subtext.",
                        "Taylor Sheridan's fingerprints are all over the machinery — competence as drama, criminal enterprise as small-business logistics — but Tulsa King is looser and funnier than his other series. The Tulsa setting is the joke and the point: a capo building an empire out of a weed dispensary, a cafe, and a crew of people the world had already written off. The show believes in second acts with total sincerity."
                  ]
            },
            {
                  "heading": "The pleasure of competence",
                  "paragraphs": [
                        "The weekly engine is watching Dwight solve problems — not with superpowers but with presence, arithmetic, and fifty years of reading rooms. The threat escalation is classic Sheridan: local nuisance to organized opposition to genuine danger, each season tightening the vice. Season three is the strongest because the ensemble is now a family the audience has invested in — Tyson the driver, Bodhi the displaced hippie-accountant, Mitch the ex-con bar owner — and the jeopardy lands on people rather than plot points.",
                        "The show is not deep, and it does not pretend otherwise. What it is, instead, is expertly made pleasure: short episodes, clean stakes, a lead performance that never stops being enjoyable, and just enough heart under the hood to make the violence mean something when it comes."
                  ]
            },
            {
                  "heading": "Before you start",
                  "paragraphs": [
                        "Expect violence with consequences but nothing nihilistic — this is crime comfort food, not Ozark. The tonal balance leans comic; if you need your crime drama grim and prestige-serious, this is the wrong address. Also worth knowing: the show gets better as it goes. Season one is solid setup; by season three the machine runs on pure ensemble chemistry.",
                        "Watch it in the evening with nothing heavy on your mind. That is exactly what it is for, and it does the job better than almost anything else on Paramount+."
                  ]
            }
      ],
    palette: ["#b45309", "#140e03", "#fbbf24"],
  },
  {
    slug: "1923",
    image: "/img/titles/1923.jpg",
    title: "1923",
    startYear: 2022,
    endYear: 2025,
    status: "ended",
    creator: "Taylor Sheridan",
    network: "Paramount+",
    seasons: 2,
    certificate: "TV-MA",
    genres: ["drama", "adventure"],
    cast: ["Harrison Ford", "Helen Mirren", "Brandon Sklenar", "Julia Schlaepfer"],
    logline: "The Dutton family fights drought, debt, and violence to hold the Yellowstone ranch through the 1920s.",
    synopsis: "1923 continues the Yellowstone prequel lineage with Harrison Ford and Helen Mirren as Jacob and Cara Dutton, defending the ranch through Montana's brutal transformation. Spencer Dutton's odyssey home from Africa provides the series its sweeping parallel narrative — a romance tested across oceans and years.",
    whyWatch: "Ford and Mirren bring feature-film gravity to television western material, and the Spencer-Alexandra storyline is some of the most romantic large-scale storytelling Sheridan has produced.",
    editorialScore: 8.3,
    verdict: "Prestige western at full scale — the strongest of the Yellowstone prequels.",
    keywords: ["1923 Paramount Plus", "Yellowstone prequel", "Harrison Ford western", "Taylor Sheridan shows"],
    palette: ["#92400e", "#120b02", "#d6d3d1"],
  },
  {
    slug: "landman",
    image: "/img/titles/landman.jpg",
    title: "Landman",
    startYear: 2024,
    status: "ongoing",
    creator: "Taylor Sheridan and Christian Wallace",
    network: "Paramount+",
    seasons: 2,
    certificate: "TV-MA",
    genres: ["drama", "crime"],
    cast: ["Billy Bob Thornton", "Ali Larter", "Demi Moore", "Jon Hamm"],
    logline: "A fixer for a West Texas oil company negotiates the space between roughnecks, billionaires, cartels, and the land itself.",
    synopsis: "Landman adapts the Boomtown podcast into Taylor Sheridan's most addictive recent machine. Billy Bob Thornton plays Tommy Norris, a crisis manager whose competence is the only thing standing between an oil company and cascading disaster — at work and inside his own combustible family.",
    whyWatch: "Thornton is perfectly cast as a man who solves everything except his own life, and the series makes the economics of oil genuinely legible and dramatic.",
    editorialScore: 8.1,
    verdict: "The oilfield answer to Yellowstone — and lately the better show.",
    keywords: ["Landman Paramount Plus", "Landman season 2", "Billy Bob Thornton series", "Taylor Sheridan shows"],
    palette: ["#78350f", "#100903", "#fdba74"],
  },
  {
    slug: "star-trek-strange-new-worlds",
    image: "/img/titles/star-trek-strange-new-worlds.jpg",
    title: "Star Trek: Strange New Worlds",
    startYear: 2022,
    status: "ongoing",
    creator: "Akiva Goldsman, Alex Kurtzman, and Jenny Lumet",
    network: "Paramount+",
    seasons: 3,
    certificate: "TV-PG",
    genres: ["sci-fi", "adventure"],
    cast: ["Anson Mount", "Ethan Peck", "Rebecca Romijn", "Celia Rose Gooding"],
    logline: "Captain Pike's Enterprise explores strange new worlds in the years before Kirk — one adventure at a time.",
    synopsis: "Strange New Worlds revives the episodic structure of classic Trek: planet of the week, moral problem of the week, character-first storytelling. Anson Mount's Pike, aware of his own terrible future, gives the series an unusual undertow of melancholy beneath the adventure.",
    whyWatch: "It is the best Star Trek series in decades precisely because it trusts the original formula — optimism, curiosity, and forty-five-minute moral arguments — executed with modern craft.",
    editorialScore: 8.6,
    verdict: "Episodic television done with total confidence — the franchise's best since the 90s.",
    keywords: ["Strange New Worlds", "best Star Trek series", "Paramount Plus sci-fi", "Captain Pike"],
    palette: ["#38bdf8", "#020d14", "#fbbf24"],
  },
  {
    slug: "yellowjackets",
    image: "/img/titles/yellowjackets.jpg",
    title: "Yellowjackets",
    startYear: 2021,
    status: "ongoing",
    creator: "Ashley Lyle and Bart Nickerson",
    network: "Paramount+",
    seasons: 3,
    certificate: "TV-MA",
    genres: ["thriller", "drama", "crime"],
    cast: ["Melanie Lynskey", "Tawny Cypress", "Christina Ricci", "Juliette Lewis"],
    logline: "A high-school soccer team survives a plane crash in the wilderness; twenty-five years later, what happened out there refuses to stay buried.",
    synopsis: "Yellowjackets runs on dual timelines: the 1996 survivors descending into ritual violence in the wilderness, and their adult selves performing normality under the weight of shared secrets. The mystery-box architecture is grounded by an ensemble — Lynskey, Ricci, Cypress — doing career-best work.",
    whyWatch: "It is genuinely dark in a way prestige television rarely risks anymore, and the dual-timeline structure means the past is never safely past.",
    editorialScore: 8.2,
    verdict: "Survival horror as character study — uneven in its middle stretches, singular at its best.",
    keywords: ["Yellowjackets Paramount Plus", "Yellowjackets explained", "best thriller series", "Showtime series"],
    palette: ["#facc15", "#121003", "#4d7c0f"],
  },
  {
    slug: "special-ops-lioness",
    image: "/img/titles/special-ops-lioness.jpg",
    title: "Special Ops: Lioness",
    startYear: 2023,
    status: "ongoing",
    creator: "Taylor Sheridan",
    network: "Paramount+",
    seasons: 2,
    certificate: "TV-MA",
    genres: ["action", "thriller", "drama"],
    cast: ["Zoe Saldana", "Laysla De Oliveira", "Nicole Kidman", "Morgan Freeman"],
    logline: "A CIA program embeds female operatives inside the social orbit of terrorist financiers — at catastrophic personal cost.",
    synopsis: "Special Ops: Lioness follows the CIA's Lioness program through Joe, its exhausted station chief, and Cruz, a marine recruited for a penetration operation. Taylor Sheridan trades the western's open spaces for the claustrophobia of undercover work, where the mission consumes everyone it touches.",
    whyWatch: "The undercover sequences are engineered with real tension, and the series is honest about what this work costs the people who do it.",
    editorialScore: 7.8,
    verdict: "Glossy, relentless espionage — Sheridan's tension mechanics applied to the CIA machine.",
    keywords: ["Lioness Paramount Plus", "Special Ops Lioness season 2", "Zoe Saldana series", "CIA thriller series"],
    palette: ["#0f766e", "#021210", "#a7f3d0"],
  },
  {
    slug: "severance",
    image: "/img/titles/severance.jpg",
    title: "Severance",
    startYear: 2022,
    status: "ongoing",
    creator: "Dan Erickson",
    network: "Apple TV+",
    seasons: 2,
    certificate: "TV-MA",
    genres: ["sci-fi", "thriller", "drama"],
    cast: ["Adam Scott", "Britt Lower", "John Turturro", "Patricia Arquette"],
    logline: "Office workers surgically split their memories between work and home — until the two halves start asking questions.",
    synopsis: "Severance imagines a procedure that divides consciousness at the office door: the 'innie' exists only at work, the 'outie' never remembers it. What begins as a satire of work-life balance becomes existential horror, corporate conspiracy, and one of the most precisely directed series ever made.",
    whyWatch: "Nothing else on television looks, sounds, or thinks like this. Season two's expansion of the world confirmed it as the defining series of the decade so far.",
    editorialScore: 9.3,
    verdict: "A masterpiece of control — the rare series that is simultaneously a perfect mystery box and a perfect character study.",
    keywords: ["Severance Apple TV", "Severance explained", "Severance season 2", "best Apple TV series"],
    deepDive: [
            {
                  "heading": "The premise that reframes everything",
                  "paragraphs": [
                        "The severance procedure is a high-concept device that most shows would use for a season of mystery-box manipulation and then exhaust. Severance instead treats it as a philosophical instrument. If your work self remembers nothing of home and your home self remembers nothing of work, which one is the person? The show's answer unfolds with unusual patience: both are, and the tragedy is that only one of them is allowed a life. Mark's innie falls in love. His outie is grieving a wife who turns out to be less gone than he believes. The same face carries two entirely separate suffering people, and the series never lets you forget it.",
                        "What elevates the premise above sci-fi puzzle-making is how precisely it maps onto ordinary experience. Anyone who has ever been a slightly different person at the office — quieter, more compliant, strangely erased — recognizes the innie immediately. Lumon is not a fantastical dystopia; it is the modern workplace with the volume raised just enough to see it clearly. The retro-future production design, all analog terminals and corporate liturgy, makes the company feel less like fiction than like memory of every job that ever asked for more than it admitted."
                  ]
            },
            {
                  "heading": "Craft operating at another level",
                  "paragraphs": [
                        "Ben Stiller's direction is the most controlled visual storytelling in contemporary television. Corridors are composed as traps; the green carpet and fluorescent light become a psychological condition rather than a location. The editing withholds ruthlessly — scenes end one beat before comfort, and the season-two finale stretches a single corridor run into one of the most agonizing suspense sequences the medium has produced. Nothing is decorative. The endless office exists to make small human gestures — a handshake, a photograph, a smuggled hug — feel enormous.",
                        "The performances match the formality. Adam Scott plays two men with the same face and makes them legible in the set of his shoulders. Britt Lower's Helly turns rebellion into something physical and involuntary. And Patricia Arquette's Cobel is a study in devotion curdled into something unnameable — the rare antagonist whose pain explains nothing and everything."
                  ]
            },
            {
                  "heading": "Worth knowing before you commit",
                  "paragraphs": [
                        "The pacing is deliberate to the point of confrontation. Severance does not chase you; it waits for you, and viewers accustomed to plot-dense television sometimes bounce off the first two episodes. The correct expectation is not a thriller with answers on a schedule but a slow accumulation of dread that pays out in sudden, devastating clarity. Season one ends on the best cliffhanger of the decade; season two rewards everything it set up.",
                        "It is also genuinely sad in ways that sneak up on you. Beneath the corporate surrealism this is a show about grief — about what people will amputate from themselves to stop hurting, and what it costs. Come for the mystery; stay because Mark and Helly and Irving become people you are not willing to leave inside that building."
                  ]
            }
      ],
    palette: ["#0ea5e9", "#02101a", "#a5f3fc"],
  },
  {
    slug: "ted-lasso",
    image: "/img/titles/ted-lasso.jpg",
    title: "Ted Lasso",
    startYear: 2020,
    status: "ongoing",
    creator: "Jason Sudeikis, Bill Lawrence, Brendan Hunt, and Joe Kelly",
    network: "Apple TV+",
    seasons: 3,
    certificate: "TV-MA",
    genres: ["comedy", "drama"],
    cast: ["Jason Sudeikis", "Hannah Waddingham", "Brett Goldstein", "Juno Temple"],
    logline: "An American football coach hired to manage an English soccer club wins everyone over through radical, stubborn kindness.",
    synopsis: "Ted Lasso built a cultural phenomenon on an anti-cynicism premise: a decent man in a cynical industry. Beneath the warmth, the series smuggled in serious material — panic attacks, divorce, abuse, betrayal — and trusted kindness as a dramatic engine rather than a punchline. A fourth season is in production.",
    whyWatch: "At its best it is genuinely moving rather than merely pleasant, and the ensemble chemistry is among the strongest in modern comedy.",
    editorialScore: 8.4,
    verdict: "The kindness comedy that earned its phenomenon status — uneven in its third season, essential at its peak.",
    keywords: ["Ted Lasso Apple TV", "Ted Lasso season 4", "best comedy series", "feel good series"],
    palette: ["#2563eb", "#050b14", "#fca5a5"],
  },
  {
    slug: "slow-horses",
    image: "/img/titles/slow-horses.jpg",
    title: "Slow Horses",
    startYear: 2022,
    status: "ongoing",
    creator: "Will Smith",
    network: "Apple TV+",
    seasons: 5,
    certificate: "TV-MA",
    genres: ["thriller", "drama", "comedy"],
    cast: ["Gary Oldman", "Jack Lowden", "Kristin Scott Thomas", "Jonathan Pryce"],
    logline: "MI5's rejects — disgraced, demoted, hopeless — keep ending up in the middle of real operations, led by the worst boss in intelligence.",
    synopsis: "Slow Horses adapts Mick Herron's Slough House novels with unusual fidelity to their tone: espionage as workplace comedy inside genuine, lethal spy plotting. Gary Oldman's Jackson Lamb — flatulent, cruel, brilliant — is one of the great television characters of the decade.",
    whyWatch: "It is the smartest spy series on television: the plotting is airtight, the jokes are vicious, and the seasons are short enough to stay perfect.",
    editorialScore: 9.0,
    verdict: "Spycraft as the highest form of workplace comedy — consistently excellent across every season.",
    keywords: ["Slow Horses Apple TV", "Slow Horses season 5", "Gary Oldman series", "best spy series"],
    palette: ["#57534e", "#0f0e0c", "#fcd34d"],
  },
  {
    slug: "silo",
    image: "/img/titles/silo.jpg",
    title: "Silo",
    startYear: 2023,
    status: "ongoing",
    creator: "Graham Yost",
    network: "Apple TV+",
    seasons: 2,
    certificate: "TV-MA",
    genres: ["sci-fi", "thriller", "drama"],
    cast: ["Rebecca Ferguson", "Tim Robbins", "Common", "Harriet Walter"],
    logline: "Ten thousand people live in an underground silo, forbidden to ask why — and anyone who asks to go outside gets their wish.",
    synopsis: "Silo adapts Hugh Howey's Wool into a slow-burn mystery about engineered ignorance. Rebecca Ferguson's engineer-turned-sheriff Juliette pulls at the silo's rules one thread at a time, and each answer recontextualizes everything above and below.",
    whyWatch: "It trusts its audience with patience — the mystery unfolds at walking pace and rewards attention with one of television's great production designs.",
    editorialScore: 8.3,
    verdict: "Dystopian worldbuilding of the highest order — deliberate, atmospheric, and steadily escalating.",
    keywords: ["Silo Apple TV", "Silo season 2", "Hugh Howey adaptation", "best sci-fi mystery series"],
    palette: ["#78716c", "#0c0a09", "#67e8f9"],
  },
  {
    slug: "for-all-mankind",
    image: "/img/titles/for-all-mankind.jpg",
    title: "For All Mankind",
    startYear: 2019,
    status: "ongoing",
    creator: "Ronald D. Moore, Ben Nedivi, and Matt Wolpert",
    network: "Apple TV+",
    seasons: 4,
    certificate: "TV-MA",
    genres: ["sci-fi", "drama", "adventure"],
    cast: ["Joel Kinnaman", "Wrenn Schmidt", "Krys Marshall", "Edi Gathegi"],
    logline: "The Soviets land on the moon first — and the space race never ends.",
    synopsis: "For All Mankind builds alternate history one decade per season, jumping forward as the space program transforms technology, politics, and society. What begins as NASA counterfactual becomes the most quietly ambitious science-fiction series in production: a generation-spanning epic about what humanity chooses to reach for.",
    whyWatch: "The time-jump structure means the show constantly reinvents itself while paying off decades of character investment — a trick no other series is attempting.",
    editorialScore: 8.7,
    verdict: "One of the best dramas of the decade hiding in plain sight — patient, rigorous, and genuinely moving.",
    keywords: ["For All Mankind Apple TV", "alternate history series", "best space series", "For All Mankind season 5"],
    palette: ["#dc2626", "#0f0404", "#93c5fd"],
  },
  {
    slug: "shrinking",
    image: "/img/titles/shrinking.jpg",
    title: "Shrinking",
    startYear: 2023,
    status: "ongoing",
    creator: "Bill Lawrence, Jason Segel, and Brett Goldstein",
    network: "Apple TV+",
    seasons: 2,
    certificate: "TV-MA",
    genres: ["comedy", "drama"],
    cast: ["Jason Segel", "Harrison Ford", "Jessica Williams", "Christa Miller"],
    logline: "A grieving therapist starts telling his patients exactly what he thinks — upending his life, his practice, and everyone around him.",
    synopsis: "Shrinking pairs Jason Segel's broken, boundary-shattering Jimmy with Harrison Ford's magnificent late-career comic performance as a senior therapist facing Parkinson's. The series processes grief with honesty unusual for comedy: funny in the moment, devastating in aggregate.",
    whyWatch: "Ford alone justifies the subscription, but the ensemble built around him turns a sitcom premise into something genuinely affecting.",
    editorialScore: 8.2,
    verdict: "Warm without being soft — a grief comedy that earns every feeling it asks for.",
    keywords: ["Shrinking Apple TV", "Harrison Ford series", "best comedy series", "Shrinking season 3"],
    palette: ["#16a34a", "#04120a", "#fbbf24"],
  },
  {
    slug: "andor",
    image: "/img/titles/andor.jpg",
    title: "Andor",
    startYear: 2022,
    endYear: 2025,
    status: "ended",
    creator: "Tony Gilroy",
    network: "Disney+",
    seasons: 2,
    certificate: "TV-14",
    genres: ["sci-fi", "drama", "thriller"],
    cast: ["Diego Luna", "Genevieve O'Reilly", "Stellan Skarsgard", "Denise Gough"],
    logline: "How a thief became the rebel who died for the Death Star plans — the making of a revolutionary, step by step.",
    synopsis: "Andor is Star Wars stripped of myth and rebuilt as political drama: prisons, bureaucracies, radicalization, and the arithmetic of resistance. Tony Gilroy structured two seasons as a complete arc into Rogue One, with writing — prison breaks, funerals, manifestos — that stands with the best television of its era regardless of franchise.",
    whyWatch: "It is simply one of the best dramas of the decade, full stop. No franchise knowledge is required; the machinery of oppression and rebellion is universal.",
    editorialScore: 9.4,
    verdict: "The best Star Wars storytelling since 1980 and one of the finest political dramas television has produced.",
    keywords: ["Andor Disney Plus", "Andor season 2", "best Star Wars series", "best sci-fi drama"],
    deepDive: [
            {
                  "heading": "Star Wars with the myth removed",
                  "paragraphs": [
                        "Tony Gilroy's first decision was the radical one: no Jedi, no destiny, no chosen bloodline. Andor is about the machinery of fascism and the arithmetic of resisting it — who pays, what it costs, and how ordinary people become capable of extraordinary violence in both directions. Cassian Andor begins the series as a thief who kills two men in an alley and ends it as something the rebellion cannot afford to lose. The transformation is not epiphany; it is erosion, pressure, and eventually choice. That is a harder thing to write than a lightsaber duel, and the show never flinches from it.",
                        "The prison arc of season one — Narkina 5, with its sterile floors electrocuting the barefoot — is already canonical television: a perfect machine-metaphor for exploitation, resolved in a break sequence built on nothing but architecture, timing, and one man's speech. Andy Serkis's Kino Loy delivering 'never more than twelve' and then the truth about his own future is as good as the medium gets."
                  ]
            },
            {
                  "heading": "The writing is the special effect",
                  "paragraphs": [
                        "What separates Andor from every other franchise extension is that its memorable moments are speeches, decisions, and silences rather than action beats. Luthen Rael's monologue about damning himself with the condemned — using the tools of the enemy to fight the enemy — is the moral center of the entire series, and it is just a man in a shop talking. Maarva's funeral hologram turns a small town's grief into insurrection with words alone. Even the ISB scenes — bureaucrats in white rooms competing over jurisdiction — are written like chess, because the show understands that empires are run by middle managers before they are run by villains.",
                        "The two-season structure means all of it lands. Season two accelerates through four years in three-episode movements, each one a compressed film, until the timeline touches Rogue One and Cassian's ending retroactively becomes the most earned sacrifice in the franchise."
                  ]
            },
            {
                  "heading": "Entry guidance",
                  "paragraphs": [
                        "The opening three episodes move at a walking pace, and viewers who need immediate momentum should know the show's compression works in triptychs — every third episode detonates what the previous two assembled. Push through the first movement and the series does not let go again. No franchise knowledge is required beyond the broadest strokes; arguably it plays better without it, because the pleasure here is watching politics and character rather than hunting connections.",
                        "One honest caveat: this is not warmth. Rogue One's ending is known, and Andor uses that knowledge the way tragedy uses fate. The hope in this show is real but it is expensive, and nobody you love gets it for free."
                  ]
            }
      ],
    palette: ["#b91c1c", "#120303", "#94a3b8"],
  },
  {
    slug: "the-mandalorian",
    image: "/img/titles/the-mandalorian.jpg",
    title: "The Mandalorian",
    startYear: 2019,
    status: "ongoing",
    creator: "Jon Favreau",
    network: "Disney+",
    seasons: 3,
    certificate: "TV-14",
    genres: ["sci-fi", "adventure", "action"],
    cast: ["Pedro Pascal", "Katee Sackhoff", "Carl Weathers", "Giancarlo Esposito"],
    logline: "A lone bounty hunter's acquisition turns out to be a child — and protecting it rewrites everything he believes.",
    synopsis: "The Mandalorian launched Disney+ by returning Star Wars to its western and samurai roots: episodic frontier adventures built around the unconditional bond between Din Djarin and Grogu. The series' craft — practical effects, volume-stage spectacle, chapter-of-the-week discipline — made it the franchise's anchor on television.",
    whyWatch: "It is the most purely pleasurable Star Wars of the modern era: simple stakes, immaculate execution, and a central relationship that never stops working.",
    editorialScore: 8.5,
    verdict: "Space-western craft at franchise scale — the series that made Disney+ matter.",
    keywords: ["The Mandalorian Disney Plus", "Mandalorian and Grogu", "best Star Wars series", "Pedro Pascal series"],
    palette: ["#a16207", "#110c02", "#67e8f9"],
  },
  {
    slug: "the-bear",
    image: "/img/titles/the-bear.jpg",
    title: "The Bear",
    startYear: 2022,
    status: "ongoing",
    creator: "Christopher Storer",
    network: "FX on Disney+",
    seasons: 4,
    certificate: "TV-MA",
    genres: ["drama", "comedy"],
    cast: ["Jeremy Allen White", "Ayo Edebiri", "Ebon Moss-Bachrach", "Lionel Boyce"],
    logline: "A fine-dining chef inherits his brother's chaotic Chicago sandwich shop and tries to turn it into something excellent before it destroys everyone inside.",
    synopsis: "The Bear renders kitchen work as sustained panic attack: debt, grief, addiction, and the pursuit of excellence colliding in real time. Its evolution from sandwich shop to fine dining tracked its characters' growth without ever releasing the pressure valve — some of the most intense half-hours television has produced.",
    whyWatch: "The performances are extraordinary, the editing is a contact sport, and the series understands work, family, and trauma as one continuous system.",
    editorialScore: 8.8,
    verdict: "A pressure-cooker masterpiece — the most awarded series in the Disney bundle by a distance.",
    keywords: ["The Bear FX", "The Bear season 4", "best drama series", "Jeremy Allen White"],
    deepDive: [
            {
                  "heading": "Television as a panic attack, by design",
                  "paragraphs": [
                        "The Bear's formal invention is intensity as texture. The editing cuts inside the rhythm of a working kitchen — tickets spitting, pans firing, voices overlapping — until the viewer's nervous system syncs with the brigade's. The famous single-take episode of season one is not a stunt; it is the thesis. This is what the work feels like from inside: no pauses, no forgiveness, beauty and terror in the same motion. Christopher Storer comes from this world, and it shows in every detail — the taped shoes, the burned towels, the liturgy of 'corner' and 'behind' that the show teaches you without ever explaining.",
                        "But the kitchen is the delivery system, not the subject. The Bear is about grief metabolized through work: Carmy is a chef who learned excellence in abusive kitchens and cannot separate the craft from the damage. Every episode that slows down — and the show earns its quiet ones — reveals the question underneath the chaos: is the restaurant saving these people or finishing what their families started?"
                  ]
            },
            {
                  "heading": "An ensemble without a weak link",
                  "paragraphs": [
                        "Jeremy Allen White does the most exposed leading work on television — Carmy's panic lives visibly under his skin in every frame — but the series' depth is the ensemble. Ayo Edebiri's Sydney is the show's conscience and its future, watching her mentor replicate the exact toxicity he escaped. Ebon Moss-Bachrach's Richie arc, from human obstruction to a man who finds dignity in service, is the most satisfying character transformation in recent comedy-drama. Even the recurring players — Matty Matheson's Fak, Oliver Platt's unhurried menace as Cicero — are written with the density of leads.",
                        "The Christmas flashback episode ('Fishes') is the proof of concept: a single dinner table with a dozen characters, each carrying a decade of history, detonating in slow motion. It is as finely engineered as anything television has produced this decade."
                  ]
            },
            {
                  "heading": "Know what you're signing up for",
                  "paragraphs": [
                        "This is comedy only by awards-category technicality. The stress is real, sustained, and sometimes unbearable — viewers who watch television to decompress should approach in small doses. The middle seasons also divide audiences: the fork-in-the-road episodes that leave the restaurant for character studies are either the show's greatest strength or self-indulgence, depending on your patience for atmosphere over momentum.",
                        "What is not in dispute is the ceiling. When The Bear is at its best — the review episode, the finale services, the quiet scenes of people trying to love each other in a language of food — there is nothing else like it. Yes, chef."
                  ]
            }
      ],
    palette: ["#0ea5e9", "#03101a", "#fca5a5"],
  },
  {
    slug: "shogun",
    image: "/img/titles/shogun.jpg",
    title: "Shogun",
    startYear: 2024,
    status: "limited",
    creator: "Rachel Kondo and Justin Marks",
    network: "FX on Disney+",
    seasons: 1,
    certificate: "TV-MA",
    genres: ["drama", "action"],
    cast: ["Hiroyuki Sanada", "Cosmo Jarvis", "Anna Sawai", "Tadanobu Asano"],
    logline: "An English pilot shipwrecked in feudal Japan becomes a pawn in Lord Toranaga's existential game for survival and power.",
    synopsis: "Shogun adapts James Clavell's novel with Japanese perspectives at the center rather than the margins — a landmark of translation, in every sense. Hiroyuki Sanada's Toranaga anchors a production of extraordinary patience and scale, where every alliance is temporary and every conversation is a battlefield.",
    whyWatch: "It swept the awards season because it is close to perfect: the rare prestige epic where the politics are as gripping as the violence.",
    editorialScore: 9.1,
    verdict: "A landmark adaptation — arguably the best limited-series-scale production of the decade.",
    keywords: ["Shogun FX", "Shogun Disney Plus", "best limited series", "Hiroyuki Sanada"],
    deepDive: [
            {
                  "heading": "The rare adaptation that improves the premise",
                  "paragraphs": [
                        "James Clavell's novel is told through English eyes; the series makes the decisive correction of decentering them. Shogun is a Japanese story in which the shipwrecked John Blackthorne is the audience's confusion made flesh — useful, limited, rarely the most important person in the room. The production committed to that inversion structurally: the majority of the series is in Japanese with subtitles, the political machinery belongs entirely to Toranaga and his rivals, and the translation scenes themselves become drama, meaning negotiated and sometimes betrayed in the space between languages.",
                        "Hiroyuki Sanada's Toranaga is a career-crowning performance — a man playing weak while being lethal, whose silences carry more information than most actors' monologues. Anna Sawai's Mariko matches it: loyalty, faith, and forbidden feeling compressed into stillness until the stillness itself becomes the show's most devastating register. When her story crests, it produces the best single episode of television of its year."
                  ]
            },
            {
                  "heading": "Patience as spectacle",
                  "paragraphs": [
                        "The craft is total. Cosimo Jarvis's production design builds Osaka Castle and Ajiro's harbor at tangible scale; the costumes carry actual social information; even the weather is written. But the series' real luxury is time. Shogun trusts conversations — ten-minute scenes of two people measuring each other across a tea ceremony — because it understands that in a world where a wrong word means death, dialogue is action. The violence, when it comes, is abrupt and terrible and over in seconds, exactly as it should be.",
                        "It swept the awards season because there was no serious competition: this is the closest television has come to the texture of the great historical epics without sacrificing serialization's depth. Calling it a masterpiece is not inflation; it is measurement."
                  ]
            },
            {
                  "heading": "How to watch it",
                  "paragraphs": [
                        "Watch in the original language track with subtitles — the dub undermines the entire architecture of translation-as-drama. Give it two episodes: the first is necessarily heavy with orientation, and by the second the trap of the premise closes and the series never releases pressure again. The violence is brief but brutal, including ritual death treated with appropriate gravity.",
                        "One season, complete, perfect — though a continuation has been announced. Watch it before the discourse about season two begins; this is the rare show whose first movement deserves to be experienced as the sealed object it was made to be."
                  ]
            }
      ],
    palette: ["#b91c1c", "#100303", "#d6d3d1"],
  },
  {
    slug: "loki",
    image: "/img/titles/loki.jpg",
    title: "Loki",
    startYear: 2021,
    endYear: 2023,
    status: "ended",
    creator: "Michael Waldron",
    network: "Disney+",
    seasons: 2,
    certificate: "TV-14",
    genres: ["sci-fi", "fantasy", "adventure"],
    cast: ["Tom Hiddleston", "Owen Wilson", "Sophia Di Martino", "Jonathan Majors"],
    logline: "The god of mischief, arrested by the bureaucracy that polices time itself, confronts every version of who he might have been.",
    synopsis: "Loki follows the 2012 variant escaped from Avengers: Endgame through the Time Variance Authority's retro-future offices and out to the end of time itself. Beneath the multiverse machinery it is a two-season character study — a narcissist learning to love, and eventually choosing what a god is for.",
    whyWatch: "The craft is sumptuous, the Hiddleston-Wilson partnership is perfect, and the finale delivers the most satisfying arc conclusion in the MCU's television era.",
    editorialScore: 8.4,
    verdict: "The MCU's best Disney+ series — time-travel theology with a genuinely earned ending.",
    keywords: ["Loki Disney Plus", "Loki season 2 ending", "best Marvel series", "TVA explained"],
    palette: ["#16a34a", "#03120a", "#fcd34d"],
  },
  {
    slug: "special-ops",
    image: "/img/titles/special-ops.jpg",
    title: "Special Ops",
    startYear: 2020,
    status: "ongoing",
    creator: "Neeraj Pandey",
    network: "JioHotstar",
    seasons: 2,
    certificate: "UA",
    genres: ["thriller", "action", "crime"],
    cast: ["Kay Kay Menon", "Karan Tacker", "Saiyami Kher", "Vinay Pathak"],
    logline: "A R&AW officer spends nineteen years hunting a mastermind the rest of the intelligence world believes is a myth.",
    synopsis: "Special Ops built the template for Indian espionage television: Himmat Singh's obsessive manhunt unfolding across decades, continents, and a network of expendable assets. Neeraj Pandey treats spycraft as patience and paperwork punctuated by sudden violence, with Kay Kay Menon delivering one of Indian streaming's defining performances.",
    whyWatch: "It is the gold standard of Indian thriller series — procedural rigor, international scale, and a lead performance of total conviction.",
    editorialScore: 8.4,
    verdict: "The series that proved Indian streaming television could match international espionage drama on craft.",
    keywords: ["Special Ops Hotstar", "Kay Kay Menon series", "best Indian web series", "Indian spy thriller"],
    palette: ["#16a34a", "#02120a", "#fdba74"],
  },
  {
    slug: "aarya",
    image: "/img/titles/aarya.jpg",
    title: "Aarya",
    startYear: 2020,
    endYear: 2024,
    status: "ended",
    creator: "Ram Madhvani and Sandeep Modi",
    network: "JioHotstar",
    seasons: 3,
    certificate: "A",
    genres: ["crime", "drama", "thriller"],
    cast: ["Sushmita Sen", "Chandrachur Singh", "Sikandar Kher", "Namit Das"],
    logline: "When her husband is assassinated, a sheltered mother inherits his criminal empire — and discovers what she is capable of becoming.",
    synopsis: "Aarya adapts the Dutch series Penoza into a Rajasthani crime saga powered entirely by Sushmita Sen's transformation across three seasons — from protected wife to reluctant don to something harder. The family drama and the cartel machinery are inseparable: every business decision is a betrayal of someone at the dinner table.",
    whyWatch: "Sen's performance is among the finest in Indian streaming, and the series takes its heroine's darkening seriously rather than stylizing it.",
    editorialScore: 7.9,
    verdict: "The defining Hotstar original — a crime-family drama carried by a towering central performance.",
    keywords: ["Aarya Hotstar", "Sushmita Sen series", "best Indian web series", "Indian crime drama"],
    palette: ["#b91c1c", "#130303", "#fca5a5"],
  },
  {
    slug: "criminal-justice",
    image: "/img/titles/criminal-justice.jpg",
    title: "Criminal Justice",
    startYear: 2019,
    status: "ongoing",
    creator: "Shridhar Raghavan",
    network: "JioHotstar",
    seasons: 4,
    certificate: "UA",
    genres: ["crime", "drama", "thriller"],
    cast: ["Pankaj Tripathi", "Vikrant Massey", "Jackie Shroff", "Mohammed Zeeshan Ayyub"],
    logline: "An everyman lawyer with a chronic skin condition and infinite patience defends clients the system has already convicted.",
    synopsis: "Criminal Justice adapts the BBC format into Indian courtrooms, with each season a self-contained case prosecuted against a defendant the evidence condemns. Pankaj Tripathi's Madhav Mishra — humble, persistent, underestimated — became Indian streaming's most beloved lawyer precisely because the series honors procedure over pyrotechnics.",
    whyWatch: "It is the rare legal drama that respects how cases are actually won: drudgery, detail, and the slow erosion of certainty.",
    editorialScore: 8.1,
    verdict: "The most beloved Indian legal drama — procedurally honest and anchored by a legendary everyman.",
    keywords: ["Criminal Justice Hotstar", "Pankaj Tripathi series", "Madhav Mishra", "best Indian legal drama"],
    palette: ["#57534e", "#0e0d0b", "#fbbf24"],
  },
];





export function getSeries(slug: string) {
  return series.find((item) => item.slug === slug);
}
