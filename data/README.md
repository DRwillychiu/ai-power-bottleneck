# Data

All quantitative claims and event entries on the site are sourced from this directory. Schemas live in `schemas/`.

## Files

| File | Schema | Description |
|---|---|---|
| `regions.json` | `region.schema.json` | Geographic regions with key markets |
| `forecasts.json` | `forecast.schema.json` | Numeric forecasts (demand / supply / gap / growth / queue years) |
| `milestones.json` | `milestone.schema.json` | Critical years and inflection points |
| `sources.json` | `source.schema.json` | Citation database — every forecast and milestone references at least one `source_id` |
| `news/curated.json` | TBD | Hand-curated news items (output of Phase 3 review) |
| `inbox/*.json` | TBD | Machine-fetched RSS candidates (input to curation) — gitignored |

## Editing rules

- IDs are kebab-case strings, unique within their file.
- Every forecast must reference an existing `source_id`.
- Set `verified: true` on a source only after you have personally confirmed the URL resolves AND the figure matches the primary document.
- When a number is approximate or in a range, encode it as separate `base` / `upside` / `downside` scenarios rather than averaging.
- `published_date` = date of the underlying source, not the date you added the entry.
- When two sources disagree, keep both — don't reconcile silently.
