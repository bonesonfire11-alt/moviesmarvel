# MoviesMarvel

A zero-API, AdSense-oriented editorial movie website built with Next.js, TypeScript, and Tailwind CSS.

It includes:

- Original local movie and series database pages
- Reviews with scores, strengths, limitations, verdicts, and structured data
- Ending explainers, ranked recommendations, viewing guides, and a manually curated latest-release radar
- Genre hubs and client-side search across movies, series, and articles
- RSS feed, sitemap, robots.txt, metadata, and JSON-LD
- About, Contact, Editorial Policy, Privacy Policy, and Terms pages
- Original typographic artwork instead of copyrighted posters or film stills

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Verify before deployment

```bash
npm run validate:content
npm run typecheck
npm run lint
npm run build
```

`validate:content` checks duplicate slugs, missing entity references, article depth, structured editorial fields, release-radar links, palette values, and low-quality cliché phrases.

## Edit content

- Movies: `data/movies.ts`
- Series: `data/series.ts`
- Articles: `data/articles.ts`
- Latest-release radar: `data/release-radar.ts`
- Genres: `data/genres.ts`
- Author profile: `data/authors.ts`
- Contact email and domain settings: `lib/site.ts`

The seeded articles are original drafts intended to launch the structure, but they should not be treated as finished professional criticism. Before public launch, watch or rewatch the films, fact-check credits and claims, edit the opinions into your own voice, and replace the generic editorial-desk biography with real author information.

## AdSense setup

Do not enable ads before approval.

1. Deploy the site publicly on `moviesmarvel.com`.
2. Configure a working contact email and replace the placeholder author biography.
3. Add enough original articles that the site does not look thin or automatically generated.
4. Apply for AdSense.
5. After approval, add these environment variables in Vercel:

```bash
NEXT_PUBLIC_ADSENSE_CLIENT=ca-pub-yourid
ADSENSE_PUBLISHER_ID=pub-yourid
```

6. Redeploy. The ad script will load automatically and `/ads.txt` will become available.

A consent-management platform may be required for visitors in regions covered by GDPR/UK GDPR or similar laws. The current privacy policy is a practical starting point, not legal advice.

## GitHub setup

After creating an empty GitHub repository:

```bash
git init
git add .
git commit -m "Initial MoviesMarvel publication"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```

Use your own repository URL. Do not commit `.env.local` or real secret values.

## Important brand note

MoviesMarvel is positioned as a general independent movie publication. It is not affiliated with Marvel or Disney. Avoid comic-book trade dress, Marvel-style logos, or editorial positioning that implies affiliation.
