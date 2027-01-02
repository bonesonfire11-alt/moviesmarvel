#!/usr/bin/env node
/**
 * Generates original cinematic editorial artwork for local movie/series entities.
 *
 * These are not posters, film stills, actor likenesses, or franchise logos. The
 * prompts deliberately request original atmospheric imagery only; the site then
 * overlays its own typographic editorial treatment. Images are generated once
 * and committed as local assets, so the production site remains zero-API.
 *
 * Usage:
 *   node scripts/generate-visuals.mjs
 *   node scripts/generate-visuals.mjs --force
 *   node scripts/generate-visuals.mjs --slug=dune-part-two
 *   node scripts/generate-visuals.mjs --slugs=avatar,the-wire
 */
import fs from "node:fs";
import { createRequire } from "node:module";
import ts from "typescript";
import sharp from "sharp";

const require = createRequire(import.meta.url);
const IMG_DIR = "public/img/titles";
const MODEL = process.env.CF_IMAGE_MODEL || "@cf/black-forest-labs/flux-1-schnell";
const FORCE = process.argv.includes("--force");
const ONLY_SLUG = (process.argv.find((arg) => arg.startsWith("--slug=")) || "").split("=")[1] || null;
const SELECTED_SLUGS = new Set(((process.argv.find((arg) => arg.startsWith("--slugs=")) || "").split("=")[1] || "").split(",").map((slug) => slug.trim()).filter(Boolean));

function loadEnv() {
  if (!fs.existsSync(".env.local")) return;
  for (const line of fs.readFileSync(".env.local", "utf8").split(/\r?\n/)) {
    const match = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (match && process.env[match[1]] === undefined) process.env[match[1]] = match[2];
  }
}

function loadTsModule(path) {
  const source = fs.readFileSync(path, "utf8");
  const output = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const exports = {};
  const moduleShim = { exports };
  new Function("exports", "require", "module", output)(exports, require, moduleShim);
  return exports;
}

function loadAuthProfiles() {
  const profiles = [];
  const seen = new Set();
  for (const suffix of ["", "_2", "_3", "_4", "_5"]) {
    const token = process.env[`CF_API_TOKEN${suffix}`];
    const account = process.env[`CF_ACCOUNT_ID${suffix}`];
    if (!token && !account) continue;
    if (!token || !account) {
      throw new Error(`Incomplete Cloudflare credential pair for suffix "${suffix || "1"}": both CF_API_TOKEN${suffix} and CF_ACCOUNT_ID${suffix} are required`);
    }
    const key = `${account}:${token}`;
    if (!seen.has(key)) {
      seen.add(key);
      profiles.push({ token, account, label: suffix ? suffix.slice(1) : "1" });
    }
  }
  return profiles;
}

loadEnv();
const { movies } = loadTsModule("data/movies.ts");
const { series } = loadTsModule("data/series.ts");
const { releaseRadar } = loadTsModule("data/release-radar.ts");

const genreVisuals = {
  "sci-fi": "vast otherworldly landscape, monumental scale, distant futuristic structures, atmospheric dust and dramatic sky",
  action: "kinetic cinematic atmosphere, smoke, practical lights, dramatic motion blur in the environment, high contrast composition",
  drama: "intimate cinematic interior, window light, emotional negative space, textured walls, restrained naturalistic color",
  thriller: "tense nocturnal interior or rain-soaked street, deep shadows, distant practical lights, unsettling atmosphere",
  crime: "moody urban night scene, colored light reflections on wet pavement, completely empty street or interrogation-room atmosphere, moral tension, no signage",
  comedy: "bright but cinematic everyday environment, playful color contrast, warm practical lighting, carefully composed chaos",
  animation: "painterly cinematic fantasy environment, expressive color, handcrafted texture, imaginative scale, no characters or creatures",
  superhero: "dramatic city skyline at night, storm light, high rooftop atmosphere, monumental scale, no people or costumed figures",
  horror: "ominous dark interior or landscape, fog, negative space, unsettling practical light, restrained cinematic dread",
  romance: "warm intimate cinematic setting, dusk light, emotional atmosphere, elegant composition, soft practical lights",
  mystery: "foggy cinematic location, clues implied through composition, moody window or street light, restrained tension",
  fantasy: "mythic landscape, ancient architecture, dramatic clouds, textured practical-light fantasy atmosphere",
};

