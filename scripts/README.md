# Scripts

## Phase 0.5 — Data validation (TODO)

`validate.ts` — runs `data/*.json` against `data/schemas/*.json` to catch typos, broken `source_id` references, and missing required fields before commit. Wire into a pre-commit hook and CI.

## Phase 3 — Daily news fetcher (TODO)

`fetch-news.ts` — runs in GitHub Actions, hits the RSS sources below, writes candidates to `data/inbox/YYYY-MM-DD.json`, opens a PR.

### Source RSS feeds (planned)

- DataCenter Dynamics — power & cooling
- Reuters Energy
- Bloomberg Green / NEF (where free RSS is available)
- IEA news
- US EIA Today in Energy
- DOE Loan Programs Office announcements
- FERC press releases
- Major hyperscaler newsroom feeds (AWS, Microsoft Azure, Google Cloud)
- Utility-Dive, Energywire, Heatmap

### Curation workflow

1. Action runs at 09:00 UTC daily.
2. Raw items written to `data/inbox/YYYY-MM-DD.json` with auto-tags (region guess, severity guess).
3. Action opens a PR titled `News inbox YYYY-MM-DD`.
4. You review, drag relevant items into `data/news/curated.json` with a 1-sentence editorial annotation.
5. Merge → site rebuilds.

The inbox file itself is gitignored — only entries you promote into `curated.json` persist.
