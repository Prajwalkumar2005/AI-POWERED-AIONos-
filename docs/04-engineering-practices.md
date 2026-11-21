# 04. Engineering Practices

## 1. Git Workflow
- `main` is always working.
- Work on short branches: `feature/scanner`, `fix/hash-mismatch`, `docs/prd`.
- Merge through Pull Requests, even when working alone (keeps history clean).
- Commit at least once per working day.

**Commit messages** follow Conventional Commits:
`feat: add old file scanner`, `fix: handle locked files`, `docs: update PRD`, `test: add archive safety tests`, `chore: update dependencies`.

## 2. Code Standards
- Python 3.12, PEP 8, formatted and linted by **Ruff**.
- Type hints on all public functions.
- Small functions, one responsibility.
- No hard-coded paths. Use `pathlib` and config.
- Use `logging`, not `print`, in core modules.
- Never write destructive code without a `dry_run` parameter.

## 3. Dependency Management
- One virtual environment per project (`venv`).
- `requirements.txt`: runtime dependencies, pinned (`psutil==x.y.z`).
- `requirements-dev.txt`: pytest, ruff, mypy, pre-commit.
- Add a dependency only if it saves real effort. Note why in the commit message.
- Review updates monthly. Run tests before and after upgrading.
- Never install packages globally.
- Check licenses of dependencies (prefer MIT/BSD/Apache).

## 4. Tooling
- **pre-commit** hooks: ruff, ruff-format, trailing whitespace, secret detection.
- **GitHub Actions CI** on every push: install, lint, test.

## 5. Documentation
- `README.md`: what it is and how to run it.
- `docs/`: design documents (this folder). Update them when a decision changes.
- New significant choice gets a new ADR in `02-tech-stack-and-decisions.md`.
- Docstrings on public functions.
- `CHANGELOG.md` kept per release.

## 6. Definition of Done (per task)
- Code works and has tests.
- Lint and tests pass.
- Docs updated if behavior changed.
- Committed with a clear message.
