# Portfolio

## Modules

Modules are deep modules: see [src/modules/README.md](./src/modules/README.md) before adding or importing one. Run `pnpm check` before committing.

## Coding standards

See [CODING_STANDARDS.md](./CODING_STANDARDS.md). No code comments: `pnpm lint` (oxlint) fails on them. A husky pre-commit hook runs `oxlint --fix` on staged files via lint-staged.

## End-to-end tests

Run `pnpm test:e2e` locally when touching routes, rewrites or llms content. It builds with `next build`, starts `next start` on a free port, fetches real URLs and shuts the server down. It is kept out of `pnpm check` because building into `.next/` collides with a running `pnpm dev`. CI runs both on every PR.

## Editing the Resume

The Resume is `src/content/resume.ts`; git history is its history.

### Drafting new Resume Bullets

Run `/resume-bullet <role-or-project>`. It proposes Candidate Bullets from the entry's Highlights and Code Artifacts, and writes the one the Owner picks into the Resume.

### After a Resume edit, or when asked to sync the site with the Resume

1. Run `pnpm --silent resume drift`. It lists the stale Roles and Projects (stored `resumeBullets` no longer match the Resume), Resume entries with no portfolio file, and portfolio entries missing from the Resume.
2. Run `/detail-page` for each stale or missing entry. A portfolio entry missing from the Resume is the Owner's call: keep it or delete it.
3. Run `pnpm resume pdf` to re-render `public/resume.pdf` from `/resume` and stage it. Pre-commit and CI fail on a stale PDF, including after a change to `src/components/resume.tsx`, `src/lib/resume-layout.ts`, `src/app/resume-print.css` or `src/app/fonts.ts`. The first run on a machine needs `pnpm exec playwright install chromium`.
4. Commit the Resume edit, the regenerated entries and the PDF together.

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
