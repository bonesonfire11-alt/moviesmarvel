# MoviesMarvel — project conventions

Next.js App Router + TypeScript + Tailwind v4 editorial movie publication. No paid movie metadata APIs and no scraped copyrighted posters/stills.

## Editorial model

- Content is local and curated in `data/articles.ts`; movie entities are in `data/movies.ts`; series entities are in `data/series.ts`.
- Articles use `/articles/[slug]`; hubs `/reviews`, `/best`, `/explainers`, and `/guides` filter by type.
- Movie pages use `/movies/[slug]` and series pages use `/series/[slug]`; they link related coverage through `movieSlugs` and `seriesSlugs`.
- `/latest` is powered by the manually curated `data/release-radar.ts`; do not turn it into automated scraped release spam.
- Franchise hubs use `/franchises/[slug]` and curated data in `data/franchises.ts`. Add a franchise only when the watch order, entry-point guidance, themes, related entities, and related articles are substantial enough to justify a real hub.
- Genre hubs use `/genres/[slug]`; genres are defined in `data/genres.ts`.
- Never scrape IMDb, TMDB, Wikipedia, posters, film stills, or other websites into this project.
- Use original artwork through `components/cards/editorial-art.tsx`; local environment-only generated images live in `public/img/titles` and must never include readable text, logos, actor likenesses, copyrighted character designs, or franchise iconography. Regenerate with `npm run generate:visuals` only when credentials are available. Cloudflare credentials live only in `.env.local`; the generator supports numbered fallback pairs through `CF_API_TOKEN_5`/`CF_ACCOUNT_ID_5`. Never paste token values into chat, source files, commits, or logs. After a visual audit, regenerate only flagged images with `npm run generate:visuals:audit` rather than using `--force` across the whole library.
- Reviews should be human-verified before publication. Do not falsely imply the publisher watched a film. Edit seeded drafts, replace the sample author personas in `data/authors.ts` with accurate accountable bylines, and maintain `app/editorial-policy/page.tsx` honestly. Never add invented credentials or claims a real editor cannot stand behind.

## Design system

- Dark cinematic theme, amber `#fbbf24` accent, cyan secondary.
- Avoid Marvel/Disney-style red-and-white comic branding; MoviesMarvel is independent and not affiliated with Marvel or studios.
- Shared primitives: `Container`, `PageHeader`, `ButtonLink`, `ScoreBadge`, `ArticleCard`, `MovieCard`.

## Verification

Run `npm run validate:content && npm run typecheck && npm run lint && npm run build` before deploy.

## AdSense

- Ad script activates only when `NEXT_PUBLIC_ADSENSE_CLIENT` exists.
- `ads.txt` activates only when `ADSENSE_PUBLISHER_ID` exists.
- Do not enable ad placeholders or scripts before AdSense approval.
