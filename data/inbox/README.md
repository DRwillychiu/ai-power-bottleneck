# Inbox

Phase 3 GitHub Action writes daily candidate news items here as `YYYY-MM-DD.json`. Files matching `2*.json` are gitignored — only this README is committed so the directory exists in fresh clones.

## Workflow

1. Action runs at 09:00 UTC, fetches RSS, writes `data/inbox/YYYY-MM-DD.json` and opens a PR.
2. You review the file, copy items worth keeping into `../news/curated.json` (with a 1-sentence editorial annotation + `source_id` if applicable).
3. Merge the inbox PR. The inbox file stays uncommitted; only the curated entry persists.
