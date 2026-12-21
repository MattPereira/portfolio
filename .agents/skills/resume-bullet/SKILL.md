---
name: resume-bullet
description: Propose Candidate Bullets for one Role or Project on the Resume, drawn from its Highlights and Code Artifacts, and write the picked one into the Resume.
disable-model-invocation: true
---

# Resume Bullet

Proposes new Resume Bullets for one Role or Project and writes the ones the Owner picks into the Resume, `src/content/resume.ts`. Read `GLOSSARY.md` first; this skill speaks its language (Role, Project, Resume Bullet, Candidate Bullet, Highlight, Code Artifact).

The run's only write is step 6; everything before it is chat.

## 1. Resolve the target

The argument names one Role (employer or slug) or one Project (name or slug). Find its file in `src/content/roles/` or `src/content/projects/`; ask the Owner only when the argument matches none or several. A Role with no file stops the run: tell the Owner to run `/detail-page` for it first, since the `github` script needs the file.

Completion: the target's kind and its file path.

## 2. Gather the sources

- **Resume**: `pnpm --silent resume role|project <slug or name>` gives the target's live `bullets`. `pnpm --silent resume` gives every entry's bullets, the **style corpus** for step 4.
- **Highlights**: the `detail.highlights` in the target's file, each with its Code Artifacts. These are already Owner-reviewed: the strongest source.
- **GitHub**: `pnpm --silent github role|project <slug or owner/repo>` for work no Highlight covers. Script usage and PR ranking signals are in [../detail-page/sources.md](../detail-page/sources.md#github). Fetch a full PR body with `github pr <url>` when a candidate hangs on it.

With no `detail` (no Highlights), GitHub is the only source; tell the Owner the candidates lack a reviewed Highlight behind them.

Completion: the live bullets, the style corpus, every Highlight, and the GitHub JSON are in hand.

## 3. Find claims

Each claim is one thing the Owner did, traced to a Highlight or a public Code Artifact. Drop a claim an existing bullet already makes. Keep one an existing bullet only partly makes, and flag the **overlap** with that bullet quoted.

Rank the claims:

1. Strength of evidence: a Highlight, or a merged PR with substance, over a thin commit.
2. Novelty: covers work no existing bullet touches.
3. A metric or scope a source states (stars, % gains, users).

Completion: every Highlight and every top-ranked PR has been weighed as a claim, and each kept claim has its source.

## 4. Write Candidate Bullets

Write the top 3–5 claims as Candidate Bullets that read as siblings of the style corpus:

- **Length**: inside the corpus's min–max character count, measured with Markdown links reduced to their text. Measure each run; the Resume changes.
- **Grammar**: the corpus's shape, which today is a past-tense verb first, no subject, no trailing period.
- **Links**: a Markdown link only on a noun where a corpus bullet would carry one (a live product, a repo, a playlist).
- **Fidelity**: every word traces to the source; a metric appears only where a source states it.

Show each with its character count, its source (Highlight heading or PR link), a one-line reason for its rank, and any overlap flag. Count every candidate before showing it.

Completion: 3–5 ranked Candidate Bullets, each inside the length range.

## 5. Revise

Take the Owner's rewrites, shortenings and new angles, holding every rule in step 4, until the Owner picks one or more, and where each goes in the entry's list (default: appended).

Completion: the Owner has picked, and the final lines and their positions are shown.

## 6. Write into the Resume

Add each picked line verbatim to the target's `bullets` in `src/content/resume.ts`, at its picked position. A target with no Resume entry gets one: ask the Owner where it goes in `experience` or `projects`, and, for a Project, which `links` it shows. Resume Bullets are ASCII: straight quotes, a plain hyphen for a dash.

Then run `pnpm --silent resume drift` and hand its stale entries to the Owner for `/detail-page`.

Completion: every picked line is in the Resume, and the drift output is shown.