const STYLE = "Original cinematic editorial key art, photorealistic but slightly painterly, dramatic practical lighting, premium magazine cover quality, wide 16:9 composition, center-weighted environment or object, atmospheric depth, clean darker negative space across the lower third for a title overlay. Environment and objects only: absolutely no people, faces, bodies, humanoid silhouettes, characters, creatures, or actor likenesses. Absolutely no readable text, letters, numbers, logos, posters, billboards, signs, copyrighted character designs, franchise iconography, costumes, or objects uniquely associated with an existing franchise. Do not imitate a specific film poster.";

const promptOverrides = {
  "emily-in-paris": "A parisian balcony view over haussmann rooftops at golden hour, a small coffee cup on the iron railing, distant tower silhouette in soft haze, romantic warm atmosphere",
  "the-angry-birds-movie-3": "A lush tropical island coastline in bright saturated colors, palm trees leaning over turquoise water, playful sunny animated-film energy, cinematic wide shot",
  "the-further-mis-adventures-of-cliff-booth": "Golden hour over the hollywood hills, a vintage car parked on a dusty ridge road overlooking the valley haze, warm 1970s americana atmosphere, cinematic wide shot",
  "i-play-rocky": "An empty boxing ring in a dark old gymnasium, a single shaft of warm light falling on the canvas, worn leather speed bag hanging in shadow, gritty underdog atmosphere",
  "coyote-vs-acme": "An empty desert highway stretching toward distant red mesas at dusk, a painted tunnel illusion on a canyon rock wall, warm desert colors, cinematic wide shot",
  "ray-gunn": "A retro-futuristic city skyline seen from high above at night, curved glass towers and art deco spires rising through teal fog, one amber-lit zeppelin silhouette drifting between buildings, cinematic aerial view",
  "3-body-problem": "Night sky filled with stars over a remote radio telescope array in deep forest, three suns visible as an impossible optical phenomenon on the horizon, cosmic dread, empty landscape",
  "the-night-agent": "Washington DC skyline at night from across the river, single lit window in a dark federal building, surveillance-state atmosphere, cold blue and amber palette, empty streets",
  bridgerton: "Opulent Regency ballroom interior at candlelight completely empty, pastel silk drapery and gilt mirrors, wisteria cascading through a tall window, romantic fantasy atmosphere, no people, full-bleed composition filling the entire frame edge to edge",
  "baby-reindeer": "Empty dim comedy club after closing, single spotlight on a bare stage with a lone stool and microphone, red brick wall in shadow, melancholy and menace intertwined, no audience",
  "the-good-place": "Dreamlike utopian garden plaza with impossible colorful flower beds, manicured topiary, and a pastel sunset sky, uncanny perfection, no buildings no structures no people",
  ripley: "Italian coastal cliffside at dusk in severe monochrome palette, empty stone staircase descending toward black water, 1960s Mediterranean geometry, ominous stillness, high contrast shadows",
  wandavision: "Extreme close-up of a vintage 1950s television set with rounded screen glowing warm amber in a darkened room, the screen light filling the composition, heavy shadows swallowing the surroundings, shallow depth of field, nothing else discernible",
  "daredevil-born-again": "Rain-soaked city rooftop water towers and cables in extreme close-up at night, distant city lights as abstract blurred bokeh far below, urban vigilante atmosphere, empty rooftop, no illuminated signage anywhere",
  ahsoka: "Ancient stone temple ruins on a windswept alien plain under twin moons, weathered monolithic doorways, quiet mystical atmosphere, star wars scale without iconography, empty landscape",
  "obi-wan-kenobi": "Vast desert wasteland under twin suns at dusk, solitary weathered stone structure half-buried in dunes, heat shimmer on the horizon, lonely exile atmosphere, empty landscape",
  "only-murders-in-the-building": "Grand Upper West Side apartment building courtyard at autumn dusk, art nouveau ironwork and warm lit windows, cozy Manhattan mystery atmosphere, falling leaves, empty courtyard, no readable plaques",
  "jack-ryan": "Aerial view of a vast government intelligence campus at dawn surrounded by forest, cold institutional architecture, surveillance-state atmosphere, empty parking lots, no readable signage",
  bosch: "Los Angeles basin at night viewed from dark hills, endless grid of city lights below, distant downtown glow, jazz-age noir atmosphere, foreground house entirely dark with unlit glass, no people no silhouettes",
  deadwood: "Frontier mining camp in a narrow mountain valley viewed from high on the hillside at dawn, tiny weathered wooden buildings and mud streets far below in fog, lantern dots of light, lawless western atmosphere, no readable details",
  "eighteen-eighty-three": "Vast empty prairie under enormous storm sky at dawn, wagon tracks trailing toward a distant river crossing, frontier hardship atmosphere, no people no animals, epic western landscape",
  "mayor-of-kingstown": "Massive concrete prison complex at dusk under sodium floodlights, guard towers silhouetted, rust-belt town skyline beyond the walls, industrial incarceration atmosphere, empty grounds, no readable signs",
  foundation: "Colossal galactic capital city stretching to the horizon under a golden artificial sky, kilometer-high imperial spires, impossible scale science fiction architecture, tiny atmospheric craft, no readable markings",
  pachinko: "Quiet Korean fishing village shoreline at dawn in the early twentieth century, small boats on still water, mountains in mist, restrained historical atmosphere, empty shore, no readable signage",
  "masters-of-the-air": "Formation of distant bomber aircraft as small silhouettes high above cloud cover at dawn, contrails in freezing air, flak bursts as tiny dark blooms far below, vast sky, no markings readable",
  "the-morning-show": "Empty television news studio before dawn broadcast, anchor desk under cold spotlights, darkened control room glass beyond, media power atmosphere, glowing monitors abstract, no readable screens",
  encanto: "Vibrant Colombian mountain valley with a magical candlelit casita, lush jungle flowers in impossible bloom, warm golden magical light, family warmth atmosphere, no characters",
  "inside-out-2": "Dreamlike control room interior floating in a colorful mindscape of glowing memory orbs, console of shifting colored light, emotional architecture, no characters, saturated pixar palette",
  succession: "Empty corporate boardroom at dusk high above a city, long polished table reflecting cold window light, single leather chair at the head, power and emptiness, no people",
  ozark: "Still dark lake water at dawn surrounded by wooded hills, a lone empty dock, blue-green cold palette, ominous rural stillness, no buildings with signage",
  mindhunter: "Empty institutional interrogation room with a plain table and two chairs, cold green fluorescent light, cigarette smoke haze in still air, 1970s government interior, no people",
  "black-mirror": "Dark empty room lit only by the cold glow of a large blank screen, faint static light reflections on walls, technological unease, minimalist composition",
  "the-expanse": "Vast asteroid belt vista with a single small spacecraft silhouetted against a distant sun, cold blue-black space, industrial science fiction scale, no readable markings",
  "the-queens-gambit": "Chess pieces on a board in dramatic low window light, 1960s interior bokeh, single white queen piece in focus, cold war elegance, shallow depth of field",
  "the-witcher": "Misty medieval forest path at dawn with twisted ancient trees, distant ruined stone keep, monster-haunted atmosphere, cold silver light through fog, empty path",
  dexter: "Open dark ocean water at night with a distant tiny city glow on the horizon, humid tropical atmosphere, single empty small boat wake trailing across black water, moonless noir mood, no buildings close",
  narcos: "Colombian hillside estate overlooking a city valley at dusk, tropical haze, distant city lights, 1980s excess and danger implied through scale, empty terrace",
  "the-night-manager": "Luxury Mediterranean villa terrace at golden hour overlooking the sea, empty infinity pool, quiet menace beneath beauty, elegant spy-thriller atmosphere",
  "top-gun-maverick": "Cinematic aviation atmosphere above clouds at golden hour, distant jets as tiny abstract silhouettes, vast sky, speed implied through cloud movement, mentoring and legacy mood, no cockpit detail",
  "breaking-bad": "Empty southwestern desert landscape at dusk under a green-amber storm sky, distant mesas, lonely roadside atmosphere, moral tension, cinematic restraint",
  "the-wire": "Empty American rowhouse street at dusk with wet pavement, distant port cranes, cold sodium light, institutional urban atmosphere, no readable signs",
  "ray-gunn-release": "Retro-futuristic noir metropolis at night, elevated railways, neon-colored fog, animated-film sense of wonder translated into cinematic realism, empty streets",
  "coyote-vs-acme-release": "Vast southwestern desert canyon at golden hour, empty highway disappearing into heat shimmer, absurd legal-comedy tension implied through scale and isolation",
  "i-play-rocky-release": "Empty old boxing gym at dawn, heavy bag hanging in dusty window light, worn wooden floor, blue-collar determination and sports-movie atmosphere",
  "cliff-booth-release": "Sun-faded Hollywood hillside road at dusk, vintage-car-era atmosphere, distant studio water tower as an abstract silhouette, dry golden light",
  "angry-birds-3-release": "Bright tropical island jungle canopy in stylized cinematic light, playful saturated color, wind-blown leaves, family-animation energy without characters",
  "emily-in-paris-season-6-release": "Parisian cafe street and balcony rooftops at dawn, warm golden light, romantic comedy atmosphere, empty cobblestone street, no readable signs",
  "jumanji-open-world-release": "Dense mysterious jungle temple clearing, shafts of golden light through vines, adventure atmosphere, ancient stone forms, dangerous scale",
  avatar: "Bioluminescent alien rainforest at night, glowing plants and floating spores, vast moonlit canopy, completely empty environment, wonder and ecological scale",
  "mad-max-fury-road": "Empty desert highway during a dust storm, abandoned armored vehicles half-buried in sand, rusted metal and orange haze, kinetic danger without riders",
  "spider-man-across-the-spider-verse": "Abstract multiverse city collage at night, dimensional shards, overlapping comic-inspired color fields, dramatic skyscrapers, empty streets, no costumed figures",
  "the-last-of-us": "Abandoned city street reclaimed by vegetation, vines over empty cars and crumbling buildings, morning fog, quiet post-apocalyptic atmosphere, no people or infected figures",
  "the-office-us": "Empty mundane office bullpen after hours, desks, paper stacks, fluorescent light and window blinds, gently comic workplace atmosphere, no readable documents or people",
  "the-pitt": "Empty emergency department corridor at night, harsh fluorescent light, medical equipment silhouettes, polished floor reflections, urgent hospital atmosphere, no people or readable signs",
  "widows-bay": "Misty coastal harbor at dusk, empty boats, dark water, weathered houses and distant lighthouse glow, small-town mystery atmosphere, no people",
  "the-shawshank-redemption": "Empty stone prison yard at dawn beyond a high wall, faint warm light breaking through cold mist, institutional architecture, hope implied through open sky, no prisoners or guards",
  fatherland: "Empty alternate-history government archive at night, rows of files and a large closed door, cold institutional light, conspiracy and authoritarian atmosphere, no readable documents",
  "jumanji-open-world": "Dense mysterious jungle temple clearing, shafts of golden light through vines, ancient stone forms half-swallowed by roots, adventure atmosphere, dangerous scale, completely empty environment",
  "kpop-demon-hunters": "Aerial view of a massive nighttime concert crowd rendered purely as abstract bokeh of magenta and cyan light, beams of colored light cutting atmospheric haze above, no stage, pure light and atmosphere",
  wednesday: "Gothic academy courtyard in thick fog at dawn, wrought iron gates, twisted bare trees, distant stone spires, moody gothic atmosphere, completely empty, no people",
  "squid-game": "Vast empty maze of painted concrete stairways in faded pastel tones, surreal geometric scale, dreamlike atmosphere, bare walls completely free of doors or markings, unsettling stillness",
  "the-crown": "Empty grand palace corridor at dawn, gilded ceiling fading into shadow, long light across marble floor, quiet regal atmosphere weighted with duty, no people, no portraits, no crests",
  "the-boys": "Single monolithic glass corporate tower at night under storm clouds, unbranded dark facade reflecting lightning, surrounded only by low dark rooftops, ominous scale, rain beginning to fall",
  "the-rings-of-power": "Mythic elven valley at golden hour, ancient white architecture among waterfalls, completely uninhabited empty structures, forge-glow distant in the trees, high-fantasy scale and craft",
  "reacher": "Empty small-town American crossroads at dusk seen from the middle of the road, vast plains sky dominating the frame, rain-washed pavement reflecting the sky, distant low rooftops as pure silhouettes, drifter atmosphere",
  fallout: "Sun-scorched desert highway with rusted rounded retro-futuristic cars half-buried in sand, faded atomic-age optimism decaying under teal and amber sky, empty wasteland, no people, no signage",
  "blade-runner-2099": "Extreme close view through rain-streaked glass at night, pure out-of-focus bokeh of cyan and amber city lights beyond the droplets, completely abstract composition, no structures, atmospheric noir abstraction",
  invincible: "Vast dramatic dusk skyscape above a quiet suburb, converging contrails high in colored light, heroic scale implied entirely through sky and atmosphere, no people, no figures",
  "tulsa-king": "Vast Oklahoma plains sky at golden hour above low distant art-deco rooftops seen from far away, western-modern atmosphere, emphasis on sky and light, empty streets below",
  "1923": "Vast Montana ranch plain in hard winter light, lone fence line receding toward massive mountains, harsh frontier atmosphere, cold wind implied in the grass, no people, no animals",
  landman: "West Texas oilfield at dusk, pumpjack silhouettes against a burning orange sky, industrial mesquite scrubland, boom-town tension, no people, no signage",
  "star-trek-strange-new-worlds": "Alien planet wilderness under a pastel sky with two small moons, strange rock spires in colored mist, sense of wonder and first contact, completely unexplored, no people, no structures",
  yellowjackets: "Dense snowbound pine forest in fading light, ominous stillness between the trees, distant mountain wall, survival atmosphere, deep cold, no people, no symbols",
  "special-ops-lioness": "Arid borderland at dusk, distant compound lights beyond empty ground, tense covert atmosphere, dust in the fading light, no people, no signage",
  severance: "Endless empty office corridor with green carpet and fluorescent light panels, unsettling corporate symmetry receding to a vanishing point, clinical sterile atmosphere, no people, no signage",
  "ted-lasso": "Empty grass football pitch at dawn seen from low ground level, dew on the grass blades, goalpost silhouette against misty golden light, open sky, distant blurred stands",
  "slow-horses": "Dingy London backstreet at dusk, rain-wet pavement reflecting one dim streetlamp, faded townhouse row with peeling paint, espionage-noir atmosphere, no people, no signage",
  silo: "Massive underground concrete spiral stairwell descending into darkness, industrial pipes along curved walls, single practical lights receding downward, buried-world atmosphere, no people",
  "for-all-mankind": "Stark lunar surface horizon with low sun glare, pristine untouched regolith plain stretching to black sky, completely empty landscape, profound isolation, nothing planted or built",
  shrinking: "Empty sunlit therapist office with two armchairs facing each other across a worn rug, warm afternoon window light, plants in the corner, no people, no readable items, no papers",
  andor: "Oppressive brutalist concrete interior, cold symmetrical geometry repeating into darkness, dystopian institutional scale, thin shafts of white light, no people, no signage",
  "the-mandalorian": "Desert canyon frontier outpost at dusk, weathered stone and scrap-metal structures under amber sky, space-western atmosphere, dust in the light, no people, no creatures, no signage",
  "the-bear": "Empty professional kitchen long after service, stainless steel surfaces under a single hanging light, steam still in the air, exhausted perfectionist atmosphere, no people, no readable labels or tickets",
  shogun: "Feudal Japanese castle keep rising above a misty harbor at dawn, layered wooden watchtowers, atmosphere of patience and power, completely still water, no people, no banners",
  loki: "Endless retro-futurist bureaucratic hall in amber light, mid-century institutional surrealism, endless filing shelves receding, time-worn grandeur, no people, no readable documents or signage",
  "special-ops": "Dense old-Delhi rooftop maze at dusk, tangled wires across weathered walls, distant domes dissolving in orange haze, surveillance-thriller atmosphere, no people, no signage",
  aarya: "Rajasthani haveli courtyard at dusk, ornate sandstone arches falling into shadow, family-dynasty tension under a burning desert sky, no people",
  "criminal-justice": "Worn empty wooden benches in a dim old waiting hall, single beam of monsoon light slanting from a high window onto the floor, dust in the light, peeling paint texture in shadow, patient procedural atmosphere, close framing on the benches",
  "better-call-saul": "Empty desert strip-mall exterior at night with one small office glowing, distant neon color haze, moral tension and legal-noir atmosphere, absolutely no readable signage",
  "the-wheel-of-time": "Ancient stone ruins on a vast mountain pass under swirling storm clouds, a single distant lantern glowing, epic high-fantasy scale and atmosphere",
  "good-omens": "A small brass halo and a blackened serpent scale resting on a stack of antique books in warm lamplight, whimsical celestial atmosphere",
  "the-marvelous-mrs-maisel": "A vintage chrome microphone glowing under a single pink spotlight in a dark empty nightclub, velvet curtain bokeh, 1950s atmosphere",
  "the-underground-railroad": "A lone railroad track disappearing into a dark forest tunnel lit by a single lantern, dawn fog, solemn historical atmosphere",
  "homecoming": "An empty 1970s institutional corridor receding to a precise vanishing point, muted greens, geometric paranoid composition",
  "carnival-row": "An empty gaslit cobblestone alley in a victorian slum, a single pale feather drifting through lamplight and fog, noir fantasy atmosphere",
  "the-terminal-list": "A sniper scope and spent brass casings on dark wood in dramatic side light, sober military thriller atmosphere",
  "the-legend-of-vox-machina": "Glowing polyhedral dice mid-scatter across a worn oak tavern table in candlelight, epic fantasy energy",
  "cross": "An empty washington rowhouse street at night in rain, a single streetlight, distant windows glowing amber, crime noir atmosphere",
  "x-men-97": "Bold yellow and blue energy slashing diagonally across a dark abstract composition, dynamic retro animated energy",
  "moon-knight": "A brilliant crescent moon over cairo rooftops at night, deep indigo and silver, distant minaret silhouettes, mystical atmosphere",
  "the-bad-batch": "Five mismatched weathered soldier helmets resting on a shelf in warm dim light, found-family military atmosphere",
  "skeleton-crew": "A small bicycle abandoned at the edge of glowing suburban woods at dusk, wonder and mystery atmosphere",
  "bluey": "A warm sunlit queenslander veranda with colorful chalk scribbles on the pavement below, joyful brisbane afternoon light",
  "percy-jackson": "A glowing bronze sword half-buried in wet sand at the shoreline, storm clouds gathering over the sea, mythic atmosphere",
  "abbott-elementary": "A warm empty elementary classroom in golden afternoon light, uncluttered walls, colorful construction paper on a worn teacher's desk, hopeful atmosphere",
  "the-old-man": "An empty wooden porch at dusk with two dog bowls, distant blue ridge mountains in autumn haze, mournful atmosphere",
  "greys-anatomy": "An empty hospital corridor at night, operating theater lights glowing through glass doors, cold blue and steel atmosphere",
  "your-honor": "An empty judge's bench in a dim courtroom, a single shaft of dusty light across heavy wood, moral gravity atmosphere",
  "the-offer": "A vintage 1970s film camera on an empty soundstage under a single work light, golden hollywood atmosphere",
  "lawmen-bass-reeves": "A weathered leather saddle and coiled rope draped over a wooden fence rail in warm dusk light, open frontier prairie beyond, western atmosphere",
  "star-trek-discovery": "A vast copper and teal nebula seen through a starship viewport, reflective science fiction scale",
  "star-trek-picard": "A quiet vineyard at golden dusk with the first stars emerging, rows of vines receding, elegiac atmosphere",
  "halo": "A cracked futuristic soldier helmet resting on rubble reflecting distant alien firelight at dusk, war atmosphere",
  "dark-matter": "A corridor of infinite identical doorways receding into darkness, one door glowing faintly, quantum atmosphere",
  "monarch-legacy-of-monsters": "A colossal footprint filled with rainwater in a vast cracked mudflat at dawn, tiny birds circling high above for scale, awe and emptiness",
  "invasion": "An empty suburban street at dawn with cars stopped mid-road, distant smoke columns, eerie dread atmosphere",
  "presumed-innocent": "An empty witness stand in a courtroom struck by a dramatic shaft of light, deep shadows, legal noir atmosphere",
  "hijack": "An empty airplane cabin at night, rows of seats in deep shadow, a single reading light glowing, claustrophobic tension",
  "defending-jacob": "A rain-soaked new england suburban street at night seen in full-frame composition extending to every edge, wet autumn leaves caught in a storm drain, one distant porch light, cold drizzle, dread atmosphere",
  "black-bird": "A prison corridor in institutional green receding into darkness under a single overhead light, dread atmosphere",
  "mythic-quest": "An empty game development studio at night, monitors glowing with soft blurred colorful fantasy landscapes",
  "the-afterparty": "A stylish modern living room in moody magenta light, colorful paper streamers draped over mid-century furniture, cinematic mystery atmosphere, empty and still",
  "platonic": "Two mismatched leather bar stools side by side in warm golden light, dark wood grain texture filling the entire background, intimate close framing",
  "sex-education": "A retro school corridor lined with colorful lockers in warm nostalgic golden light, joyful atmosphere",
  "never-have-i-ever": "Sunlight streaming across a polished school corridor floor in warm golden shafts, extreme low angle close to the reflective floor, youthful warmth, composition filling the entire frame",
  "formula-1-drive-to-survive": "A racing car rear wing blurred at speed in golden hour heat shimmer, glamour and danger atmosphere",
  "our-planet": "A vast pristine arctic ice field under shimmering aurora, sublime wilderness scale",
  "beckham": "An empty football pitch at night under floodlights, a single ball resting on the penalty spot, mythic sport atmosphere",
  "the-night-manager-in": "A luxurious hotel lobby at night in warm gold light, empty marble reception desk, intrigue atmosphere",
  "rudra": "The mumbai skyline seen from across dark harbor water in monsoon haze at night, blurred city lights shimmering on the water surface, distant noir atmosphere",
  "the-empire": "A vast battlefield at dawn with distant war elephant silhouettes in golden dust haze, epic historical scale",
  "grahan": "An empty fog-shrouded village lane at night in close intimate framing, a single lantern glowing on a wooden windowsill, deep shadows filling the edges, ominous stillness",
  "escaype-live": "A glowing phone propped on a windowsill overlooking a small town at night, ring-light halo reflected in glass, ambient dread",
  "the-accountant-2": "A calculator and soft-blurred papers on a dark desk beside a disassembled rifle, dramatic side light",
  "mortal-kombat-2": "A torch-lit ancient stone tournament arena empty at night, carved dragon silhouettes in shadow, epic atmosphere",
  "the-tinder-swindler": "A luxury hotel suite overlooking a city skyline at night, two empty champagne glasses, glamour-as-deception atmosphere",
  "the-hunger-games-sunrise-on-the-reaping": "A cold golden sunrise breaking over a misty Appalachian forest valley, scorched laurel branches in the foreground, distant oppressive metallic city glow on the horizon, dystopian but completely original atmosphere"
};

