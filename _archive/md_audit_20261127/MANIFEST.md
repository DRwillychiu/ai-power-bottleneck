# md_audit 封存清單

由 `~/.claude/skills/md-audit/scripts/md_audit.py` 判定：沒有任何現役檔指著它，且自稱已被取代（dead）、檔名是測試或草稿（testy）、或超過 70 天沒改（age）。

| 原路徑 | 原因 | 幾天沒改 | 還原 |
|---|---|---|---|
| **2026-11-27 封存 2 檔** | | | |
| `reports/asia.md` | age>70 | 207 | 還原：`git mv "_archive/md_audit_20261127/reports/asia.md" "reports/asia.md"` |
| `reports/europe.md` | age>70 | 207 | 還原：`git mv "_archive/md_audit_20261127/reports/europe.md" "reports/europe.md"` |
