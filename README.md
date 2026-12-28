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

`generate:visuals` creates original environment-only editorial artwork locally through Cloudflare Workers AI when credentials are available; generated files live in `public/img/titles` and are committed like normal assets. It supports up to five credential pairs (`CF_API_TOKEN`/`CF_ACCOUNT_ID`, then numbered pairs such as `CF_API_TOKEN_2`/`CF_ACCOUNT_ID_2`) and moves to the next configured profile if one reaches its daily Workers AI quota. `generate:visuals:audit` regenerates the currently flagged weakest images only. `validate:content` checks duplicate slugs, missing entity references, article depth, franchise-hub links, structured editorial fields, release-radar links and verification metadata, release coverage plans, palette values, and low-quality cliché phrases. `content:calendar` prints the current hot-release coverage queue computed from release dates and the T-10/T+0/T+2/T+7/T+21 workflow.

## Edit content

- Movies: `data/movies.ts`
- Series: `data/series.ts`
- Articles: `data/articles.ts`
- Latest-release radar: `data/release-radar.ts`
- Hot-release coverage workflow and queue: `data/content-calendar.ts` plus `npm run content:calendar`
- Franchise hubs and watch-order guides: `data/franchises.ts`
- Genres: `data/genres.ts`
- Editorial desks and masthead: `data/authors.ts` plus `/authors`
- Contact email and domain settings: `lib/site.ts`

The seeded articles are original drafts intended to launch the structure, but they should not be treated as finished professional criticism. Before public launch, watch or rewatch the films, fact-check credits and claims, and edit the opinions into your own voice. Bylines currently use transparent collective editorial desks rather than invented people. Replace a desk with a named person only when that person's role, biography, and credentials can be stated accurately.

## Production deployment and Search Console

The only GitHub repository is `https://github.com/bonesonfire11-alt/moviesmarvel`. Production deploys through the GitHub-connected `bones13/moviesmarvel` Vercel project when `main` is pushed.

Do not use the deleted duplicate `infinity-86c2/moviesmarvel` Vercel project or any `velvacart-eng`/Infinity-team Vercel link. The local `.vercel` project link was removed intentionally. If a manual deployment is ever required, authenticate as the correct `bones13` Vercel account and relink only that project.

For Google Search Console, create the property in Search Console, copy the HTML-tag verification token, and set `GOOGLE_SITE_VERIFICATION` in the correct `bones13` Vercel project. The root layout already emits the verification meta tag when that variable exists. Redeploy, verify the property, then submit `https://www.moviesmarvel.com/sitemap.xml`.

For Bing Webmaster Tools, copy the HTML-tag verification token and set `BING_SITE_VERIFICATION` in the same Vercel project; the layout emits it as `msvalidate.01`. Submit the same sitemap there after verification.

The site can use Vercel Web Analytics for aggregate pageview and interaction measurement. Open the correct `bones13/moviesmarvel` project in Vercel, go to **Analytics**, click **Enable**, then set `NEXT_PUBLIC_VERCEL_ANALYTICS=true` in the project environment and redeploy. The explicit environment gate prevents local/non-Vercel test servers from logging missing `/_vercel/insights/script.js` requests. Custom events currently cover decision-quiz completion and watchlist saves/removals; they contain content type/slug metadata, not account or identity data.

## AdSense setup

Do not enable ad placeholders, ad units, or Auto Ads before approval. The ownership-verification loader and `ads.txt` are different: Google requires a verification method during the site review.

1. Deploy the site publicly on `moviesmarvel.com`.
2. Configure a working contact email and keep bylines accurate: either transparent editorial desks or verified real people, never invented staff biographies.
3. Add enough original articles that the site does not look thin or automatically generated.
4. Apply for AdSense and copy the publisher ID Google provides for the site.
5. Add these environment variables in the correct `bones13/moviesmarvel` Vercel project, then redeploy:

```bash
NEXT_PUBLIC_ADSENSE_CLIENT=ca-pub-yourid
ADSENSE_PUBLISHER_ID=pub-yourid
```

The first variable emits the AdSense loader and the `google-adsense-account` verification meta tag; the second emits `ads.txt`. After Google verifies ownership and approves the site, configure ad serving inside the AdSense dashboard.

6. In AdSense, confirm verification and request the site review. Do not enable ad units or Auto Ads until approval.

A consent-management platform may be required for visitors in regions covered by GDPR/UK GDPR or similar laws. The current privacy policy is a practical starting point, not legal advice.

## GitHub setup

The canonical remote is:

```bash
git remote add origin https://github.com/bonesonfire11-alt/moviesmarvel.git
```

Push only to `bonesonfire11-alt/moviesmarvel`. Do not commit `.env.local` or real secret values.

## Important brand note

MoviesMarvel is positioned as a general independent movie publication. It is not affiliated with Marvel or Disney. Avoid comic-book trade dress, Marvel-style logos, or editorial positioning that implies affiliation.
