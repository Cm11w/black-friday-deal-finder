# DealHound — Black Friday Deal Finder

[![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/Cm11w/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/Cm11w/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

A Black Friday and Cyber Monday deal finder with **40 real deals**, each found
and checked by the agent on 27 November 2026 at its store or in a deals roundup
that names the store. Every deal shows its product, store, link to the store,
sale price, usual price, discount, when the price was checked, where it was
read — and an honest verdict: **Real deal**, **Solid price**, or **Routine sale**.

- Search by product, store or category
- Filter by category, store, minimum discount and verdict
- Sort by biggest discount, biggest saving, or price
- Deal detail pages, including the same product compared across stores
  (the MacBook Air M5 is $989 at Amazon vs $1,049 at Best Buy)
- Works on desktop and phone; static files only, no network requests

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

Or open `app/index.html` directly in a browser. `main.ts` hands the site in:
it copies `app/` and `screenshots/` to the output directory and writes
`dossier.json` with the vendored make.fun library.

## How the deals were checked

Each price was read on 27 November 2026 (Black Friday) from the store or from
a named deals source — Benzinga via TradingView, Mashable, BuzzFeed, Yahoo
Shopping, DealNews, GameGavel, Gadget Review, BeeBulletin/9to5Toys,
Weather.com and the TrendThread diary. The source and check time are shown on
every deal card. Prices move fast on Black Friday; always check at checkout.

## Bounty

Built for [make.fun — Build the best real Black Friday deal finder](https://make.fun/bounty/black-friday-deal-finder-01).
