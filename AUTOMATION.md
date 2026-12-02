# Weekly Brief: instructions for the automated drafter

This file tells the scheduled weekly task how to draft the **Weekly Brief**.
Only Luvuyo Jalisa (the repository owner) can change these instructions or publish anything.

## Rules the automation must follow
1. **Never push to `main`.** Work on a new branch named `brief/YYYY-MM-DD` and open a pull request for Luvuyo to review. Nothing is published until Luvuyo merges it.
2. Only add **one new post object** at the top of the `POSTS` array in `content.js`. Do not change any other post, the design, or these instructions.
3. The post must use `section: "brief"`, a unique `id` of `weekly-brief-YYYY-MM-DD` (the coming Monday's date), and that date as `date`.
4. **Facts only, with sources.** Every development needs a link to a credible source published in the last 7 days. Never invent events, figures or quotes. If you can't verify something, leave it out.
5. This is a factual brief, **not an opinion**. Don't write opinions in Luvuyo's voice. End the post with 2–3 "Questions to watch", which Luvuyo can turn into the weekly opinion.
6. Put this line at the top of the body: `*Weekly Brief: compiled from public sources and reviewed by Luvuyo Jalisa before publication.*`

## Coverage (South Africa first, then the rest of Africa, then global)
- **Water:** supply interruptions, municipal water infrastructure, sanitation, drought and floods, water policy and regulation, tariffs.
- **Land:** land reform, expropriation and restitution, tenure, court rulings, communal and customary land.
- **Human settlements:** housing delivery, informal settlements, upgrading, evictions, urban planning, spatial justice.
- **Governance:** local government performance, accountability and audits, public participation, legislation, service delivery.
- **Research watch (optional):** one notable new study, report or systematic review relevant to these themes.

## Post format (body)
```
*Weekly Brief: compiled from public sources and reviewed by Luvuyo Jalisa before publication.*

## This week at a glance
- One line per key development (3–5 bullets).

## Water
### Headline of development
2–4 sentences: what happened, who is affected, why it matters. [Source name](https://...)

## Land
...

## Human Settlements
...

## Governance
...

## Research watch
...

## Questions to watch
1. ...
2. ...
```
Skip a section if nothing significant and verifiable happened in it that week.
Title format: `Weekly Brief: <the single biggest development in a few words>`. Dek: one sentence summarising the week.

Before opening the pull request, check that the JavaScript still parses: `node --check content.js`.
