---
name: detail-page
description: Write or update one Role or Project entry, card and Detail Page together, from the Resume and Code Artifacts.
disable-model-invocation: true
---

# Detail Page

Writes one entry in `src/content/roles/` or `src/content/projects/` per run: its card fields and its `detail`. Read `GLOSSARY.md` first; this skill speaks its language (Role, Project, Highlight, Code Artifact, Resume, Repo README, Thumbnail).

The run has one **checkpoint**: the Owner approves a proposal before anything is written. Everything before it is read-only.

## 1. Resolve the target

The argument names one Role (employer or slug) or one Project (repo or slug). Find its file; ask the Owner only when the argument matches none or several.

Completion: one file path, existing or to create.

## 2. Gather the sources

Follow [sources.md](sources.md) for the target's kind. The `github` script's `mode` sets the run's mode: `new` or `rerun`. On a re-run, the existing file is the **baseline**.

Completion: the `resume` and `github` JSON for the target are in hand, and `mode` is known.

## 3. Build the proposal

- **New entry**: follow [new-entry.md](new-entry.md).
- **Re-run**: follow [re-run.md](re-run.md). If it finds no change items and the Owner requests none, end the run here with the files untouched.

Completion: a proposal that meets the writing rules below, every cap counted.

## 4. Checkpoint

Show the proposal and stop. Wait for the Owner's answer; take their edits, swaps and drops, and show the revised proposal until they approve it.

Completion: the Owner has approved, in words, the proposal as it now stands.

## 5. Write

- **New entry**: write the whole entry file, and register a new file in its collection's `index.ts`. Download a new Thumbnail into `public/content/projects/<slug>/`.
- **Re-run**: apply only the approved items (plus the `resumeBullets` refresh, see [re-run.md](re-run.md)), as targeted edits. Every other line of the baseline stays verbatim, including Code Artifact snapshots the edits do not touch.

Completion: the diff contains the approved proposal and nothing else.

## 6. Verify

1. `pnpm check` and `pnpm build` pass. The content suite in `src/content/tests/` enforces the caps; a failure there means rewriting the content until the suite passes as written.
2. Start `pnpm dev`, open `/roles/<slug>` or `/projects/<slug>` with agent-browser (see `docs/agents/agent-browser.md`), and read back the Highlight headings and `agent-browser errors`.

Leave the changes uncommitted: the Owner reviews the diff and commits.

Completion: both commands green, and the page shows every Highlight with no errors.

## Writing rules

These bind every field the run writes.

- **Voice**: third person with the subject dropped: "Shipped pool creation in the SDK", not "I shipped" or "Matt shipped".
- **Fidelity**: every claim traces to the Resume or to a chosen Code Artifact. A claim neither backs is cut.
- **Caps** (words): card `summary` ≤15 for a Role, ≤25 for a Project, `lede` ≤50, Highlight `heading` ≤8, Highlight `body` ≤60. 3–6 Highlights per page, 1–3 Code Artifacts per Highlight. Count every field and rewrite any over its cap before the checkpoint.
- **Summary**: a Role's Summary states, in one sentence, what the Owner owned there, naming the product so an unfamiliar employer gets its context. It is not a compressed `lede` or a join of Highlight headings: no comma lists, at most one "and". A metric appears only when it is the scope itself. The verb claims no more than the sources back: "Led" or "Owned" only where they show it. A Project's Summary says what the Project is.
- **Public only**: every Code Artifact comes from `github` script output, which carries only public work, so a private title or URL never reaches the site.
- **Role repos**: every Code Artifact on a Role is in that Role's `repos`.
- **Plain text**: Highlight bodies carry no markdown.
- **Snapshots**: a Code Artifact's `title` is the PR or commit title as GitHub shows it now.
