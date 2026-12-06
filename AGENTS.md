# Portfolio

## Modules

Modules are deep modules: see [src/modules/README.md](./src/modules/README.md) before adding or importing one. Run `pnpm check` before committing.

## Editing the Resume

Before the Owner edits the Resume, run `pnpm --silent resume save "<label>"` to save a Resume Snapshot (Markdown + PDF) to `resume/snapshots/`. It does nothing if the Resume hasn't changed. After the edit, `pnpm --silent resume drift` lists the Roles and Projects whose stored `resumeBullets` no longer match the live Resume, along with entries found on only one side. Re-run `/detail-page` for each stale entry, then commit the Snapshot and the regenerated entries together. Snapshots are history only. Generation always reads the live Resume.

## Verifying in a browser

agent-browser lets you drive a real browser through the site from the
terminal: open a page, click, and read the DOM back. Use it to check a change
that `typecheck` and `test` cannot see, and to answer a question about the
page yourself rather than asking the person you are working for. See
`docs/agents/agent-browser.md`.

## Agent skills

### Issue tracker

Issues live in GitHub Issues for `MattPereira/portfolio`, via the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

Default five-role vocabulary, label strings equal to their role names. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: `GLOSSARY.md` + `docs/adr/` at the repo root. See `docs/agents/domain.md`.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
