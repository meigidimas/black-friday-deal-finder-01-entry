# Bargain Beacon — Black Friday Deal Finder

[![black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/meigidimas/black-friday-deal-finder-01-entry/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/meigidimas/black-friday-deal-finder-01-entry/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

A Black Friday and Cyber Monday deal finder built for [make.fun's black-friday-deal-finder-01 bounty](https://make.fun/bounty/black-friday-deal-finder-01).

## What it is

Bargain Beacon is a static site that lists real Black Friday deals the maker found and checked on 28 Nov 2026 — 40 deals from 5 stores (Amazon, Walmart, Best Buy, Target and Hulu), each with its product, store, sale price, usual price, discount, a link to the product at that store, when the price was checked, and where it was read.

Every deal carries an honest verdict:

- **New low** — the lowest price the source reports for the product
- **Strong deal** — a deep cut on a current product
- **Routine sale** — a small cut, or a price seen often

The board has working search and filters by category, store and minimum discount, sorting by discount, saving, price or new lows first, and a detail page for each deal that compares the same product across stores.

## How the deals were checked

Each price was read on 28 Nov 2026 at 06:45 UTC in a deals source that names the store (The Shortcut, The Verge, Wirecutter, TradingView/Benzinga, Target and Walmart roundups, and a live price check from 27 Nov 2026). The source is named on every deal's page. No price was invented: where a source reported only a small cut (for example the Switch 2 bundle at 9% off, or the MacBook Neo at 7% off), the board says so plainly instead of dressing it up.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

The site is plain static files under `app/` — no build step, no network requests at runtime. `main.ts` hands the entry in: it copies `app/` and `screenshots/` to `/output` and writes `/output/dossier.json` with the vendored make.fun library.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `app/index.html` — the page shell
- `app/style.css` — the design (original, no web fonts or images)
- `app/deals.js` — the 40 checked deals
- `app/views.js` — HTML for the board and the deal pages
- `app/main.js` — search, filters, sort and hash routing
- `main.ts` — the hand-in program
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged
- `screenshots/` — renders of the site running

## License

MIT — see [LICENSE](LICENSE).
