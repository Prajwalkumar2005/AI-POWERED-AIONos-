# 02. Tech Stack and Decision Records

## Stack

| Area | Choice |
|---|---|
| Language | Python 3.12 |
| System metrics | psutil |
| File watching | watchdog |
| Database | SQLite (built in) |
| Config | YAML (PyYAML) |
| Cloud backup | Google Drive API (`google-api-python-client`, `google-auth-oauthlib`) |
| Secret storage | `keyring` (OS credential store) |
| Local LLM | Ollama with a small model (Qwen2.5 3B or Llama 3.2 3B) |
| Embeddings | sentence-transformers (`all-MiniLM-L6-v2`) |
| Scheduling | APScheduler |
| CLI | Typer |
| Testing | pytest, pytest-cov |
| Lint/format | Ruff |
| Type checking | mypy (gradual) |
| CI | GitHub Actions |
| GUI (later) | PySide6 or Tauri |

## Decision Records

### ADR-001: Build a system layer, not a kernel
- **Status:** Accepted
- **Context:** A kernel, drivers, and app ecosystem take large teams years.
- **Decision:** Build the AI brain on top of Windows/Linux. Revisit a custom distro only after the product proves valuable.
- **Consequence:** Works with existing apps from day one.

### ADR-002: Python for the MVP
- **Decision:** Python for speed of development and AI library support.
- **Consequence:** Slower than Rust/C++. Performance-critical parts can be rewritten later.

### ADR-003: Local-first AI
- **Decision:** Use Ollama locally. No user data goes to a cloud AI.
- **Consequence:** Privacy by default. Needs a small model and some RAM.

### ADR-004: SQLite for storage
- **Decision:** SQLite. No server, single file, enough for this scale.

### ADR-005: Google Drive with `drive.file` scope
- **Decision:** Request the narrowest scope so the app only sees files it created.
- **Consequence:** User trust is higher. The app cannot browse the rest of the user's Drive.

### ADR-006: Verify before delete, always
- **Decision:** Local deletion happens only after upload plus hash verification, then a pending-trash grace period.
- **Consequence:** Slower space reclaim, much lower risk of data loss.

### ADR-007: Dry-run by default
- **Decision:** Every destructive feature starts in report-only mode. Users opt in to real actions.

### ADR-008: CLI first, GUI later
- **Decision:** Get the logic right before building a UI.
