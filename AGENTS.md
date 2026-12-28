# MoviesMarvel — project conventions

Next.js App Router + TypeScript + Tailwind v4 editorial movie publication. No paid movie metadata APIs and no scraped copyrighted posters/stills.

## Editorial model

- Content is local and curated in `data/articles.ts`; movie entities are in `data/movies.ts`; series entities are in `data/series.ts`.
- Articles use `/articles/[slug]`; `/articles` is the complete archive, while `/reviews`, `/best`, `/compare`, `/explainers`, and `/guides` filter by type.
- Movie pages use `/movies/[slug]` and series pages use `/series/[slug]`; they link related coverage through `movieSlugs` and `seriesSlugs`.
- `/latest` is powered by the manually curated `data/release-radar.ts`; do not turn it into automated scraped release spam. Every release must carry verification metadata (`state`, `lastCheckedAt`, `sourceName`, `sourceUrl`) and a status consistent with its `sortDate`.
- Hot-release commissioning is planned in `data/content-calendar.ts`; inspect it with `npm run content:calendar` before writing release coverage. The workflow uses pre-release, release-day, spoiler-window, follow-up, and evergreen-update stages. Never backdate missed windows or imply a release was watched before legitimate availability.
- Franchise hubs use `/franchises/[slug]` and curated data in `data/franchises.ts`. Add a franchise only when the watch order, entry-point guidance, themes, related entities, and related articles are substantial enough to justify a real hub.
- Genre hubs use `/genres/[slug]`; `/genres` is the index. Genres are defined in `data/genres.ts`.
- Never scrape IMDb, TMDB, Wikipedia, posters, film stills, or other websites into this project.
- Use original artwork through `components/cards/editorial-art.tsx`; local environment-only generated images live in `public/img/titles` and must never include readable text, logos, actor likenesses, copyrighted character designs, or franchise iconography. Regenerate with `npm run generate:visuals` only when credentials are available. Cloudflare credentials live only in `.env.local`; the generator supports numbered fallback pairs through `CF_API_TOKEN_5`/`CF_ACCOUNT_ID_5`. Never paste token values into chat, source files, commits, or logs. After a visual audit, regenerate only flagged images with `npm run generate:visuals:audit` rather than using `--force` across the whole library.
- Reviews should be human-verified before publication. Do not falsely imply the publisher watched a film. Edit seeded drafts and maintain `app/editorial-policy/page.tsx` honestly. Bylines in `data/authors.ts` are transparent collective editorial desks, not invented people. Replace a desk with a named person only when the real role, biography, and credentials can be verified. Never add invented credentials or claims a real editor cannot stand behind.

## Design system

- Dark cinematic theme, amber `#fbbf24` accent, cyan secondary.
- Avoid Marvel/Disney-style red-and-white comic branding; MoviesMarvel is independent and not affiliated with Marvel or studios.
- Shared primitives: `Container`, `PageHeader`, `ButtonLink`, `ScoreBadge`, `ArticleCard`, `MovieCard`.

## Repository and deployment

- The only GitHub repository is `https://github.com/bonesonfire11-alt/moviesmarvel`.
- Commit as `bonesonfire11-alt <bonesonfire11@gmail.com>` for this project. The machine-wide git identity belongs to a different account, so pass the identity per commit with `git -c user.name="bonesonfire11-alt" -c user.email="bonesonfire11@gmail.com" commit ...` rather than changing global git config.
- Production deploys through the GitHub-connected `bones13/moviesmarvel` Vercel project when `main` is pushed. Do not use the deleted duplicate `infinity-86c2/moviesmarvel` project or any `velvacart-eng`/Infinity-team Vercel link.
- The local `.vercel` link was removed intentionally. If a manual deploy is ever required, authenticate as the correct `bones13` Vercel account and relink only that project.

## Analytics and search verification

