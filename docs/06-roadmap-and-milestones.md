# 06. Development Roadmap and Milestones

## Milestones

| Milestone | Target | Outcome |
|---|---|---|
| M0: Foundation | Day 1-2 | Setup, docs, repo ready |
| M1: Monitor | Day 3-8 | App-wise RAM/CPU/disk tracking stored in SQLite |
| M2: Scanner | Day 9-15 | Old file report (read-only), config, tests |
| M3: Archive | Day 16-22 | Drive upload, hash verify, pending trash, safety tests |
| M4: AI Notes and Restore | Day 23-29 | Descriptions, semantic search, restore |
| M5: Activity Memory | Day 30-35 | Usage log and daily summary |
| M6: UI | Day 36-45 | Tray app and basic window |
| M7: Optimizer | Day 46-60 | Pattern learning, suspend idle apps |
| M8: Packaging | Later | Installer, Linux support, optional custom distro |

## Day-wise Plan (first 31 days)

**Week 1: Foundation and Monitor**
- Day 1: Environment, repo, first commit (done)
- Day 2: Documentation (this folder), CI and lint setup (done)
- Day 3: Python basics for this project (files, pathlib) (done, plus old-file finder from Day 9-10)
- Day 4: psutil: total RAM, CPU, disk (done, `core/monitor.py`)
- Day 5: Per-app RAM, top 10 list (`monitor.py`)
- Day 6: Save metrics to SQLite
- Day 7: Cleanup, README, commit
- Day 8: Buffer

**Week 2: Scanner (read-only)**
- Day 9: Scan a test folder
- Day 10: Last-accessed filter (90 days)
- Day 11: `config.yaml` (allowlist, exclusions, days)
- Day 12: Files table in SQLite
- Day 13: CLI report (count, GB reclaimable)
- Day 14: pytest tests
- Day 15: Buffer

**Week 3: Archive**
- Day 16: Google Cloud project, OAuth setup
- Day 17: Login, create app folder in Drive
- Day 18: Upload a test file
- Day 19: SHA-256 verify
- Day 20: Pending trash system
- Day 21: Full flow on test folder only
- Day 22: Buffer and safety tests

**Week 4: AI**
- Day 23: Ollama setup and model test
- Day 24: `ai.py`: short file descriptions
- Day 25: Ask user for note at archive time
- Day 26: Embeddings
- Day 27: Restore search
- Day 28: Restore download plus verify
- Day 29: Buffer and demo
- Day 30-31: Activity tracking and daily summary

## Rules
- Daily commit.
- No real-file deletion before Day 21 tests pass.
- If behind schedule, use the buffer day. Do not skip safety tests.
- Review this roadmap at the end of every milestone.
