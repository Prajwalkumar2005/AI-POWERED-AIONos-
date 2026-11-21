# 01. Architecture and Technical Blueprint

## 1. Approach
AI-OS is an **intelligent system layer** that runs on top of Windows and Linux. It does not replace the kernel. It manages resources, files, and memory using local AI.

## 2. Layered Architecture

```mermaid
flowchart TB
    UI["Interface Layer: CLI, then Tray/GUI"]
    SVC["Core Services: Monitor, Archiver, Restore, Memory, Assistant"]
    AI["AI Layer: Local LLM (Ollama), Embeddings"]
    DATA["Data Layer: SQLite, config.yaml, Audit Log"]
    INT["Integrations: Google Drive API, OS APIs (psutil, watchdog)"]
    PLAT["Platform Abstraction: Windows / Linux"]

    UI --> SVC
    SVC --> AI
    SVC --> DATA
    SVC --> INT
    INT --> PLAT
```

## 3. Components

| Component | Responsibility | Module |
|---|---|---|
| Monitor | Collect RAM/CPU/disk/app metrics | `core/monitor.py` |
| Scanner | Find files matching archive rules | `core/archiver.py` |
| Archiver | Upload, verify, move to pending trash, free space | `core/archiver.py` |
| Restore | Search archive by description, download | `core/restore.py` |
| Memory | Log app activity, build summaries | `core/memory.py` |
| AI Client | Talk to local LLM and embedding model | `core/ai.py` |
| Policy Engine | Check permissions and rules before any action | `core/policy.py` |
| Platform | OS-specific paths, process handling | `core/platform/` |
| Storage | SQLite access | `db/` |

## 4. Data Model (SQLite)

- **files**: id, original_path, size, last_accessed, sha256, status (`candidate`, `uploaded`, `verified`, `pending_trash`, `archived`, `restored`), drive_file_id, description, embedding, archived_at
- **activity**: id, app_name, start_time, end_time
- **metrics**: id, timestamp, app_name, ram_mb, cpu_percent
- **actions_log**: id, timestamp, action, target, result (audit trail)
- **settings**: key, value

## 4.1 File State Machine

```mermaid
stateDiagram-v2
    [*] --> candidate: scan finds old file
    candidate --> uploaded: Drive upload done
    uploaded --> verified: hash matches
    uploaded --> candidate: hash mismatch or error
    verified --> pending_trash: move local copy to trash folder
    pending_trash --> archived: grace period over, delete local
    pending_trash --> restored: user restores in grace period
    archived --> restored: user asks to restore
    restored --> [*]
```

## 5. Key Flows

**Archive flow**
1. Scanner finds files not accessed for N days inside allowed folders.
2. Policy Engine filters out excluded paths.
3. User is asked for a short description (or AI drafts one).
4. File uploads to Drive, SHA-256 is compared.
5. Only after verification is the local file moved to pending trash.
6. After the grace period (default 7 days) the local file is deleted.

**Restore flow**
1. User types a request.
2. The request is embedded and matched against stored descriptions.
3. Top matches are shown, user confirms.
4. File downloads to its original path, hash is verified, status becomes `restored`.

## 6. Platform Architecture
- **Phase 1:** Windows 10/11 (author's machine). Python 3.12.
- **Phase 2:** Linux (Ubuntu/Debian).
- OS-specific code lives in `core/platform/` behind a common interface. Core services never call OS APIs directly.
- Use `pathlib` everywhere. No hard-coded `C:\` paths.

## 7. Feature Architecture

| Feature | Depends on |
|---|---|
| F1 Monitor | psutil, SQLite |
| F2 Scanner | pathlib, config, SQLite |
| F3 Archive | F2, Drive API, hashing, Policy Engine |
| F4 File Notes | F3, AI Client |
| F5 Restore | F4, embeddings, Drive API |
| F6 Auto Space | F1, F3 |
| F7 Memory | F1, AI Client |
| F8 Optimizer | F1, F7 |

## 8. Planned Repo Layout

```
ai-os/
├── core/
│   ├── monitor.py
│   ├── archiver.py
│   ├── restore.py
│   ├── memory.py
│   ├── ai.py
│   ├── policy.py
│   └── platform/
├── db/
├── docs/
├── tests/
├── config.yaml
├── main.py
├── requirements.txt
└── README.md
```
