# 00. Product Requirements Document (PRD)

**Product:** AI-OS (working name)
**Version:** 0.1 | **Status:** Draft | **Owner:** Project author

## 1. Problem
Computers need constant manual care: storage fills up, RAM gets eaten by forgotten apps, old files pile up, and people forget what they did and where they saved things.

## 2. Vision
An AI layer that sits at the center of the computer and manages it on the user's behalf, privately and safely, running locally.

## 3. Target User
- **Phase 1:** the author (dogfooding).
- **Phase 2:** students and professionals with limited disk space and many files.

## 4. Goals
1. Keep the system fast with no manual cleanup.
2. Free disk space safely by moving unused files to cloud backup.
3. Let users find and restore any file in plain language.
4. Remember what the user did and summarize it.
5. Keep all AI processing on-device.

## 5. Non-Goals (for now)
- Writing a kernel, drivers, or a full OS from scratch.
- Mobile support.
- Multi-user or enterprise features.
- Cloud-hosted AI.

## 6. Features

| ID | Feature | Priority |
|---|---|---|
| F1 | System Monitor: per-app RAM/CPU/disk tracking | P0 |
| F2 | Old File Scanner: find files not accessed for N days (read-only) | P0 |
| F3 | Smart Archive: upload to Google Drive, verify, then free local space | P0 |
| F4 | AI File Notes: short description captured when a file is archived | P1 |
| F5 | Natural-Language Restore: "bring back my tax form" | P1 |
| F6 | Auto Space Management: act when disk crosses a threshold | P1 |
| F7 | Activity Memory: usage log and daily AI summary | P1 |
| F8 | Resource Optimizer: learn usage patterns, suspend idle apps | P2 |
| F9 | Assistant: ask questions about the system in plain language | P2 |
| F10 | Desktop UI (tray + window) | P2 |

## 7. Key User Stories
- As a user, I choose which folders may be archived and after how many days.
- As a user, I want files uploaded and verified before anything is removed locally.
- As a user, I describe a file in a few words when it is archived, so I can find it later.
- As a user, I ask in plain words to restore a file and confirm which match is correct.
- As a user, I can see what the AI did and undo it.

## 8. Success Metrics (v1)
- Zero files lost during author's usage (non-negotiable).
- At least 20 GB reclaimed on the author's machine.
- Restore finds the right file in the top 3 results at least 80% of the time.
- Scan of 100k files completes in under 2 minutes.

## 9. Constraints
- Runs offline except for Drive sync.
- Windows first, Linux later.
- Runs on a laptop with 8 GB RAM (local model must be small).

## 10. Risks

| Risk | Impact | Mitigation |
|---|---|---|
| Data loss from a bug | Critical | Verify-then-delete, pending trash, dry-run default, safety tests |
| Local LLM too slow | Medium | Small models, optional AI, fall back to keyword search |
| Google API limits or auth issues | Medium | Retry with backoff, resumable uploads |
| Scope too large | High | Strict phases, P0 first |
| Privacy concerns about activity logs | High | Local-only, user-controlled, easy purge |
