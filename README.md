# AI Data Center Power Bottleneck Tracker

Tracking global AI data center power supply, demand, and grid build-out gaps from 2025 through 2030 — and the inflection points where power becomes the binding constraint on AI scaling.

## Why this exists

Between 2027–2028 multiple hyperscale AI data centers will hit full load while grid expansion lags by years. Goldman Sachs forecasts ~165% data center power growth by 2030. Morgan Stanley's base case has US AI demand around 74 GW by 2028 against constrained supply, leaving a multi-tens-of-GW gap. Grid hookups in North America already queue for 3–5 years; transmission build-out takes 3–10 years on top.

This project consolidates forecasts from multiple research desks, government data, and news flow into one structured dataset, and surfaces the inflection points as an interactive scroll narrative + dashboard.

## Repo layout

```
ai-power-bottleneck/
├── data/              # Structured JSON (single source of truth)
│   ├── schemas/         # JSON Schema definitions
│   ├── regions.json
│   ├── forecasts.json
│   ├── milestones.json
│   ├── sources.json
│   ├── news/            # Curated news items
│   └── inbox/           # Auto-fetched candidates (gitignored except README)
├── reports/           # Long-form regional analysis (Markdown)
├── site/              # Astro + React site (reads from data/ and reports/)
├── scripts/           # ETL + validation helpers
└── .github/workflows/ # Daily news fetcher (Phase 3)
```

## Roadmap

- [x] **Phase 0** — Skeleton, data schemas, seed data, Astro shell
- [x] **Phase 1** — Interactive dashboard prototype (region/metric/scenario filters, ECharts scatter, sortable table with source drill-down)
- [ ] **Phase 2** — Scroll-driven narrative homepage
- [ ] **Phase 3** — Semi-auto news curation (RSS → inbox → review → curated)
- [ ] **Phase 4** — Regional deep-dive pages (NA / Europe / APAC / China)
- [ ] **Phase 0.5** — Schema validation script + CI

## Editorial principles

1. **Every numeric claim cites a source.** No floating numbers without a `source_id` linking to `data/sources.json`.
2. **Forecasts are scenarios, not predictions.** Mark `scenario: base | upside | downside` and surface the range, not just the midpoint.
3. **Show the disagreement.** When IEA, BloombergNEF, and bank research desks differ, show all three side by side.
4. **Date everything.** `published_date` is required on every forecast — research desks revise quarterly.
5. **Verified vs unverified.** Sources start with `verified: false`; flip to true only after you have the primary PDF in hand.

## Local development

```sh
cd site
npm install
npm run dev
```

## Adding data

1. Edit a JSON file under `data/` (or add a new entry).
2. Run schema validation (Phase 0.5 — TODO).
3. Open PR — preview deploys via Cloudflare Pages once connected.

## Status

**Not yet a git repository.** Initialize with `git init && git add . && git commit -m "Phase 0 scaffold"` and push to GitHub when ready.