function visualPrompt(item, kind) {
  const primaryGenre = item.genres?.[0] ?? "drama";
  const world = genreVisuals[primaryGenre] ?? genreVisuals.drama;
  const concept = (item.logline || item.note || item.title).replace(/\s+/g, " ").slice(0, 260);
  if (promptOverrides[item.slug]) return `${promptOverrides[item.slug]}. ${STYLE}`;
  return `${world}. Original atmospheric interpretation of this ${kind} premise, not a literal adaptation: ${concept}. ${STYLE}`;
}

async function generateImage(prompt, outPath, auth) {
  const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${auth.account}/ai/run/${MODEL}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${auth.token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ prompt, steps: 4 }),
    signal: AbortSignal.timeout(180_000),
  });
  if (!res.ok) {
    const body = await res.text();
    return { ok: false, status: res.status, message: body.slice(0, 180) };
  }
  const data = await res.json();
  const b64 = data.result?.image;
  if (!b64) return { ok: false, status: res.status, message: "no image in response" };
  await sharp(Buffer.from(b64, "base64"))
    .resize(1200, 675, { fit: "cover", position: "attention" })
    .jpeg({ quality: 84 })
    .toFile(outPath);
  return { ok: true };
}

function addImageField(dataPath, slug) {
  const imageLine = `    image: "/img/titles/${slug}.jpg",`;
  let text = fs.readFileSync(dataPath, "utf8");
  const objectStart = text.indexOf(`slug: "${slug}",`);
  if (objectStart < 0) throw new Error(`cannot find ${slug} in ${dataPath}`);
  const newline = text.includes("\r\n") ? "\r\n" : "\n";
  const objectEnd = text.indexOf(`${newline}  },`, objectStart);
  const objectText = text.slice(objectStart, objectEnd);
  if (objectText.includes("image:")) return false;
  const markerRe = new RegExp(`slug: "${slug}",\\r?\\n`);
  if (!markerRe.test(text.slice(objectStart, objectStart + 80))) return false;
  text = text.replace(markerRe, (m) => `${m}${imageLine}${newline}`);
  fs.writeFileSync(dataPath, text);
  return true;
}

