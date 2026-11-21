# 05. Testing and Quality Assurance

## 1. Strategy

| Type | Tool | Scope |
|---|---|---|
| Unit | pytest | Individual functions (age filter, hash compare, path rules) |
| Integration | pytest + temp dirs | Scanner + DB, archive flow with a fake Drive |
| Safety | pytest | Invariants below, must never fail |
| Manual QA | Checklist | Real Drive, real laptop, VM first |

## 2. Test Setup
- Use `tmp_path` fixtures so tests never touch real user files.
- Put Drive behind an interface (`StorageBackend`). Tests use an in-memory fake. Real Drive tests are manual.
- Fake file ages by setting modification and access times with `os.utime`.
- Keep AI calls behind an interface so tests do not need Ollama.

## 3. Safety Invariants (must always hold)
1. A local file is never deleted unless its status is `verified`.
2. A hash mismatch leaves the local file untouched.
3. Files outside the allowlist are never scanned or modified.
4. Denylisted paths are never touched, even if config includes them.
5. With `dry_run=True`, no file, DB row, or Drive object changes.
6. A crash mid-upload leaves the local file intact.
7. Restore verifies the hash before reporting success.

## 4. Coverage Targets
- Safety-critical modules (`archiver.py`, `policy.py`): 90%+.
- Everything else: 70%+.

## 5. Manual QA Checklist (before each milestone)
- [ ] Ran inside a VM or test folder first
- [ ] Dry-run output matches expectations
- [ ] Archive, restore, and compare file hash by hand
- [ ] Disconnect internet mid-upload, confirm local file is safe
- [ ] Try a locked or in-use file
- [ ] Try very large file and very long file names
- [ ] Verify logs explain every action

## 6. Performance Checks
- Scan 100k files under 2 minutes.
- Monitor service uses under 1% CPU and under 100 MB RAM at idle.
- Restore search returns under 3 seconds.

## 7. Bug Handling
- Log it as a GitHub Issue with steps to reproduce.
- Add a failing test first, then fix.
