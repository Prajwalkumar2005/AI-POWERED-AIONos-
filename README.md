# AI-OS 🧠💻

> An AI-powered operating system layer that manages your computer for you: optimizes RAM and storage, remembers what you do, and archives old files automatically, all running privately on your own device.

**Status:** 🚧 Idea / early development (v0.0.1)
**Started:** November 2026
**Website:** 🌐 [aionos-three.vercel.app](https://aionos-three.vercel.app) (live preview of idea)
idea thon
---

## 💡 The Idea

Today's operating systems wait for you to manage them. You clean storage, close apps, hunt for old files, and remember what you did last week.

**AI-OS flips this.** The AI sits at the center of the system and does this work for you.

## ✨ Planned Features

### 1. AI Resource Manager
- Tracks RAM, CPU, and storage usage of every app
- Learns when you use which app
- Frees memory and suspends unused apps automatically

### 2. Activity Memory
- Keeps a record of app usage and daily activity
- Generates short daily and weekly summaries ("What did I do today?")
- Powered by a **local LLM**, so your data never leaves your device

### 3. Smart Backup and Cold Storage
- Files not accessed for 3+ months are moved to a linked Google Drive folder
- Backup happens only on the intent the user sets (chosen folders, rules, schedule)
- While archiving, the AI asks a short question: *"What is this file about?"*
- To restore, just ask in plain words: *"Bring back my tax form"* and the AI finds it
- Safety first: verify upload (checksum) → keep in pending trash → then free space
- Disk space is managed automatically

### 4. Personal AI Assistant
- Ask questions about your system in plain language
- Simplifies everyday tasks and reminders

## 🔒 Principles

- **Privacy-first:** AI runs locally; sensitive data stays on your device
- **Safe by default:** never deletes without verified backup
- **User in control:** every automation follows rules the user sets
- **Transparent:** the AI explains what it did and why

## 🛠️ Planned Tech Stack

| Area | Tools |
|---|---|
| Language | Python 3.11+ |
| System monitoring | `psutil`, `watchdog` |
| Database | SQLite |
| Local AI | Ollama (Qwen / Llama small models) |
| Semantic search | `sentence-transformers` |
| Cloud backup | Google Drive API (`drive.file` scope) |
| Scheduling | APScheduler |
| UI (later) | CLI → PySide6 / Tauri |

## 🗺️ Roadmap

- [ ] **Phase 1:** App-wise RAM/CPU/storage tracker (read-only) — *in progress: system RAM, CPU and disk done*
- [ ] **Phase 2:** Scan for old files (list only, no deletion) — *in progress: old-file finder done*
- [ ] **Phase 3:** SQLite metadata + AI file descriptions
- [ ] **Phase 4:** Google Drive upload + checksum verify + pending trash
- [ ] **Phase 5:** Natural-language restore with semantic search
- [ ] **Phase 6:** Activity memory and daily summaries
- [ ] **Phase 7:** Desktop UI
- [ ] **Phase 8:** Smart resource optimizer
- [ ] **Phase 9:** Packaged into a standalone Linux-based distro

## 📁 Planned Structure

```
ai-os/
├── core/
│   ├── monitor.py      # RAM/CPU/app tracking
│   ├── archiver.py     # old files + Drive upload
│   ├── restore.py      # AI-powered file restore
│   ├── memory.py       # activity summaries
│   └── ai.py           # local LLM interface
├── db/
├── config.yaml         # user intent and rules
├── main.py
└── tests/
```

## 🗂️ Repository map

Lowercase folders are the Python product. CAPITAL folders are documents and the website.

| Folder | What it holds |
|---|---|
| `core/` | The product code: monitor, archiver, restore, memory, AI |
| `tests/` | Automated tests (pytest) |
| `playground/` | Practice and experiment scripts |
| `docs/` | Product spec, architecture, security, testing and roadmap |
| `db/` | Local database files (not committed) |
| `main.py`, `config.yaml`, `pyproject.toml`, `requirements*.txt` | Entry point and project settings |
| `.github/` | CI: lint and tests on every push |
| `AION-WEBSITE/` | The product website (Next.js) and its brand files. Separate from the Python code. Live at [aionos-three.vercel.app](https://aionos-three.vercel.app) |
| `BUILD LOG/daily progress/` | Day-by-day progress notes (`day2.txt`, `day3.txt`, ...) |
| `BUILD LOG/linkedin posts/` | Each day's LinkedIn post and screenshots (`day 2/`, `day 3/`, ...) |
| `FEATURE EXPANSION/` | Market study and feature ideas |
| `PITCH DECK/` | Prompt for building the pitch deck |
| `PROJECT PDF/` | Generated PDF pack of the project (kept local, not committed) |

## 🚀 Getting Started

Coming soon. Development has just begun.

## 🤝 Contributing

Ideas, feedback, and contributions are welcome. Open an issue to start a discussion.

## 📄 License

MIT License


*Built to make computers work for people, not the other way around.*
