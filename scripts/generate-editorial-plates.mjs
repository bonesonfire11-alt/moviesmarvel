#!/usr/bin/env node
/**
 * Creates original title-specific editorial plates locally when Cloudflare image
 * quota is unavailable. These are cinematic vector illustrations rasterized to
 * JPG: they are not posters, stills, actor likenesses, or franchise artwork.
 */
import fs from "node:fs";
import sharp from "sharp";

const OUT_DIR = "public/img/titles";

const plates = {
  dune: { sky: ["#120c08", "#5b2c12", "#d97706"], scene: "desert", accent: "#facc15", titleHint: "twin-moon desert epic" },
  "dune-prophecy": { sky: ["#080812", "#241532", "#8b5cf6"], scene: "sisterhood", accent: "#c4b5fd", titleHint: "secret order origin story" },
  "ray-gunn-release": { sky: ["#020617", "#0f2d4a", "#38bdf8"], scene: "retroCity", accent: "#f97316", titleHint: "retro-futuristic noir" },
  "coyote-vs-acme-release": { sky: ["#1c0f05", "#7c2d12", "#f97316"], scene: "canyonRoad", accent: "#fde047", titleHint: "desert courtroom comedy" },
  "i-play-rocky-release": { sky: ["#09090b", "#312e81", "#dc2626"], scene: "boxingGym", accent: "#fbbf24", titleHint: "underdog sports drama" },
  "cliff-booth-release": { sky: ["#111827", "#7c2d12", "#f59e0b"], scene: "hollywoodHills", accent: "#67e8f9", titleHint: "sun-faded Hollywood" },
  "angry-birds-3-release": { sky: ["#052e16", "#0f766e", "#84cc16"], scene: "tropicalIsland", accent: "#ef4444", titleHint: "colorful family adventure" },
  "emily-in-paris-season-6-release": { sky: ["#111827", "#6d2a45", "#fb7185"], scene: "parisDawn", accent: "#facc15", titleHint: "Parisian romantic comedy" },
  "jumanji-open-world-release": { sky: ["#04150d", "#14532d", "#16a34a"], scene: "jungleTemple", accent: "#fbbf24", titleHint: "mysterious jungle adventure" },
};

function commonDefs(id, cfg) {
  return `
  <defs>
    <linearGradient id="sky${id}" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stop-color="${cfg.sky[0]}"/>
      <stop offset="0.55" stop-color="${cfg.sky[1]}"/>
      <stop offset="1" stop-color="${cfg.sky[2]}"/>
    </linearGradient>
    <linearGradient id="fade${id}" x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stop-color="#000" stop-opacity="0"/>
      <stop offset="0.72" stop-color="#000" stop-opacity="0.28"/>
      <stop offset="1" stop-color="#020617" stop-opacity="0.92"/>
    </linearGradient>
    <radialGradient id="sun${id}" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#fff7ed" stop-opacity="0.95"/>
      <stop offset="0.35" stop-color="${cfg.accent}" stop-opacity="0.72"/>
      <stop offset="1" stop-color="${cfg.accent}" stop-opacity="0"/>
    </radialGradient>
    <filter id="soft${id}"><feGaussianBlur stdDeviation="12"/></filter>
    <filter id="grain${id}" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="3" stitchTiles="stitch"/>
      <feColorMatrix type="saturate" values="0"/>
      <feComponentTransfer><feFuncA type="table" tableValues="0 0.11"/></feComponentTransfer>
    </filter>
  </defs>`;
}

function frame(id, body) {
  return `
  <rect width="1200" height="675" fill="url(#sky${id})"/>
  ${body}
  <rect width="1200" height="675" fill="url(#fade${id})"/>
  <rect width="1200" height="675" filter="url(#grain${id})" opacity="0.42"/>
  <path d="M0 0H1200V675H0Z" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="2"/>
  <rect x="0" y="0" width="16" height="675" fill="rgba(0,0,0,.45)"/>
  <path d="M8 20v635" stroke="rgba(255,255,255,.28)" stroke-width="2" stroke-dasharray="8 15"/>
  `;
}

