# MoviesMarvel

A zero-API, AdSense-oriented editorial movie website built with Next.js, TypeScript, and Tailwind CSS.

It includes:

- Original local movie and series database pages
- Reviews with scores, strengths, limitations, verdicts, and structured data
- Ending explainers, ranked recommendations, viewing guides, and a manually curated latest-release radar
- Genre hubs and client-side search across movies, series, and articles
- RSS feed, sitemap, robots.txt, metadata, and JSON-LD
- About, Contact, Editorial Policy, Privacy Policy, and Terms pages
- Original locally generated cinematic editorial artwork instead of copyrighted posters or film stills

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

`generate:visuals` creates original environment-only editorial artwork locally through Cloudflare Workers AI when credentials are available; generated files live in `public/img/titles` and are committed like normal assets. It supports up to five credential pairs (`CF_API_TOKEN`/`CF_ACCOUNT_ID`, then numbered pairs such as `CF_API_TOKEN_2`/`CF_ACCOUNT_ID_2`) and moves to the next configured profile if one reaches its daily Workers AI quota. `generate:visuals:audit` regenerates the currently flagged weakest images only. `validate:content` checks duplicate slugs, missing entity references, article depth, franchise-hub links, structured editorial fields, release-radar links, palette values, and low-quality cliché phrases.

## Edit content

- Movies: `data/movies.ts`
- Series: `data/series.ts`
- Articles: `data/articles.ts`
- Latest-release radar: `data/release-radar.ts`
- Franchise hubs and watch-order guides: `data/franchises.ts`
- Genres: `data/genres.ts`
- Author personas and masthead: `data/authors.ts` plus `/authors`
- Contact email and domain settings: `lib/site.ts`

The seeded articles are original drafts intended to launch the structure, but they should not be treated as finished professional criticism. Before public launch, watch or rewatch the films, fact-check credits and claims, edit the opinions into your own voice, and replace the sample editorial personas in `data/authors.ts` with accurate information for the real people responsible for publication. Do not keep invented names, biographies, or credentials as if they were real staff.

## Production deployment and Search Console

The project can be deployed with `vercel deploy --prod --yes` after linking the local directory to the correct Vercel project. If `moviesmarvel.com` is already attached to another Vercel account or team, remove or transfer it there before adding it to the production project; Vercel cannot attach one domain to two contexts.

For Google Search Console, create the property in Search Console, copy the HTML-tag verification token, and set `GOOGLE_SITE_VERIFICATION` in Vercel. The root layout already emits the verification meta tag when that variable exists. Redeploy, verify the property, then submit `https://www.moviesmarvel.com/sitemap.xml`.

## AdSense setup

Do not enable ads before approval.

1. Deploy the site publicly on `moviesmarvel.com`.
2. Configure a working contact email and replace the sample author personas with accurate, accountable bylines.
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