- Vercel Web Analytics is integrated through `@vercel/analytics` but renders only when `NEXT_PUBLIC_VERCEL_ANALYTICS=true` is set in the deployment environment. Enable Web Analytics in the correct `bones13/moviesmarvel` Vercel dashboard before setting that variable, then redeploy.
- `GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION` are optional Vercel environment variables emitted as HTML verification tags by `app/layout.tsx`. Never commit token values to the repository.
- Existing analytics custom events are `choose_completed`, `watchlist_saved`, and `watchlist_removed`. Do not add identity-bearing analytics properties.

## Verification

Run `npm run validate:content && npm run typecheck && npm run lint && npm run build` before deploy.

For deeper QA, start `npm run dev`, then run `npm run audit:site`, `npm run audit:responsive`, and `npm run audit:deep`. Each accepts a base URL override such as `http://localhost:3001` or a production URL. The browser audits require a local Chrome or Edge executable; set `CHROME_PATH` if the standard Windows install paths do not apply.

## AdSense

- Ad verification loader and `google-adsense-account` meta tag activate only when `NEXT_PUBLIC_ADSENSE_CLIENT` exists.
- `ads.txt` activates only when `ADSENSE_PUBLISHER_ID` exists.
- Do not enable ad placeholders, ad units, or Auto Ads before approval. During Google's site review, the verification loader/ads.txt must be active with the real publisher ID.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Long-form editorial (deepDive)

- Movie/series entities support optional `deepDive: [{heading, paragraphs[]}]` — rendered as proper prose sections on entity pages. Validator requires 250+ words per entry.
- Quality bar (non-negotiable): specific craft analysis, emotional core, honest caveats, decision-useful viewing guidance. Never padded generic copy. Structure used in the flagship batch: (1) craft/what the work is doing formally, (2) emotional core/why it connects, (3) honest weaknesses + who it's for.
- Flagship batch completed: severance, the-boys, andor, the-bear, squid-game, wednesday, fallout, tulsa-king, shogun, blade-runner-2099, stranger-things, the-last-of-us (series) + kpop-demon-hunters, avengers-doomsday (movies).
- COVERAGE COMPLETE 2026-01: all 72 catalog entities carry deepDive. Maintenance lane: every NEW entity must ship with one from day one; refresh existing entries when new seasons/films materially change the picture; upcoming-release entries (anticipation-framed) must be converted to full verdicts within days of legitimate availability — never before.

## Engagement & growth systems (2026-01)

- **Polls**: rows in the `polls` table (Neon project `moviesmarvel-engage`, id noisy-firefly-19287525). Rotation = flip `active` flags; add new polls as SQL inserts. Keep at least one poll tied to the current release calendar; refresh every 1-2 weeks.
- **Ratings**: entity pages show MoviesMarvel score vs reader aggregate side by side (StarRating editorialScore prop). Divergence copy drives comments — do not remove.
- **Comments**: pass `discussionPrompt` — verdict-anchored prompts measurably drive volume.
- **Newsletter**: "The Sunday Watchlist" — capture form in footer (`components/newsletter-form.tsx` → `/api/newsletter` → Resend audience). Sending is manual/curated via Resend broadcasts; weekly cadence is the promise, do not over-send.
- **Versus pages**: `/versus/[slug]` programmatic head-to-heads in `data/versus.ts`. Every pair needs genuine verdict copy (never template filler). Cross-links appear automatically in entity sidebars. Add pairs when both entities exist and the debate is real search demand.

## AdSense readiness

Infra is pre-built: `NEXT_PUBLIC_ADSENSE_CLIENT` activates the verification loader/meta tag and `ADSENSE_PUBLISHER_ID` activates ads.txt. Use only the real publisher ID supplied through the owner's AdSense application. Verification infrastructure must be live during review; ad units, placeholders, and Auto Ads wait until approval.

## Growth-system lanes (added during the engagement build-out)

### Personalization (no accounts — deliberate)

