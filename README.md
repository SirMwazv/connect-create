# Connect&Create

A marketplace that connects **Zimbabwean brands** with **content creators**. Built as a working MVP from the Connect&Create business proposal: instead of a slide deck, a live product you can click through.

**Live:** https://connect-create.mwazvitam.workers.dev

All rates, budgets and pipeline values are in **USD** — creators in Harare, Bulawayo, Mutare, Gweru, Victoria Falls, Chitungwiza and remote.

## What's in it

| Surface | What it does |
| --- | --- |
| **Discover** | Featured creators and open briefs, with a brand/creator lens toggle |
| **Creators** | 15 seeded Zimbabwean profiles, search + filters for niche, city, platform, rate ceiling and availability, sortable |
| **Creator profile** | Portfolio case studies with results, USD rate card, availability, collaboration history, invite-to-brief flow |
| **Brands** | Brand profiles with values, target audience and collaboration goals; open briefs per brand |
| **Briefs** | Browse/filter briefs, post a new brief, see matched creators ranked by fit |
| **Collaborations** | Kanban pipeline across Invited → Negotiating → In progress → Delivered → Paid, persisted server-side |
| **Community** | Threads and replies on rates, contracts, pitching and late payments |

Matching scores are computed on the server from niche match, city, budget fit and availability.

## Design

The public site and app surfaces use the [design-taste-frontend](https://github.com/Leonxlnx/taste-skill) kit (tasteskill 2.5), vendored under `public/taste/`: Host Grotesk with JetBrains Mono, a cool-grey and cobalt palette, pill buttons, one section per screen on the landing page, a UI-collage hero, a liquid-type statement moment, and the kit's motion layer for hover, press and the hero entrance. Copy is written to the kit's rules (category-first h1, one hard fact on the first screen, verb-and-object buttons).

## Stack

- **Frontend:** React 18 + Vite, hand-written CSS (no UI framework)
- **API:** Cloudflare Worker (single `worker/index.js` router)
- **Database:** Cloudflare D1 (SQLite)
- **Hosting:** Cloudflare Workers static assets

## Run locally

```bash
npm install
npm run db:migrate:local   # create local D1 schema + Zimbabwe demo data
npm run dev:api            # Worker on :8787
npm run dev                # Vite on :5173, proxies /api -> :8787
```

## Deploy

```bash
npx wrangler d1 create connect-create          # copy the database_id into wrangler.jsonc
npm run db:migrate:remote                      # apply schema + seed
npm run deploy                                 # vite build + wrangler deploy
```

`wrangler.jsonc` already points at the live D1 database for this deployment. It serves `dist/` as SPA assets and routes `/api/*` to the Worker first. Static assets are free; the API and D1 run on the Workers free plan.

## API

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/api/stats` | Counts and open-brief value for the landing page |
| GET | `/api/creators` | All creators with portfolio counts |
| GET | `/api/creators/:id` | Profile, portfolio, collaboration history |
| GET | `/api/brands`, `/api/brands/:id` | Brand list and profile with briefs |
| GET | `/api/briefs`, `/api/briefs/:id` | Brief feed; detail includes ranked matches |
| POST | `/api/briefs` | Create a brief |
| GET/POST | `/api/collabs` | Pipeline with creator + brief joined |
| PATCH | `/api/collabs/:id` | Move a collaboration to another status |
| GET/POST | `/api/threads` | Community threads |
| GET | `/api/threads/:id` | Thread with replies |
| POST | `/api/threads/:id/posts` | Reply to a thread |

There is no auth in the MVP: it is a demo surface with seeded personas. The same object model (brand → brief → collaboration → creator) is what a production build would put behind authentication.

## Data model

`creators` · `creator_work` · `brands` · `briefs` · `collabs` · `threads` · `posts` — see `migrations/0001_init.sql`, which also contains the Zimbabwe demo seed data.

Seeded brands: Nhaka Skincare, Zambezi Roast, Mosi Bank, Nyati Athletics, Imba Homes, Sarura Mobile.

## Demo script

1. **Discover** — flip the Brand/Creator toggle on the landing page.
2. **Creators** — filter Beauty & Skincare, open a profile, note the portfolio and USD rate card.
3. **Briefs** — open *December barrier-repair campaign*, see match scores, invite a creator.
4. **Collaborations** — move that creator up the pipeline; reload to prove it persisted.
5. **Post a brief** — publish your own in USD; it joins the feed and gets its own match list.
6. **Community** — start a thread, reply to it.
