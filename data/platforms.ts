export interface PlatformPick {
  title: string;
  year: number;
  genres: string[];
  note: string;
  entitySlug?: string;
  entityType?: "series" | "movie";
  trending?: boolean;
}

export interface PlatformGenreSection {
  genre: string;
  picks: PlatformPick[];
}

export interface StreamingPlatform {
  slug: string;
  name: string;
  tagline: string;
  intro: string;
  palette: [string, string, string];
  audience: "us-global" | "india";
  heroPicks: PlatformPick[];
  genreSections: PlatformGenreSection[];
}

export const platforms: StreamingPlatform[] = [
  {
    slug: "netflix",
    name: "Netflix",
    tagline: "The volume king — prestige dramas, global hits, and streaming's biggest factory.",
    intro:
      "Netflix remains the default subscription for most households: the deepest bench of original series, a rotating film library, and a global pipeline that turns Korean thrillers, German sci-fi, and British crime into worldwide hits within days. The 2026 most-watched data confirms the strategy — franchise returns like Stranger Things sit alongside animated breakouts like KPop Demon Hunters at the top of the charts. This hub tracks what is actually worth your time, genre by genre.",
    palette: ["#b91c1c", "#0a0a0a", "#fca5a5"],
    audience: "us-global",
    heroPicks: [
      { title: "Stranger Things", year: 2016, genres: ["sci-fi", "horror", "drama"], note: "The defining Netflix original — monster horror and 80s nostalgia with an ensemble that grew up on screen.", entitySlug: "stranger-things", entityType: "series", trending: true },
      { title: "Wednesday", year: 2022, genres: ["comedy", "fantasy", "mystery"], note: "Tim Burton's Addams spinoff became Netflix's biggest English-language hit — deadpan comedy with gothic craft.", trending: true, entitySlug: "wednesday", entityType: "series" },
      { title: "KPop Demon Hunters", year: 2025, genres: ["animation", "fantasy", "music"], note: "2026's most-watched Netflix film — a Korean animated musical that outperformed every live-action original.", trending: true, entitySlug: "kpop-demon-hunters", entityType: "movie" },
      { title: "Squid Game", year: 2021, genres: ["thriller", "drama", "action"], note: "The Korean phenomenon that proved non-English content could dominate globally — brutal and impossible to pause.", entitySlug: "squid-game", entityType: "series" },
      { title: "Dark", year: 2017, genres: ["sci-fi", "mystery", "drama"], note: "German time-travel labyrinth — the most meticulously plotted sci-fi series Netflix has produced.", entitySlug: "dark", entityType: "series" },
      { title: "The Crown", year: 2016, genres: ["drama", "history"], note: "Prestige television at its most polished — six decades of monarchy as intimate psychological drama.", entitySlug: "the-crown", entityType: "series" },
    ],
    genreSections: [
      {
        genre: "crime",
        picks: [
          { title: "Ozark", year: 2017, genres: ["crime", "drama", "thriller"], note: "A financial advisor laundering cartel money — tension engineering in Breaking Bad's lineage.", entitySlug: "ozark", entityType: "series" },
          { title: "Mindhunter", year: 2017, genres: ["crime", "thriller", "drama"], note: "David Fincher's FBI profiler procedural — cold, precise, genuinely disturbing.", entitySlug: "mindhunter", entityType: "series" },
          { title: "Narcos", year: 2015, genres: ["crime", "drama", "history"], note: "The Pablo Escobar saga that launched Netflix's international crime empire.", entitySlug: "narcos", entityType: "series" },
          { title: "The Night Agent", year: 2023, genres: ["crime", "action", "thriller"], note: "Competence-porn spy thriller that became a surprise chart-topper.", trending: true , entitySlug: "the-night-agent", entityType: "series" },
        ],
      },
      {
        genre: "drama",
        picks: [
          { title: "Breaking Bad", year: 2008, genres: ["crime", "drama", "thriller"], note: "Streaming on Netflix in most regions — the essential television drama.", entitySlug: "breaking-bad", entityType: "series" },
          { title: "The Queen's Gambit", year: 2020, genres: ["drama"], note: "Chess as cinematic spectacle — a perfectly constructed seven-episode arc.", entitySlug: "the-queens-gambit", entityType: "series" },
          { title: "Bridgerton", year: 2020, genres: ["drama", "romance"], note: "Shondaland's Regency romance machine — Season 4 among 2026's most-watched returns.", trending: true , entitySlug: "bridgerton", entityType: "series" },
          { title: "Baby Reindeer", year: 2024, genres: ["drama", "thriller"], note: "Richard Gadd's autobiographical stalking drama — uncomfortable and impossible to abandon." , entitySlug: "baby-reindeer", entityType: "series" },
        ],
      },
      {
        genre: "comedy",
        picks: [
          { title: "The Office (US)", year: 2005, genres: ["comedy"], note: "The comfort-watch champion — mockumentary warmth that survives infinite rewatches.", entitySlug: "the-office-us", entityType: "series" },
          { title: "Sex Education", entitySlug: "sex-education", entityType: "series", year: 2019, genres: ["comedy", "drama"], note: "British teen comedy with unusual emotional intelligence — frank, funny, genuinely kind." },
          { title: "The Good Place", year: 2016, genres: ["comedy", "fantasy"], note: "Philosophy disguised as sitcom — gets smarter and more moving each season." , entitySlug: "the-good-place", entityType: "series" },
          { title: "Never Have I Ever", entitySlug: "never-have-i-ever", entityType: "series", year: 2020, genres: ["comedy", "drama"], note: "Mindy Kaling's coming-of-age comedy — sharp writing, breakthrough lead." },
        ],
      },
      {
        genre: "sci-fi",
        picks: [
          { title: "3 Body Problem", year: 2024, genres: ["sci-fi", "mystery", "thriller"], note: "Liu Cixin's hard-sci-fi epic adapted with real ambition — strange and escalating." , entitySlug: "3-body-problem", entityType: "series" },
          { title: "Black Mirror", year: 2011, genres: ["sci-fi", "thriller"], note: "Technology anxiety as anthology — the highs are all-timers.", entitySlug: "black-mirror", entityType: "series" },
          { title: "The Witcher", year: 2019, genres: ["sci-fi", "fantasy", "action"], note: "Monster-of-the-week fantasy now in its post-Cavill era.", entitySlug: "the-witcher", entityType: "series" },
          { title: "Ripley", year: 2024, genres: ["crime", "thriller"], note: "Andrew Scott in monochrome Highsmith — the year's most visually precise limited series." , entitySlug: "ripley", entityType: "series" },
        ],
      },
      {
        genre: "documentary",
        picks: [
          { title: "Formula 1: Drive to Survive", entitySlug: "formula-1-drive-to-survive", entityType: "series", year: 2019, genres: ["documentary", "sport"], note: "The series that turned F1 into a mainstream American obsession." },
          { title: "The Tinder Swindler", entitySlug: "the-tinder-swindler", entityType: "movie", year: 2022, genres: ["documentary", "crime"], note: "True-crime con-artist documentary that dominated conversation for weeks." },
          { title: "Our Planet", entitySlug: "our-planet", entityType: "series", year: 2019, genres: ["documentary", "nature"], note: "Attenborough nature filmmaking at cinema scale — the visual benchmark." },
          { title: "Beckham", entitySlug: "beckham", entityType: "series", year: 2023, genres: ["documentary", "sport"], note: "Surprisingly candid portrait of fame, marriage, and football." },
        ],
      },
    ],
  },
  {
    slug: "prime-video",
    name: "Prime Video",
    tagline: "The quiet giant — prestige genre television hiding inside your shipping membership.",
    intro:
      "Prime Video quietly assembled streaming's strongest genre bench: superheroes deconstructed in The Boys, epic fantasy in The Rings of Power, sci-fi inheritance in Blade Runner 2099, and action credibility in Reacher. Because it rides on the Prime membership, its originals rarely get Netflix-level hype — yet several of the best series of the decade live here. This hub separates the genuine essentials from the enormous catalog noise.",
    palette: ["#0891b2", "#0a0a0a", "#67e8f9"],
    audience: "us-global",
    heroPicks: [
      { title: "The Boys", year: 2019, genres: ["action", "comedy", "sci-fi"], note: "Superhero deconstruction at its most savage — the genre's sharpest satire in its final-season era.", trending: true, entitySlug: "the-boys", entityType: "series" },
      { title: "The Rings of Power", year: 2022, genres: ["fantasy", "adventure", "drama"], note: "The most expensive series ever made — Second Age Tolkien at genuine cinema scale.", trending: true, entitySlug: "the-rings-of-power", entityType: "series" },
      { title: "Reacher", year: 2022, genres: ["action", "crime", "thriller"], note: "Alan Ritchson IS Lee Child's giant drifter — bone-simple, bone-crunching comfort action.", trending: true, entitySlug: "reacher", entityType: "series" },
      { title: "Fallout", year: 2024, genres: ["sci-fi", "action", "drama"], note: "The video-game adaptation that broke the curse — retro-future wasteland with wit and heart.", entitySlug: "fallout", entityType: "series" },
      { title: "Blade Runner 2099", year: 2026, genres: ["sci-fi", "thriller", "mystery"], note: "The franchise's first series continues the Villeneuve lineage — the year's biggest sci-fi TV event.", trending: true, entitySlug: "blade-runner-2099", entityType: "series" },
      { title: "Invincible", year: 2021, genres: ["animation", "action", "sci-fi"], note: "Kirkman's superhero epic — animated brutality with real consequences. Season 5 lands early 2027.", entitySlug: "invincible", entityType: "series" },
    ],
    genreSections: [
      {
        genre: "action",
        picks: [
          { title: "Jack Ryan", year: 2018, genres: ["action", "thriller"], note: "John Krasinski's analyst-turned-operative — four seasons of dependable geopolitical action." , entitySlug: "jack-ryan", entityType: "series" },
          { title: "The Terminal List", entitySlug: "the-terminal-list", entityType: "series", year: 2022, genres: ["action", "thriller"], note: "Chris Pratt's revenge procedural — grim, methodical, hard-edged." },
          { title: "Mortal Kombat II", entitySlug: "mortal-kombat-2", entityType: "movie", year: 2026, genres: ["action", "fantasy"], note: "The tournament sequel hits streaming December 28 — Karl Urban's Johnny Cage joins.", trending: true },
          { title: "The Accountant 2", entitySlug: "the-accountant-2", entityType: "movie", year: 2026, genres: ["action", "thriller"], note: "Ben Affleck returns — the sleeper-hit sequel as a streaming exclusive." },
        ],
      },
      {
        genre: "drama",
        picks: [
          { title: "The Marvelous Mrs. Maisel", entitySlug: "the-marvelous-mrs-maisel", entityType: "series", year: 2017, genres: ["drama", "comedy"], note: "Amy Sherman-Palladino's rapid-fire period comedy — the most decorated Prime original." },
          { title: "The Underground Railroad", entitySlug: "the-underground-railroad", entityType: "series", year: 2021, genres: ["drama", "history"], note: "Barry Jenkins adapting Colson Whitehead — devastating, essential television." },
          { title: "The Pitt", year: 2025, genres: ["drama"], note: "Real-time ER drama that revived the procedural for streaming — a breakout hit.", entitySlug: "the-pitt", entityType: "series" },
          { title: "The Expanse", year: 2015, genres: ["drama", "sci-fi"], note: "Rescued by Amazon after cancellation — the hardest sci-fi televised, complete.", entitySlug: "the-expanse", entityType: "series" },
        ],
      },
      {
        genre: "fantasy",
        picks: [
          { title: "The Wheel of Time", entitySlug: "the-wheel-of-time", entityType: "series", year: 2021, genres: ["fantasy", "adventure"], note: "Robert Jordan's sprawling epic — rewards investment across seasons." },
          { title: "Good Omens", entitySlug: "good-omens", entityType: "series", year: 2019, genres: ["fantasy", "comedy"], note: "Gaiman and Pratchett's angel-demon odd couple — whimsical and endlessly quotable." },
          { title: "The Legend of Vox Machina", entitySlug: "the-legend-of-vox-machina", entityType: "series", year: 2022, genres: ["fantasy", "animation"], note: "Critical Role's animated campaign — crude, heartfelt, genuinely epic." },
          { title: "Carnival Row", entitySlug: "carnival-row", entityType: "series", year: 2019, genres: ["fantasy", "mystery"], note: "Victorian faerie-noir — uneven but atmospheric worldbuilding." },
        ],
      },
      {
        genre: "thriller",
        picks: [
          { title: "Homecoming", entitySlug: "homecoming", entityType: "series", year: 2018, genres: ["thriller", "drama", "mystery"], note: "Sam Esmail's paranoid puzzle — season one is controlled dread perfected." },
          { title: "Bosch", year: 2014, genres: ["thriller", "crime"], note: "The longest-running, most consistent crime drama in streaming." , entitySlug: "bosch", entityType: "series" },
          { title: "Cross", entitySlug: "cross", entityType: "series", year: 2024, genres: ["thriller", "crime"], note: "Aldis Hodge as Alex Cross — Patterson's detective finally done right." },
          { title: "The Night Manager", year: 2016, genres: ["thriller", "crime"], note: "Le Carré with Hiddleston and Laurie — prestige espionage that holds up.", entitySlug: "the-night-manager", entityType: "series" },
        ],
      },
    ],
  },
  {
    slug: "disney-plus",
    name: "Disney+",
    tagline: "The franchise vault — Marvel, Star Wars, Pixar, and a century of animation.",
    intro:
      "Disney+ is built on the deepest franchise library in entertainment: the Marvel Cinematic Universe, the Star Wars galaxy, Pixar's catalogue, and the century of animation that started it all. With Hulu content folded in for US subscribers, the service also carries prestige adult drama like The Bear and Shogun. For families it is the default subscription; for franchise fans it is the only place the full story lives. This hub curates what matters across every corner of the vault.",
    palette: ["#1d4ed8", "#0a0a0a", "#93c5fd"],
    audience: "us-global",
    heroPicks: [
      { title: "Avengers: Doomsday", year: 2026, genres: ["action", "sci-fi", "adventure"], note: "The MCU's biggest swing — God Emperor Doom, Battleworld, and the direct road to Secret Wars.", entitySlug: "avengers-doomsday", entityType: "movie", trending: true },
      { title: "Andor", year: 2022, genres: ["sci-fi", "drama", "thriller"], note: "Tony Gilroy's rebellion origin story — the best Star Wars storytelling since the original trilogy.", entitySlug: "andor", entityType: "series" },
      { title: "The Mandalorian", year: 2019, genres: ["sci-fi", "adventure", "western"], note: "The series that launched the service — space-western episodic craft with Grogu chaos.", entitySlug: "the-mandalorian", entityType: "series" },
      { title: "The Bear", year: 2022, genres: ["drama", "comedy"], note: "FX's kitchen pressure-cooker — the most awarded drama in the Disney bundle.", entitySlug: "the-bear", entityType: "series" },
      { title: "Shogun", year: 2024, genres: ["drama", "history"], note: "FX's feudal-Japan epic — a landmark adaptation that swept the awards season.", entitySlug: "shogun", entityType: "series" },
      { title: "Loki", year: 2021, genres: ["sci-fi", "fantasy", "adventure"], note: "The MCU's best Disney+ series — time-travel theology with a perfect ending.", entitySlug: "loki", entityType: "series" },
    ],
    genreSections: [
      {
        genre: "superhero",
        picks: [
          { title: "WandaVision", year: 2021, genres: ["sci-fi", "mystery", "drama"], note: "Grief processed through sitcom history — the boldest experiment Marvel ever televised." , entitySlug: "wandavision", entityType: "series" },
          { title: "Daredevil: Born Again", year: 2025, genres: ["action", "crime", "drama"], note: "Matt Murdock returns in a darker, serialized continuation — street-level Marvel done right.", trending: true , entitySlug: "daredevil-born-again", entityType: "series" },
          { title: "X-Men '97", entitySlug: "x-men-97", entityType: "series", year: 2024, genres: ["animation", "action", "sci-fi"], note: "The animated revival that outclassed most live-action superhero television." },
          { title: "Moon Knight", entitySlug: "moon-knight", entityType: "series", year: 2022, genres: ["action", "fantasy", "mystery"], note: "Oscar Isaac's dissociative antihero — weird, Egyptian-mythology Marvel." },
        ],
      },
      {
        genre: "sci-fi",
        picks: [
          { title: "Ahsoka", year: 2023, genres: ["sci-fi", "fantasy", "adventure"], note: "Dave Filoni's live-action continuation of Rebels — essential for animation-era fans." , entitySlug: "ahsoka", entityType: "series" },
          { title: "Obi-Wan Kenobi", year: 2022, genres: ["sci-fi", "adventure"], note: "Ewan McGregor's return — uneven but emotionally satisfying where it counts." , entitySlug: "obi-wan-kenobi", entityType: "series" },
          { title: "The Bad Batch", entitySlug: "the-bad-batch", entityType: "series", year: 2021, genres: ["sci-fi", "animation", "action"], note: "Clone Wars legacy animation — quietly one of the best modern Star Wars stories." },
          { title: "Skeleton Crew", entitySlug: "skeleton-crew", entityType: "series", year: 2024, genres: ["sci-fi", "adventure", "family"], note: "Amblin-style kid adventure in the Star Wars galaxy — the franchise's most charming curveball." },
        ],
      },
      {
        genre: "family",
        picks: [
          { title: "Bluey", entitySlug: "bluey", entityType: "series", year: 2018, genres: ["animation", "family", "comedy"], note: "The Australian heeler family phenomenon — genuinely the best children's television ever made." },
          { title: "Percy Jackson", entitySlug: "percy-jackson", entityType: "series", year: 2023, genres: ["fantasy", "adventure", "family"], note: "Riordan's demigod finally adapted faithfully — season two raises the scale.", trending: true },
          { title: "Encanto", year: 2021, genres: ["animation", "family", "fantasy"], note: "Mirabel's miracle — Lin-Manuel Miranda's best soundtrack in the modern Disney canon." , entitySlug: "encanto", entityType: "movie" },
          { title: "Inside Out 2", year: 2024, genres: ["animation", "family", "comedy"], note: "Anxiety enters headquarters — the billion-dollar sequel that earned it." , entitySlug: "inside-out-2", entityType: "movie" },
        ],
      },
      {
        genre: "drama",
        picks: [
          { title: "Abbott Elementary", entitySlug: "abbott-elementary", entityType: "series", year: 2021, genres: ["comedy", "drama"], note: "The mockumentary successor to The Office — warm, sharp, network TV's best comedy." },
          { title: "The Old Man", entitySlug: "the-old-man", entityType: "series", year: 2022, genres: ["drama", "thriller"], note: "Jeff Bridges as a retired CIA operative — patient, muscular prestige television." },
          { title: "Grey's Anatomy", entitySlug: "greys-anatomy", entityType: "series", year: 2005, genres: ["drama", "romance"], note: "Twenty seasons of hospital soap — the streaming comfort-food champion." },
          { title: "Only Murders in the Building", year: 2021, genres: ["comedy", "mystery", "drama"], note: "Martin, Short, and Gomez solve podcast-era crimes — cosy mystery perfected." , entitySlug: "only-murders-in-the-building", entityType: "series" },
        ],
      },
    ],
  },
  {
    slug: "paramount-plus",
    name: "Paramount+",
    tagline: "The Taylor Sheridan machine — plus Star Trek, Showtime drama, and Yellowstone's orbit.",
    intro:
      "Paramount+ built its identity on Taylor Sheridan's universe of modern westerns and crime sagas — Tulsa King, Landman, Lioness, Mayor of Kingstown, and the Yellowstone prequels 1883 and 1923. (One quirk worth knowing: the original Yellowstone series streams on Peacock in the US, not here.) Add the Star Trek franchise, Showtime's drama bench now folded in, and live Champions League football, and you get a service that punches well above its subscriber count. This hub curates the genuine essentials.",
    palette: ["#7c3aed", "#0a0a0a", "#c4b5fd"],
    audience: "us-global",
    heroPicks: [
      { title: "Tulsa King", year: 2022, genres: ["crime", "drama", "comedy"], note: "Sylvester Stallone as a New York capo exiled to Oklahoma — Sheridan's funniest, most watchable crime series.", trending: true, entitySlug: "tulsa-king", entityType: "series" },
      { title: "1923", year: 2022, genres: ["western", "drama"], note: "Harrison Ford and Helen Mirren anchor the Dutton prequel — prestige western at feature-film scale.", entitySlug: "1923", entityType: "series" },
      { title: "Landman", year: 2024, genres: ["drama", "crime"], note: "Billy Bob Thornton in the West Texas oilfields — Sheridan's most addictive recent machine.", trending: true, entitySlug: "landman", entityType: "series" },
      { title: "Star Trek: Strange New Worlds", year: 2022, genres: ["sci-fi", "adventure"], note: "The franchise's best series in decades — episodic Trek done with modern craft.", entitySlug: "star-trek-strange-new-worlds", entityType: "series" },
      { title: "Yellowjackets", year: 2021, genres: ["thriller", "drama", "horror"], note: "Showtime's survival mystery — stranded soccer team, dual timelines, genuine darkness.", entitySlug: "yellowjackets", entityType: "series" },
      { title: "Special Ops: Lioness", year: 2023, genres: ["action", "thriller", "drama"], note: "Zoe Saldaña and Nicole Kidman in Sheridan's CIA drama — glossy, relentless tension.", entitySlug: "special-ops-lioness", entityType: "series" },
    ],
    genreSections: [
      {
        genre: "crime",
        picks: [
          { title: "Mayor of Kingstown", year: 2021, genres: ["crime", "drama", "thriller"], note: "Jeremy Renner brokers peace in a prison town — Sheridan's darkest series." , entitySlug: "mayor-of-kingstown", entityType: "series" },
          { title: "Dexter", year: 2006, genres: ["crime", "thriller", "drama"], note: "Showtime's serial-killer classic plus its revival sequels — all in one place now.", entitySlug: "dexter", entityType: "series" },
          { title: "Your Honor", entitySlug: "your-honor", entityType: "series", year: 2020, genres: ["crime", "drama", "thriller"], note: "Bryan Cranston's judge compromises everything — Breaking Bad echoes done respectably." },
          { title: "The Offer", entitySlug: "the-offer", entityType: "series", year: 2022, genres: ["crime", "drama", "history"], note: "The making of The Godfather as prestige drama — chaotic, insider fun." },
        ],
      },
      {
        genre: "western",
        picks: [
          { title: "1883", year: 2021, genres: ["western", "drama"], note: "The Dutton origin journey — Sam Elliott in the most cinematic limited series Sheridan has made." , entitySlug: "eighteen-eighty-three", entityType: "series" },
          { title: "Lawmen: Bass Reeves", entitySlug: "lawmen-bass-reeves", entityType: "series", year: 2023, genres: ["western", "drama", "history"], note: "The real-life legend finally dramatized — David Oyelowo in a landmark western." },
          { title: "Deadwood", year: 2004, genres: ["western", "drama"], note: "The genre's Shakespeare — available in the catalog rotation." , entitySlug: "deadwood", entityType: "series" },
        ],
      },
      {
        genre: "sci-fi",
        picks: [
          { title: "Star Trek: Discovery", entitySlug: "star-trek-discovery", entityType: "series", year: 2017, genres: ["sci-fi", "adventure"], note: "The series that relaunched Trek television — uneven but ambitious across five seasons." },
          { title: "Halo", entitySlug: "halo", entityType: "series", year: 2022, genres: ["sci-fi", "action"], note: "The game adaptation that split fans — big-scale action regardless of canon debates." },
          { title: "Star Trek: Picard", entitySlug: "star-trek-picard", entityType: "series", year: 2020, genres: ["sci-fi", "drama"], note: "Season three's Next Generation reunion alone justifies the watch." },
        ],
      },
    ],
  },
  {
    slug: "apple-tv-plus",
    name: "Apple TV+",
    tagline: "Quality over quantity — the smallest catalog with the highest hit rate.",
    intro:
      "Apple TV+ pursued the opposite strategy of every competitor: no library content, no volume plays, just expensive originals with real talent. The result is the highest batting average in streaming — Severance, Ted Lasso, Slow Horses, Silo, and For All Mankind would be flagship shows on any service. The catalog is small enough to actually finish, which is its own kind of luxury. This hub curates the best of a deliberately small shelf.",
    palette: ["#475569", "#0a0a0a", "#cbd5e1"],
    audience: "us-global",
    heroPicks: [
      { title: "Severance", year: 2022, genres: ["sci-fi", "thriller", "mystery"], note: "The defining series of the decade so far — work-life separation as existential horror.", trending: true, entitySlug: "severance", entityType: "series" },
      { title: "Ted Lasso", year: 2020, genres: ["comedy", "drama", "sport"], note: "The kindness comedy that became a cultural phenomenon — a fourth season is on the way.", trending: true, entitySlug: "ted-lasso", entityType: "series" },
      { title: "Slow Horses", year: 2022, genres: ["thriller", "drama", "comedy"], note: "Gary Oldman leads MI5's reject bin — the smartest spy series on television.", entitySlug: "slow-horses", entityType: "series" },
      { title: "Silo", year: 2023, genres: ["sci-fi", "mystery", "drama"], note: "Hugh Howey's underground dystopia adapted with patience and scale.", entitySlug: "silo", entityType: "series" },
      { title: "For All Mankind", year: 2019, genres: ["sci-fi", "drama", "history"], note: "Alt-history space race — quietly one of the best dramas of the decade.", entitySlug: "for-all-mankind", entityType: "series" },
      { title: "Shrinking", year: 2023, genres: ["comedy", "drama"], note: "Jason Segel and Harrison Ford in therapy comedy — warm without being soft.", entitySlug: "shrinking", entityType: "series" },
    ],
    genreSections: [
      {
        genre: "sci-fi",
        picks: [
          { title: "Foundation", year: 2021, genres: ["sci-fi", "drama"], note: "Asimov's unfilmable epic filmed anyway — uneven but spectacular in scale." , entitySlug: "foundation", entityType: "series" },
          { title: "Dark Matter", entitySlug: "dark-matter", entityType: "series", year: 2024, genres: ["sci-fi", "thriller"], note: "Multiverse thriller that actually understands its own rules." },
          { title: "Monarch: Legacy of Monsters", entitySlug: "monarch-legacy-of-monsters", entityType: "series", year: 2023, genres: ["sci-fi", "action"], note: "The MonsterVerse on television — surprisingly character-driven kaiju drama." },
          { title: "Invasion", entitySlug: "invasion", entityType: "series", year: 2021, genres: ["sci-fi", "drama"], note: "Slow-burn alien contact across global perspectives." },
        ],
      },
      {
        genre: "drama",
        picks: [
          { title: "The Morning Show", year: 2019, genres: ["drama"], note: "Aniston and Witherspoon in media-industry warfare — glossy, sharp, star-driven." , entitySlug: "the-morning-show", entityType: "series" },
          { title: "Masters of the Air", year: 2024, genres: ["drama", "war", "history"], note: "The Band of Brothers lineage continues in the bomber crews of WWII." , entitySlug: "masters-of-the-air", entityType: "series" },
          { title: "Presumed Innocent", entitySlug: "presumed-innocent", entityType: "series", year: 2024, genres: ["drama", "thriller", "crime"], note: "Jake Gyllenhaal in the courtroom thriller revived — propulsive prestige pulp." },
          { title: "Pachinko", year: 2022, genres: ["drama", "history"], note: "Multigenerational Korean-Japanese epic — one of the most beautiful series ever made." , entitySlug: "pachinko", entityType: "series" },
        ],
      },
      {
        genre: "thriller",
        picks: [
          { title: "Hijack", entitySlug: "hijack", entityType: "series", year: 2023, genres: ["thriller", "action"], note: "Idris Elba negotiates at 30,000 feet — real-time tension done lean." },
          { title: "Defending Jacob", entitySlug: "defending-jacob", entityType: "series", year: 2020, genres: ["thriller", "crime", "drama"], note: "Chris Evans in a parent's nightmare — controlled, devastating crime drama." },
          { title: "Black Bird", entitySlug: "black-bird", entityType: "series", year: 2022, genres: ["thriller", "crime"], note: "Taron Egerton versus a suspected serial killer — prison cat-and-mouse at its best." },
        ],
      },
      {
        genre: "comedy",
        picks: [
          { title: "Mythic Quest", entitySlug: "mythic-quest", entityType: "series", year: 2020, genres: ["comedy"], note: "Rob McElhenney's game-studio workplace comedy — nerd-sharp with real heart." },
          { title: "The Afterparty", entitySlug: "the-afterparty", entityType: "series", year: 2022, genres: ["comedy", "mystery"], note: "Genre-hopping murder comedy — each episode a different film style." },
          { title: "Platonic", entitySlug: "platonic", entityType: "series", year: 2023, genres: ["comedy"], note: "Seth Rogen and Rose Byrne as midlife friends — the service's most underrated comedy." },
        ],
      },
    ],
  },
  {
    slug: "jiohotstar",
    name: "JioHotstar",
    tagline: "India's streaming giant — Hotstar Specials, global HBO/Disney content, and blockbuster Bollywood.",
    intro:
      "JioHotstar is India's dominant streaming platform: homegrown prestige originals (Hotstar Specials like Special Ops and Aarya), the Indian home of global HBO and Disney content, and the biggest Bollywood premieres. For Indian viewers it is the default subscription; for anyone exploring Indian streaming television, this is where the industry's best work lives. This hub curates across both lanes — the Indian originals worth your time and the international hits streaming exclusively here for Indian audiences.",
    palette: ["#ea580c", "#0a0a0a", "#fdba74"],
    audience: "india",
    heroPicks: [
      { title: "Special Ops", year: 2020, genres: ["thriller", "action", "crime"], note: "Kay Kay Menon's R&AW manhunt — the gold standard of Indian espionage television.", trending: true, entitySlug: "special-ops", entityType: "series" },
      { title: "Aarya", year: 2020, genres: ["crime", "drama", "thriller"], note: "Sushmita Sen's cartel-inheritance drama — the defining Hotstar original.", entitySlug: "aarya", entityType: "series" },
      { title: "The Night Manager (IN)", entitySlug: "the-night-manager-in", entityType: "series", year: 2023, genres: ["thriller", "crime"], note: "The le Carré adaptation remade with Anil Kapoor and Aditya Roy Kapur — a rare worthy remake." },
      { title: "Criminal Justice", year: 2019, genres: ["crime", "drama", "thriller"], note: "Pankaj Tripathi's everyman lawyer — the most beloved Indian legal drama.", entitySlug: "criminal-justice", entityType: "series" },
      { title: "House of the Dragon", year: 2022, genres: ["fantasy", "drama", "action"], note: "The Game of Thrones prequel streams exclusively here in India — Targaryen civil war at full scale.", entitySlug: "game-of-thrones", entityType: "series" },
      { title: "Rudra", entitySlug: "rudra", entityType: "series", year: 2022, genres: ["thriller", "crime"], note: "Ajay Devgn's streaming debut — Luther adapted into a grim Mumbai procedural." },
    ],
    genreSections: [
      {
        genre: "thriller",
        picks: [
          { title: "The Empire", entitySlug: "the-empire", entityType: "series", year: 2021, genres: ["drama", "history", "thriller"], note: "Babur's rise as period epic — Indian television's most ambitious historical production." },
          { title: "Grahan", entitySlug: "grahan", entityType: "series", year: 2021, genres: ["thriller", "drama", "crime"], note: "1984 riots as crime investigation — difficult, important storytelling." },
          { title: "Escaype Live", entitySlug: "escaype-live", entityType: "series", year: 2022, genres: ["thriller", "drama"], note: "Social-media desperation thriller — uneven but prescient." },
        ],
      },
      {
        genre: "international",
        picks: [
          { title: "Game of Thrones", year: 2011, genres: ["fantasy", "drama", "action"], note: "The complete phenomenon streams here for Indian audiences — still the benchmark.", entitySlug: "game-of-thrones", entityType: "series" },
          { title: "The Last of Us", year: 2023, genres: ["drama", "horror", "action"], note: "HBO's masterpiece adaptation — the definitive video-game series.", entitySlug: "the-last-of-us", entityType: "series" },
          { title: "Succession", year: 2018, genres: ["drama", "comedy"], note: "The Roy family endgame — HBO's sharpest drama streams exclusively here in India.", entitySlug: "succession", entityType: "series" },
        ],
      },
    ],
  },
];

export function getPlatform(slug: string): StreamingPlatform | undefined {
  return platforms.find((p) => p.slug === slug);
}