async function main() {
  const authProfiles = loadAuthProfiles();
  if (authProfiles.length === 0) {
    console.error("Missing Cloudflare credentials in .env.local. Add CF_API_TOKEN/CF_ACCOUNT_ID or numbered pairs such as CF_API_TOKEN_2/CF_ACCOUNT_ID_2.");
    process.exit(1);
  }
  fs.mkdirSync(IMG_DIR, { recursive: true });
  let authIndex = 0;
  console.log(`loaded ${authProfiles.length} Cloudflare credential profile${authProfiles.length === 1 ? "" : "s"}`);
  const entities = [
    ...movies.map((item) => ({ ...item, kind: "film", dataPath: "data/movies.ts" })),
    ...series.map((item) => ({ ...item, kind: "series", dataPath: "data/series.ts" })),
    ...releaseRadar
      .filter((item) => !item.href)
      .map((item) => ({
        ...item,
        kind: item.type === "series" ? "series" : "film",
        logline: item.note,
        genres: item.type === "series" ? ["drama"] : ["adventure"],
        dataPath: "data/release-radar.ts",
      })),
  ].filter((item) => {
    if (ONLY_SLUG) return item.slug === ONLY_SLUG;
    if (SELECTED_SLUGS.size) return SELECTED_SLUGS.has(item.slug);
    return true;
  });

  let generated = 0;
  let skipped = 0;
  let failed = 0;
  for (const item of entities) {
    const outPath = `${IMG_DIR}/${item.slug}.jpg`;
    const forceThisItem = FORCE || SELECTED_SLUGS.has(item.slug);
    if (!forceThisItem && fs.existsSync(outPath)) {
      skipped++;
      continue;
    }
    process.stdout.write(`generating ${item.slug}... `);
    let result = await generateImage(visualPrompt(item, item.kind), outPath, authProfiles[authIndex]);
    while (!result.ok && result.status === 429 && authIndex < authProfiles.length - 1) {
      authIndex++;
      process.stdout.write(`quota reached; trying credential profile ${authProfiles[authIndex].label}... `);
      result = await generateImage(visualPrompt(item, item.kind), outPath, authProfiles[authIndex]);
    }
    if (!result.ok) {
      failed++;
      console.log(`failed (${result.status}) ${result.message}`);
      if (result.status === 429) {
        console.log("all configured Cloudflare credential profiles are quota-exhausted; rerun after the reset to continue missing images");
        break;
      }
      continue;
    }
    if (addImageField(item.dataPath, item.slug)) {
      // Field added on first successful generation.
    }
    generated++;
    console.log("ok");
  }

  // Existing files can belong to entities whose data was reset; ensure every present file is referenced.
  for (const item of entities) {
    if (fs.existsSync(`${IMG_DIR}/${item.slug}.jpg`)) addImageField(item.dataPath, item.slug);
  }
  console.log(`done: ${generated} generated, ${skipped} skipped, ${failed} failed`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