- `/api/ratings/mine` returns the caller's own ratings + global consensus by fingerprint. `lib/use-my-ratings.ts` is the client hook.
- `components/personal/because-you-rated.tsx` renders the personalized homepage rail — it renders NOTHING until the reader has rated at least one title 4+ stars. Never wrap it in forced visibility.
- `/my-taste` (`components/personal/taste-profile.tsx`) is the reader's private taste profile. It is `noindex` — it is a retention/engagement surface, not an SEO asset.
- The fingerprint model (salted IP+UA hash) is the correct scale-appropriate identity. Do not add user accounts — friction would kill the lightweight engagement loop (documented skip decision).

### Engagement inventory

- Star ratings: `components/engage/star-rating.tsx` + `/api/ratings`. `aggregateRating` schema is injected into movie/series JSON-LD once an entity reaches 5+ votes (`lib/ratings-db.ts`); entity pages are ISR (`revalidate = 86400`) so schema refreshes daily.
- Comments: `/api/comments` with rate limiting + moderation. Reactions (`/api/comments/react`, table `comment_reactions`) are agree-upvotes, toggleable, optimistic UI. Comments are sorted reactions-first.
- Polls: `/api/polls` + `/polls` archive (`/api/polls/archive`). EDITORIAL LANE: rotate the active poll weekly, tied to the release calendar — closing one means setting `active=false` in Neon and inserting the next question. Closed polls stay visible in the archive with final verdicts; when a poll closes with a decisive result, consider a mini-article covering the outcome (engagement-to-content flywheel).
- Watchlists: localStorage (`moviesmarvel-watchlist-v1`) + shareable snapshots (`/api/watchlist-share`, table `shared_watchlists`, public pages at `/w/[id]`). Shared pages are the viral loop — keep them fast and clean.
- Spoiler gates remember reader preference in localStorage (`moviesmarvel-spoiler-open`) — the "always reveal" opt-in is per-device, reversible from any revealed gate.

### Google Discover optimization

- `max-image-preview: large` is set at the root layout; every entity/article passes 1200px-wide og images. Do not regress either — Discover eligibility depends on both.
- Discover traffic rewards freshness + emotionally compelling headlines on trending entertainment events. The velocity lane below feeds it.

### Velocity coverage lane (standing)

When a trailer drops, casting breaks, a finale airs, or a renewal/cancellation lands for a covered franchise or entity: same-day publish a short breakdown article (600-900 words is fine — velocity matters more than length here), internally link the relevant entity pages, and update the entity's deepDive if the news materially changes its context. The anticipation entities (Odyssey, Dune Part Three, Doomsday, Brand New Day) are pre-indexed assets — convert each to a full verdict within days of release. Never fake having watched something unreleased; anticipation framing is the house style.

### Where-to-watch verification lane (quarterly)

- `npm run audit:availability` — mechanical pass: broken entity links in platform picks, cross-platform duplicates flagged for verification, dead-end wiring coverage per platform. Run in every content session; it must exit 0 before shipping platform changes.
- Quarterly manual pass (calendar it): for each platform's hero picks, open the platform's live catalog/search and confirm the title is actually streaming there in the US. Correct or remove stale attributions — wrong where-to-watch info erodes editorial trust faster than any other error class.

### Entity expansion lane

- `npm run audit:availability` reports the dead-end inventory. Convert dead-end picks to full entities in priority order of search demand. Every new entity MUST ship with: logline/synopsis/whyWatch/verdict, deepDive (250+ words enforced by validator), viewing guidance entry, and a generated image passing the visual audit (no text, no people, no franchise iconography).

### Documented skip decisions

- **User accounts**: skipped deliberately. Fingerprint-based identity covers ratings/polls/comments/reactions with zero signup friction; accounts would suppress participation volume at this stage.
- **Forum**: skipped. Comments-per-entity is the correct community surface at current scale; forums need moderation staff the publication doesn't have.
- **Native app**: skipped permanently for a content publication — the web is the product; installable PWA polish may be revisited but is not prioritized.