const scenes = {
  desert: (id) => `
    <circle cx="910" cy="135" r="78" fill="url(#sun${id})" opacity=".92"/>
    <circle cx="990" cy="108" r="26" fill="#fde68a" opacity=".45" filter="url(#soft${id})"/>
    <path d="M0 420 C170 330 300 345 455 430 C625 522 800 487 1200 342 V675 H0Z" fill="#4a1f0c" opacity=".72"/>
    <path d="M0 500 C190 410 330 420 535 510 C730 596 910 550 1200 442 V675 H0Z" fill="#7c2d12" opacity=".8"/>
    <path d="M0 585 C210 500 410 515 590 586 C805 672 1010 590 1200 520 V675 H0Z" fill="#b45309" opacity=".78"/>
    <path d="M90 520 C310 470 455 520 650 570" fill="none" stroke="#fbbf24" stroke-opacity=".18" stroke-width="3"/>
    <path d="M565 350 C610 310 675 312 725 358 C680 346 625 348 565 350Z" fill="#111827" opacity=".38"/>
  `,
  sisterhood: (id, cfg) => `
    <circle cx="600" cy="284" r="180" fill="none" stroke="${cfg.accent}" stroke-opacity=".28" stroke-width="22"/>
    <circle cx="600" cy="284" r="126" fill="none" stroke="#f8fafc" stroke-opacity=".08" stroke-width="3"/>
    <path d="M290 675V260C290 130 910 130 910 260v415" fill="#090914" opacity=".78"/>
    <path d="M355 675V300c0-82 490-82 490 0v375" fill="#120d20"/>
    ${[390, 480, 570, 660, 750].map((x, i) => `<path d="M${x} 675V345c0-45 42-75 42-75s42 30 42 75v330Z" fill="${i % 2 ? "#1e1530" : "#171025"}" stroke="#7c3aed" stroke-opacity=".22"/>`).join("")}
    <ellipse cx="600" cy="603" rx="255" ry="32" fill="#030712" opacity=".82"/>
    <path d="M318 556h564" stroke="${cfg.accent}" stroke-opacity=".24" stroke-width="2"/>
  `,
  retroCity: (id) => `
    <circle cx="930" cy="150" r="110" fill="url(#sun${id})" opacity=".75"/>
    ${[110, 190, 285, 390, 505, 650, 790, 930, 1050].map((x, i) => `<rect x="${x}" y="${170 + (i % 4) * 40}" width="${58 + (i % 3) * 20}" height="410" fill="#020617" opacity="${0.72 + (i % 2) * .14}"/>`).join("")}
    <path d="M0 405 C230 348 430 388 640 330 C825 280 1025 315 1200 260" fill="none" stroke="#67e8f9" stroke-width="18" stroke-opacity=".3"/>
    <path d="M0 430 C230 374 430 410 640 354 C825 305 1025 338 1200 286" fill="none" stroke="#020617" stroke-width="20"/>
    <path d="M0 532 C270 480 500 538 735 475 C930 425 1080 452 1200 420" fill="none" stroke="#f97316" stroke-width="9" stroke-opacity=".38"/>
    ${[140, 255, 372, 520, 682, 815, 1002].map((x, i) => `<rect x="${x}" y="${390 + (i % 3) * 18}" width="78" height="5" fill="${i % 2 ? "#38bdf8" : "#f97316"}" opacity=".55"/>`).join("")}
    <rect y="505" width="1200" height="170" fill="#030712" opacity=".72"/>
  `,
  canyonRoad: (id) => `
    <circle cx="905" cy="130" r="105" fill="url(#sun${id})" opacity=".86"/>
    <path d="M0 360 L120 210 L265 320 L390 188 L530 352 L0 675Z" fill="#431407" opacity=".8"/>
    <path d="M1200 350 L1050 195 L918 310 L820 230 L695 352 L1200 675Z" fill="#7c2d12" opacity=".82"/>
    <path d="M470 675 L570 350 H640 L760 675Z" fill="#1f1712" opacity=".86"/>
    <path d="M600 675 L603 350" stroke="#fde047" stroke-width="9" stroke-dasharray="36 34" opacity=".72"/>
    <path d="M0 555 C250 480 390 520 570 470 C730 425 935 465 1200 392V675H0Z" fill="#b45309" opacity=".45"/>
  `,
  boxingGym: () => `
    <rect x="170" y="130" width="860" height="440" rx="8" fill="#09090b" opacity=".72"/>
    <path d="M180 205h840M180 315h840M180 425h840" stroke="#f8fafc" stroke-opacity=".09" stroke-width="6"/>
    <path d="M180 130v440M1020 130v440" stroke="#fbbf24" stroke-opacity=".22" stroke-width="10"/>
    <path d="M600 110v145" stroke="#d6d3d1" stroke-opacity=".52" stroke-width="8"/>
    <path d="M548 255c0-26 104-26 104 0v148c0 72-104 72-104 0Z" fill="#7f1d1d"/>
    <path d="M548 310c35 20 69 20 104 0M548 376c35 18 69 18 104 0" stroke="#fbbf24" stroke-opacity=".34" stroke-width="7"/>
    <ellipse cx="600" cy="575" rx="335" ry="45" fill="#111827" opacity=".78"/>
    <path d="M300 180L90 70M900 180l210-110" stroke="#e0f2fe" stroke-opacity=".15" stroke-width="24"/>
  `,
  hollywoodHills: (id) => `
    <circle cx="880" cy="155" r="112" fill="url(#sun${id})" opacity=".82"/>
    <path d="M0 432 C180 360 345 400 505 345 C720 270 900 355 1200 268V675H0Z" fill="#111827" opacity=".66"/>
    <path d="M0 520 C260 432 420 505 640 420 C820 350 1020 430 1200 360V675H0Z" fill="#422006" opacity=".72"/>
    <path d="M0 616 C210 535 415 610 600 548 C815 475 1010 560 1200 505V675H0Z" fill="#713f12"/>
    <path d="M880 318v-125m0 0h92m-92 42h72m-72 42h52" stroke="#111827" stroke-width="12" stroke-linecap="round" opacity=".78"/>
    <path d="M120 590 C400 512 655 618 1060 500" fill="none" stroke="#fde68a" stroke-width="9" stroke-opacity=".35"/>
    <path d="M120 616 C400 538 655 642 1060 526" fill="none" stroke="#111827" stroke-width="14" stroke-opacity=".8"/>
  `,
  tropicalIsland: (id) => `
    <circle cx="940" cy="130" r="115" fill="url(#sun${id})" opacity=".74"/>
    ${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M${80 + i * 185} 565 C${120 + i * 185} 390 ${210 + i * 185} 255 ${335 + i * 185} 190 C${270 + i * 185} 350 ${240 + i * 185} 470 ${235 + i * 185} 675Z" fill="${i % 2 ? "#166534" : "#14532d"}" opacity=".72"/>`).join("")}
    <path d="M0 505 C230 420 410 500 615 430 C815 362 1000 465 1200 382V675H0Z" fill="#0f766e" opacity=".62"/>
    <path d="M0 585 C210 530 450 600 680 532 C900 468 1040 555 1200 515V675H0Z" fill="#052e16"/>
    <ellipse cx="410" cy="528" rx="98" ry="20" fill="#fbbf24" opacity=".32"/>
    <path d="M360 530 C380 440 425 385 475 350" fill="none" stroke="#854d0e" stroke-width="16" stroke-linecap="round" opacity=".55"/>
    <path d="M475 350 C430 410 410 470 440 535" fill="none" stroke="#854d0e" stroke-width="13" stroke-linecap="round" opacity=".45"/>
  `,
  parisDawn: (id) => `
    <circle cx="935" cy="140" r="105" fill="url(#sun${id})" opacity=".88"/>
    <path d="M0 445h1200v230H0Z" fill="#111827" opacity=".72"/>
    ${[0, 1, 2, 3, 4, 5, 6].map((i) => `<path d="M${i * 190 - 40} 445 L${i * 190 + 75} 350 L${i * 190 + 190} 445Z" fill="${i % 2 ? "#27272a" : "#18181b"}"/><rect x="${i * 190 + 32}" y="405" width="28" height="38" fill="#facc15" opacity="${i % 2 ? ".35" : ".2"}"/>`).join("")}
    <path d="M820 440 C835 330 875 250 915 212 C950 285 973 355 990 440" fill="none" stroke="#1f2937" stroke-width="20" stroke-linecap="round"/>
    <path d="M850 355h92M833 440h142" stroke="#f9a8d4" stroke-opacity=".25" stroke-width="7"/>
    <path d="M130 570c40-45 85-45 125 0M205 570v-75" stroke="#fb7185" stroke-opacity=".34" stroke-width="8" fill="none"/>
    <path d="M90 610h980" stroke="#facc15" stroke-opacity=".18" stroke-width="5" stroke-dasharray="24 22"/>
  `,
  jungleTemple: (id) => `
    <circle cx="930" cy="115" r="95" fill="url(#sun${id})" opacity=".72"/>
    <path d="M430 570V330l70-70h200l70 70v240Z" fill="#1c1917" opacity=".82"/>
    <path d="M500 570V390c0-60 200-60 200 0v180Z" fill="#030712" opacity=".86"/>
    <path d="M410 345h380M455 280h290" stroke="#a16207" stroke-opacity=".35" stroke-width="18"/>
    ${[0, 1, 2, 3, 4].map((i) => `<path d="M${80 + i * 260} 0 C${30 + i * 260} 180 ${120 + i * 260} 290 ${70 + i * 260} 675" fill="none" stroke="${i % 2 ? "#166534" : "#14532d"}" stroke-width="${32 + i * 3}" opacity=".66"/>`).join("")}
    <path d="M0 570 C220 515 430 605 620 535 C825 460 1020 570 1200 500V675H0Z" fill="#052e16" opacity=".82"/>
    <path d="M530 250 L600 130 L670 250" fill="none" stroke="#fbbf24" stroke-opacity=".26" stroke-width="10"/>
  `,
};

function svgFor(slug, cfg, index) {
  const id = `p${index}`;
  const scene = scenes[cfg.scene](id, cfg);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675">${commonDefs(id, cfg)}${frame(id, scene)}
  <g opacity=".2"><text x="72" y="610" font-family="Arial Black,Arial,sans-serif" font-size="28" letter-spacing="8" fill="#fff">MOVIESMARVEL</text></g>
  <g opacity=".36"><text x="72" y="94" font-family="Arial,sans-serif" font-size="20" letter-spacing="4" fill="#fff">${cfg.titleHint.toUpperCase()}</text></g>
  </svg>`;
}

function addImageField(dataPath, slug) {
  const imageLine = `    image: "/img/titles/${slug}.jpg",`;
  let text = fs.readFileSync(dataPath, "utf8");
  const objectStart = text.indexOf(`slug: "${slug}",`);
  if (objectStart < 0) return false;
  const newline = text.includes("\r\n") ? "\r\n" : "\n";
  const objectEnd = text.indexOf(`${newline}  },`, objectStart);
  const objectText = text.slice(objectStart, objectEnd);
  if (objectText.includes("image:")) return false;
  const marker = `slug: "${slug}",${newline}`;
  text = text.replace(marker, `${marker}${imageLine}${newline}`);
  fs.writeFileSync(dataPath, text);
  return true;
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const entries = Object.entries(plates);
  for (const [index, [slug, cfg]] of entries.entries()) {
    const out = `${OUT_DIR}/${slug}.jpg`;
    const svg = svgFor(slug, cfg, index);
    await sharp(Buffer.from(svg)).jpeg({ quality: 88, mozjpeg: true }).toFile(out);
    const dataPath = slug === "dune" ? "data/movies.ts" : slug === "dune-prophecy" ? "data/series.ts" : "data/release-radar.ts";
    addImageField(dataPath, slug);
    console.log(`created ${out}`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
