# 03. Security and Permission Architecture

## 1. Principles
1. **Least privilege:** ask for the smallest access needed.
2. **Local-first:** data and AI stay on the device.
3. **No silent destruction:** nothing is deleted without verified backup.
4. **User in control:** every automation follows rules the user set and can see.
5. **Auditable:** every action is logged.

## 2. Threat Model

| Threat | Mitigation |
|---|---|
| Bug deletes a needed file | Verify-then-delete, pending trash, protected paths, safety tests |
| Google credentials leaked | `credentials.json`/`token.json` in `.gitignore`, tokens in OS keyring |
| Excess Drive access | `drive.file` scope only |
| Sensitive files uploaded unintentionally | Allowlist of folders, sensitive-file patterns need explicit confirmation |
| Activity log misuse | Stored locally, easy purge, no telemetry |
| Malicious LLM output triggers actions | LLM suggests, Policy Engine decides. The LLM never runs commands directly |
| Tampered backup | SHA-256 verification on upload and on restore |

## 3. Permission Levels

| Level | Name | What the AI may do |
|---|---|---|
| L0 | Observe | Read metrics and file metadata only |
| L1 | Suggest | Recommend actions, user performs them |
| L2 | Act with confirmation | Perform actions after user approves |
| L3 | Autonomous | Perform actions within user-defined rules |

Default is **L0**. Users raise it per feature (for example archive at L2, monitor at L3).

## 4. File Safety Rules (enforced by `core/policy.py`)
- **Allowlist:** only folders the user listed are scanned.
- **Denylist (always):** OS directories, program files, `venv`, `.git`, app data, and any folder with recent activity.
- **Sensitive patterns** (ID, passport, bank, password, key files) need a per-file confirmation before upload.
- A file in use or modified in the last N days is never touched.
- Local delete requires: `verified` status plus grace period elapsed.

## 5. Secrets
- Never commit secrets. `.gitignore` covers `credentials.json`, `token.json`, `.env`, `*.db`.
- Store OAuth tokens with `keyring`.
- Optional later: client-side encryption before upload.

## 6. Privacy
- No telemetry. No external AI calls.
- Activity memory can be paused or purged at any time.
- Clear in-app note that archived files are stored in the user's own Google Drive.
